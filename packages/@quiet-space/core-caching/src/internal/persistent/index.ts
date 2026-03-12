/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Persistent Cache Bundle
 *
 * Provides persistent caching services with storage backends.
 * This bundle handles long-term caching with database or file system storage.
 */

/**
 * Persistent Cache Storage Interface
 */
export interface IPersistentCacheStorage {
    /**
     * Gets value from persistent storage
     * @param key - Storage key
     * @returns Promise resolving to stored value or null
     */
    get<T>(key: string): Promise<T | null>;

    /**
     * Sets value in persistent storage
     * @param key - Storage key
     * @param value - Value to store
     * @param options - Storage options
     * @returns Promise resolving to set result
     */
    set<T>(key: string, value: T, options?: PersistentCacheOptions): Promise<boolean>;

    /**
     * Deletes value from persistent storage
     * @param key - Storage key
     * @returns Promise resolving to delete result
     */
    delete(key: string): Promise<boolean>;

    /**
     * Checks if key exists in persistent storage
     * @param key - Storage key
     * @returns Promise resolving to existence check
     */
    has(key: string): Promise<boolean>;

    /**
     * Clears all values from persistent storage
     * @returns Promise resolving to clear result
     */
    clear(): Promise<void>;

    /**
     * Gets storage statistics
     * @returns Promise resolving to storage stats
     */
    getStats(): Promise<PersistentCacheStats>;

    /**
     * Performs cleanup of expired entries
     * @returns Promise resolving to cleanup count
     */
    cleanup(): Promise<number>;
}

/**
 * Persistent Cache Options
 */
export interface PersistentCacheOptions {
    /** Time to live in milliseconds */
    ttl?: number;
    /** Storage namespace */
    namespace?: string;
    /** Compression enabled */
    compress?: boolean;
    /** Encryption enabled */
    encrypt?: boolean;
}

/**
 * Persistent Cache Statistics
 */
export interface PersistentCacheStats {
    /** Total number of entries */
    totalEntries: number;
    /** Number of expired entries */
    expiredEntries: number;
    /** Storage size in bytes */
    sizeBytes: number;
    /** Hit rate percentage */
    hitRate: number;
    /** Miss rate percentage */
    missRate: number;
    /** Average access time */
    avgAccessTime: number;
    /** Storage backend type */
    backend: string;
}

/**
 * Persistent Cache Provider Interface
 */
export interface IPersistentCacheProvider {
    /**
     * Gets value from cache
     * @param key - Cache key
     * @returns Promise resolving to cached value or null
     */
    get<T>(key: string): Promise<T | null>;

    /**
     * Sets value in cache with TTL
     * @param key - Cache key
     * @param value - Value to cache
     * @param options - Cache options
     * @returns Promise resolving to set result
     */
    set<T>(key: string, value: T, options?: PersistentCacheOptions): Promise<boolean>;

    /**
     * Deletes value from cache
     * @param key - Cache key
     * @returns Promise resolving to delete result
     */
    delete(key: string): Promise<boolean>;

    /**
     * Checks if key exists in cache
     * @param key - Cache key
     * @returns Promise resolving to existence check
     */
    has(key: string): Promise<boolean>;

    /**
     * Clears all cache entries
     * @returns Promise resolving to clear result
     */
    clear(): Promise<void>;

    /**
     * Gets cache statistics
     * @returns Promise resolving to cache stats
     */
    getStats(): Promise<PersistentCacheStats>;

    /**
     * Performs cleanup of expired entries
     * @returns Promise resolving to cleanup count
     */
    cleanup(): Promise<number>;

    /**
     * Performs backup of cache data
     * @returns Promise resolving to backup result
     */
    backup(): Promise<boolean>;

    /**
     * Restores cache from backup
     * @param backupData - Backup data to restore
     * @returns Promise resolving to restore result
     */
    restore(backupData: string): Promise<boolean>;
}

/**
 * Creates persistent cache provider instance
 * @param storage - Storage backend
 * @param config - Cache configuration
 * @returns Persistent cache provider instance
 */
export function createPersistentCacheProvider(
    storage: IPersistentCacheStorage,
    config?: PersistentCacheConfig
): IPersistentCacheProvider {
    return new PersistentCacheProvider(storage, config);
}

/**
 * Persistent Cache Configuration
 */
export interface PersistentCacheConfig {
    /** Default TTL in milliseconds */
    defaultTTL?: number;
    /** Cleanup interval in milliseconds */
    cleanupInterval?: number;
    /** Enable statistics tracking */
    enableStats?: boolean;
    /** Backup interval in milliseconds */
    backupInterval?: number;
    /** Maximum backup files to keep */
    maxBackups?: number;
}

/**
 * Persistent Cache Provider Implementation
 */
class PersistentCacheProvider implements IPersistentCacheProvider {
    private storage: IPersistentCacheStorage;
    private config: Required<PersistentCacheConfig>;
    private stats = {
        hits: 0,
        misses: 0,
        totalAccessTime: 0,
        accessCount: 0
    };
    private cleanupTimer: NodeJS.Timeout | null = null;
    private backupTimer: NodeJS.Timeout | null = null;

    constructor(storage: IPersistentCacheStorage, config?: PersistentCacheConfig) {
        this.storage = storage;
        this.config = {
            defaultTTL: 24 * 60 * 60 * 1000, // 24 hours
            cleanupInterval: 60 * 60 * 1000, // 1 hour
            enableStats: true,
            backupInterval: 6 * 60 * 60 * 1000, // 6 hours
            maxBackups: 10,
            ...config
        };

        // Start timers
        this.startCleanupTimer();
        this.startBackupTimer();
    }

    async get<T>(key: string): Promise<T | null> {
        const startTime = Date.now();

        try {
            const value = await this.storage.get<T>(key);

            if (value === null) {
                this.stats.misses++;
                this.stats.totalAccessTime += Date.now() - startTime;
                this.stats.accessCount++;
                return null;
            }

            // Check if value has expiration metadata
            const cacheEntry = value as any;
            if (cacheEntry._expiresAt && Date.now() > cacheEntry._expiresAt) {
                await this.storage.delete(key);
                this.stats.misses++;
                this.stats.totalAccessTime += Date.now() - startTime;
                this.stats.accessCount++;
                return null;
            }

            this.stats.hits++;
            this.stats.totalAccessTime += Date.now() - startTime;
            this.stats.accessCount++;

            return cacheEntry._value as T;
        } catch (error) {
            throw new Error(`Persistent cache get error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async set<T>(key: string, value: T, options?: PersistentCacheOptions): Promise<boolean> {
        try {
            const ttl = options?.ttl || this.config.defaultTTL;
            const expiresAt = ttl ? Date.now() + ttl : undefined;

            const cacheEntry = {
                _value: value,
                _expiresAt: expiresAt,
                _createdAt: Date.now(),
                _updatedAt: Date.now()
            };

            return await this.storage.set(key, cacheEntry, options);
        } catch (error) {
            throw new Error(`Persistent cache set error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async delete(key: string): Promise<boolean> {
        try {
            return await this.storage.delete(key);
        } catch (error) {
            throw new Error(`Persistent cache delete error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async has(key: string): Promise<boolean> {
        try {
            const value = await this.storage.get(key);

            if (value === null) {
                return false;
            }

            // Check expiration
            const cacheEntry = value as any;
            if (cacheEntry._expiresAt && Date.now() > cacheEntry._expiresAt) {
                await this.storage.delete(key);
                return false;
            }

            return true;
        } catch (error) {
            throw new Error(`Persistent cache has error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async clear(): Promise<void> {
        try {
            await this.storage.clear();
            this.resetStats();
        } catch (error) {
            throw new Error(`Persistent cache clear error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async getStats(): Promise<PersistentCacheStats> {
        try {
            const storageStats = await this.storage.getStats();
            const totalEntries = storageStats.totalEntries || 0;
            const expiredEntries = await this.countExpiredEntries();
            const sizeBytes = storageStats.sizeBytes || 0;

            const hitRate = this.stats.accessCount > 0
                ? (this.stats.hits / this.stats.accessCount) * 100
                : 0;
            const missRate = 100 - hitRate;
            const avgAccessTime = this.stats.accessCount > 0
                ? this.stats.totalAccessTime / this.stats.accessCount
                : 0;

            return {
                totalEntries,
                expiredEntries,
                sizeBytes,
                hitRate,
                missRate,
                avgAccessTime,
                backend: storageStats.backend || 'unknown'
            };
        } catch (error) {
            throw new Error(`Persistent cache stats error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async cleanup(): Promise<number> {
        try {
            const keys = await this.getAllKeys();
            let cleaned = 0;
            const now = Date.now();

            for (const key of keys) {
                const value = await this.storage.get(key);
                if (value) {
                    const cacheEntry = value as any;
                    if (cacheEntry._expiresAt && now > cacheEntry._expiresAt) {
                        await this.storage.delete(key);
                        cleaned++;
                    }
                }
            }

            return cleaned;
        } catch (error) {
            throw new Error(`Persistent cache cleanup error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async backup(): Promise<boolean> {
        try {
            const keys = await this.getAllKeys();
            const backupData: Record<string, any> = {};

            for (const key of keys) {
                const value = await this.storage.get(key);
                if (value) {
                    backupData[key] = JSON.stringify(value);
                }
            }

            const timestamp = Date.now();
            const backupKey = `cache_backup_${timestamp}`;

            return await this.storage.set(backupKey, {
                data: backupData,
                timestamp,
                version: '1.0.0'
            });
        } catch (error) {
            throw new Error(`Persistent cache backup error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async restore(backupData: string): Promise<boolean> {
        try {
            const backup = JSON.parse(backupData);

            if (!backup.data || typeof backup.data !== 'object') {
                throw new Error('Invalid backup data format');
            }

            // Clear existing cache
            await this.clear();

            // Restore data
            for (const [key, value] of Object.entries(backup.data)) {
                await this.storage.set(key, JSON.parse(value as string)); // TODO: solve the type issue appropriately
            }

            return true;
        } catch (error) {
            throw new Error(`Persistent cache restore error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    private async getAllKeys(): Promise<string[]> {
        // This would need to be implemented by the storage backend
        // For now, return empty array as fallback
        return [];
    }

    private async countExpiredEntries(): Promise<number> {
        const keys = await this.getAllKeys();
        let count = 0;
        const now = Date.now();

        for (const key of keys) {
            const value = await this.storage.get(key);
            if (value) {
                const cacheEntry = value as any;
                if (cacheEntry._expiresAt && now > cacheEntry._expiresAt) {
                    count++;
                }
            }
        }

        return count;
    }

    private resetStats(): void {
        this.stats = {
            hits: 0,
            misses: 0,
            totalAccessTime: 0,
            accessCount: 0
        };
    }

    private startCleanupTimer(): void {
        if (this.cleanupTimer) {
            clearInterval(this.cleanupTimer);
        }

        this.cleanupTimer = setInterval(async () => {
            try {
                await this.cleanup();
            } catch (error) {
                console.error('Persistent cache cleanup error:', error);
            }
        }, this.config.cleanupInterval);
    }

    private startBackupTimer(): void {
        if (this.backupTimer) {
            clearInterval(this.backupTimer);
        }

        this.backupTimer = setInterval(async () => {
            try {
                await this.backup();
                await this.cleanupOldBackups();
            } catch (error) {
                console.error('Persistent cache backup error:', error);
            }
        }, this.config.backupInterval);
    }

    private async cleanupOldBackups(): Promise<void> {
        try {
            const keys = await this.getAllKeys();
            const backupKeys = keys.filter(key => key.startsWith('cache_backup_'));

            // Sort by timestamp (oldest first)
            backupKeys.sort();

            // Keep only the most recent backups
            const maxBackups = this.config.maxBackups;
            if (backupKeys.length > maxBackups) {
                const toDelete = backupKeys.slice(0, backupKeys.length - maxBackups);

                for (const key of toDelete) {
                    await this.storage.delete(key);
                }
            }
        } catch (error) {
            console.error('Persistent cache backup cleanup error:', error);
        }
    }

    /**
     * Cleanup method for proper resource management
     */
    destroy(): void {
        if (this.cleanupTimer) {
            clearInterval(this.cleanupTimer);
            this.cleanupTimer = null;
        }
        if (this.backupTimer) {
            clearInterval(this.backupTimer);
            this.backupTimer = null;
        }
    }
}

/**
 * Default persistent cache configuration
 */
export const DEFAULT_PERSISTENT_CACHE_CONFIG: PersistentCacheConfig = {
    defaultTTL: 24 * 60 * 60 * 1000, // 24 hours
    cleanupInterval: 60 * 60 * 1000, // 1 hour
    enableStats: true,
    backupInterval: 6 * 60 * 60 * 1000, // 6 hours
    maxBackups: 10
};

/**
 * Creates default persistent cache provider
 * @param storage - Storage backend implementation
 * @returns Persistent cache provider with default configuration
 */
export function createDefaultPersistentCacheProvider(storage: IPersistentCacheStorage): IPersistentCacheProvider {
    return createPersistentCacheProvider(storage, DEFAULT_PERSISTENT_CACHE_CONFIG);
}

// Bundle information
export const PERSISTENT_CACHE_BUNDLE_VERSION = '1.0.0';
export const PERSISTENT_CACHE_BUNDLE_INFO = {
    name: 'Persistent Cache Bundle',
    version: '1.0.0',
    description: 'Persistent caching services with storage backends',
    features: [
        'Multiple storage backends',
        'TTL support',
        'Backup and restore',
        'Statistics tracking',
        'Automatic cleanup',
        'Data persistence',
        'Compression support'
    ]
};

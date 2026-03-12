/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Memory Cache Bundle
 *
 * Provides in-memory caching services with LRU eviction and TTL support.
 * This bundle handles fast, temporary caching for frequently accessed data.
 */

/**
 * Memory Cache Provider interface
 */
export interface IMemoryCacheProvider {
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
     * @param ttl - Time to live in milliseconds (optional)
     * @returns Promise resolving to set result
     */
    set<T>(key: string, value: T, ttl?: number): Promise<boolean>;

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
    getStats(): Promise<MemoryCacheStats>;

    /**
     * Performs cleanup of expired entries
     * @returns Promise resolving to cleanup count
     */
    cleanup(): Promise<number>;
}

/**
 * Memory Cache Statistics
 */
export interface MemoryCacheStats {
    /** Total number of entries */
    totalEntries: number;
    /** Number of expired entries */
    expiredEntries: number;
    /** Cache size in bytes */
    sizeBytes: number;
    /** Hit rate percentage */
    hitRate: number;
    /** Miss rate percentage */
    missRate: number;
    /** Average access time */
    avgAccessTime: number;
}

/**
 * Memory Cache Configuration
 */
export interface MemoryCacheConfig {
    /** Maximum number of entries */
    maxEntries?: number;
    /** Maximum size in bytes */
    maxSizeBytes?: number;
    /** Default TTL in milliseconds */
    defaultTTL?: number;
    /** Cleanup interval in milliseconds */
    cleanupInterval?: number;
    /** Enable statistics tracking */
    enableStats?: boolean;
    /** Eviction strategy */
    evictionStrategy?: 'lru' | 'lfu' | 'fifo';
}

/**
 * LRU Cache Entry
 */
interface LRUCacheEntry<T> {
    /** Cache key */
    key: string;
    /** Cache value */
    value: T;
    /** Expiration timestamp */
    expiresAt?: number;
    /** Access count for LRU */
    accessCount: number;
    /** Last access timestamp */
    lastAccessed: number;
    /** Size in bytes */
    size: number;
}

/**
 * Creates memory cache provider instance
 * @param config - Cache configuration
 * @returns Memory cache provider instance
 */
export function createMemoryCacheProvider(config?: MemoryCacheConfig): IMemoryCacheProvider {
    return new MemoryCacheProvider(config);
}

/**
 * Memory Cache Provider Implementation
 */
class MemoryCacheProvider implements IMemoryCacheProvider {
    private cache = new Map<string, LRUCacheEntry<any>>();
    private config: Required<MemoryCacheConfig>;
    private stats = {
        hits: 0,
        misses: 0,
        totalAccessTime: 0,
        accessCount: 0
    };
    private cleanupTimer: NodeJS.Timeout | null = null;

    constructor(config?: MemoryCacheConfig) {
        this.config = {
            maxEntries: 1000,
            maxSizeBytes: 10 * 1024 * 1024, // 10MB
            defaultTTL: 5 * 60 * 1000, // 5 minutes
            cleanupInterval: 60 * 1000, // 1 minute
            enableStats: true,
            evictionStrategy: 'lru',
            ...config
        };

        // Start cleanup timer
        this.startCleanupTimer();
    }

    async get<T>(key: string): Promise<T | null> {
        const startTime = Date.now();
        
        try {
            const entry = this.cache.get(key);
            
            if (!entry) {
                this.stats.misses++;
                this.stats.totalAccessTime += Date.now() - startTime;
                this.stats.accessCount++;
                return null;
            }

            // Check expiration
            if (entry.expiresAt && Date.now() > entry.expiresAt) {
                this.cache.delete(key);
                this.stats.misses++;
                this.stats.totalAccessTime += Date.now() - startTime;
                this.stats.accessCount++;
                return null;
            }

            // Update LRU metadata
            entry.accessCount++;
            entry.lastAccessed = Date.now();
            
            this.stats.hits++;
            this.stats.totalAccessTime += Date.now() - startTime;
            this.stats.accessCount++;
            
            return entry.value as T;
        } catch (error) {
            throw new Error(`Memory cache get error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async set<T>(key: string, value: T, ttl?: number): Promise<boolean> {
        try {
            // Calculate size (rough estimation)
            const size = this.calculateSize(value);
            
            // Check if we need to evict entries
            if (this.shouldEvict(size)) {
                this.evictEntries(size);
            }

            const expiresAt = ttl ? Date.now() + ttl : undefined;
            
            const entry: LRUCacheEntry<T> = {
                key,
                value,
                expiresAt,
                accessCount: 1,
                lastAccessed: Date.now(),
                size
            };

            this.cache.set(key, entry);
            return true;
        } catch (error) {
            throw new Error(`Memory cache set error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async delete(key: string): Promise<boolean> {
        try {
            return this.cache.delete(key);
        } catch (error) {
            throw new Error(`Memory cache delete error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async has(key: string): Promise<boolean> {
        try {
            const entry = this.cache.get(key);
            
            if (!entry) {
                return false;
            }

            // Check expiration
            if (entry.expiresAt && Date.now() > entry.expiresAt) {
                this.cache.delete(key);
                return false;
            }

            return true;
        } catch (error) {
            throw new Error(`Memory cache has error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async clear(): Promise<void> {
        try {
            this.cache.clear();
            this.resetStats();
        } catch (error) {
            throw new Error(`Memory cache clear error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async getStats(): Promise<MemoryCacheStats> {
        const totalEntries = this.cache.size;
        const expiredEntries = await this.countExpiredEntries();
        const sizeBytes = this.calculateTotalSize();
        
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
            avgAccessTime
        };
    }

    async cleanup(): Promise<number> {
        let cleaned = 0;
        const now = Date.now();

        for (const [key, entry] of this.cache.entries()) {
            if (entry.expiresAt && now > entry.expiresAt) {
                this.cache.delete(key);
                cleaned++;
            }
        }

        return cleaned;
    }

    private shouldEvict(newEntrySize: number): boolean {
        const currentSize = this.calculateTotalSize();
        const currentEntries = this.cache.size;

        return (
            currentSize + newEntrySize > this.config.maxSizeBytes ||
            currentEntries >= this.config.maxEntries
        );
    }

    private evictEntries(requiredSize: number): void {
        const entries = Array.from(this.cache.entries());
        
        if (this.config.evictionStrategy === 'lru') {
            // Sort by last accessed (oldest first)
            entries.sort((a, b) => a[1].lastAccessed - b[1].lastAccessed);
        } else if (this.config.evictionStrategy === 'lfu') {
            // Sort by access count (least used first)
            entries.sort((a, b) => a[1].accessCount - b[1].accessCount);
        } else if (this.config.evictionStrategy === 'fifo') {
            // Sort by insertion order (oldest first)
            entries.sort((a, b) => a[1].lastAccessed - b[1].lastAccessed);
        }

        let freedSize = 0;
        for (const [key, entry] of entries) {
            this.cache.delete(key);
            freedSize += entry.size;
            
            if (freedSize >= requiredSize) {
                break;
            }
        }
    }

    private calculateSize(value: any): number {
        if (value === null || value === undefined) {
            return 0;
        }

        if (typeof value === 'string') {
            return value.length * 2; // UTF-16 approximation
        }

        if (typeof value === 'object') {
            try {
                return JSON.stringify(value).length * 2;
            } catch {
                return 100; // Default size for objects
            }
        }

        if (typeof value === 'number') {
            return 8; // Number size
        }

        if (typeof value === 'boolean') {
            return 4; // Boolean size
        }

        return 50; // Default size
    }

    private calculateTotalSize(): number {
        let totalSize = 0;
        for (const entry of this.cache.values()) {
            totalSize += entry.size;
        }
        return totalSize;
    }

    private async countExpiredEntries(): Promise<number> {
        const now = Date.now();
        let count = 0;
        
        for (const entry of this.cache.values()) {
            if (entry.expiresAt && now > entry.expiresAt) {
                count++;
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
                console.error('Memory cache cleanup error:', error);
            }
        }, this.config.cleanupInterval);
    }

    /**
     * Cleanup method for proper resource management
     */
    destroy(): void {
        if (this.cleanupTimer) {
            clearInterval(this.cleanupTimer);
            this.cleanupTimer = null;
        }
        this.cache.clear();
    }
}

/**
 * Default memory cache configuration
 */
export const DEFAULT_MEMORY_CACHE_CONFIG: MemoryCacheConfig = {
    maxEntries: 1000,
    maxSizeBytes: 10 * 1024 * 1024, // 10MB
    defaultTTL: 5 * 60 * 1000, // 5 minutes
    cleanupInterval: 60 * 1000, // 1 minute
    enableStats: true,
    evictionStrategy: 'lru'
};

/**
 * Creates default memory cache provider
 * @returns Memory cache provider with default configuration
 */
export function createDefaultMemoryCacheProvider(): IMemoryCacheProvider {
    return createMemoryCacheProvider(DEFAULT_MEMORY_CACHE_CONFIG);
}

// Bundle information
export const MEMORY_CACHE_BUNDLE_VERSION = '1.0.0';
export const MEMORY_CACHE_BUNDLE_INFO = {
    name: 'Memory Cache Bundle',
    version: '1.0.0',
    description: 'In-memory caching services with LRU eviction and TTL support',
    features: [
        'LRU eviction strategy',
        'TTL support',
        'Size-based eviction',
        'Statistics tracking',
        'Automatic cleanup',
        'Performance monitoring'
    ]
};

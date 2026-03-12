/**
 * Caching Service Interface
 *
 * Interface for theme caching operations.
 * Provides efficient caching with TTL and metrics.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

/**
 * Cache entry interface
 */
export interface CacheEntry<T> {
    value: T;
    timestamp: Date;
    ttl?: number;
    accessCount: number;
    lastAccessed: Date;
}

/**
 * Cache metrics interface
 */
export interface CacheMetrics {
    totalEntries: number;
    hitCount: number;
    missCount: number;
    hitRate: number;
    memoryUsage: number;
    oldestEntry: Date | null;
    newestEntry: Date | null;
}

/**
 * Caching configuration
 */
export interface CacheConfig {
    defaultTtl?: number;
    maxEntries?: number;
    enableMetrics?: boolean;
    enableCompression?: boolean;
}

/**
 * Caching Service Interface
 * 
 * Provides efficient caching with TTL and performance tracking.
 */
export interface ICachingService {
    /**
     * Get value from cache
     */
    get<T>(key: string): T | undefined;
    
    /**
     * Set value in cache with optional TTL
     */
    set<T>(key: string, value: T, ttl?: number): void;
    
    /**
     * Delete value from cache
     */
    delete(key: string): boolean;
    
    /**
     * Check if key exists in cache
     */
    has(key: string): boolean;
    
    /**
     * Clear all cache entries
     */
    clear(): void;
    
    /**
     * Get cache metrics
     */
    getMetrics(): CacheMetrics;
    
    /**
     * Enable/disable caching
     */
    enableCaching(enabled: boolean): void;
    
    /**
     * Configure cache settings
     */
    configure(config: Partial<CacheConfig>): void;
    
    /**
     * Get cache entry details
     */
    getEntry<T>(key: string): CacheEntry<T> | undefined;
    
    /**
     * Clear expired entries
     */
    clearExpired(): number;
    
    /**
     * Get cache keys
     */
    getKeys(): string[];
}

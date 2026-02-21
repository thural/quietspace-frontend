/**
 * Caching Contracts
 * 
 * Defines interfaces for caching functionality across all core modules.
 * Provides abstraction for different caching strategies and implementations.
 */

/**
 * Cache statistics and performance metrics
 */
export interface CacheStats {
  /** Current number of entries in cache */
  size: number;
  /** Total number of cache hits */
  hits: number;
  /** Total number of cache misses */
  misses: number;
  /** Hit rate as decimal (0-1) */
  hitRate: number;
  /** Total number of evictions */
  evictions: number;
  /** Total number of cache requests */
  totalRequests: number;
  /** Memory usage in bytes */
  memoryUsage?: number;
  /** Average access time in milliseconds */
  averageAccessTime?: number;
}

/**
 * Cache configuration options
 */
export interface CacheConfig {
  /** Default time-to-live for cache entries in milliseconds */
  defaultTTL: number;
  /** Maximum number of entries allowed in cache */
  maxSize: number;
  /** Cleanup interval for expired entries in milliseconds */
  cleanupInterval: number;
  /** Whether to enable statistics tracking */
  enableStats: boolean;
  /** Whether to enable LRU eviction strategy */
  enableLRU: boolean;
  /** Maximum memory usage in bytes */
  maxMemoryUsage?: number;
  /** Compression settings */
  compression?: {
    enabled: boolean;
    threshold: number;
  };
}

/**
 * Cache entry with metadata
 */
export interface CacheEntry<T> {
  /** The cached data */
  data: T;
  /** Timestamp when entry was created (milliseconds since epoch) */
  timestamp: number;
  /** Time-to-live in milliseconds */
  ttl: number;
  /** Number of times this entry has been accessed */
  accessCount: number;
  /** Timestamp of last access (milliseconds since epoch) */
  lastAccessed: number;
  /** Entry size in bytes */
  size?: number;
  /** Whether entry is compressed */
  compressed?: boolean;
}

/**
 * Cache invalidation pattern
 */
export type InvalidationPattern = string | RegExp | ((key: string) => boolean);

/**
 * Main cache interface for all core modules
 */
export interface ICacher {
  /**
   * Retrieves cached data by key
   * @param key - The cache key to retrieve
   * @returns Promise resolving to cached data or null if not found/expired
   */
  get<T>(key: string): Promise<T | null>;

  /**
   * Retrieves the full cache entry including metadata
   * @param key - The cache key to retrieve
   * @returns Promise resolving to cache entry or null if not found/expired
   */
  getEntry<T>(key: string): Promise<CacheEntry<T> | null>;

  /**
   * Stores data in cache with optional TTL
   * @param key - The cache key to store under
   * @param data - The data to cache
   * @param ttl - Optional time-to-live in milliseconds (uses default if not provided)
   */
  set<T>(key: string, data: T, ttl?: number): Promise<void>;

  /**
   * Removes a specific entry from cache
   * @param key - The cache key to invalidate
   * @returns Promise resolving to true if entry was removed, false if not found
   */
  invalidate(key: string): Promise<boolean>;

  /**
   * Alias for invalidate for backward compatibility
   * @param key - The cache key to delete
   * @returns Promise resolving to true if entry was removed, false if not found
   */
  delete(key: string): Promise<boolean>;

  /**
   * Removes all cache entries matching the given pattern
   * @param pattern - String pattern, RegExp, or function to match keys against
   * @returns Promise resolving to number of entries invalidated
   */
  invalidatePattern(pattern: InvalidationPattern): Promise<number>;

  /**
   * Clears all entries from cache
   */
  clear(): Promise<void>;

  /**
   * Checks if a key exists in cache and is not expired
   * @param key - The cache key to check
   * @returns Promise resolving to true if key exists and is valid
   */
  has(key: string): Promise<boolean>;

  /**
   * Gets current cache statistics
   * @returns Current cache statistics including hit rate, size, etc.
   */
  getStats(): CacheStats;

  /**
   * Gets current cache configuration
   * @returns Current cache configuration settings
   */
  getConfig(): CacheConfig;

  /**
   * Updates cache configuration with new settings
   * @param newConfig - Partial configuration to merge with current config
   */
  updateConfig(newConfig: Partial<CacheConfig>): Promise<void>;

  /**
   * Disposes of cache provider and cleans up resources
   */
  dispose(): Promise<void>;

  /**
   * Registers event handlers for cache operations
   * @param events - Event handlers for various cache operations
   */
  on(events: CacheEvents): void;

  /**
   * Warms up cache with predefined data
   * @param entries - Array of key-value pairs to pre-populate cache
   */
  warmUp<T>(entries: Array<{ key: string; data: T; ttl?: number }>): Promise<void>;
}

/**
 * Cache invalidation interface
 */
export interface ICacheInvalidator {
  /**
   * Invalidates a specific cache key
   * @param key - The cache key to invalidate
   */
  invalidate(key: string): Promise<void>;

  /**
   * Invalidates cache entries matching pattern
   * @param pattern - Pattern to match keys against
   * @returns Promise resolving to number of entries invalidated
   */
  invalidatePattern(pattern: InvalidationPattern): Promise<number>;

  /**
   * Registers callback for invalidation events
   * @param callback - Function called when keys are invalidated
   */
  onInvalidation(callback: (keys: string[]) => void): void;

  /**
   * Gets invalidation statistics
   * @returns Statistics about invalidation operations
   */
  getInvalidationStats(): InvalidationStats;
}

/**
 * Cache event handlers
 */
export interface CacheEvents {
  /** Called when cache entry is successfully retrieved */
  onHit?: (key: string, data: unknown) => void;
  /** Called when cache entry is not found or expired */
  onMiss?: (key: string) => void;
  /** Called when cache entry is evicted */
  onEvict?: (key: string, data: unknown) => void;
  /** Called when an error occurs during cache operation */
  onError?: (error: Error, operation: string, key?: string) => void;
  /** Called when cache is cleared */
  onClear?: () => void;
  /** Called when cache configuration is updated */
  onConfigUpdate?: (newConfig: Partial<CacheConfig>) => void;
}

/**
 * Invalidation statistics
 */
export interface InvalidationStats {
  /** Total number of invalidations */
  totalInvalidations: number;
  /** Number of pattern-based invalidations */
  patternInvalidations: number;
  /** Number of key-based invalidations */
  keyInvalidations: number;
  /** Last invalidation timestamp */
  lastInvalidation?: number;
  /** Most frequently invalidated patterns */
  topPatterns: Array<{ pattern: string; count: number }>;
}

/**
 * Cache factory interface
 */
export interface ICacheFactory {
  /**
   * Creates a cache instance with given configuration
   * @param config - Cache configuration
   * @returns Cache instance
   */
  create(config?: Partial<CacheConfig>): ICacher;

  /**
   * Creates a cache instance for a specific feature
   * @param featureName - Name of the feature
   * @param config - Optional feature-specific configuration
   * @returns Cache instance
   */
  createForFeature(featureName: string, config?: Partial<CacheConfig>): ICacher;

  /**
   * Gets default cache configuration
   * @returns Default configuration
   */
  getDefaultConfig(): CacheConfig;
}

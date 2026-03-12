/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Cache Manager Interface
 *
 * Single responsibility: Cache operations and management
 */


export interface ICacheManager {
  /**
   * Get cached data
   */
  get<T>(key: string): Promise<T | undefined>;

  /**
   * Set cached data with TTL
   */
  set<T>(key: string, data: T, ttl?: number): Promise<void>;

  /**
   * Invalidate cache entry
   */
  invalidate(key: string): Promise<void>;

  /**
   * Get cache entry with metadata
   */
  getEntry(key: string): Promise<{ data: any; timestamp: number; ttl?: number } | undefined>;

  /**
   * Check if data is stale
   */
  isStale(key: string, staleTime: number): Promise<boolean>;

  /**
   * Get cache statistics
   */
  getStats(): Promise<any>;

  /**
   * Generate cache key from parameters
   */
  generateKey(base: string, params?: Record<string, any>): string;
}

/**
 * @typedef {Object} CacheService
 * @property {function(string): any} get - Get cached value
 * @property {function(string, any, number=): void} set - Set cached value with optional TTL
 * @property {function(string): void} invalidate - Invalidate a specific cache key
 * @property {function(string): void} invalidatePattern - Invalidate cache keys matching pattern
 * @property {function(): void} clear - Clear all cache
 * @property {function(string, function): function} subscribe - Subscribe to cache changes
 * @property {function(Array): any} getQueryData - Get query data by key
 * @property {function(Array, *, object=): void} setQueryData - Set query data by key
 * @property {function(Array): void} removeQueryData - Remove query data by key
 * @property {function(Array): void} invalidateQueries - Invalidate queries by prefix
 * @property {function(): void} clearQueryCache - Clear entire query cache
 * @property {function(): CacheService} createMock - Create mock CacheService
 */

/**
 * Custom error for cache operations.
 * @property {string} key - The cache key
 * @property {string} message - Error message
 */
export class CacheError extends Error {
    constructor(key, message) {
        super(message || 'Cache operation failed');
        this.name = 'CacheError';
        this.key = key;
    }
}
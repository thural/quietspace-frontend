import { CacheError } from './types.js';
import { createMockCacheService } from './mock.js';
import {
  getQueryData,
  setQueryData,
  removeQueryData,
  invalidateQueries,
  getCacheSize,
  configureQueryCache,
  getQueryCacheConfig,
  clearQueryCache,
  createQueryClient,
} from './query-cache.js';

export {
  getQueryData,
  setQueryData,
  removeQueryData,
  invalidateQueries,
  getCacheSize,
  configureQueryCache,
  getQueryCacheConfig,
  clearQueryCache,
  createQueryClient,
};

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

const cacheStore = new Map();

/**
 * Get a cached value.
 * @param {string} key - The cache key
 * @returns {any} The cached value or undefined
 */
export function get(key) {
  if (!cacheStore.has(key)) return undefined;
  return cacheStore.get(key);
}

/**
 * Set a cached value with optional TTL.
 * @param {string} key - The cache key
 * @param {*} value - The value to cache
 * @param {number} [ttl] - Time to live in milliseconds
 */
export function set(key, value, ttl) {
  cacheStore.set(key, value);
  // TTL handling would be implemented in a full version
  if (ttl) {
    setTimeout(() => {
      cacheStore.delete(key);
    }, ttl);
  }
}

/**
 * Invalidate a specific cache key.
 * @param {string} key - The cache key to invalidate
 */
export function invalidate(key) {
  cacheStore.delete(key);
}

/**
 * Invalidate cache keys matching a pattern.
 * @param {string} pattern - The pattern to match (supports wildcards)
 */
export function invalidatePattern(pattern) {
  const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
  for (const key of cacheStore.keys()) {
    if (regex.test(key)) {
      cacheStore.delete(key);
    }
  }
}

/**
 * Clear all cache.
 */
export function clear() {
  cacheStore.clear();
}

/**
 * Subscribe to cache changes.
 * @param {function} callback - Callback to invoke on cache changes
 * @returns {function} Unsubscribe function
 */
export function subscribe(callback) {
  // Placeholder - actual implementation would set up change observers
  return () => {}; // Return unsubscribe function
}

/**
 * Main CacheService facade export.
 * @type {CacheService}
 */
export const CacheService = {
  get,
  set,
  invalidate,
  invalidatePattern,
  clear,
  subscribe,
  getQueryData,
  setQueryData,
  removeQueryData,
  invalidateQueries,
  clearQueryCache,
  createMock: createMockCacheService,
};

export default CacheService;

/**
 * Register CacheService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerCacheService(registry) {
  registry.register('cache', CacheService);
}
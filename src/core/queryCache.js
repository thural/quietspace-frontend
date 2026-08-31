/**
 * In-memory query cache with TTL, GC, and max-size LRU eviction.
 * Drop-in replacement for React Query's QueryClient.
 */

const cache = new Map();
let gcInterval = null;

const DEFAULT_TTL = 5 * 60 * 1000;       // 5 minutes
const DEFAULT_MAX_SIZE = 500;
const GC_SWEEP_INTERVAL = 60 * 1000;     // 60 seconds

let config = {
    defaultTTL: DEFAULT_TTL,
    maxSize: DEFAULT_MAX_SIZE,
    gcSweepInterval: GC_SWEEP_INTERVAL,
};

/**
 * Generates a stable string key from a query key array.
 * @param {Array} queryKey
 * @returns {string}
 */
function stableStringify(queryKey) {
    return JSON.stringify(queryKey, (_, value) => {
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            return Object.keys(value).sort().reduce((sorted, key) => {
                sorted[key] = value[key];
                return sorted;
            }, {});
        }
        return value;
    });
}

/**
 * Internal entry shape: { value, expiresAt, accessCount, lastAccess }
 */
function makeEntry(value, ttl) {
    return {
        value,
        expiresAt: ttl ? Date.now() + ttl : Infinity,
        accessCount: 0,
        lastAccess: Date.now()
    };
}

/**
 * Evict least-recently-used entries until cache is under maxSize.
 */
function evictLRU() {
    if (cache.size <= config.maxSize) return;

    // Sort by lastAccess ascending (oldest first)
    const entries = [...cache.entries()]
        .sort((a, b) => a[1].lastAccess - b[1].lastAccess);

    const toRemove = cache.size - config.maxSize;
    for (let i = 0; i < toRemove; i++) {
        cache.delete(entries[i][0]);
    }
}

/**
 * Sweep expired entries from cache.
 */
function sweepExpired() {
    const now = Date.now();
    for (const [key, entry] of cache) {
        if (entry.expiresAt !== Infinity && entry.expiresAt <= now) {
            cache.delete(key);
        }
    }
}

/**
 * Start periodic GC sweep. Idempotent — safe to call multiple times.
 */
function startGC() {
    if (gcInterval) return;
    gcInterval = setInterval(sweepExpired, config.gcSweepInterval);
}

/**
 * Stop periodic GC sweep.
 */
function stopGC() {
    if (gcInterval) {
        clearInterval(gcInterval);
        gcInterval = null;
    }
}

/**
 * Gets data from the cache by query key.
 * @param {Array} queryKey
 * @returns {*} The cached data or undefined
 */
export function getQueryData(queryKey) {
    const key = stableStringify(queryKey);
    const entry = cache.get(key);
    if (!entry) return undefined;

    // Check TTL expiry
    if (entry.expiresAt !== Infinity && entry.expiresAt <= Date.now()) {
        cache.delete(key);
        return undefined;
    }

    entry.accessCount++;
    entry.lastAccess = Date.now();
    return entry.value;
}

/**
 * Sets data in the cache by query key.
 * @param {Array} queryKey
 * @param {*} data
 * @param {{ ttl?: number }} [options] - TTL in ms. 0/undefined = default 5 min. Infinity = no expiry.
 */
export function setQueryData(queryKey, data, { ttl = config.defaultTTL } = {}) {
    const key = stableStringify(queryKey);
    cache.set(key, makeEntry(data, ttl));
    evictLRU();
    startGC();
}

/**
 * Removes data from the cache by query key.
 * @param {Array} queryKey
 */
export function removeQueryData(queryKey) {
    const key = stableStringify(queryKey);
    cache.delete(key);
}

/**
 * Invalidates (removes) all cache entries whose keys start with the given prefix.
 * @param {Array} queryKeyPrefix
 */
export function invalidateQueries(queryKeyPrefix) {
    const prefix = stableStringify(queryKeyPrefix);
    for (const key of cache.keys()) {
        if (key.startsWith(prefix.slice(0, -1))) {
            cache.delete(key);
        }
    }
}

/**
 * Returns the number of entries in the cache.
 * @returns {number}
 */
export function getCacheSize() {
    return cache.size;
}

/**
 * Configure query cache settings.
 * @param {{ defaultTTL?: number, maxSize?: number, gcSweepInterval?: number }} options
 */
export function configureQueryCache(options = {}) {
    config = {
        ...config,
        ...options,
    };
}

/**
 * Returns the current cache configuration (read-only snapshot).
 * @returns {object}
 */
export function getQueryCacheConfig() {
    return { ...config };
}

/**
 * Clears the entire cache.
 */
export function clearQueryCache() {
    cache.clear();
}

/**
 * Returns a simple query client interface compatible with the existing cache API.
 * @returns {object}
 */
export function createQueryClient() {
    return {
        getQueryData,
        setQueryData,
        removeQueryData,
        invalidateQueries,
        clearQueryCache,
        getCacheSize,
        configureQueryCache,
        getQueryCacheConfig,
    };
}

export default createQueryClient;

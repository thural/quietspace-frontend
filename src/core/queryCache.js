/**
 * Simple in-memory query cache to replace React Query's QueryClient.
 * Stores data by query key and supports basic CRUD operations.
 */

const cache = new Map();

/**
 * Generates a stable string key from a query key array.
 * @param {Array} queryKey - The query key
 * @returns {string} The stringified key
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
 * Gets data from the cache by query key.
 * @param {Array} queryKey - The query key
 * @returns {*} The cached data or undefined
 */
export function getQueryData(queryKey) {
    const key = stableStringify(queryKey);
    return cache.get(key);
}

/**
 * Sets data in the cache by query key.
 * @param {Array} queryKey - The query key
 * @param {*} data - The data to cache
 */
export function setQueryData(queryKey, data) {
    const key = stableStringify(queryKey);
    cache.set(key, data);
}

/**
 * Removes data from the cache by query key.
 * @param {Array} queryKey - The query key
 */
export function removeQueryData(queryKey) {
    const key = stableStringify(queryKey);
    cache.delete(key);
}

/**
 * Invalidates (removes) all cache entries whose keys start with the given prefix.
 * @param {Array} queryKeyPrefix - The prefix to match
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
 * Clears the entire cache.
 */
export function clearQueryCache() {
    cache.clear();
}

/**
 * Returns a simple query client interface compatible with the existing cache API.
 * @returns {object} Query client with getQueryData, setQueryData, removeQueryData
 */
export function createQueryClient() {
    return {
        getQueryData,
        setQueryData,
        removeQueryData,
        invalidateQueries,
        clearQueryCache
    };
}

export default createQueryClient;

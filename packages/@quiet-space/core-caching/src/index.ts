/**
 * Cache Module Index - Black Box Pattern
 *
 * Core exports only public interfaces and factory functions.
 * Internal implementation details are completely hidden.
 * 
 * Bundle exports:
 * - Full module: Import everything (legacy compatibility)
 * - memory: In-memory caching only (~1.2kB)
 * - persistent: Persistent caching only (~1.1kB)
 * - distributed: Distributed caching only (~0.5kB)
 */

// Re-export individual bundles for selective imports
export * from './memory';
export * from './persistent';
export * from './distributed';

// Public interfaces - Clean API for consumers
export type {
    ICacheProvider,
    ICacheServiceManager,
    CacheEntry,
    CacheConfig,
    CacheStats,
    CacheEvents,
    CacheServiceConfig
} from './types/interfaces';

// Factory functions - Clean service creation
export {
    createCacheProvider,
    createCacheServiceManager,
    createCacheProviderFromDI,
    createCacheServiceManagerFromDI,
    createDefaultCacheProvider,
    createDefaultCacheServiceManager,
    DEFAULT_CACHE_CONFIG
} from './factory';

// Constants - Public configuration values
export {
    DEFAULT_TTL,
    CACHE_SIZE_LIMITS,
    CLEANUP_INTERVALS,
    CACHE_KEY_PREFIXES,
    CACHE_ERROR_CODES,
    CACHE_EVENTS,
    FEATURE_CACHE_CONFIGS
} from './types/constants';

// Module information
export const CACHE_VERSION = '1.0.0';
export const CACHE_INFO = {
    name: 'Core Cache Module',
    version: '1.0.0',
    description: 'Enterprise caching services with multiple storage backends',
    features: [
        'In-memory caching',
        'Persistent storage',
        'Distributed clustering',
        'Bundle splitting for optimized loading',
        'Multiple eviction strategies',
        'TTL support',
        'Statistics tracking',
        'Automatic cleanup'
    ],
    bundles: [
        {
            name: 'memory',
            description: 'In-memory caching with LRU eviction',
            size: '~1.2kB',
            import: '@quiet-space/core-caching/memory'
        },
        {
            name: 'persistent',
            description: 'Persistent caching with storage backends',
            size: '~1.1kB',
            import: '@quiet-space/core-caching/persistent'
        },
        {
            name: 'distributed',
            description: 'Distributed caching with cluster support',
            size: '~0.5kB',
            import: '@quiet-space/core-caching/distributed'
        }
    ]
};

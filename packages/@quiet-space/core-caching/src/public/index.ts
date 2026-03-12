/**
 * Caching Module Public API
 *
 * Clean public interface for caching system following Black Box pattern.
 * Only essential exports are exposed - internal implementation hidden.
 */

// Public types and interfaces
export * from './types/interfaces';

// Public factory functions - Clean API for service creation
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
  version: CACHE_VERSION,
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
  ]
};

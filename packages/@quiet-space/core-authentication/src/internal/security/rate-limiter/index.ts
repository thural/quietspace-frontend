/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - Rate Limiter Bundle
 *
 * Provides rate limiting functionality for authentication:
 * - Sliding window rate limiting
 * - Multiple rate limit strategies
 * - In-memory and distributed storage
 * - Suspicious activity detection
 */

// Rate limiter implementation
export {
    AuthRateLimiter,
    RateLimiter
} from '../AuthRateLimiting';

// Rate limiter types and interfaces
export type {
    IRateLimitStorage,
    IRateLimitEntry,
    IRateLimitConfig,
    IRateLimitResult
} from '../AuthRateLimiting';

// In-memory storage implementation
export {
    InMemoryRateLimitStorage
} from '../AuthRateLimiting';

// Default rate limit configurations
export {
    DefaultRateLimitConfigs
} from '../AuthRateLimiting';

// Module information
export const AUTH_RATE_LIMITER_VERSION = '1.0.0';

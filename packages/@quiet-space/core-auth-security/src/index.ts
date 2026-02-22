/**
 * Core Authentication Security Module
 *
 * Provides authentication security features including rate limiting and monitoring.
 * This module can be loaded on-demand when security features are needed.
 */

// Rate limiting services
export {
    AuthRateLimiter,
    RateLimiter,
    InMemoryRateLimitStorage,
    DefaultRateLimitConfigs
} from '@quiet-space/core-authentication/rate-limiter';

// Rate limiting types
export type {
    IRateLimitConfig,
    IRateLimitEntry,
    IRateLimitResult,
    IRateLimitStorage
} from '@quiet-space/core-authentication/rate-limiter';

// Module information
export const AUTH_SECURITY_VERSION = '1.0.0';
export const AUTH_SECURITY_INFO = {
    name: 'Core Authentication Security Module',
    version: '1.0.0',
    description: 'Authentication security features including rate limiting and monitoring',
    features: [
        'Rate limiting',
        'Security monitoring',
        'In-memory storage',
        'Default configurations',
        'Enterprise security patterns'
    ]
};

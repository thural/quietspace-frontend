/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Authentication Security Module Index
 *
 * Exports all security-related authentication components with clean public API.
 * Follows Black Box pattern by exposing only interfaces and factory functions.
 */

// Main security services
export { AuthRateLimiter } from './AuthRateLimiting';
export { EnterpriseSecurityService } from './EnterpriseSecurityService';

// Rate limiting specific exports
export * from './rate-limiter';

// Security types and interfaces - only export what actually exists
export type {
    IRateLimitConfig,
    IRateLimitEntry,
    IRateLimitResult,
    IRateLimitStorage
} from './AuthRateLimiting';

export type {
    EnterpriseSecurityService as IEnterpriseSecurityService
} from './EnterpriseSecurityService';

// Security utilities and constants - only export what actually exists
export {
    RateLimiter,
    InMemoryRateLimitStorage,
    DefaultRateLimitConfigs
} from './AuthRateLimiting';

// Module information
export const SECURITY_MODULE_INFO = {
    name: 'Authentication Security Module',
    version: '1.0.0',
    description: 'SOLID-compliant security services for authentication',
    architecture: 'Security-first with comprehensive audit trails',
    features: [
        'Rate limiting',
        'Enterprise security policies',
        'Security auditing',
        'Threat detection',
        'Access control',
        'Security metrics',
        'Comprehensive logging'
    ]
};

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - Security Features Bundle
 *
 * Provides security functionality including:
 * - Rate limiting
 * - Security monitoring
 * - Threat detection
 * - Security policies
 */

// Security services
export {
    EnterpriseSecurityService
} from '../../security/EnterpriseSecurityService';

export {
    AuthRateLimiter
} from '../../security/AuthRateLimiting';

// Module information
export const AUTH_SECURITY_VERSION = '1.0.0';

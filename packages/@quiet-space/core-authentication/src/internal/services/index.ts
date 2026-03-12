/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Authentication Services Module Index
 *
 * Exports all authentication service implementations with clean public API.
 * Follows Black Box pattern by exposing only interfaces and factory functions.
 */

// Main service implementations
export { AdvancedTokenRotationManager } from './AdvancedTokenRotationManager';
export { FeatureAuthService } from './FeatureAuthService';
export { MFAService } from './MFAService';
export { SessionTimeoutManager } from './SessionTimeoutManager';
export {
    EnterpriseTokenRefreshManager,
    createTokenRefreshManager,
    createAdvancedTokenRefreshManager,
    legacyTokenRefreshUtils
} from './TokenRefreshManager';

// Service types and interfaces - only export what actually exists
export type {
    TokenRefreshOptions,
    TokenRefreshMetrics
} from './TokenRefreshManager';

// Module information
export const SERVICES_MODULE_INFO = {
    name: 'Authentication Services Module',
    version: '1.0.0',
    description: 'SOLID-compliant authentication services with enterprise patterns',
    architecture: 'Service-oriented with dependency injection',
    features: [
        'Token rotation management',
        'Feature-based authentication',
        'MFA service orchestration',
        'Session timeout management',
        'Token refresh management',
        'Enterprise service patterns',
        'Comprehensive error handling'
    ]
};

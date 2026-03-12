/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - Basic Features Bundle
 *
 * Provides essential authentication functionality including:
 * - Basic authentication services
 * - Token management
 * - Session management
 * - User authentication workflows
 */

// Core authentication factory
export {
    AuthModuleFactory
} from '../../AuthModule';

// Basic utility functions
export {
    validateAuthConfig,
    sanitizeAuthData,
    extractAuthError,
    formatAuthResult,
    isAuthResult,
    isAuthError,
    isAuthToken,
    isAuthSession,
    isTokenExpired,
    isSessionExpired,
    getTokenTimeToExpiry,
    getSessionTimeToExpiry,
    formatToken,
    createMockAuthResult,
    createMockAuthUser,
    createMockAuthToken,
    createMockAuthSession
} from '../../utils';

// Core constants and enums
export {
    AuthProviderType,
    AuthEventType,
    AuthErrorType,
    AuthStatus,
    DEFAULT_AUTH_CONFIG,
    AUTH_CONSTANTS,
    AuthLogLevel
} from '../../constants';

// Basic workflow functions
export {
    performAuthWithToken,
    performValidateAndRefresh,
    getServiceHealthStatus
} from '../../utils/authWorkflows';

// Module information
export const AUTH_BASIC_VERSION = '1.0.0';

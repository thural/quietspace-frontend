/**
 * Core Authentication Basic Module
 *
 * Provides essential authentication interfaces and factory functions.
 * This is the minimal authentication module that should be imported initially.
 */

// Core authentication factory
export { AuthModuleFactory } from '@quiet-space/core-authentication';

// Essential types
export type {
    IAuthRepository,
    IAuthValidator,
    IAuthLogger,
    IAuthConfig,
    AuthResult,
    AuthUser,
    AuthCredentials,
    AuthToken,
    AuthSession,
    AuthEvent
} from '@quiet-space/core-authentication';

// Core utilities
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
    formatToken
} from '@quiet-space/core-authentication';

// Constants
export {
    AuthProviderType,
    AuthEventType,
    AuthErrorType,
    AuthStatus,
    DEFAULT_AUTH_CONFIG,
    AUTH_CONSTANTS,
    AuthLogLevel
} from '@quiet-space/core-authentication';

// Module information
export const AUTH_BASIC_VERSION = '1.0.0';
export const AUTH_BASIC_INFO = {
    name: 'Core Authentication Basic Module',
    version: '1.0.0',
    description: 'Essential authentication interfaces and utilities',
    features: [
        'Core authentication interfaces',
        'Basic validation utilities',
        'Essential type definitions',
        'Configuration management'
    ]
};

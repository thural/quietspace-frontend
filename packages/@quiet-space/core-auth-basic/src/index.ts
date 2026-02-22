/**
 * Core Authentication Basic Module
 *
 * Provides essential authentication interfaces and factory functions.
 * This is the minimal authentication module that should be imported initially.
 */

// Core authentication factory
export { AuthModuleFactory } from '@quiet-space/core-authentication/essentials';

// Essential types
export type {
    AuthCredentials,
    AuthResult,
    AuthUser,
    AuthToken,
    AuthSession,
    AuthEvent
} from '@quiet-space/core-authentication/essentials';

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
    formatToken,
    createMockAuthResult,
    createMockAuthSession,
    createMockAuthToken,
    createMockAuthUser
} from '@quiet-space/core-authentication/essentials';

// Constants
export {
    AuthProviderType,
    AuthEventType,
    AuthErrorType,
    AuthStatus,
    DEFAULT_AUTH_CONFIG,
    AUTH_CONSTANTS,
    AuthLogLevel
} from '@quiet-space/core-authentication/essentials';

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

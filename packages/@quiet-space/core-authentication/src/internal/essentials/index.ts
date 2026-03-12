/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - Essentials Bundle
 *
 * Provides essential authentication functionality without providers:
 * - AuthModuleFactory for creating auth services
 * - Basic validation utilities
 * - Core constants and types
 * - Essential helper functions
 */

// Core authentication factory
export {
    AuthModuleFactory
} from '../AuthModule';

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
} from '../utils';

// Environment utilities
export {
    isBrowser,
    getBrowserOrigin,
    getBrowserHref,
    safeRedirect,
    safeWindowOpen
} from '../utils/environment';

// Core constants and enums
export {
    AuthProviderType,
    AuthEventType,
    AuthErrorType,
    AuthStatus,
    DEFAULT_AUTH_CONFIG,
    AUTH_CONSTANTS,
    AuthLogLevel
} from '../constants';

// Essential types
export type {
    AuthCredentials,
    AuthResult,
    AuthSession,
    AuthToken,
    AuthUser,
    AuthEvent
} from '../types/auth.domain.types';

// Essential interfaces
export type {
    IAuthRepository
} from '../interfaces/authInterfaces';

// Module information
export const AUTH_ESSENTIALS_VERSION = '1.0.0';

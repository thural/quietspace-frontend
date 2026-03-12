/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Authentication Domain Constants
 *
 * Domain enums, types, and basic constants for the authentication system.
 */

import { AuthProviderType, AuthEventType, AuthErrorType, AuthStatus } from '../types/auth.domain.types';

// Re-export enums for convenience
export { AuthProviderType, AuthEventType, AuthErrorType, AuthStatus };

// Authentication constants
export const AUTH_CONSTANTS = {
    // Token constants
    TOKEN_PREFIX: 'Bearer ',
    TOKEN_HEADER: 'Authorization',
    REFRESH_TOKEN_HEADER: 'X-Refresh-Token',

    // Session constants
    SESSION_COOKIE_NAME: 'auth_session',
    SESSION_STORAGE_KEY: 'auth_session',
    REMEMBER_ME_COOKIE_NAME: 'auth_remember',

    // Local storage keys
    ACCESS_TOKEN_KEY: 'auth_access_token',
    REFRESH_TOKEN_KEY: 'auth_refresh_token',
    USER_KEY: 'auth_user',
    SESSION_KEY: 'auth_session',

    // Event constants
    LOGIN_EVENT: 'auth:login',
    LOGOUT_EVENT: 'auth:logout',
    TOKEN_REFRESH_EVENT: 'auth:token_refresh',
    SESSION_EXPIRED_EVENT: 'auth:session_expired',

    // Provider types
    PROVIDER_TYPES: {
        LOCAL: 'local',
        JWT: 'jwt',
        OAUTH: 'oauth',
        SAML: 'saml',
        LDAP: 'ldap',
        SESSION: 'session'
    },

    // Authentication flows
    AUTH_FLOWS: {
        PASSWORD: 'password',
        MAGIC_LINK: 'magic_link',
        SOCIAL: 'social',
        SSO: 'sso',
        BIOMETRIC: 'biometric'
    },

    // Security levels
    SECURITY_LEVELS: {
        LOW: 'low',
        MEDIUM: 'medium',
        HIGH: 'high',
        CRITICAL: 'critical'
    }
};

// Authentication states
export const AUTH_STATES = {
    INITIAL: 'initial',
    LOADING: 'loading',
    AUTHENTICATED: 'authenticated',
    UNAUTHENTICATED: 'unauthenticated',
    ERROR: 'error',
    LOCKED: 'locked',
    PENDING_VERIFICATION: 'pending_verification'
};

// Session states
export const SESSION_STATES = {
    ACTIVE: 'active',
    EXPIRED: 'expired',
    INVALIDATED: 'invalidated',
    REVOKED: 'revoked'
};

// Token types
export const TOKEN_TYPES = {
    ACCESS: 'access',
    REFRESH: 'refresh',
    RESET: 'reset',
    VERIFICATION: 'verification',
    MAGIC_LINK: 'magic_link'
};

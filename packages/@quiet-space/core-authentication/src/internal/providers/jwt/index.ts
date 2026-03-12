/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - JWT Provider Bundle
 *
 * Provides JWT authentication provider functionality:
 * - JWT token validation and generation
 * - JWT authentication implementation
 * - JWT-specific configuration
 */

// JWT provider implementation
export {
    JwtAuthProvider
} from '../JwtAuthProvider';

// JWT types and interfaces
export type {
    AuthCredentials,
    AuthResult,
    AuthSession
} from '../../types/auth.domain.types';

// Base authenticator for JWT
export {
    BaseAuthenticator
} from '../BaseAuthenticator';

// Provider utilities
export {
    createMockUser,
    createMockToken,
    createMockSession,
    createSuccessResult,
    createFailureResult,
    isValidEmail,
    validatePasswordStrength,
    sanitizeInput,
    generateSessionId,
    isTokenExpired,
    getTokenTimeToExpiry,
    formatErrorForLogging,
    delay
} from '../ProviderUtils';

// Module information
export const AUTH_JWT_PROVIDER_VERSION = '1.0.0';

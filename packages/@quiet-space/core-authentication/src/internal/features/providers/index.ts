/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Core Authentication - Providers Features Bundle
 *
 * Provides authentication provider functionality including:
 * - JWT authentication
 * - OAuth providers (Google, GitHub, etc.)
 * - LDAP authentication
 * - SAML authentication
 * - Session management
 */

// Provider services
export {
    JwtAuthProvider
} from '../../providers/JwtAuthProvider';

export type {
    OAuthProvider
} from '../../providers/OAuthProvider';

export type {
    LDAPProvider
} from '../../providers/LDAPProvider';

export type {
    SAMLProvider
} from '../../providers/SAMLProvider';

export {
    SessionAuthProvider
} from '../../providers/SessionProvider';

// Provider utilities
export {
    BaseAuthenticator
} from '../../providers/BaseAuthenticator';

// Provider types and interfaces
export type {
    AuthCredentials,
    AuthResult,
    AuthSession
} from '../../types/auth.domain.types';

// Module information
export const AUTH_PROVIDERS_VERSION = '1.0.0';

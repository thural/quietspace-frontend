/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Authentication Providers Module Index
 *
 * Exports all authentication provider implementations with clean public API.
 * Follows Black Box pattern by exposing only interfaces and factory functions.
 */

// Main provider implementations
export { BaseAuthenticator } from './BaseAuthenticator';
export type { BaseAuthenticator as IAuthenticator } from './BaseAuthenticator';
export type { JwtAuthProvider } from './JwtAuthProvider';
export type { LDAPProvider } from './LDAPProvider';
export type { OAuthProvider } from './OAuthProvider';
export type { SAMLProvider } from './SAMLProvider';
export type { SessionAuthProvider as ISessionProvider } from './SessionProvider';

// Provider utilities - will be created if needed
// export { ProviderUtils } from './ProviderUtils';

// JWT specific exports
export * from './jwt';

// Module information
export const PROVIDERS_MODULE_INFO = {
    name: 'Authentication Providers Module',
    version: '1.0.0',
    description: 'SOLID-compliant authentication providers with enterprise patterns',
    architecture: 'Interface segregation with dependency injection',
    features: [
        'JWT authentication',
        'LDAP integration',
        'OAuth/OIDC support',
        'SAML authentication',
        'Session management',
        'Provider abstraction',
        'Enterprise security patterns'
    ]
};

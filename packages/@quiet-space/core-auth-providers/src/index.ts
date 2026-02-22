/**
 * Core Authentication Providers Module
 *
 * Provides enterprise authentication providers (OAuth, SAML, LDAP, JWT, Session).
 * This module can be loaded on-demand when specific provider functionality is needed.
 * 
 * Bundle exports:
 * - Full module: Import everything (legacy compatibility)
 * - oauth: OAuth providers only (~1.2kB)
 * - social: Social providers only (~0.6kB)
 * - enterprise: Enterprise providers only (~0.3kB)
 */

// Re-export individual bundles for selective imports
export * from './oauth';
export * from './social';
export * from './enterprise';

// Module information
export const AUTH_PROVIDERS_VERSION = '1.0.0';
export const AUTH_PROVIDERS_INFO = {
    name: 'Core Authentication Providers Module',
    version: '1.0.0',
    description: 'Enterprise authentication providers (OAuth, SAML, LDAP, JWT, Session)',
    features: [
        'Provider management',
        'Enterprise authentication patterns',
        'Provider utilities',
        'Dynamic provider loading',
        'Bundle splitting for optimized loading'
    ],
    bundles: [
        {
            name: 'oauth',
            description: 'OAuth authentication providers',
            size: '~1.2kB',
            import: '@quiet-space/core-auth-providers/oauth'
        },
        {
            name: 'social',
            description: 'Social media authentication providers',
            size: '~0.6kB',
            import: '@quiet-space/core-auth-providers/social'
        },
        {
            name: 'enterprise',
            description: 'Enterprise authentication providers',
            size: '~0.3kB',
            import: '@quiet-space/core-auth-providers/enterprise'
        }
    ]
};

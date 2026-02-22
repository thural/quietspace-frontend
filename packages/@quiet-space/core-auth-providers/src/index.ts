/**
 * Core Authentication Providers Module
 *
 * Provides enterprise authentication providers (OAuth, SAML, LDAP, JWT, Session).
 * This module can be loaded on-demand when specific provider functionality is needed.
 */

// Enterprise provider management
export {
    ProviderManager
} from '@quiet-space/core-authentication';

// Provider types
export type {
    IProviderManager
} from '@quiet-space/core-authentication';

// Provider utilities
export {
    performManageProviders
} from '@quiet-space/core-authentication';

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
        'Dynamic provider loading'
    ]
};

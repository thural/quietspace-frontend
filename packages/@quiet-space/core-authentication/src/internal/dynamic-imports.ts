/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Dynamic Import Utilities for Core Authentication
 *
 * Provides lazy loading functions for authentication modules.
 * Enables on-demand loading of authentication features.
 */

// Dynamic import functions for lazy loading
export const loadAuthBasic = () => import('@quiet-space/core-auth-basic');
export const loadAuthMFA = () => import('@quiet-space/core-auth-mfa');
export const loadAuthProviders = () => import('@quiet-space/core-auth-providers');
export const loadAuthSecurity = () => import('@quiet-space/core-auth-security');

// Combined dynamic import for full authentication
export const loadFullAuthentication = async () => {
  const [authBasic, authMFA, authProviders, authSecurity] = await Promise.all([
    loadAuthBasic(),
    loadAuthMFA(),
    loadAuthProviders(),
    loadAuthSecurity()
  ]);

  return {
    authBasic,
    authMFA,
    authProviders,
    authSecurity
  };
};

// Preload function for critical authentication
export const preloadAuthBasic = () => loadAuthBasic();

// Type definitions for dynamic imports
export type AuthBasicModule = typeof import('@quiet-space/core-auth-basic');
export type AuthMFAModule = typeof import('@quiet-space/core-auth-mfa');
export type AuthProvidersModule = typeof import('@quiet-space/core-auth-providers');
export type AuthSecurityModule = typeof import('@quiet-space/core-auth-security');

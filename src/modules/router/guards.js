import { emit, EVENT } from '@/core/EventBus.js';
import { ServiceRegistry } from '@/core/ServiceRegistry.js';

/**
 * Navigation guards for route protection and side effects.
 */

/**
 * Register a navigation guard.
 * Guards can redirect, block, or modify navigation.
 * @param {function} guard - Guard function (ctx, next) => void
 */
export function addNavigationGuard(guard) {
  // Placeholder - actual implementation would integrate with router middleware
  console.warn('[Router] Navigation guards not fully implemented');
}

/**
 * Remove a navigation guard.
 * @param {function} guard - The guard function to remove
 */
export function removeNavigationGuard(guard) {
  // Placeholder
  console.warn('[Router] Navigation guards not fully implemented');
}

/**
 * Check if a path requires authentication.
 * @param {string} path - The path to check
 * @returns {boolean} True if auth is required
 */
export function requiresAuth(path) {
  const publicPaths = ['/signin', '/signup', '/activate', '/'];
  return !publicPaths.includes(path);
}

/**
 * Check if a path requires email verification.
 * @param {string} path - The path to check
 * @returns {boolean} True if email verification is required
 */
export function requiresEmailVerification(path) {
  const exemptPaths = ['/signin', '/signup', '/activate', '/forgot-password', '/reset-password', '/'];
  return !exemptPaths.includes(path);
}

/**
 * Creates an authentication guard for router middleware.
 * @param {ServiceRegistry} registry - The service registry
 * @returns {Function} Guard function for router middleware
 */
export function createAuthGuard(registry) {
  return async (ctx, next) => {
    const accessControl = registry.get('accessControl');
    const store = registry.get('store');
    
    if (requiresAuth(ctx.pathname) && !accessControl.hasRole('user')) {
      ctx.redirect('/signin');
      return;
    }

    // Check email verification for authenticated users
    if (accessControl.hasRole('user') && requiresEmailVerification(ctx.pathname)) {
      const user = store?.getSignedUser?.();
      if (user && user.emailVerified === false) {
        ctx.redirect('/activate');
        return;
      }
    }
    
    next();
  }
};

export { requiresAuth, requiresEmailVerification };
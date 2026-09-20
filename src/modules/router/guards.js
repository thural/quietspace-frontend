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
 * Creates an authentication guard for router middleware.
 * @param {ServiceRegistry} registry - The service registry
 * @returns {Function} Guard function for router middleware
 */
export function createAuthGuard(registry) {
  return async (ctx, next) => {
    const accessControl = registry.get('accessControl');
    if (requiresAuth(ctx.pathname) && !accessControl.hasRole('user')) {
      ctx.redirect('/signin');
      return;
    }
    next();
  }
};

export { requiresAuth };
import { emit, EVENT } from '@/core/EventBus.js';

/**
 * History management for browser navigation.
 */

/**
 * Navigate to a path using the History API + EventBus.
 * @param {string} path - The target URL path
 */
export function navigatePath(path) {
  window.history.pushState({}, '', path);
  // Router listens to EVENT.ROUTE_NAVIGATE — no manual popstate needed
  emit(EVENT.ROUTE_NAVIGATE, path);
}

/**
 * Go back in history.
 */
export function goBack() {
  window.history.back();
}

/**
 * Go forward in history.
 */
export function goForward() {
  window.history.forward();
}

/**
 * Go to a specific history index.
 * @param {number} delta - Number of steps to go back/forward
 */
export function go(delta) {
  window.history.go(delta);
}

/**
 * Replace current history entry.
 * @param {string} path - The target URL path
 */
export function replacePath(path) {
  window.history.replaceState({}, '', path);
}
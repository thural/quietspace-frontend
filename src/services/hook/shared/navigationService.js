import { emit, EVENT } from '@/core/EventBus.js';

/**
 * Navigate to a path using the History API + EventBus.
 * @param {string} path - The target URL path
 */
export function navigatePath(path) {
  window.history.pushState({}, '', path);
  // Router listens to EVENT.ROUTE_NAVIGATE — no manual popstate needed
  emit(EVENT.ROUTE_NAVIGATE, path);
}

export default navigatePath;

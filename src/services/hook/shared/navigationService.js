import { emit, EVENT } from '@/core/EventBus.js';

/**
 * Navigate to a path using the History API + EventBus.
 * @param {string} path - The target URL path
 */
export function navigatePath(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  emit(EVENT.ROUTE_NAVIGATE, path);
}

export default navigatePath;

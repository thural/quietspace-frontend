import { createMockConnectivityService } from './mock.js';

const listeners = new Set();

/**
 * Handle online/offline events from the browser.
 */
function handleStatusChange() {
  const status = navigator.onLine ? 'online' : 'offline';
  listeners.forEach((cb) => cb(status));
}

/**
 * ConnectivityService facade.
 * Provides online/offline status detection using the browser's navigator.onLine API.
 * @type {import('./types.js').ConnectivityService}
 */
export const ConnectivityService = {
  isOnline() {
    return navigator.onLine;
  },

  getStatus() {
    if (!navigator.onLine) return 'offline';
    return 'online';
  },

  onChange(callback) {
    listeners.add(callback);
    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);
    return () => {
      listeners.delete(callback);
      if (listeners.size === 0) {
        window.removeEventListener('online', handleStatusChange);
        window.removeEventListener('offline', handleStatusChange);
      }
    };
  },

  async check() {
    try {
      const response = await fetch('/ping', { method: 'HEAD', cache: 'no-store' });
      return response.ok;
    } catch {
      return false;
    }
  },

  createMock: createMockConnectivityService,
};

export default ConnectivityService;

/**
 * Register ConnectivityService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerConnectivityService(registry) {
  registry.register('connectivity', ConnectivityService);
}

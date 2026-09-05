import {
  configurePWA,
  getPWAConfig,
  registerServiceWorker,
  isUpdateAvailable,
  skipWaiting,
  onUpdateAvailable,
  getRegistration,
} from './sw-registration.js';
import { requestBackgroundSync, isBackgroundSyncSupported } from './background-sync.js';
import { onSWMessage } from './background-sync.js';
import { createMockOfflineService } from './mock.js';

/**
 * OfflineService facade.
 * Provides PWA/offline functionality including service worker registration,
 * background sync, and push notifications.
 * @type {import('./types.js').OfflineService}
 */
export const OfflineService = {
  configure: configurePWA,
  getConfig: getPWAConfig,
  register: registerServiceWorker,
  isUpdateAvailable,
  skipWaiting,
  onUpdateAvailable,
  getRegistration,
  isBackgroundSyncSupported,
  requestBackgroundSync,
  onSWMessage,
  createMock: createMockOfflineService,
};

export default OfflineService;

/**
 * Register OfflineService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerPWAService(registry) {
  registry.register('pwa', OfflineService);
}
import {
  configurePWA,
  getPWAConfig,
  registerServiceWorker,
  isUpdateAvailable,
  skipWaiting,
  onUpdateAvailable,
  getRegistration,
  isBackgroundSyncSupported,
  requestBackgroundSync,
  onSWMessage,
} from '@/services/pwaService.js';
import { createMockOfflineService } from './mock.js';

/**
 * OfflineService facade.
 * Wraps pwaService.js with a stable interface for PWA/offline functionality.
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

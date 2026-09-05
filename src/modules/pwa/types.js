/**
 * @typedef {Object} PWAConfig
 * @property {string} swPath - Path to the service worker script
 * @property {string} scope - Service worker scope
 * @property {string} updateEventName - Custom event name for update notifications
 */

/**
 * @typedef {Object} OfflineService
 * @property {function(PWAConfig=): void} configure - Configure PWA settings
 * @property {function(): PWAConfig} getConfig - Get current config
 * @property {function(): Promise<ServiceWorkerRegistration|null>} register - Register service worker
 * @property {function(): boolean} isUpdateAvailable - Check for SW update
 * @property {function(): Promise<void>} skipWaiting - Activate waiting SW
 * @property {function(function): function} onUpdateAvailable - Subscribe to update events
 * @property {function(): ServiceWorkerRegistration|null} getRegistration - Get SW registration
 * @property {function(): boolean} isBackgroundSyncSupported - Check background sync support
 * @property {function(): Promise<boolean>} requestBackgroundSync - Register background sync
 * @property {function(function): function} onSWMessage - Listen for SW messages
 * @property {function(): OfflineService} createMock - Create mock instance
 */

/**
 * PWA Service - Registers service worker and handles updates.
 */

let registration = null;

const DEFAULT_PWA_CONFIG = {
  swPath: '/sw.js',
  scope: '/',
  updateEventName: 'pwa:update-available',
};

let pwaConfig = { ...DEFAULT_PWA_CONFIG };

/**
 * Configure PWA service settings.
 * @param {{ swPath?: string, scope?: string, updateEventName?: string }} options
 */
export function configurePWA(options = {}) {
  pwaConfig = { ...pwaConfig, ...options };
}

/**
 * Get the current PWA configuration (read-only snapshot).
 * @returns {object}
 */
export function getPWAConfig() {
  return { ...pwaConfig };
}

/**
 * Register the service worker.
 * @returns {Promise<ServiceWorkerRegistration|null>}
 */
export async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    console.warn('[PWA] Service workers not supported');
    return null;
  }

  try {
    registration = await navigator.serviceWorker.register(pwaConfig.swPath, {
      scope: pwaConfig.scope,
    });

    console.log('[PWA] Service worker registered', registration.scope);

    // Handle updates
    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing;
      if (!newWorker) return;

      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'activated') {
          notifyUpdateAvailable();
        }
      });
    });

    return registration;
  } catch (error) {
    console.error('[PWA] Service worker registration failed', error);
    return null;
  }
}

/**
 * Check if a service worker update is available.
 * @returns {boolean}
 */
export function isUpdateAvailable() {
  return registration?.waiting != null;
}

/**
 * Skip waiting and activate the new service worker.
 */
export async function skipWaiting() {
  if (registration?.waiting) {
    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
  }
}

/**
 * Notify the app that an update is available.
 * Dispatches a custom event on the document.
 */
function notifyUpdateAvailable() {
  document.dispatchEvent(new CustomEvent(pwaConfig.updateEventName));
}

/**
 * Listen for the update event.
 * @param {Function} callback
 * @returns {Function} Unsubscribe function
 */
export function onUpdateAvailable(callback) {
  const handler = () => callback();
  document.addEventListener(pwaConfig.updateEventName, handler);
  return () => document.removeEventListener(pwaConfig.updateEventName, handler);
}

/**
 * Get the current registration.
 * @returns {ServiceWorkerRegistration|null}
 */
export function getRegistration() {
  return registration;
}

const SYNC_TAG = 'sync-queue';

/**
 * Check if Background Sync API is supported.
 * @returns {boolean}
 */
export function isBackgroundSyncSupported() {
  return registration?.sync != null;
}

/**
 * Register a background sync tag to flush the offline queue.
 * Called after enqueueing mutations to ensure they are sent when connectivity restores.
 * @returns {Promise<boolean>} true if sync was registered, false otherwise
 */
export async function requestBackgroundSync() {
  if (!registration?.sync) {
    return false;
  }

  try {
    await registration.sync.register(SYNC_TAG);
    return true;
  } catch (error) {
    console.warn('[PWA] Background sync registration failed', error);
    return false;
  }
}

/**
 * Listen for messages from the service worker (e.g. FLUSH_OFFLINE_QUEUE).
 * @param {Function} handler - Receives the MessageEvent from the SW
 * @returns {Function} Unsubscribe function
 */
export function onSWMessage(handler) {
  const listener = (event) => handler(event);
  navigator.serviceWorker.addEventListener('message', listener);
  return () => navigator.serviceWorker.removeEventListener('message', listener);
}

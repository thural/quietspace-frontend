/**
 * Service Worker Registration
 * Handles service worker registration and update detection.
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
    const reg = await navigator.serviceWorker.register(pwaConfig.swPath, {
      scope: pwaConfig.scope,
    });

    registration = reg;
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
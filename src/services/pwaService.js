/**
 * PWA Service - Registers service worker and handles updates.
 */

let registration = null;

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
    registration = await navigator.serviceWorker.register('/sw.js', {
      scope: '/',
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
  document.dispatchEvent(new CustomEvent('pwa:update-available'));
}

/**
 * Listen for the update event.
 * @param {Function} callback
 * @returns {Function} Unsubscribe function
 */
export function onUpdateAvailable(callback) {
  const handler = () => callback();
  document.addEventListener('pwa:update-available', handler);
  return () => document.removeEventListener('pwa:update-available', handler);
}

/**
 * Get the current registration.
 * @returns {ServiceWorkerRegistration|null}
 */
export function getRegistration() {
  return registration;
}

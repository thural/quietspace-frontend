/**
 * Background Sync Handler
 * Handles background sync for offline queue flushing.
 */

import { getRegistration } from './sw-registration.js';

const SYNC_TAG = 'sync-queue';

/**
 * Check if Background Sync API is supported.
 * @returns {boolean}
 */
export function isBackgroundSyncSupported() {
  const reg = getRegistration();
  return reg?.sync != null;
}

/**
 * Register a background sync tag to flush the offline queue.
 * Called after enqueueing mutations to ensure they are sent when connectivity restores.
 * @returns {Promise<boolean>} true if sync was registered, false otherwise
 */
export async function requestBackgroundSync() {
  const reg = getRegistration();
  if (!reg?.sync) {
    return false;
  }

  try {
    await reg.sync.register(SYNC_TAG);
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
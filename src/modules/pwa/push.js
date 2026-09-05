/**
 * Push Notifications
 * Handles push notification subscriptions and handling.
 */

/**
 * Request permission for push notifications.
 * @returns {Promise<NotificationPermission>}
 */
export async function requestPushPermission() {
  if (!('Notification' in window)) {
    console.warn('[PWA] Notifications not supported');
    return 'denied';
  }

  if (Notification.permission === 'granted') {
    return 'granted';
  }

  if (Notification.permission === 'denied') {
    return 'denied';
  }

  const permission = await Notification.requestPermission();
  return permission;
}

/**
 * Subscribe to push notifications.
 * @param {ServiceWorkerRegistration} registration
 * @returns {Promise<PushSubscription|null>}
 */
export async function subscribeToPush(registration) {
  if (!registration.pushManager) {
    console.warn('[PWA] Push manager not available');
    return null;
  }

  try {
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        import.meta.env.VITE_VAPID_PUBLIC_KEY || ''
      ),
    });
    return subscription;
  } catch (error) {
    console.error('[PWA] Push subscription failed', error);
    return null;
  }
}

/**
 * Unsubscribe from push notifications.
 * @param {PushSubscription} subscription
 * @returns {Promise<boolean>}
 */
export async function unsubscribeFromPush(subscription) {
  try {
    await subscription.unsubscribe();
    return true;
  } catch (error) {
    console.error('[PWA] Push unsubscription failed', error);
    return false;
  }
}

/**
 * Convert VAPID key from base64 to Uint8Array.
 * @param {string} base64String
 * @returns {Uint8Array}
 */
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}
import { tokenRefreshService } from './services/hook/auth/tokenRefreshService.js';
import { getChats } from './services/data/useChatData.js';
import { getNotifications } from './services/data/useNotificationData.js';
import useNotification from './services/hook/notification/notificationSocketService.js';
import { userStatusSocketService } from './services/hook/chat/userStatusSocketService.js';
import { useChatSocket } from './services/socket/useChatSocket.js';
import { StompService } from './services/socket/StompService.js';

/**
 * Initialize all application services (WebSocket, data pre-fetching, token refresh).
 * No DOM operations — pure data/infrastructure setup.
 */
export function initializeServices() {
  try {
    StompService.connect();
    useChatSocket();
    useNotification();
    userStatusSocketService();
    getNotifications();
    getChats();
  } catch (e) {
    console.error('Service init error:', e);
  }

  try {
    const { loadAccessToken } = tokenRefreshService();
    loadAccessToken();
  } catch (e) {
    console.error('Token refresh error:', e);
  }
}

/**
 * Destroy all application services.
 */
export function destroyServices() {
  StompService.destroy();
}

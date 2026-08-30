import { useTokenRefresh } from './services/hook/auth/useTokenRefresh.js';
import { getChats } from './services/data/useChatData.js';
import { getNotifications } from './services/data/useNotificationData.js';
import useNotification from './services/hook/notification/useNotificationSocket.js';
import { useUserStatusSocket } from './services/hook/chat/useUserStatusSocket.js';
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
    useUserStatusSocket();
    getNotifications();
    getChats();
  } catch (e) {
    console.error('Service init error:', e);
  }

  try {
    const { loadAccessToken } = useTokenRefresh();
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

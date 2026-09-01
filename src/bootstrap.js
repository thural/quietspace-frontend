import { tokenRefreshService } from './services/hook/auth/tokenRefreshService.js';
import { getChats } from './services/data/useChatData.js';
import { getNotifications } from './services/data/useNotificationData.js';
import useNotification from './services/hook/notification/notificationSocketService.js';
import { userStatusSocketService } from './services/hook/chat/userStatusSocketService.js';
import { useChatSocket } from './services/socket/useChatSocket.js';
import { StompService } from './services/socket/StompService.js';
import { ServiceRegistry } from './core/ServiceRegistry.js';

const SERVICE_REGISTRY = [
  {
    name: 'stomp',
    init: () => StompService.connect(),
    destroy: () => StompService.destroy(),
  },
  {
    name: 'chatSocket',
    init: () => useChatSocket(),
  },
  {
    name: 'notificationSocket',
    init: () => useNotification(),
  },
  {
    name: 'userStatus',
    init: () => userStatusSocketService(),
  },
  {
    name: 'notificationData',
    init: () => getNotifications(),
  },
  {
    name: 'chatData',
    init: () => getChats(),
  },
  {
    name: 'tokenRefresh',
    init: () => {
      const { loadAccessToken } = tokenRefreshService();
      loadAccessToken();
    },
  },
];

/**
 * Register additional services dynamically.
 * @param {{ name: string, init?: Function, destroy?: Function }} service
 */
export function registerService(service) {
  SERVICE_REGISTRY.push(service);
}

/**
 * Initialize all application services (WebSocket, data pre-fetching, token refresh).
 * No DOM operations — pure data/infrastructure setup.
 */
export function initializeServices() {
  SERVICE_REGISTRY.forEach(({ name, init }) => {
    try {
      init?.();
    } catch (e) {
      console.error(`Service init error (${name}):`, e);
    }
  });

  // Register core services for dependency injection
  ServiceRegistry.register('stomp', StompService);
}

/**
 * Destroy all application services.
 */
export function destroyServices() {
  SERVICE_REGISTRY.forEach(({ name, destroy }) => {
    try {
      destroy?.();
    } catch (e) {
      console.error(`Service destroy error (${name}):`, e);
    }
  });
}

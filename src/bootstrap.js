import { ServiceRegistry } from '/core/ServiceRegistry.js';
import { registerNotificationService, registerNotificationProviders } from '@/modules/notification/index.js';
import { LoggerService, registerLoggerService } from '@/modules/logging/index.js';
import { registerConnectivityService } from '@/modules/connectivity/index.js';
import { registerPersistenceService } from '@/modules/persistence/index.js';
import { registerConfigService } from '@/modules/config/index.js';
import { NetworkService, registerNetworkService } from '@/modules/network';
import { WebSocketService, registerWebSocketService } from '@/modules/websocket';
import { CacheService, registerCacheService } from '@/modules/cache';
import { StoreService, registerStoreService } from '@/modules/store';
import { ValidationService, registerValidationService } from '@/modules/validation';
import { OfflineService, registerPWAService } from '@/modules/pwa/index.js';
import { RouterService, registerRouterService } from '@/modules/router/index.js';
import { ErrorService, registerErrorService } from '@/modules/error/index.js';
import { useAuthStore, useThemeStore, viewStore } from '@/modules/store/stores.js';
import { initStompService, getStompService } from '@/domains/chat/services/StompService.js';
import { registerAuthServices } from '@/domains/auth/index.js';
import { registerChatServices } from '@/domains/chat/index.js';
import { registerFeedServices } from '@/domains/feed/index.js';
import { registerNotificationServices } from '@/domains/notification/index.js';
import { registerSearchServices } from '@/domains/search/index.js';
import { registerProfileServices } from '@/domains/profile/index.js';

let stompServiceInitialized = false;

// Wire L2 notification implementations into the L0 facade (bound closures)
registerNotificationProviders({
  socketService: () => notificationService.createSocketService(),
  badgeService: () => notificationService.createBadgeService(),
});

const SERVICE_REGISTRY = [
  {
    name: 'websocket',
    init: () => {
      const { isAuthenticated, data } = useAuthStore.getState();
      if (isAuthenticated) WebSocketService.connect({ authToken: data?.accessToken });
    },
    destroy: () => WebSocketService.disconnect(),
  },
  {
    name: 'notificationSocket',
    init: () => notificationService.createSocketService(),
  },
  {
    name: 'stomp',
    init: () => {
      if (!stompServiceInitialized) {
        const { store } = ServiceRegistry.getAll();
        initStompService(store.getSignedUser.bind(store));
        stompServiceInitialized = true;
      }
    },
    destroy: () => getStompService().destroy(),
  },
  {
    name: 'tokenRefresh',
    init: () => authService.startTokenAutoRefresh(),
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
export async function initializeServices() {
  SERVICE_REGISTRY.forEach(({ name, init }) => {
    try {
      init?.();
    } catch (e) {
      console.error(`Service init error (${name}):`, e);
    }
  });

  // Register core services for dependency injection using module registration functions
  registerNetworkService(ServiceRegistry);
  registerWebSocketService(ServiceRegistry);
  registerCacheService(ServiceRegistry);
  registerStoreService(ServiceRegistry);
  registerValidationService(ServiceRegistry);
  registerPWAService(ServiceRegistry);
  registerRouterService(ServiceRegistry);
  registerErrorService(ServiceRegistry);
  registerLoggerService(ServiceRegistry);
  registerConnectivityService(ServiceRegistry);
  registerPersistenceService(ServiceRegistry);
  registerConfigService(ServiceRegistry);
  registerNotificationService(ServiceRegistry);
  
  // Register domain services (L2) via domain facades
  await registerAuthServices(ServiceRegistry);
  await registerChatServices(ServiceRegistry);
  await registerFeedServices(ServiceRegistry);
  await registerNotificationServices(ServiceRegistry);
  await registerSearchServices(ServiceRegistry);
  await registerProfileServices(ServiceRegistry);

  // Inject cross-service dependencies (L2-L2 injection)
  const { chatMessaging } = ServiceRegistry.getAll();
  const { userService } = await import('@/domains/auth/services/AuthService.js');
  const { chatService } = await import('@/domains/chat/services/ChatService.js');
  const { chatQueryService } = await import('@/domains/chat/services/ChatQueryService.js');
  const { searchService } = await import('@/domains/search/services/SearchService.js');
  const { postService } = await import('@/domains/feed/services/PostService.js');
  const { userService } = await import('@/domains/auth/services/AuthService.js');
  const { store } = await import('@/modules/store/stores.js');
  
  const { chatMessaging } = ServiceRegistry.getAll();
  chatMessaging.setUserService(userService);
  chatMessaging.setChatService(chatService);
  chatQueryService.setUserService(userService);
  notificationService.setGetSignedUser(store.getSignedUser.bind(store));
  searchService.setUserService(userService);
  searchService.setPostService(postService);
}

export function destroyServices() {
  SERVICE_REGISTRY.forEach(({ name, destroy }) => {
    try {
      destroy?.();
    } catch (e) {
      console.error(`Service destroy error (${name}):`, e);
    }
  });
}
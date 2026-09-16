import { ServiceRegistry } from '@/core/ServiceRegistry.js';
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
import { useAuthStore } from '@/domains/auth/stores/useAuthStore.js';
import { initStompService, getStompService } from '@/domains/chat/services/StompService.js';

// Lazy bootstrap system
import { initializeCoreServices, initializeDomain, unmountDomain, resetAllDomains } from './lazy-bootstrap.js';
import { EVENT } from '@/core/events/DomainEvents.js';
import { onTyped } from '@/core/events/DomainEvents.js';

let stompServiceInitialized = false;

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
    init: () => {
      const svc = ServiceRegistry.getAll().notification;
      if (svc) svc.createSocketService();
    },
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
    init: () => {
      const auth = ServiceRegistry.getAll().auth;
      if (auth) auth.startTokenAutoRefresh();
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
 * Initialize core services (lazy domain bootstrapping).
 * Core services load at app start; domains load on-demand.
 * @param {string[]} initialDomains - Domains to initialize immediately (e.g., for initial route)
 */
export async function initializeServices(initialDomains = []) {
  // Initialize core services (always loaded)
  await initializeCoreServices(ServiceRegistry);

  // Register core module services for dependency injection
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

  // Wire L2 notification implementations into the L0 facade
  {
    const { notification } = ServiceRegistry.getAll();
    if (notification) {
      registerNotificationProviders({
        socketService: () => notification.createSocketService(),
        badgeService: () => notification.createBadgeService(),
      });
    }
  }

  // Initialize requested domains (e.g., for initial route)
  if (initialDomains.length > 0) {
    await initializeDomains(initialDomains, ServiceRegistry);
  }

  // Initialize SERVICE_REGISTRY services (websocket, stomp, tokenRefresh, etc.)
  SERVICE_REGISTRY.forEach(({ name, init }) => {
    try {
      init?.();
    } catch (e) {
      console.error(`Service init error (${name}):`, e);
    }
  });

  // Wire cross-service dependencies (L2-L2 injection)
  wireCrossServiceDependencies();

  // Listen for sign-out to reset all domains
  listenForSignOut();
}

/**
 * Initialize specific domains on demand (route-driven)
 * @param {string[]} domainNames
 * @returns {Promise<void>}
 */
export async function initializeDomains(domainNames) {
  const { initializeDomains: lazyInitializeDomains } = await import('./lazy-bootstrap.js');
  await lazyInitializeDomains(domainNames, ServiceRegistry);
}

/**
 * Unmount domains (e.g., on route leave)
 * @param {string[]} domainNames
 */
export async function unmountDomains(domainNames) {
  const { unmountDomains: lazyUnmountDomains } = await import('./lazy-bootstrap.js');
  await lazyUnmountDomains(domainNames, ServiceRegistry);
}

/**
 * Reset all domains (sign-out)
 */
export async function resetAllDomainsForSignOut() {
  const { resetAllDomains: lazyResetAllDomains } = await import('./lazy-bootstrap.js');
  await lazyResetAllDomains(ServiceRegistry);
}

/**
 * Wire L2 notification implementations into the L0 facade
 */
function wireCrossServiceDependencies() {
  const services = ServiceRegistry.getAll();

  // Notification service needs auth store for user ID
  if (services.notification && services.store) {
    services.notification.setGetSignedUser?.(services.store.getSignedUser.bind(services.store));
  }

  // Chat messaging needs user service and chat service
  if (services.chatMessaging && services.user && services.chat) {
    services.chatMessaging.setUserService?.(services.user);
    services.chatMessaging.setChatService?.(services.chat);
  }

  // Chat query needs user service
  if (services.chatQuery && services.user) {
    services.chatQuery.setUserService?.(services.user);
  }

  // Search needs user service and post service
  if (services.search && services.user && services.post) {
    services.search.setUserService?.(services.user);
    services.search.setPostService?.(services.post);
  }
}

/**
 * Listen for sign-out event to reset all domains
 */
async function listenForSignOut() {
  const { EVENT } = await import('@/core/events/DomainEvents.js');
  const { onTyped } = await import('@/core/events/DomainEvents.js');
  
  onTyped(EVENT.USER_SIGNED_OUT, async () => {
    const { resetAllDomains } = await import('./lazy-bootstrap.js');
    await resetAllDomains(ServiceRegistry);
  });
}

/**
 * Initialize specific domains on demand (route-driven)
 * @param {string[]} domainNames
 * @returns {Promise<void>}
 */
export async function initializeDomainsForRoute(domainNames) {
  const { initializeDomains: lazyInitializeDomains } = await import('./lazy-bootstrap.js');
  await lazyInitializeDomains(domainNames, ServiceRegistry);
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

export { ServiceRegistry };
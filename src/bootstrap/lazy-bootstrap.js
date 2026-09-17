import { EVENT } from '@/core/events/DomainEvents.js';
import { onTyped } from '@/core/events/DomainEvents.js';

/**
 * Lazy Domain Bootstrap System
 * Enables route-driven domain initialization for PWA FCP optimization.
 * Core services load at app start; domains load on-demand when routes are accessed.
 */

// Domain registration map (loaded on demand via dynamic imports)
const domainRegistrations = new Map([
  ['auth', () => import('@/domains/auth').then(m => ({ register: m.registerAuthServices, module: m.default }))],
  ['chat', () => import('@/domains/chat').then(m => ({ register: m.registerChatServices, module: m.default }))],
  ['feed', () => import('@/domains/feed').then(m => ({ register: m.registerFeedServices, module: m.default }))],
  ['notification', () => import('@/domains/notification').then(m => ({ register: m.registerNotificationServices, module: m.default }))],
  ['profile', () => import('@/domains/profile').then(m => ({ register: m.registerProfileServices, module: m.default }))],
  ['search', () => import('@/domains/search').then(m => ({ register: m.registerSearchServices, module: m.default }))],
  ['settings', () => import('@/domains/settings').then(m => ({ register: m.registerSettingsServices, module: m.default }))],
]);

// Core services always loaded (required for app shell)
const coreRegistrations = [
  { name: 'network', fn: () => import('@/modules/network').then(m => m.registerNetworkService) },
  { name: 'websocket', fn: () => import('@/modules/websocket').then(m => m.registerWebSocketService) },
  { name: 'cache', fn: () => import('@/modules/cache').then(m => m.registerCacheService) },
  { name: 'store', fn: () => import('@/modules/store').then(m => m.registerStoreService) },
  { name: 'validation', fn: () => import('@/modules/validation').then(m => m.registerValidationService) },
  { name: 'connectivity', fn: () => import('@/modules/connectivity').then(m => m.registerConnectivityService) },
  { name: 'persistence', fn: () => import('@/modules/persistence').then(m => m.registerPersistenceService) },
  { name: 'pwa', fn: () => import('@/modules/pwa').then(m => m.registerPwaService) },
  { name: 'router', fn: () => import('@/modules/router').then(m => m.registerRouterService) },
  { name: 'logging', fn: () => import('@/modules/logging').then(m => m.registerLoggingService) },
  { name: 'config', fn: () => import('@/modules/config').then(m => m.registerConfigService) },
  { name: 'notification', fn: () => import('@/modules/notification').then(m => m.registerNotificationService) },
  { name: 'error', fn: () => import('@/modules/error').then(m => m.registerErrorService) },
];

let initializedDomains = new Set(['core']);
let isBootstrapping = false;

/**
 * Initialize core services (runs once at app start)
 * @param {ServiceRegistry} registry
 */
export async function initializeCoreServices(registry) {
  if (isBootstrapping) return;
  isBootstrapping = true;

  try {
    // Register all core module services
    for (const { name, fn } of coreRegistrations) {
      try {
        const registerFn = await fn();
        registerFn(registry);
      } catch (err) {
        console.error(`[lazy-bootstrap] Failed to register core service ${name}:`, err);
      }
    }

    // Wire cross-service dependencies (L2-L2 injection)
    wireCrossServiceDependencies(registry);

    initializedDomains.add('core');
    console.log('[lazy-bootstrap] Core services initialized');
  } finally {
    isBootstrapping = false;
  }
}

/**
 * Wire L2-L2 service dependencies after all services registered
 * @param {ServiceRegistry} registry
 */
function wireCrossServiceDependencies(registry) {
  const services = registry.getAll();
  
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
 * Initialize a domain on demand (route-driven)
 * @param {string} domainName - Domain identifier (e.g., 'chat', 'feed')
 * @param {ServiceRegistry} registry
 * @returns {Promise<void>}
 */
export async function initializeDomain(domainName, registry) {
  if (initializedDomains.has(domainName)) return;
  
  const loader = domainRegistrations.get(domainName);
  if (!loader) {
    console.warn(`[lazy-bootstrap] Unknown domain: ${domainName}`);
    return;
  }
  
  try {
    const { register, module } = await loader();
    
    // Register domain services
    register(registry);
    
    // Mount domain if it provides DomainModule
    if (module?.mount) {
      await module.mount(registry);
    }
    
    initializedDomains.add(domainName);
    console.log(`[lazy-bootstrap] Domain "${domainName}" initialized and mounted`);
  } catch (err) {
    console.error(`[lazy-bootstrap] Failed to initialize domain "${domainName}":`, err);
    throw err;
  }
}

/**
 * Initialize multiple domains (for routes that need multiple)
 * @param {string[]} domainNames
 * @param {ServiceRegistry} registry
 */
export async function initializeDomains(domainNames, registry) {
  await Promise.all(domainNames.map(d => initializeDomain(d, registry)));
}

/**
 * Unmount a domain (cleanup on route leave)
 * @param {string} domainName
 * @param {ServiceRegistry} registry
 */
export async function unmountDomain(domainName, registry) {
  const loader = domainRegistrations.get(domainName);
  if (!loader) return;
  
  try {
    const { module } = await loader();
    if (module?.unmount) {
      await module.unmount(registry);
    }
    // Abort all L2 services for this domain
    abortDomainServices(domainName, registry);
    initializedDomains.delete(domainName);
    console.log(`[lazy-bootstrap] Domain "${domainName}" unmounted`);
  } catch (err) {
    console.error(`[lazy-bootstrap] Failed to unmount domain "${domainName}":`, err);
  }
}

/**
 * Abort all L2 services for a domain
 * @param {string} domainName
 * @param {ServiceRegistry} registry
 */
function abortDomainServices(domainName, registry) {
  const services = registry.getAll();
  const domainServices = getDomainServiceNames(domainName);
  
  for (const serviceName of domainServices) {
    const service = services[serviceName];
    if (service && typeof service.abort === 'function') {
      try {
        service.abort();
      } catch (err) {
        console.error(`[lazy-bootstrap] Failed to abort service ${serviceName}:`, err);
      }
    }
  }
}

/**
 * Get service names for a domain
 * @param {string} domainName
 * @returns {string[]}
 */
function getDomainServiceNames(domainName) {
  const serviceMap = {
    chat: ['chat', 'chatMessaging', 'chatQuery', 'message'],
    feed: ['feed', 'post', 'reaction', 'poll', 'repost', 'comment', 'commentForm', 'createCommentForm', 'createPostForm', 'createRepostForm', 'editCommentForm', 'editPostForm', 'createRepostForm', 'editCommentForm', 'replyForm'],
    auth: ['auth', 'loginForm', 'signupForm', 'activationForm', 'signoutForm'],
    notification: ['notification'],
    profile: ['profile', 'user'],
    search: ['search'],
    settings: ['settings'],
  };
  return serviceMap[domainName] || [];
}

/**
 * Unmount multiple domains
 * @param {string[]} domainNames
 * @param {ServiceRegistry} registry
 */
export async function unmountDomains(domainNames, registry) {
  await Promise.all(domainNames.map(d => unmountDomain(d, registry)));
}

/**
 * Reset all domains (full cleanup for sign-out)
 * @param {ServiceRegistry} registry
 */
export async function resetAllDomains(registry) {
  const domainsToReset = [...initializedDomains].filter(d => d !== 'core');
  
  for (const domain of domainsToReset) {
    try {
      const { module } = await domainRegistrations.get(domain)();
      if (module?.reset) {
        await module.reset(registry);
      }
    } catch (err) {
      console.error(`[lazy-bootstrap] Failed to reset domain "${domain}":`, err);
    }
  }
  
  initializedDomains.clear();
  initializedDomains.add('core');
  console.log('[lazy-bootstrap] All domains reset');
}

/**
 * Get list of initialized domains
 * @returns {string[]}
 */
export function getInitializedDomains() {
  return [...initializedDomains].filter(d => d !== 'core');
}

/**
 * Check if a domain is initialized
 * @param {string} domainName
 * @returns {boolean}
 */
export function isDomainInitialized(domainName) {
  return initializedDomains.has(domainName);
}

// Listen for sign-out event to reset all domains
onTyped(EVENT.USER_SIGNED_OUT, async () => {
  const { ServiceRegistry } = await import('@/core/ServiceRegistry.js');
  await resetAllDomains(ServiceRegistry);
});

export { domainRegistrations, coreRegistrations };
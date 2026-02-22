/**
 * Platform-Specific DI Container Factory
 *
 * Implements the Manual Registration + Factory Functions pattern
 * with build-time configuration for maximum tree-shaking.
 */

import { Container } from '../container/Container';
import type { BuildConfig, Platform } from '../types/ConfigTypes';
import type { TypeKeys } from '../types';
import { TYPES } from '../types';

/**
 * Default platform configuration
 * Provides sensible defaults for all platform-specific settings
 */
export const PLATFORM_CONFIG: BuildConfig = {
  platform: 'web',
  apiEndpoint: 'http://localhost:3000',
  enableWebSocket: true,
  cacheStrategy: 'memory',
  enableRealtimeFeatures: true,
  enableOfflineMode: false,
  enablePushNotifications: false,
  enableBackgroundSync: false,
  bundleOptimization: 'balanced',
  enableDevTools: false,
  logLevel: 'error'
};

/**
 * Platform-Specific Service Registration
 * Services are registered based on platform capabilities
 */
function registerPlatformServices(container: Container, config: BuildConfig): void {
  // WebSocket Service - Only for platforms that support it
  if (config.enableWebSocket) {
    class WebSocketService {
      connect() { }
      disconnect() { }
    }
    container.registerSingletonByToken(
      TYPES.WEBSOCKET_SERVICE,
      WebSocketService
    );
  }

  // Cache Service - Platform-specific implementations
  if (config.cacheStrategy === 'memory') {
    container.registerSingletonByToken(
      TYPES.CACHE_SERVICE,
      class MemoryCacheService {
        get() { return {}; }
        set() { }
        clear() { }
      }
    );
  } else if (config.cacheStrategy === 'persistent') {
    class PersistentCacheService {
      get() { return {}; }
      set() { }
      clear() { }
    }
    container.registerSingletonByToken(
      TYPES.CACHE_SERVICE,
      PersistentCacheService
    );
  } else {
    // Hybrid strategy
    class HybridCacheService {
      get() { return {}; }
      set() { }
      clear() { }
    }
    container.registerSingletonByToken(
      TYPES.CACHE_SERVICE,
      HybridCacheService
    );
  }

  // Push Notifications - Only for platforms that support it
  if (config.enablePushNotifications) {
    if (config.platform === 'mobile') {
      class MobilePushService {
        subscribe() { }
        unsubscribe() { }
      }
      container.registerSingletonByToken(
        TYPES.PUSH_NOTIFICATION_SERVICE,
        MobilePushService
      );
    } else if (config.platform === 'web') {
      class WebPushService {
        subscribe() { }
        unsubscribe() { }
      }
      container.registerSingletonByToken(
        TYPES.PUSH_NOTIFICATION_SERVICE,
        WebPushService
      );
    } else if (config.platform === 'desktop') {
      class DesktopNotificationService {
        subscribe() { }
        unsubscribe() { }
      }
      container.registerSingletonByToken(
        TYPES.PUSH_NOTIFICATION_SERVICE,
        DesktopNotificationService
      );
    }
  }

  // Background Sync - Only for platforms that support it
  if (config.enableBackgroundSync && (config.platform === 'mobile' || config.platform === 'desktop')) {
    class BackgroundSyncService {
      sync() { }
      schedule() { }
    }
    container.registerSingletonByToken(
      'BACKGROUND_SYNC_SERVICE' as TypeKeys,
      BackgroundSyncService
    );
  }

  // Platform-specific repositories
  registerPlatformRepositories(container, config);
}

/**
 * Platform-Specific Repository Registration
 */
function registerPlatformRepositories(container: Container, config: BuildConfig): void {
  // Feed Repository - Platform-specific implementations
  if (config.platform === 'mobile') {
    class MobileFeedRepository {
      getFeed() { return []; }
      createPost() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.IFEED_REPOSITORY,
      MobileFeedRepository
    );
  } else if (config.platform === 'server') {
    class ServerFeedRepository {
      getFeed() { return []; }
      createPost() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.IFEED_REPOSITORY,
      ServerFeedRepository
    );
  } else {
    // Web and Desktop use the same repository
    class WebFeedRepository {
      getFeed() { return []; }
      createPost() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.IFEED_REPOSITORY,
      WebFeedRepository
    );
  }

  // Post Repository - Platform-specific implementations
  if (config.platform === 'mobile') {
    class MobilePostRepository {
      getPost() { return {}; }
      updatePost() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.IPOST_REPOSITORY,
      MobilePostRepository
    );
  } else if (config.platform === 'server') {
    class ServerPostRepository {
      getPost() { return {}; }
      updatePost() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.IPOST_REPOSITORY,
      ServerPostRepository
    );
  } else {
    // Web and Desktop use the same repository
    class WebPostRepository {
      getPost() { return {}; }
      updatePost() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.IPOST_REPOSITORY,
      WebPostRepository
    );
  }

  // User Repository - Platform-specific implementations
  if (config.platform === 'mobile') {
    class MobileUserRepository {
      getUser() { return {}; }
      updateUser() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.USER_REPOSITORY,
      MobileUserRepository
    );
  } else if (config.platform === 'server') {
    class ServerUserRepository {
      getUser() { return {}; }
      updateUser() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.USER_REPOSITORY,
      ServerUserRepository
    );
  } else {
    // Web and Desktop use the same repository
    class WebUserRepository {
      getUser() { return {}; }
      updateUser() { return {}; }
    }
    container.registerSingletonByToken(
      TYPES.USER_REPOSITORY,
      WebUserRepository
    );
  }

  // Chat Repository - Platform-specific implementations
  if (config.platform === 'server') {
    class ServerChatRepository {
      getMessages() { return []; }
      sendMessage() { }
    }
    container.registerSingletonByToken(
      TYPES.ICHAT_REPOSITORY,
      ServerChatRepository
    );
  } else {
    // All client platforms use the same repository
    class ClientChatRepository {
      getMessages() { return []; }
      sendMessage() { }
    }
    container.registerSingletonByToken(
      TYPES.ICHAT_REPOSITORY,
      ClientChatRepository
    );
  }

  // Notification Repository - Platform-specific implementations
  if (config.platform === 'mobile') {
    class MobileNotificationRepository {
      getNotifications() { return []; }
      markAsRead() { }
    }
    container.registerSingletonByToken(
      TYPES.NOTIFICATION_REPOSITORY,
      MobileNotificationRepository
    );
  } else if (config.platform === 'server') {
    class ServerNotificationRepository {
      getNotifications() { return []; }
      markAsRead() { }
    }
    container.registerSingletonByToken(
      TYPES.NOTIFICATION_REPOSITORY,
      ServerNotificationRepository
    );
  } else {
    // Web and Desktop use the same repository
    class WebNotificationRepository {
      getNotifications() { return []; }
      markAsRead() { }
    }
    container.registerSingletonByToken(
      TYPES.NOTIFICATION_REPOSITORY,
      WebNotificationRepository
    );
  }
}

/**
 * Core Service Registration
 * Services that are common across all platforms
 */
function registerCoreServices(container: Container, _config: BuildConfig): void {
  // Authentication Service - Core service
  container.registerSingletonByToken(
    TYPES.AUTH_SERVICE,
    class AuthService {
      login() { return {}; }
      logout() { }
      isAuthenticated() { return false; }
    }
  );

  // Logger Service - Platform-specific log levels
  container.registerSingletonByToken(
    'LOGGER_SERVICE' as TypeKeys,
    class LoggerService {
      log() { }
      error() { }
      warn() { }
      info() { }
    }
  );

  // API Service - Platform-specific endpoints
  container.registerSingletonByToken(
    'API_SERVICE' as TypeKeys,
    class ApiService {
      get() { return {}; }
      post() { return {}; }
      put() { return {}; }
      delete() { return {}; }
    }
  );

  // Theme Service - All platforms
  container.registerSingletonByToken(
    'THEME_SERVICE' as TypeKeys,
    class ThemeService {
      getTheme() { return {}; }
      setTheme() { }
    }
  );
}

/**
 * Feature Service Registration
 * Register feature-specific services with platform considerations
 */
function registerFeatureServices(container: Container, config: BuildConfig): void {
  // Feed Data Service - Uses platform-specific repositories
  container.registerSingletonByToken(
    TYPES.FEED_DATA_SERVICE,
    class FeedDataService {
      getFeed() { return []; }
      createPost() { return {}; }
      getPost() { return {}; }
      updatePost() { return {}; }
      deletePost() { return {}; }
    }
  );

  // Chat Data Service - Real-time features only on supported platforms
  if (config.enableRealtimeFeatures) {
    container.registerSingletonByToken(
      TYPES.CHAT_DATA_SERVICE,
      class ChatDataService {
        getMessages() { return []; }
        sendMessage() { }
        getChatRooms() { return []; }
        createChatRoom() { }
      }
    );
  }

  // Notification Service - Platform-specific implementations
  if (config.enablePushNotifications) {
    container.registerSingletonByToken(
      TYPES.NOTIFICATION_DATA_SERVICE,
      class NotificationService {
        getNotifications() { return []; }
        markAsRead() { }
        sendNotification() { }
      }
    );
  }
}

/**
 * Create Platform-Specific DI Container
 *
 * This is the main factory function that creates a container with
 * platform-specific services registered according to the build configuration.
 *
 * @param config - Platform-specific build configuration
 * @returns Configured DI container with platform-appropriate services
 */
export function createPlatformContainer(config: BuildConfig = PLATFORM_CONFIG): Container {
  const container = new Container();

  // Register core services (common to all platforms)
  registerCoreServices(container, config);

  // Register platform-specific services
  registerPlatformServices(container, config);

  // Register feature services
  registerFeatureServices(container, config);

  // Log container creation in development
  if (config.enableDevTools && config.logLevel !== 'none') {
    console.log(`🚀 Platform DI Container created for: ${config.platform}`);
    console.log(`📦 Bundle optimization: ${config.bundleOptimization}`);
    console.log(`🔗 WebSocket: ${config.enableWebSocket ? 'enabled' : 'disabled'}`);
    console.log(`💾 Cache strategy: ${config.cacheStrategy}`);
  }

  return container;
}

/**
 * Create Development Container
 * Enhanced container with development-specific features
 */
export function createDevelopmentContainer(platform?: Platform): Container {
  const config = { ...PLATFORM_CONFIG, enableDevTools: true, logLevel: 'debug' as const };
  if (platform) {
    config.platform = platform;
  }

  return createPlatformContainer(config);
}

/**
 * Create Production Container
 * Optimized container for production builds
 */
export function createProductionContainer(platform?: Platform): Container {
  const config = { ...PLATFORM_CONFIG, enableDevTools: false, logLevel: 'error' as const };
  if (platform) {
    config.platform = platform;
  }

  return createPlatformContainer(config);
}

/**
 * Create Test Container
 * Container for testing with mock services
 */
export function createTestContainer(mocks?: Record<string, any>, platform: Platform = 'web'): Container {
  const config = { ...PLATFORM_CONFIG, platform, enableDevTools: true, logLevel: 'debug' as const };
  const container = createPlatformContainer(config);

  // Register mock services if provided
  if (mocks) {
    Object.entries(mocks).forEach(([token, mockService]) => {
      container.registerInstanceByToken(token as TypeKeys, mockService);
    });
  }

  return container;
}

/**
 * Get Container Statistics
 * Returns container information for debugging and monitoring
 */
export function getContainerStats(container: Container) {
  return container.getStats();
}

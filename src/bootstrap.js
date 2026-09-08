import { tokenRefreshService } from './services/hook/auth/tokenRefreshService.js';
import { getChats } from './services/data/useChatData.js';
import { getNotifications } from './services/data/useNotificationData.js';
import { NotificationService, registerNotificationService, registerNotificationProviders } from './modules/notification/index.js';
import { LoggerService, registerLoggerService } from './modules/logging/index.js';
import { ConnectivityService, registerConnectivityService } from './modules/connectivity/index.js';
import { PersistenceService, registerPersistenceService } from './modules/persistence/index.js';
import { ConfigService, registerConfigService } from './modules/config/index.js';
import { userStatusSocketService } from './services/hook/chat/userStatusSocketService.js';
import { useChatSocket } from './services/hook/chat/chatSocketService.js';
import { NetworkService, registerNetworkService } from '@/modules/network';
import { WebSocketService, registerWebSocketService } from '@/modules/websocket';
import { CacheService, registerCacheService } from '@/modules/cache';
import { StoreService, registerStoreService } from '@/modules/store';
import { ServiceRegistry } from './core/ServiceRegistry.js';
import { ValidationService, registerValidationService } from '@/modules/validation';
import { OfflineService, registerPWAService } from './modules/pwa/index.js';
import { RouterService, registerRouterService } from './modules/router/index.js';
import { ErrorService, registerErrorService } from './modules/error/index.js';
import { feedService } from './services/hook/feed/feedService.js';
import { postService } from './services/hook/feed/postService.js';
import { reactionService } from './services/hook/feed/reactionService.js';
import { chatService } from './services/hook/chat/chatService.js';
import { getComments } from './services/data/useCommentData.js';
import { getPostByIdFn } from './services/data/usePostData.js';
import { getUserById } from './services/data/useUserData.js';
import { getSignedUserElseThrow } from './api/queries/useUserQueryCache.js';
import batchShareFormService from './services/hook/chat/batchShareFormService.js';
import { messageService } from './services/hook/chat/messageService.js';
import chatQueryService from './services/hook/chat/chatQueryService.js';
import { createSearch } from './services/hook/search/searchService.js';
import { commentService } from './services/hook/feed/commentService.js';
import { commentFormService } from './services/hook/feed/commentFormService.js';
import { replyFormService } from './services/hook/feed/replyFormService.js';
import { createPostFormService } from './services/hook/feed/createPostFormService';
import { editPostFormService } from './services/hook/feed/editPostFormService';
import { createCommentFormService } from './services/hook/feed/createCommentFormService';
import { editCommentFormService } from './services/hook/feed/editCommentFormService';
import { createRepostFormService } from './services/hook/feed/createRepostFormService';
import { savePost } from './services/data/usePostData';
import { pollService } from './services/hook/feed/pollService';
import { repostService } from './services/hook/feed/repostService';
import { getFollowers, getFollowings } from './services/data/useUserData.js';
import { getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId } from './services/data/usePostData.js';
import { getSignedUser } from './api/queries/useUserQueryCache.js';
import { createProfileSettings } from './services/hook/profile/profileSettingsService.js';
import { uploadProfilePhoto } from './services/data/useUserData.js';
import { toggleFollow } from './services/data/useUserData.js';
import { useAuthStore, useThemeStore, viewStore } from '@/modules/store/stores.js';
import { notificationManager } from './services/hook/notification/notificationManager.js';
import { notificationDisplay } from './services/hook/notification/notificationDisplay.js';

// Wire L2 notification implementations into the L0 facade
registerNotificationProviders({
  socketService: notificationManager,
  badgeService: notificationDisplay,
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
    name: 'chatSocket',
    init: () => useChatSocket(),
  },
  {
    name: 'notificationSocket',
    init: () => NotificationService.createSocketService(),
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
  // Domain services (L2) - register directly as they don't have registration functions yet
  ServiceRegistry.register('feed', feedService);
  ServiceRegistry.register('post', postService);
  ServiceRegistry.register('reaction', reactionService);
  ServiceRegistry.register('chat', chatService);
  ServiceRegistry.register('comments', getComments);
  ServiceRegistry.register('getPost', getPostByIdFn);
  ServiceRegistry.register('getUser', getUserById);
  ServiceRegistry.register('getUserElseThrow', getSignedUserElseThrow);
  ServiceRegistry.register('batchShareForm', batchShareFormService);
  ServiceRegistry.register('message', messageService);
  ServiceRegistry.register('chatQuery', chatQueryService);
  ServiceRegistry.register('createSearch', createSearch);
  ServiceRegistry.register('comment', commentService);
  ServiceRegistry.register('commentForm', commentFormService);
  ServiceRegistry.register('replyForm', replyFormService);
  ServiceRegistry.register('createPostForm', createPostFormService);
  ServiceRegistry.register('editPostForm', editPostFormService);
  ServiceRegistry.register('createCommentForm', createCommentFormService);
  ServiceRegistry.register('editCommentForm', editCommentFormService);
  ServiceRegistry.register('createRepostForm', createRepostFormService);
  ServiceRegistry.register('savePost', savePost);
  ServiceRegistry.register('poll', pollService);
  ServiceRegistry.register('repost', repostService);
  ServiceRegistry.register('getFollowers', getFollowers);
  ServiceRegistry.register('getFollowings', getFollowings);
  ServiceRegistry.register('getPostsByUserId', getPostsByUserId);
  ServiceRegistry.register('getRepliedPostsByUserId', getRepliedPostsByUserId);
  ServiceRegistry.register('getSavedPostsByUserId', getSavedPostsByUserId);
  ServiceRegistry.register('getSignedUser', getSignedUser);
  ServiceRegistry.register('profileSettings', createProfileSettings);
  ServiceRegistry.register('uploadProfilePhoto', uploadProfilePhoto);
  ServiceRegistry.register('toggleFollow', toggleFollow);
  ServiceRegistry.register('notificationService', NotificationService.createBadgeService);
  ServiceRegistry.register('themeStore', useThemeStore);
  ServiceRegistry.register('viewStore', viewStore);
  ServiceRegistry.register('connectivity', ConnectivityService);
  ServiceRegistry.register('persistence', PersistenceService);
  ServiceRegistry.register('config', ConfigService);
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

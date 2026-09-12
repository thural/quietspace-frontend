import { ServiceRegistry } from './core/ServiceRegistry.js';
import { registerNotificationService, registerNotificationProviders } from './modules/notification/index.js';
import { LoggerService, registerLoggerService } from './modules/logging/index.js';
import { registerConnectivityService } from './modules/connectivity/index.js';
import { registerPersistenceService } from './modules/persistence/index.js';
import { registerConfigService } from './modules/config/index.js';
import { NetworkService, registerNetworkService } from '@/modules/network';
import { WebSocketService, registerWebSocketService } from '@/modules/websocket';
import { CacheService, registerCacheService } from '@/modules/cache';
import { StoreService, registerStoreService } from '@/modules/store';
import { ValidationService, registerValidationService } from '@/modules/validation';
import { OfflineService, registerPWAService } from './modules/pwa/index.js';
import { RouterService, registerRouterService } from './modules/router/index.js';
import { ErrorService, registerErrorService } from './modules/error/index.js';
import { feedService } from './services/feed/FeedService.js';
import { postService } from './services/post/PostService.js';
import { reactionService } from './services/reaction/ReactionService.js';
import { chatService } from './services/chat/ChatService.js';
import { chatMessagingService } from './services/chat/ChatMessagingService.js';
import { chatQueryService } from './services/chat/ChatQueryService.js';
import { commentFormService } from './services/feed/CommentFormService.js';
import { replyFormService } from './services/feed/ReplyFormService.js';
import { createPostFormService } from './services/feed/CreatePostFormService.js';
import { editPostFormService } from './services/feed/EditPostFormService.js';
import { createCommentFormService } from './services/feed/CreateCommentFormService.js';
import { editCommentFormService } from './services/feed/EditCommentFormService.js';
import { createRepostFormService } from './services/feed/CreateRepostFormService.js';
import { pollService } from './services/poll/PollService.js';
import { repostService } from './services/repost/RepostService.js';
import { useAuthStore, useThemeStore, viewStore } from '@/modules/store/stores.js';
import { commentService } from './services/comment/CommentService.js';
import { initStompService, getStompService } from './services/socket/StompService.js';
import { authService } from './services/auth/AuthService.js';
import { loginFormService } from './services/auth/LoginFormService.js';
import { signupFormService } from './services/auth/SignupFormService.js';
import { activationFormService } from './services/auth/ActivationFormService.js';
import { signoutService } from './services/auth/SignoutService.js';
import { userService } from './services/user/UserService.js';
import { profileService } from './services/profile/ProfileService.js';
import { searchService } from './services/search/SearchService.js';
import { notificationService } from './services/notification/NotificationService.js';
import { batchShareFormService } from './services/chat/BatchShareFormService.js';
import { messageService } from './services/chat/MessageService.js';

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
export function initializeServices() {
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
  // Domain services (L2)
  ServiceRegistry.register('feed', feedService);
  ServiceRegistry.register('post', postService);
  ServiceRegistry.register('reaction', reactionService);
  ServiceRegistry.register('chat', chatService);
  ServiceRegistry.register('chatMessaging', chatMessagingService);
  ServiceRegistry.register('chatQuery', chatQueryService);
  ServiceRegistry.register('comments', commentService);
  ServiceRegistry.register('poll', pollService);
  ServiceRegistry.register('repost', repostService);
  ServiceRegistry.register('createPostForm', createPostFormService);
  ServiceRegistry.register('editPostForm', editPostFormService);
  ServiceRegistry.register('createCommentForm', createCommentFormService);
  ServiceRegistry.register('editCommentForm', editCommentFormService);
  ServiceRegistry.register('createRepostForm', createRepostFormService);
  ServiceRegistry.register('replyForm', replyFormService);
  ServiceRegistry.register('commentForm', commentFormService);
  ServiceRegistry.register('stomp', getStompService());
  ServiceRegistry.register('auth', authService);
  ServiceRegistry.register('loginForm', loginFormService);
  ServiceRegistry.register('signupForm', signupFormService);
  ServiceRegistry.register('activationForm', activationFormService);
  ServiceRegistry.register('signout', signoutService);
  ServiceRegistry.register('user', userService);
  ServiceRegistry.register('profile', profileService);
  ServiceRegistry.register('search', searchService);
  ServiceRegistry.register('notification', notificationService);
  ServiceRegistry.register('batchShareForm', batchShareFormService);
  ServiceRegistry.register('message', messageService);

  // Inject cross-service dependencies (L2-L2 injection)
  chatMessagingService.setUserService(userService);
  chatMessagingService.setChatService(chatService);
  chatQueryService.setUserService(userService);
  const { store } = ServiceRegistry.getAll();
  notificationService.setGetSignedUser(store.getSignedUser.bind(store));
  searchService.setUserService(userService);
  searchService.setPostService(postService);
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
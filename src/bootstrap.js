import { tokenRefreshService } from './services/hook/auth/tokenRefreshService.js';
import { getChats } from './services/data/useChatData.js';
import { getNotifications } from './services/data/useNotificationData.js';
import { NotificationService } from './modules/notification/index.js';
import { LoggerService } from './modules/logging/index.js';
import { ConnectivityService } from './modules/connectivity/index.js';
import { PersistenceService } from './modules/persistence/index.js';
import { ConfigService } from './modules/config/index.js';
import { userStatusSocketService } from './services/hook/chat/userStatusSocketService.js';
import { useChatSocket } from './services/socket/useChatSocket.js';
import { StompService } from './services/socket/StompService.js';
import { NetworkService } from '@/modules/network';
import { WebSocketService } from '@/modules/websocket';
import { CacheService } from '@/modules/cache';
import { StoreService } from '@/modules/store';
import { ServiceRegistry } from './core/ServiceRegistry.js';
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
import { useThemeStore, viewStore } from './services/store/zustand.js';
import { ValidationService } from '@/modules/validation';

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
  ServiceRegistry.register('stomp', StompService);
  ServiceRegistry.register('network', NetworkService);
  ServiceRegistry.register('websocket', WebSocketService);
  ServiceRegistry.register('cache', CacheService);
  ServiceRegistry.register('store', StoreService);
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
  ServiceRegistry.register('validation', ValidationService);
  ServiceRegistry.register('logger', LoggerService);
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

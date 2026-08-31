# DIP Remediation Plan: Dependency Injection for Testability & Decoupling

## Status: NOT STARTED (0% complete)

## Current Codebase State (as of sync)

**No DI infrastructure exists.** The codebase currently uses:
- **Hard-coded imports** in all view components and services
- **Singleton pattern** for `StompService` (exported as `export const StompService = new StompServiceImpl()`)
- **Direct Zustand store imports** (`useAuthStore`, `useChatStore`, etc.) in services and views
- **Service registry pattern** in `bootstrap.js` for initialization (not DI)
- **665+ existing tests** (mostly integration-style with JSDOM)

**Key files with hard dependencies:**
- `src/services/socket/StompService.js` — Singleton + direct `useAuthStore` import
- `src/services/store/zustand.js` — Multiple Zustand stores exported directly
- `src/services/data/usePostData.js` — Direct imports: `useAuthStore`, `usePostQueryCache`, API requests
- `src/services/hook/feed/postService.js` — Direct imports: `getComments`, `deletePost`, `reactionService`, `navigatePath`, `canMutate`
- `src/components/feed/post/PostCard.js` — Direct import: `postService`, `reactionService`
- `src/components/notification/list/NotificationList.js` — Direct import: `getNotifications`
- `src/components/feed/comment/CommentPanel.js` — Direct import: `getComments` (as `useGetComments`)
- `src/components/chat/message/ChatPanel.js` — Direct import: `chatService`
- `src/components/auth/LoginForm.js` — Direct import: `loginFormService`

## Objective

Eliminate all hard-coupled `import` dependencies on services, stores, and infrastructure from view components and service modules. Replace with constructor-injected dependencies to enable:
- **Unit testing** with mocked dependencies (no JSDOM/IndexedDB needed for most tests)
- **Decoupled development** — views don't know implementation details of data/services
- **Parallel development** — services and views can be developed independently
- **Runtime configurability** — swap implementations (e.g., REST vs GraphQL, mock vs real)

---

## Dependency Graph & Implementation Order

| Phase | Target | Dependents | Risk | Est. Files |
|-------|--------|------------|------|------------|
| 1 | DI Token Registry + Container | 0 new | Minimal | 2 new files |
| 2 | Infrastructure Services (Stomp, Store, Cache) | ~25 services/views | Low | 4 files |
| 3 | Data Services (Post, Comment, Notification, Chat, User, Reaction) | ~25 views | Medium | 6 files |
| 4 | Domain Services (Feed, Auth, Chat, Notification, Search, Profile) | ~20 views | Medium | 15 files |
| 5 | View Components — Feed (PostCard, NotificationList, CommentPanel, RepostCard, PostLoader, PostReplyCard) | 0 new | Medium | 6 files |
| 6 | View Components — Chat (ChatPanel, MessageList, ChatSidebar, ChatContainer) | 0 new | Medium | 4 files |
| 7 | View Components — Auth (Login, Signup, Activation) | 0 new | Low | 3 files |
| 8 | View Components — Settings, Profile, Search, Navbar, FeedContainer | 0 new | Low | 6 files |
| 9 | Bootstrap Refactor + Registration | 0 new | Low | 1 file |
| 10 | Test Infrastructure & Migration | All | Low | New test files |

---

## Phase 1: DI Token Registry & Container

### New Files

**`src/core/di-tokens.js`** — Centralized dependency identifiers
```js
export const DI = Object.freeze({
  // Infrastructure
  STOMP_CLIENT: Symbol('stompClient'),
  AUTH_STORE: Symbol('authStore'),
  NOTIFICATION_STORE: Symbol('notificationStore'),
  VIEW_STORE: Symbol('viewStore'),
  THEME_STORE: Symbol('themeStore'),
  CHAT_STORE: Symbol('chatStore'),
  STOMP_STORE: Symbol('stompStore'),
  QUERY_CACHE: Symbol('queryCache'),
  ROUTER: Symbol('router'),
  EVENT_BUS: Symbol('eventBus'),

  // Data Services
  POST_DATA: Symbol('postData'),
  COMMENT_DATA: Symbol('commentData'),
  NOTIFICATION_DATA: Symbol('notificationData'),
  CHAT_DATA: Symbol('chatData'),
  USER_DATA: Symbol('userData'),
  REACTION_DATA: Symbol('reactionData'),

  // Domain Services (Feed)
  POST_SERVICE: Symbol('postService'),
  COMMENT_SERVICE: Symbol('commentService'),
  REPOST_SERVICE: Symbol('repostService'),
  REACTION_SERVICE: Symbol('reactionService'),
  POLL_SERVICE: Symbol('pollService'),
  FEED_SERVICE: Symbol('feedService'),
  CREATE_POST_FORM_SERVICE: Symbol('createPostFormService'),
  EDIT_POST_FORM_SERVICE: Symbol('editPostFormService'),
  CREATE_COMMENT_FORM_SERVICE: Symbol('createCommentFormService'),
  EDIT_COMMENT_FORM_SERVICE: Symbol('editCommentFormService'),
  CREATE_REPOST_FORM_SERVICE: Symbol('createRepostFormService'),
  REPLY_FORM_SERVICE: Symbol('replyFormService'),
  REPLIED_COMMENT_SERVICE: Symbol('repliedCommentService'),

  // Domain Services (Auth)
  LOGIN_FORM_SERVICE: Symbol('loginFormService'),
  SIGNUP_FORM_SERVICE: Symbol('signupFormService'),
  ACTIVATION_FORM_SERVICE: Symbol('activationFormService'),
  TOKEN_REFRESH_SERVICE: Symbol('tokenRefreshService'),
  JWT_AUTH_SERVICE: Symbol('jwtAuthService'),
  AUTH_ACTIONS_SERVICE: Symbol('authActionsService'),

  // Domain Services (Chat)
  CHAT_SOCKET_SERVICE: Symbol('chatSocketService'),
  CHAT_SERVICE: Symbol('chatService'),
  CHAT_QUERY_SERVICE: Symbol('chatQueryService'),
  CHAT_MESSAGING_SERVICE: Symbol('chatMessagingService'),
  USER_STATUS_SOCKET_SERVICE: Symbol('userStatusSocketService'),
  CHAT_HANDLER: Symbol('chatHandler'),
  BATCH_SHARE_FORM_SERVICE: Symbol('batchShareFormService'),

  // Domain Services (Notification)
  NOTIFICATION_SOCKET_SERVICE: Symbol('notificationSocketService'),
  NOTIFICATION_SERVICE: Symbol('notificationService'),

  // Domain Services (Search & Profile)
  SEARCH_SERVICE: Symbol('searchService'),
  USER_SEARCH_SERVICE: Symbol('userSearchService'),
  POST_SEARCH_SERVICE: Symbol('postSearchService'),
  DEBOUNCE_SERVICE: Symbol('debounceService'),
  PROFILE_SETTINGS_SERVICE: Symbol('profileSettingsService'),

  // View Factories (Feed)
  POST_CARD_VIEW: Symbol('postCardView'),
  REPOST_CARD_VIEW: Symbol('repostCardView'),
  POST_LOADER_VIEW: Symbol('postLoaderView'),
  POST_REPLY_CARD_VIEW: Symbol('postReplyCardView'),
  NOTIFICATION_LIST_VIEW: Symbol('notificationListView'),
  COMMENT_PANEL_VIEW: Symbol('commentPanelView'),

  // View Factories (Chat)
  CHAT_PANEL_VIEW: Symbol('chatPanelView'),
  MESSAGE_LIST_VIEW: Symbol('messageListView'),
  CHAT_SIDEBAR_VIEW: Symbol('chatSidebarView'),
  CHAT_CONTAINER_VIEW: Symbol('chatContainerView'),

  // View Factories (Auth)
  LOGIN_FORM_VIEW: Symbol('loginFormView'),
  SIGNUP_FORM_VIEW: Symbol('signupFormView'),
  ACTIVATION_FORM_VIEW: Symbol('activationFormView'),

  // View Factories (Other)
  SETTING_CONTAINER_VIEW: Symbol('settingContainerView'),
  PROFILE_CONTAINER_VIEW: Symbol('profileContainerView'),
  USER_PROFILE_CONTAINER_VIEW: Symbol('userProfileContainerView'),
  SEARCH_CONTAINER_VIEW: Symbol('searchContainerView'),
  NAVBAR_VIEW: Symbol('navbarView'),
  FEED_CONTAINER_VIEW: Symbol('feedContainerView'),
  POST_CONTAINER_VIEW: Symbol('postContainerView'),
  NOTIFICATION_CONTAINER_VIEW: Symbol('notificationContainerView'),

  // Utilities
  NAVIGATION: Symbol('navigation'),
  ROLES: Symbol('roles'),
  DEBOUNCE: Symbol('debounce'),
});
```

**`src/core/DIContainer.js`** — Minimal container with registration & resolution
```js
import { DI } from './di-tokens';

class DIContainer {
  #registry = new Map();
  #singletons = new Map();

  /** Register a factory (lazy) or instance (eager) */
  register(token, factory, { singleton = true } = {}) {
    this.#registry.set(token, { factory, singleton });
    if (!singleton) return;
    // Pre-warm singleton
    this.#singletons.set(token, factory(this));
  }

  /** Resolve a dependency, recursively resolving its dependencies */
  resolve(token) {
    if (this.#singletons.has(token)) return this.#singletons.get(token);

    const entry = this.#registry.get(token);
    if (!entry) throw new Error(`DI: No registration for ${token.description}`);

    const instance = entry.factory(this);
    if (entry.singleton) this.#singletons.set(token, instance);
    return instance;
  }

  /** Create a child container for scoped overrides (e.g., testing) */
  createScope(overrides = new Map()) {
    const child = new DIContainer();
    child.#registry = new Map(this.#registry);
    child.#singletons = new Map(this.#singletons);
    for (const [token, value] of overrides) child.#singletons.set(token, value);
    return child;
  }

  /** Clear all (for testing) */
  clear() {
    this.#registry.clear();
    this.#singletons.clear();
  }
}

export const container = new DIContainer();
```

---

## Phase 2: Infrastructure Services

### 2.1 StompService — Convert from Singleton to Injectable

**`src/services/socket/StompService.js`** — Remove singleton export, add factory
```js
// BEFORE: export const StompService = new StompServiceImpl();

// AFTER: Export class + factory
export class StompServiceImpl {
  // ... existing implementation unchanged
  // Add configureStompService, getStompServiceConfig exports (already done in OCP phase 19)
}

/** Factory for DI — receives config from container */
export function createStompService({ config = {} } = {}) {
  const service = new StompServiceImpl();
  if (config) service.configure?.(config);
  return service;
}

// For backward compat during transition
export const StompService = createStompService();
```

**Registration in bootstrap** (Phase 9):
```js
import { createStompService } from '@/services/socket/StompService';
import { DI } from '@/core/di-tokens';

container.register(DI.STOMP_CLIENT, () => createStompService());
```

### 2.2 Zustand Stores — Wrap with Adapters

**`src/services/store/zustand.js`** — Currently exports 6 stores directly:
- `useAuthStore` — Authentication state
- `useNotificationStore` — Notification client methods
- `viewStore` — UI overlay state (createPost, editPost, followings, followers)
- `useThemeStore` — Theme preference
- `useChatStore` — Chat state + client methods
- `useStompStore` — STOMP client context

**`src/services/store/storeAdapters.js`** — New adapter file
```js
import { createStore } from '@/core/createStore';
import { useAuthStore, useNotificationStore, viewStore, useThemeStore, useChatStore, useStompStore } from './zustand';

/** Adapter factories for each store — wrap zustand with our createStore API */
export function createAuthStoreAdapter() {
  return createStore({
    isAuthenticated: false,
    isLoading: false,
    isError: false,
    error: null,
    data: null,
  });
}

export function createNotificationStoreAdapter() {
  return createStore({
    clientMethods: {},
    isLoading: false,
    isError: false,
    error: null,
  });
}

export function createViewStoreAdapter() {
  return createStore({
    data: {
      overlay: false,
      createPost: false,
      editPost: false,
      followings: false,
      followers: false,
    },
  });
}

export function createThemeStoreAdapter() {
  return createStore({ data: false });
}

export function createChatStoreAdapter() {
  return createStore({
    data: { activeChatId: null, messageInput: {} },
    clientMethods: {
      sendChatMessage() { console.error("client method is not ready"); },
      deleteChatMessage() { console.error("client method is not ready"); },
      setMessageSeen() { console.error("client method is not ready"); },
      isClientConnected: false,
    },
    isLoading: false,
    isError: false,
    error: null,
  });
}

export function createStompStoreAdapter() {
  return createStore({ clientContext: {} });
}
```

**Registration:**
```js
import { createAuthStoreAdapter, createNotificationStoreAdapter, createViewStoreAdapter,
         createThemeStoreAdapter, createChatStoreAdapter, createStompStoreAdapter } from '@/services/store/storeAdapters';
import { DI } from '@/core/di-tokens';

container.register(DI.AUTH_STORE, () => createAuthStoreAdapter());
container.register(DI.NOTIFICATION_STORE, () => createNotificationStoreAdapter());
container.register(DI.VIEW_STORE, () => createViewStoreAdapter());
container.register(DI.THEME_STORE, () => createThemeStoreAdapter());
container.register(DI.CHAT_STORE, () => createChatStoreAdapter());
container.register(DI.STOMP_STORE, () => createStompStoreAdapter());
```

### 2.3 Query Cache — Already Configurable (OCP Phase 13)

**Registration:**
```js
import { createQueryClient, configureQueryCache } from '@/core/queryCache';
import { DI } from '@/core/di-tokens';

container.register(DI.QUERY_CACHE, (c) => {
  const client = createQueryClient();
  // Optional: configure from env
  return client;
});
```

---

## Phase 3: Data Services

### Pattern: Service Factory with Injected Dependencies

**`src/services/data/usePostData.js`** — Refactor to factory (currently has 15+ exports)
```js
// BEFORE: Direct imports of useAuthStore, usePostQueryCache, postRequests, EventBus

// AFTER: Factory accepting dependencies
export function createPostDataService({ queryCache, apiClient, authStore, eventBus }) {
  return {
    getPagedPosts: (pageParam) => queryCache.fetch(['posts', pageParam], () => apiClient.getPosts(pageParam)),
    getPostById: (postId) => queryCache.fetch(['post', postId], () => apiClient.getPostById(postId)),
    getSavedPostsByUserId: (userId, pageParam) => queryCache.fetch(['savedPosts', userId, pageParam], () => apiClient.getSavedPostsByUserId(userId, pageParam)),
    getRepliedPostsByUserId: (userId, pageParam) => queryCache.fetch(['repliedPosts', userId, pageParam], () => apiClient.getRepliedPostsByUserId(userId, pageParam)),
    getPostsByUserId: (userId, pageParam) => queryCache.fetch(['userPosts', userId, pageParam], () => apiClient.getPostsByUserId(userId, pageParam)),
    createPost: (data) => apiClient.createPost(data).then(post => { queryCache.invalidate(['posts']); eventBus.emit(EVENT.POST_CREATED, { post, source: 'self' }); return post; }),
    createRepost: (data) => apiClient.createRepost(data).then(post => { queryCache.invalidate(['posts']); eventBus.emit(EVENT.POST_CREATED, { post, source: 'repost' }); return post; }),
    savePost: (postId) => apiClient.savePost(postId).then(() => queryCache.invalidate(['posts', 'savedPosts'])),
    editPost: (postData, postId) => apiClient.editPost(postData, postId).then(post => { queryCache.invalidate(['posts']); eventBus.emit(EVENT.POST_UPDATED, { postId, post }); return post; }),
    queryPosts: (queryText) => apiClient.queryPosts(queryText),
    deletePost: (postId) => apiClient.deletePost(postId).then(() => { queryCache.invalidate(['posts']); eventBus.emit(EVENT.POST_DELETED, { postId }); }),
    votePoll: (postId, voteData) => apiClient.votePoll(postId, voteData).then(post => { queryCache.invalidate(['posts']); return post; }),
  };
}
```

**`src/services/data/useCommentData.js`** — Refactor to factory
```js
// BEFORE: Direct imports of useCommentQueryCache, commentRequests, EventBus

// AFTER:
export function createCommentDataService({ queryCache, apiClient, eventBus }) {
  return {
    getComments: (postId) => queryCache.fetch(['comments', postId], () => apiClient.getComments(postId)),
    createComment: (data) => apiClient.createComment(data).then(comment => { queryCache.invalidate(['comments']); eventBus.emit(EVENT.COMMENT_CREATED, { comment }); return comment; }),
    deleteComment: (id) => apiClient.deleteComment(id).then(() => { queryCache.invalidate(['comments']); eventBus.emit(EVENT.COMMENT_DELETED, { commentId: id }); }),
    updateComment: (id, data) => apiClient.updateComment(id, data).then(comment => { queryCache.invalidate(['comments']); eventBus.emit(EVENT.COMMENT_UPDATED, { comment }); return comment; }),
    invalidateComments: (postId) => queryCache.invalidate(['comments', postId]),
  };
}
```

**`src/services/data/useNotificationData.js`** — Refactor to factory
```js
// BEFORE: Direct imports of useNotificationQueryCache, notificationRequests

// AFTER:
export function createNotificationDataService({ queryCache, apiClient }) {
  return {
    getNotifications: () => queryCache.fetch(['notifications'], () => apiClient.getNotifications()),
    markAsRead: (id) => apiClient.markNotificationRead(id).then(() => queryCache.invalidate(['notifications'])),
    invalidateNotifications: () => queryCache.invalidate(['notifications']),
  };
}
```

**`src/services/data/useChatData.js`** — Refactor to factory
```js
// BEFORE: Direct imports of useChatQueryCache, chatRequests

// AFTER:
export function createChatDataService({ queryCache, apiClient }) {
  return {
    getChats: () => queryCache.fetch(['chats'], () => apiClient.getChats()),
    createChat: (data) => apiClient.createChat(data).then(chat => { queryCache.invalidate(['chats']); return chat; }),
    getChatMessages: (chatId) => queryCache.fetch(['chatMessages', chatId], () => apiClient.getChatMessages(chatId)),
    invalidateChats: () => queryCache.invalidate(['chats']),
  };
}
```

**`src/services/data/useUserData.js`** — Refactor to factory
```js
// BEFORE: Direct imports of useUserQueryCache, userRequests

// AFTER:
export function createUserDataService({ queryCache, apiClient }) {
  return {
    getUser: (userId) => queryCache.fetch(['user', userId], () => apiClient.getUser(userId)),
    getUserProfile: (userId) => queryCache.fetch(['userProfile', userId], () => apiClient.getUserProfile(userId)),
    updateUser: (userId, data) => apiClient.updateUser(userId, data).then(user => { queryCache.invalidate(['user', 'userProfile']); return user; }),
    followUser: (userId) => apiClient.followUser(userId).then(() => queryCache.invalidate(['user', 'userProfile'])),
    unfollowUser: (userId) => apiClient.unfollowUser(userId).then(() => queryCache.invalidate(['user', 'userProfile'])),
  };
}
```

**`src/services/data/useReactionData.js`** — Refactor to factory
```js
// BEFORE: Direct imports of useReactionQueryCache, reactionRequests

// AFTER:
export function createReactionDataService({ queryCache, apiClient }) {
  return {
    getReactions: (contentType, contentId) => queryCache.fetch(['reactions', contentType, contentId], () => apiClient.getReactions(contentType, contentId)),
    addReaction: (contentType, contentId, reactionType) => apiClient.addReaction(contentType, contentId, reactionType).then(() => queryCache.invalidate(['reactions', contentType, contentId])),
    removeReaction: (contentType, contentId) => apiClient.removeReaction(contentType, contentId).then(() => queryCache.invalidate(['reactions', contentType, contentId])),
  };
}
```

---

## Phase 4: Domain Services

### 4.1 Feed Services — Inject Data Services + Auth + Navigation

**`src/services/hook/feed/postService.js`** — 7 hard imports → factory
```js
// BEFORE: Direct imports of getSignedUserElseThrow, ContentType, ReactionType, getComments, deletePost, navigatePath, reactionService, canMutate

// AFTER:
export function createPostService({ postData, commentData, authStore, navigation, reactionService, roles }) {
  return (post) => {
    const signedUser = authStore.getState().data;
    const postId = post.id;
    const handleNavigation = () => navigation.navigate(`/feed/${postId}`);
    const handleDeletePost = async () => { await postData.deletePost(postId); };
    const handleReaction = reactionService(postId);
    const handleLike = () => handleReaction(ContentType.POST, ReactionType.LIKE);
    const handleDislike = () => handleReaction(ContentType.POST, ReactionType.DISLIKE);
    const comments = commentData.getComments(postId);
    const commentCount = comments?.data?.page?.totalElements ?? 0;
    const isMutable = roles.canMutate(signedUser, post);
    const hasCommented = comments?.data?.content?.some(c => c.userId === signedUser?.id) ?? false;
    return { comments, commentCount, hasCommented, handleDeletePost, handleLike, handleDislike, isMutable, handleNavigation };
  };
}
```

**`src/services/hook/feed/commentService.js`** — Inject commentData, reactionService, authStore
```js
// BEFORE: Direct imports of getComments, reactionService, getSignedUserElseThrow, useAuthStore

// AFTER:
export function createCommentService({ commentData, reactionService, authStore }) {
  return (postId) => {
    const signedUser = authStore.getState().data;
    const handleReaction = reactionService(postId);
    return { /* ... */ };
  };
}
```

**`src/services/hook/feed/reactionService.js`** — Inject reactionData, authStore
```js
// BEFORE: Direct imports of useReactionData, getSignedUserElseThrow, useAuthStore

// AFTER:
export function createReactionService({ reactionData, authStore }) {
  return (contentId) => ({ /* ... */ });
}
```

**`src/services/hook/feed/repostService.js`** — Inject postData, authStore
```js
// BEFORE: Direct imports of createRepost, getSignedUserElseThrow, useAuthStore

// AFTER:
export function createRepostService({ postData, authStore }) {
  return (post) => ({ /* ... */ });
}
```

**`src/services/hook/feed/pollService.js`** — Inject postData, authStore
```js
// BEFORE: Direct imports of votePoll, getSignedUserElseThrow, useAuthStore

// AFTER:
export function createPollService({ postData, authStore }) {
  return (post) => ({ /* ... */ });
}
```

**`src/services/hook/feed/feedService.js`** — Inject postData, postService, authStore
```js
// BEFORE: Direct imports of getPagedPosts, postService, useAuthStore

// AFTER:
export function createFeedService({ postData, postService, authStore }) {
  return ({ /* ... */ });
}
```

**`src/services/hook/feed/createPostFormService.js`** — Inject postData, authStore
**`src/services/hook/feed/editPostFormService.js`** — Inject postData, authStore
**`src/services/hook/feed/createCommentFormService.js`** — Inject commentData, authStore
**`src/services/hook/feed/editCommentFormService.js`** — Inject commentData, authStore
**`src/services/hook/feed/createRepostFormService.js`** — Inject postData, authStore
**`src/services/hook/feed/replyFormService.js`** — Inject commentData, authStore
**`src/services/hook/feed/repliedCommentService.js`** — Inject commentData

### 4.2 Auth Services — Inject Auth Store + API

**`src/services/hook/auth/loginFormService.js`** — Inject authStore, authenticate API
```js
// BEFORE: import { useAuthStore } from '@/services/store/zustand'

// AFTER:
export function createLoginFormService({ authStore, authenticate }) {
  return ({ setAuthState, authState }) => { /* ... uses authStore instead of useAuthStore ... */ };
}
```

**`src/services/hook/auth/signupFormService.js`** — Inject authStore, register API
**`src/services/hook/auth/activationFormService.js`** — Inject authStore, activate API
**`src/services/hook/auth/tokenRefreshService.js`** — Inject authStore, refreshToken API
**`src/services/hook/auth/jwtAuthService.js`** — Inject authStore, auth API
**`src/services/hook/auth/authActionsService.js`** — Inject authStore, auth API

### 4.3 Chat Services — Inject StompClient + Data Services + Stores

**`src/services/socket/useChatSocket.js`** — Inject stompClient, chatStore, chatData
```js
// BEFORE: import { StompService } from '@/services/socket/StompService.js'

// AFTER:
export function createChatSocketService({ stompClient, chatStore, chatData, chatHandler }) {
  // ... replace StompService.sendMessage with stompClient.sendMessage
  // ... replace StompService.subscribe with stompClient.subscribe
  // ... replace StompService.onConnect with stompClient.onConnect
  return { sendChatMessage, deleteChatMessage, setMessageSeen, ... };
}
```

**`src/services/hook/chat/chatService.js`** — Inject chatData, chatSocketService, authStore
**`src/services/hook/chat/chatQueryService.js`** — Inject chatData, userData
**`src/services/hook/chat/chatMessagingService.js`** — Inject chatSocketService, chatData
**`src/services/hook/chat/userStatusSocketService.js`** — Inject stompClient, chatStore
**`src/services/hook/chat/chatHandler.js`** — Inject chatData, chatMessagingService
**`src/services/hook/chat/batchShareFormService.js`** — Inject chatData, userData

### 4.4 Notification Services — Inject StompClient + Data Services

**`src/services/hook/notification/notificationSocketService.js`** — Inject stompClient, notificationStore, notificationData
```js
// BEFORE: import { StompService } from '@/services/socket/StompService.js'

// AFTER:
export function createNotificationSocketService({ stompClient, notificationStore, notificationData }) {
  // ... replace StompService with stompClient
  return { /* ... */ };
}
```

**`src/services/hook/navbar/notificationService.js`** — Inject notificationData, authStore

### 4.5 Search & Profile Services

**`src/services/hook/search/searchService.js`** — Inject search APIs
**`src/services/hook/search/userSearchService.js`** — Inject userData
**`src/services/hook/search/postSearchService.js`** — Inject postData
**`src/services/hook/search/debounceService.js`** — Pure utility, no deps
**`src/services/hook/profile/profileSettingsService.js`** — Inject userData, authStore

---

## Phase 5: View Components — Feed

### 5.1 PostCard — Inject PostService

**`src/components/feed/post/PostCard.js`** — Currently imports `postService`, `reactionService`, `EventBus`
```js
// BEFORE:
import { postService } from '@/services/hook/feed/postService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { EVENT, on } from '@/core/EventBus';
// constructor: this._postData = postService(post); this._handleLikeClick uses reactionService

// AFTER:
export class PostCardView extends BaseView {
  constructor({ post = null, postService, reactionService, eventBus, isBaseCard = false, ... } = {}) {
    super({ post, isBaseCard, ... });
    this._postService = postService; // INJECTED
    this._reactionService = reactionService; // INJECTED
    this._eventBus = eventBus; // INJECTED
    this._postData = null;
    try {
      if (isRepost(post)) throw new TypeError('object is not post');
      this._postData = this._postService(post); // USE INJECTED
    } catch (error) { this._error = error; }
    this._handleLikeClick = (event) => {
      if (event?.detail?.postId !== post.id) return;
      const handleReaction = this._reactionService(post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
  }
  // ... rest unchanged, use this._postService, this._reactionService, this._eventBus
}

// Factory for DI
export function createPostCardView({ postService, reactionService, eventBus, ...deps }) {
  return (props) => {
    const instance = new PostCardView({ ...props, postService, reactionService, eventBus, ...deps });
    return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
  };
}
```

### 5.2 NotificationList — Inject NotificationData

**`src/components/notification/list/NotificationList.js`** — Currently imports `getNotifications`, `pickNotificationFilter`
```js
// BEFORE: import { getNotifications } from '@/services/data/useNotificationData.js'
// constructor: this._loadData() calls getNotifications()

// AFTER:
export class NotificationListView extends BaseView {
  constructor({ category = 'all', notificationData } = {}) {
    super({ category });
    this._notificationData = notificationData; // INJECTED
    this._pagedData = null;
    this._loaded = false;
    this._loadData();
  }

  async _loadData() {
    try {
      this._pagedData = await this._notificationData.getNotifications(); // USE INJECTED
      this._loaded = true;
      if (this.element) this._renderContent();
    } catch (error) {
      // ... error handling
    }
  }
  // ...
}
```

### 5.3 CommentPanel — Inject CommentData

**`src/components/feed/comment/CommentPanel.js`** — Currently imports `getComments` (as `useGetComments`), `EventBus`
```js
// BEFORE: import { getComments as useGetComments } from '@/services/data/useCommentData'
// import { on, EVENT, createScopedEmitter } from '@/core/EventBus'
// constructor: this._comments = useGetComments(postId)

// AFTER:
export class CommentPanelView extends BaseView {
  constructor({ postId = null, commentData, eventBus, commentRenderers = COMMENT_RENDERERS } = {}) {
    super({ postId, commentRenderers });
    this._commentData = commentData; // INJECTED
    this._eventBus = eventBus; // INJECTED
    this._comments = null;
    this._error = null;
    this._postId = postId;

    // Subscribe to comment lifecycle events via injected eventBus
    this._scoped = this._eventBus.createScopedEmitter();
    this._scoped.on(EVENT.COMMENT_CREATED, (e) => {
      if (e.detail.postId === postId) this._refresh();
    });
    this._scoped.on(EVENT.COMMENT_DELETED, () => this._refresh());
    this.autoDispose(() => this._scoped.destroy());

    if (postId !== undefined) {
      try {
        this._comments = this._commentData.getComments(postId);
      } catch (error) {
        this._error = error;
      }
    }
  }

  async _refresh() {
    if (this._postId === null || this._postId === undefined) return;
    try {
      this._comments = this._commentData.getComments(this._postId);
      if (this.element) {
        this.children.forEach(c => c.destroy());
        this.children = [];
        this.element.innerHTML = '';
        this.mountChildren();
      }
    } catch (e) { /* ignore */ }
  }
  // ...
}
```

### 5.4 RepostCard — Inject PostService

**`src/components/feed/repost/RepostCard.js`** — Currently imports `postService`, `reactionService`

### 5.5 PostLoader — Inject PostData

**`src/components/feed/post/PostLoader.js`** — Currently imports `getPostByIdFn` from usePostData

### 5.6 PostReplyCard — Inject PostService + CommentData

**`src/components/feed/post/PostReplyCard.js`** — Currently imports `postService`, `commentService`

---

## Phase 6: View Components — Chat

### 6.1 ChatPanel — Inject ChatService + StompClient

**`src/components/chat/message/ChatPanel.js`** — Currently imports `chatService`, `EventBus`, `validateIsNotUndefined`
```js
// BEFORE: import { chatService } from '@/services/hook/chat/chatService.js'
// import { EVENT, createScopedEmitter } from '@/core/EventBus'
// import { validateIsNotUndefined } from '@/utils/validations.js'
// constructor: this._data = chatService(validatedChatId)

// AFTER:
export class ChatPanelView extends BaseView {
  constructor({ chatId, chatService, eventBus } = {}) {
    super({ chatId });
    this._chatService = chatService; // INJECTED
    this._eventBus = eventBus; // INJECTED
    this._text = '';
    this._error = null;
    this._data = null;

    try {
      const { chatId: validatedChatId } = validateIsNotUndefined({ chatId: chatId || getChatIdFromUrl() });
      this._data = this._chatService(validatedChatId);
    } catch (error) {
      this._error = error;
    }

    // Auto-update via injected eventBus
    this._scoped = this._eventBus.createScopedEmitter();
    this._scoped.on(EVENT.CHAT_MESSAGE_RECEIVED, (e) => {
      if (e.detail?.message?.chatId === this._chatId) this._refresh();
    });
    this._scoped.on(EVENT.CHAT_MESSAGE_DELETED, (e) => {
      if (e.detail?.chatId === this._chatId) this._refresh();
    });
    this.autoDispose(() => this._scoped.destroy());
  }
  // ...
}

// Factory for DI
export function createChatPanelView({ chatService, eventBus }) {
  return (props) => {
    const instance = new ChatPanelView({ ...props, chatService, eventBus });
    return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
  };
}
```

### 6.2 MessageList — Inject MessageData

**`src/components/chat/message/MessageList.js`** — Currently imports nothing directly but receives data from ChatPanel
```js
// BEFORE: Receives messages, signedUserId, fetchNextPage as props from ChatPanel

// AFTER: Accept messageData service for independent data fetching if needed
export class MessageListView extends BaseView {
  constructor({ messages, signedUserId, hasNextPage, isFetchingNextPage, fetchNextPage, messageData } = {}) {
    super({ messages, signedUserId, hasNextPage, isFetchingNextPage, fetchNextPage });
    this._messageData = messageData; // INJECTED (optional, for auto-refresh)
    // ...
  }
}
```

### 6.3 ChatSidebar — Inject ChatData + UserData

**`src/components/chat/sidebar/ChatSidebar.js`** — Currently imports `getChats`, `useUserQueryCache`

### 6.4 ChatContainer — Inject ChatService + ChatData

**`src/components/chat/ChatContainer.js`** — Currently imports `chatService`, `getChats`

---

## Phase 7: View Components — Auth

### 7.1 LoginForm — Inject LoginFormService

**`src/components/auth/LoginForm.js`** — Currently imports `loginFormService`
```js
// BEFORE: import { loginFormService } from '@/services/hook/auth/loginFormService.js'
// constructor: this._data = loginFormService({ setAuthState, authState })

// AFTER:
export class LoginFormView extends BaseView {
  constructor({ setAuthState, authState, loginFormService } = {}) {
    super({ setAuthState, authState });
    this._loginFormService = loginFormService; // INJECTED
    this._data = this._loginFormService({ setAuthState, authState });
  }
}
```

### 7.2 SignupForm — Inject SignupFormService

**`src/components/auth/SignupForm.js`** — Currently imports `signupFormService`
```js
// BEFORE: import { signupFormService } from '@/services/hook/auth/signupFormService.js'

// AFTER:
export class SignupFormView extends BaseView {
  constructor({ setAuthState, authState, signupFormService } = {}) {
    super({ setAuthState, authState });
    this._signupFormService = signupFormService; // INJECTED
    this._data = this._signupFormService({ setAuthState, authState });
  }
}
```

### 7.3 ActivationForm — Inject ActivationFormService

**`src/components/auth/ActivationForm.js`** — Currently imports `activationFormService`
```js
// BEFORE: import { activationFormService } from '@/services/hook/auth/activationFormService.js'

// AFTER:
export class ActivationFormView extends BaseView {
  constructor({ setAuthState, authState, activationFormService } = {}) {
    super({ setAuthState, authState });
    this._activationFormService = activationFormService; // INJECTED
    this._data = this._activationFormService({ setAuthState, authState });
  }
}
```

---

## Phase 8: Other View Components

### 8.1 Settings — Inject ProfileSettingsService

**`src/components/settings/SettingContainer.js`** — Currently imports `profileSettingsService`
```js
// BEFORE: import { profileSettingsService } from '@/services/hook/profile/profileSettingsService.js'

// AFTER: Inject profileSettingsService
```

**`src/components/settings/ProfilePhotoModifier.js`** — Currently imports `useAuthStore`

### 8.2 Profile — Inject UserData + PostData

**`src/components/profile/ProfileContainer.js`** — Currently imports `getPostsByUserId`, `getSavedPostsByUserId`, `getRepliedPostsByUserId` from usePostData
```js
// BEFORE: import { getPostsByUserId, getSavedPostsByUserId, getRepliedPostsByUserId } from '@/services/data/usePostData.js'

// AFTER: Inject postData, userData
```

**`src/components/profile/UserProfileContainer.js`** — Currently imports `getUserProfile`, `followUser`, `unfollowUser` from useUserData

**`src/components/profile/tabs/ProfileTabs.js`** — Child component, receives data from parent

**`src/components/profile/connections/UserConnections.js`** — Currently imports `searchService`

### 8.3 Search — Inject SearchService + UserData + PostData

**`src/components/search/SearchContainer.js`** — Currently imports `searchService`, `userSearchService`, `postSearchService`
```js
// BEFORE: import { searchService } from '@/services/hook/search/searchService.js'

// AFTER: Inject searchService, userData, postData
```

**`src/components/search/base/SearchBar.js`** — Currently imports `debounceService`

### 8.4 Navbar — Inject AuthStore + Navigation + NotificationService

**`src/components/navbar/Navbar.js`** — Currently imports `useAuthStore`, `useNotificationStore`, `useThemeStore`, `navigationService`
```js
// BEFORE: import { useAuthStore, useNotificationStore, useThemeStore } from '@/services/store/zustand'
// import { navigatePath } from '@/services/hook/shared/navigationService.js'

// AFTER: Inject authStore, notificationStore, themeStore, navigation
```

### 8.5 FeedContainer — Inject PostData + PostService

**`src/components/feed/FeedContainer.js`** — Currently imports `getPagedPosts` from usePostData, `feedService`
```js
// BEFORE: import { getPagedPosts } from '@/services/data/usePostData.js'
// import { feedService } from '@/services/hook/feed/feedService.js'

// AFTER: Inject postData, postService, feedService
```

### 8.6 PostContainer — Inject PostData

**`src/components/feed/PostContainer.js`** — Currently imports `getPostByIdFn` from usePostData

### 8.7 NotificationContainer — Inject NotificationData

**`src/components/notification/NotificationContainer.js`** — Currently imports `getNotifications` from useNotificationData

---

## Phase 9: Bootstrap Refactor

### 9.1 New Bootstrap with DI

**`src/bootstrap.js`** — Complete rewrite
```js
import { container } from '@/core/DIContainer';
import { DI } from '@/core/di-tokens';

// --- Infrastructure ---
import { createStompService } from '@/services/socket/StompService';
import { createAuthStoreAdapter, createNotificationStoreAdapter, createViewStoreAdapter,
         createThemeStoreAdapter, createChatStoreAdapter, createStompStoreAdapter } from '@/services/store/storeAdapters';
import { createQueryClient } from '@/core/queryCache';

// --- Data Services ---
import { createPostDataService } from '@/services/data/usePostData';
import { createCommentDataService } from '@/services/data/useCommentData';
import { createNotificationDataService } from '@/services/data/useNotificationData';
import { createChatDataService } from '@/services/data/useChatData';
import { createUserDataService } from '@/services/data/useUserData';
import { createReactionDataService } from '@/services/data/useReactionData';

// --- Domain Services (Feed) ---
import { createPostService } from '@/services/hook/feed/postService';
import { createCommentService } from '@/services/hook/feed/commentService';
import { createRepostService } from '@/services/hook/feed/repostService';
import { createReactionService } from '@/services/hook/feed/reactionService';
import { createPollService } from '@/services/hook/feed/pollService';
import { createFeedService } from '@/services/hook/feed/feedService';
import { createCreatePostFormService } from '@/services/hook/feed/createPostFormService';
import { createEditPostFormService } from '@/services/hook/feed/editPostFormService';
import { createCreateCommentFormService } from '@/services/hook/feed/createCommentFormService';
import { createEditCommentFormService } from '@/services/hook/feed/editCommentFormService';
import { createCreateRepostFormService } from '@/services/hook/feed/createRepostFormService';
import { createReplyFormService } from '@/services/hook/feed/replyFormService';
import { createRepliedCommentService } from '@/services/hook/feed/repliedCommentService';

// --- Domain Services (Auth) ---
import { createLoginFormService } from '@/services/hook/auth/loginFormService';
import { createSignupFormService } from '@/services/hook/auth/signupFormService';
import { createActivationFormService } from '@/services/hook/auth/activationFormService';
import { createTokenRefreshService } from '@/services/hook/auth/tokenRefreshService';
import { createJwtAuthService } from '@/services/hook/auth/jwtAuthService';
import { createAuthActionsService } from '@/services/hook/auth/authActionsService';

// --- Domain Services (Chat) ---
import { createChatSocketService } from '@/services/socket/useChatSocket';
import { createChatService } from '@/services/hook/chat/chatService';
import { createChatQueryService } from '@/services/hook/chat/chatQueryService';
import { createChatMessagingService } from '@/services/hook/chat/chatMessagingService';
import { createUserStatusSocketService } from '@/services/hook/chat/userStatusSocketService';
import { createChatHandler } from '@/services/hook/chat/chatHandler';
import { createBatchShareFormService } from '@/services/hook/chat/batchShareFormService';

// --- Domain Services (Notification) ---
import { createNotificationSocketService } from '@/services/hook/notification/notificationSocketService';
import { createNotificationService } from '@/services/hook/navbar/notificationService';

// --- Domain Services (Search & Profile) ---
import { createSearchService } from '@/services/hook/search/searchService';
import { createUserSearchService } from '@/services/hook/search/userSearchService';
import { createPostSearchService } from '@/services/hook/search/postSearchService';
import { createDebounceService } from '@/services/hook/search/debounceService';
import { createProfileSettingsService } from '@/services/hook/profile/profileSettingsService';

// --- Shared ---
import { createNavigationService } from '@/services/hook/shared/navigationService';
import { createRolesService } from '@/constants/roles';

// --- View Factories (Feed) ---
import { createPostCardView } from '@/components/feed/post/PostCard';
import { createRepostCardView } from '@/components/feed/repost/RepostCard';
import { createPostLoaderView } from '@/components/feed/post/PostLoader';
import { createPostReplyCardView } from '@/components/feed/post/PostReplyCard';
import { createNotificationListView } from '@/components/notification/list/NotificationList';
import { createCommentPanelView } from '@/components/feed/comment/CommentPanel';

// --- View Factories (Chat) ---
import { createChatPanelView } from '@/components/chat/message/ChatPanel';
import { createMessageListView } from '@/components/chat/message/MessageList';
import { createChatSidebarView } from '@/components/chat/sidebar/ChatSidebar';
import { createChatContainerView } from '@/components/chat/ChatContainer';

// --- View Factories (Auth) ---
import { createLoginFormView } from '@/components/auth/LoginForm';
import { createSignupFormView } from '@/components/auth/SignupForm';
import { createActivationFormView } from '@/components/auth/ActivationForm';

// --- View Factories (Other) ---
import { createSettingContainerView } from '@/components/settings/SettingContainer';
import { createProfileContainerView } from '@/components/profile/ProfileContainer';
import { createUserProfileContainerView } from '@/components/profile/UserProfileContainer';
import { createSearchContainerView } from '@/components/search/SearchContainer';
import { createNavbarView } from '@/components/navbar/Navbar';
import { createFeedContainerView } from '@/components/feed/FeedContainer';
import { createPostContainerView } from '@/components/feed/PostContainer';
import { createNotificationContainerView } from '@/components/notification/NotificationContainer';

/** Initialize the DI container with all registrations */
export function initializeContainer() {
  // Infrastructure
  container.register(DI.STOMP_CLIENT, () => createStompService());
  container.register(DI.AUTH_STORE, () => createAuthStoreAdapter());
  container.register(DI.NOTIFICATION_STORE, () => createNotificationStoreAdapter());
  container.register(DI.VIEW_STORE, () => createViewStoreAdapter());
  container.register(DI.THEME_STORE, () => createThemeStoreAdapter());
  container.register(DI.CHAT_STORE, () => createChatStoreAdapter());
  container.register(DI.STOMP_STORE, () => createStompStoreAdapter());
  container.register(DI.QUERY_CACHE, () => createQueryClient());

  // Data Services (depend on QUERY_CACHE + API clients)
  container.register(DI.POST_DATA, (c) => createPostDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createPostApiClient(),
    authStore: c.resolve(DI.AUTH_STORE),
    eventBus: c.resolve(DI.EVENT_BUS),
  }));
  container.register(DI.COMMENT_DATA, (c) => createCommentDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createCommentApiClient(),
    eventBus: c.resolve(DI.EVENT_BUS),
  }));
  container.register(DI.NOTIFICATION_DATA, (c) => createNotificationDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createNotificationApiClient(),
  }));
  container.register(DI.CHAT_DATA, (c) => createChatDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createChatApiClient(),
  }));
  container.register(DI.USER_DATA, (c) => createUserDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createUserApiClient(),
  }));
  container.register(DI.REACTION_DATA, (c) => createReactionDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createReactionApiClient(),
  }));

  // Domain Services (Feed)
  container.register(DI.POST_SERVICE, (c) => createPostService({
    postData: c.resolve(DI.POST_DATA),
    commentData: c.resolve(DI.COMMENT_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
    navigation: c.resolve(DI.NAVIGATION),
    reactionService: c.resolve(DI.REACTION_SERVICE),
    roles: c.resolve(DI.ROLES),
  }));
  container.register(DI.COMMENT_SERVICE, (c) => createCommentService({
    commentData: c.resolve(DI.COMMENT_DATA),
    reactionService: c.resolve(DI.REACTION_SERVICE),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.REPOST_SERVICE, (c) => createRepostService({
    postData: c.resolve(DI.POST_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.REACTION_SERVICE, (c) => createReactionService({
    reactionData: c.resolve(DI.REACTION_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.POLL_SERVICE, (c) => createPollService({
    postData: c.resolve(DI.POST_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.FEED_SERVICE, (c) => createFeedService({
    postData: c.resolve(DI.POST_DATA),
    postService: c.resolve(DI.POST_SERVICE),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.CREATE_POST_FORM_SERVICE, (c) => createCreatePostFormService({
    postData: c.resolve(DI.POST_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.EDIT_POST_FORM_SERVICE, (c) => createEditPostFormService({
    postData: c.resolve(DI.POST_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.CREATE_COMMENT_FORM_SERVICE, (c) => createCreateCommentFormService({
    commentData: c.resolve(DI.COMMENT_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.EDIT_COMMENT_FORM_SERVICE, (c) => createEditCommentFormService({
    commentData: c.resolve(DI.COMMENT_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.CREATE_REPOST_FORM_SERVICE, (c) => createCreateRepostFormService({
    postData: c.resolve(DI.POST_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.REPLY_FORM_SERVICE, (c) => createReplyFormService({
    commentData: c.resolve(DI.COMMENT_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.REPLIED_COMMENT_SERVICE, (c) => createRepliedCommentService({
    commentData: c.resolve(DI.COMMENT_DATA),
  }));

  // Domain Services (Auth)
  container.register(DI.LOGIN_FORM_SERVICE, (c) => createLoginFormService({
    authStore: c.resolve(DI.AUTH_STORE),
    authenticate: createAuthenticateApi(),
  }));
  container.register(DI.SIGNUP_FORM_SERVICE, (c) => createSignupFormService({
    authStore: c.resolve(DI.AUTH_STORE),
    register: createRegisterApi(),
  }));
  container.register(DI.ACTIVATION_FORM_SERVICE, (c) => createActivationFormService({
    authStore: c.resolve(DI.AUTH_STORE),
    activate: createActivateApi(),
  }));
  container.register(DI.TOKEN_REFRESH_SERVICE, (c) => createTokenRefreshService({
    authStore: c.resolve(DI.AUTH_STORE),
    refreshToken: createRefreshTokenApi(),
  }));
  container.register(DI.JWT_AUTH_SERVICE, (c) => createJwtAuthService({
    authStore: c.resolve(DI.AUTH_STORE),
    authApi: createAuthApi(),
  }));
  container.register(DI.AUTH_ACTIONS_SERVICE, (c) => createAuthActionsService({
    authStore: c.resolve(DI.AUTH_STORE),
    authApi: createAuthApi(),
  }));

  // Domain Services (Chat)
  container.register(DI.CHAT_SOCKET_SERVICE, (c) => createChatSocketService({
    stompClient: c.resolve(DI.STOMP_CLIENT),
    chatStore: c.resolve(DI.CHAT_STORE),
    chatData: c.resolve(DI.CHAT_DATA),
    chatHandler: c.resolve(DI.CHAT_HANDLER),
  }));
  container.register(DI.CHAT_SERVICE, (c) => createChatService({
    chatData: c.resolve(DI.CHAT_DATA),
    chatSocketService: c.resolve(DI.CHAT_SOCKET_SERVICE),
    authStore: c.resolve(DI.AUTH_STORE),
  }));
  container.register(DI.CHAT_QUERY_SERVICE, (c) => createChatQueryService({
    chatData: c.resolve(DI.CHAT_DATA),
    userData: c.resolve(DI.USER_DATA),
  }));
  container.register(DI.CHAT_MESSAGING_SERVICE, (c) => createChatMessagingService({
    chatSocketService: c.resolve(DI.CHAT_SOCKET_SERVICE),
    chatData: c.resolve(DI.CHAT_DATA),
  }));
  container.register(DI.USER_STATUS_SOCKET_SERVICE, (c) => createUserStatusSocketService({
    stompClient: c.resolve(DI.STOMP_CLIENT),
    chatStore: c.resolve(DI.CHAT_STORE),
  }));
  container.register(DI.CHAT_HANDLER, (c) => createChatHandler({
    chatData: c.resolve(DI.CHAT_DATA),
    chatMessagingService: c.resolve(DI.CHAT_MESSAGING_SERVICE),
  }));
  container.register(DI.BATCH_SHARE_FORM_SERVICE, (c) => createBatchShareFormService({
    chatData: c.resolve(DI.CHAT_DATA),
    userData: c.resolve(DI.USER_DATA),
  }));

  // Domain Services (Notification)
  container.register(DI.NOTIFICATION_SOCKET_SERVICE, (c) => createNotificationSocketService({
    stompClient: c.resolve(DI.STOMP_CLIENT),
    notificationStore: c.resolve(DI.NOTIFICATION_STORE),
    notificationData: c.resolve(DI.NOTIFICATION_DATA),
  }));
  container.register(DI.NOTIFICATION_SERVICE, (c) => createNotificationService({
    notificationData: c.resolve(DI.NOTIFICATION_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));

  // Domain Services (Search & Profile)
  container.register(DI.SEARCH_SERVICE, (c) => createSearchService({ /* search APIs */ }));
  container.register(DI.USER_SEARCH_SERVICE, (c) => createUserSearchService({
    userData: c.resolve(DI.USER_DATA),
  }));
  container.register(DI.POST_SEARCH_SERVICE, (c) => createPostSearchService({
    postData: c.resolve(DI.POST_DATA),
  }));
  container.register(DI.DEBOUNCE_SERVICE, () => createDebounceService());
  container.register(DI.PROFILE_SETTINGS_SERVICE, (c) => createProfileSettingsService({
    userData: c.resolve(DI.USER_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
  }));

  // Shared
  container.register(DI.NAVIGATION, () => createNavigationService());
  container.register(DI.ROLES, () => createRolesService());

  // View Factories (Feed)
  container.register(DI.POST_CARD_VIEW, (c) => createPostCardView({
    postService: c.resolve(DI.POST_SERVICE),
    reactionService: c.resolve(DI.REACTION_SERVICE),
    eventBus: c.resolve(DI.EVENT_BUS),
  }));
  container.register(DI.REPOST_CARD_VIEW, (c) => createRepostCardView({
    postService: c.resolve(DI.POST_SERVICE),
    reactionService: c.resolve(DI.REACTION_SERVICE),
  }));
  container.register(DI.POST_LOADER_VIEW, (c) => createPostLoaderView({
    postData: c.resolve(DI.POST_DATA),
  }));
  container.register(DI.POST_REPLY_CARD_VIEW, (c) => createPostReplyCardView({
    postService: c.resolve(DI.POST_SERVICE),
    commentService: c.resolve(DI.COMMENT_SERVICE),
  }));
  container.register(DI.NOTIFICATION_LIST_VIEW, (c) => createNotificationListView({
    notificationData: c.resolve(DI.NOTIFICATION_DATA),
  }));
  container.register(DI.COMMENT_PANEL_VIEW, (c) => createCommentPanelView({
    commentData: c.resolve(DI.COMMENT_DATA),
    eventBus: c.resolve(DI.EVENT_BUS),
  }));

  // View Factories (Chat)
  container.register(DI.CHAT_PANEL_VIEW, (c) => createChatPanelView({
    chatService: c.resolve(DI.CHAT_SERVICE),
    eventBus: c.resolve(DI.EVENT_BUS),
  }));
  container.register(DI.MESSAGE_LIST_VIEW, (c) => createMessageListView({
    messageData: c.resolve(DI.CHAT_DATA),
  }));
  container.register(DI.CHAT_SIDEBAR_VIEW, (c) => createChatSidebarView({
    chatData: c.resolve(DI.CHAT_DATA),
    userData: c.resolve(DI.USER_DATA),
  }));
  container.register(DI.CHAT_CONTAINER_VIEW, (c) => createChatContainerView({
    chatService: c.resolve(DI.CHAT_SERVICE),
    chatData: c.resolve(DI.CHAT_DATA),
  }));

  // View Factories (Auth)
  container.register(DI.LOGIN_FORM_VIEW, (c) => createLoginFormView({
    loginFormService: c.resolve(DI.LOGIN_FORM_SERVICE),
  }));
  container.register(DI.SIGNUP_FORM_VIEW, (c) => createSignupFormView({
    signupFormService: c.resolve(DI.SIGNUP_FORM_SERVICE),
  }));
  container.register(DI.ACTIVATION_FORM_VIEW, (c) => createActivationFormView({
    activationFormService: c.resolve(DI.ACTIVATION_FORM_SERVICE),
  }));

  // View Factories (Other)
  container.register(DI.SETTING_CONTAINER_VIEW, (c) => createSettingContainerView({
    profileSettingsService: c.resolve(DI.PROFILE_SETTINGS_SERVICE),
  }));
  container.register(DI.PROFILE_CONTAINER_VIEW, (c) => createProfileContainerView({
    postData: c.resolve(DI.POST_DATA),
    userData: c.resolve(DI.USER_DATA),
  }));
  container.register(DI.USER_PROFILE_CONTAINER_VIEW, (c) => createUserProfileContainerView({
    userData: c.resolve(DI.USER_DATA),
    postData: c.resolve(DI.POST_DATA),
  }));
  container.register(DI.SEARCH_CONTAINER_VIEW, (c) => createSearchContainerView({
    searchService: c.resolve(DI.SEARCH_SERVICE),
    userData: c.resolve(DI.USER_DATA),
    postData: c.resolve(DI.POST_DATA),
  }));
  container.register(DI.NAVBAR_VIEW, (c) => createNavbarView({
    authStore: c.resolve(DI.AUTH_STORE),
    notificationStore: c.resolve(DI.NOTIFICATION_STORE),
    themeStore: c.resolve(DI.THEME_STORE),
    navigation: c.resolve(DI.NAVIGATION),
  }));
  container.register(DI.FEED_CONTAINER_VIEW, (c) => createFeedContainerView({
    postData: c.resolve(DI.POST_DATA),
    postService: c.resolve(DI.POST_SERVICE),
    feedService: c.resolve(DI.FEED_SERVICE),
  }));
  container.register(DI.POST_CONTAINER_VIEW, (c) => createPostContainerView({
    postData: c.resolve(DI.POST_DATA),
  }));
  container.register(DI.NOTIFICATION_CONTAINER_VIEW, (c) => createNotificationContainerView({
    notificationData: c.resolve(DI.NOTIFICATION_DATA),
  }));

  return container;
}

/** Get a view instance with all dependencies resolved */
export function createView(viewToken, props = {}) {
  const factory = container.resolve(viewToken);
  return factory(props);
}

/** Start all services (connect stomp, load initial data) */
export async function startServices() {
  const stomp = container.resolve(DI.STOMP_CLIENT);
  stomp.connect();

  // Initialize socket services
  container.resolve(DI.CHAT_SOCKET_SERVICE);
  container.resolve(DI.NOTIFICATION_SOCKET_SERVICE);
  container.resolve(DI.USER_STATUS_SOCKET_SERVICE);

  // Pre-fetch data
  await container.resolve(DI.POST_DATA).getPagedPosts(0);
  await container.resolve(DI.NOTIFICATION_DATA).getNotifications();
  await container.resolve(DI.CHAT_DATA).getChats();

  // Token refresh
  const { loadAccessToken } = container.resolve(DI.TOKEN_REFRESH_SERVICE);
  loadAccessToken();
}

/** Shutdown */
export function destroyServices() {
  container.resolve(DI.STOMP_CLIENT).disconnect();
  container.clear();
}
```

---

## Phase 10: Test Infrastructure

### 10.1 Test Container Helper

**`test/utils/testContainer.js`**
```js
import { container } from '@/core/DIContainer';
import { DI } from '@/core/di-tokens';

/** Create a test-scoped container with mocks */
export function createTestContainer(mocks = new Map()) {
  return container.createScope(mocks);
}

/** Common mock factories */
export const mocks = {
  stompClient: () => ({
    connect: vi.fn(),
    disconnect: vi.fn(),
    sendMessage: vi.fn(),
    subscribe: vi.fn(),
    onConnect: vi.fn((cb) => cb()),
    isConnected: true,
  }),

  authStore: () => ({
    getState: () => ({ isAuthenticated: true, data: { id: '1', username: 'test' } }),
    setState: vi.fn(),
    subscribe: vi.fn(() => () => {}),
  }),

  queryCache: () => ({
    getQueryData: vi.fn(),
    setQueryData: vi.fn(),
    invalidateQueries: vi.fn(),
    fetch: vi.fn((key, fn) => fn()), // bypass cache, call fn directly
  }),

  postData: () => ({
    getPosts: vi.fn().mockResolvedValue({ pages: [{ content: [] }] }),
    getPost: vi.fn(),
    createPost: vi.fn(),
    deletePost: vi.fn(),
    updatePost: vi.fn(),
  }),

  notificationData: () => ({
    getNotifications: vi.fn().mockResolvedValue({ pages: [{ content: [] }] }),
  }),

  navigation: () => ({
    navigate: vi.fn(),
  }),
};
```

### 10.2 Example Unit Test (No JSDOM needed for pure logic)

**`test/unit/postCardView.test.js`**
```js
import { createTestContainer, mocks } from '../utils/testContainer';
import { DI } from '@/core/di-tokens';
import { PostCardView } from '@/components/feed/post/PostCard';

describe('PostCardView', () => {
  let testContainer;
  let mockPostService;

  beforeEach(() => {
    mockPostService = vi.fn(() => ({
      isMutable: true,
      handleLike: vi.fn(),
      handleDislike: vi.fn(),
      handleDeletePost: vi.fn(),
      commentCount: 5,
      hasCommented: false,
      handleNavigation: vi.fn(),
    }));

    testContainer = createTestContainer(new Map([
      [DI.POST_SERVICE, mockPostService],
    ]));
  });

  it('renders post with injected service data', () => {
    const fakePost = { id: '123', text: 'Hello', userId: 'user1' };
    const view = new PostCardView({
      post: fakePost,
      postService: testContainer.resolve(DI.POST_SERVICE),
    });

    const el = view.render();
    expect(el).toBeInstanceOf(HTMLElement);
    expect(mockPostService).toHaveBeenCalledWith(fakePost);
  });

  it('handles missing postService gracefully', () => {
    const view = new PostCardView({ post: { id: '1' }, postService: null });
    expect(view._error).toBeInstanceOf(TypeError);
  });
});
```

### 10.3 Migration Strategy

1. **Run both old and new** — Keep existing imports, add injection alongside
2. **Test-first** — Write unit tests for each component with mock container
3. **Switch imports** — Once tests pass, remove hard imports
4. **Verify** — Run full test suite (665 tests), ensure no regressions

---

## File Change Summary

| Phase | New Files | Modified Files | Key Changes |
|-------|-----------|----------------|-------------|
| 1 | `di-tokens.js`, `DIContainer.js` | — | Foundation |
| 2 | `storeAdapters.js` | `StompService.js`, `queryCache.js` (registration), `zustand.js` (keep for backward compat) | Infrastructure DI (Stomp + 6 Zustand stores) |
| 3 | — | `usePostData.js`, `useCommentData.js`, `useNotificationData.js`, `useChatData.js`, `useUserData.js`, `useReactionData.js` | 6 Data service factories |
| 4 | — | 15 domain services: `postService.js`, `commentService.js`, `reactionService.js`, `repostService.js`, `pollService.js`, `feedService.js`, `createPostFormService.js`, `editPostFormService.js`, `createCommentFormService.js`, `editCommentFormService.js`, `createRepostFormService.js`, `replyFormService.js`, `repliedCommentService.js`, `loginFormService.js`, `signupFormService.js`, `activationFormService.js`, `tokenRefreshService.js`, `jwtAuthService.js`, `authActionsService.js`, `useChatSocket.js`, `chatService.js`, `chatQueryService.js`, `chatMessagingService.js`, `userStatusSocketService.js`, `chatHandler.js`, `batchShareFormService.js`, `notificationSocketService.js`, `notificationService.js`, `searchService.js`, `userSearchService.js`, `postSearchService.js`, `debounceService.js`, `profileSettingsService.js` | Domain service factories |
| 5 | — | `PostCard.js`, `RepostCard.js`, `PostLoader.js`, `PostReplyCard.js`, `NotificationList.js`, `CommentPanel.js` | Feed view injection |
| 6 | — | `ChatPanel.js`, `MessageList.js`, `ChatSidebar.js`, `ChatContainer.js` | Chat view injection |
| 7 | — | `LoginForm.js`, `SignupForm.js`, `ActivationForm.js` | Auth view injection |
| 8 | — | `SettingContainer.js`, `ProfilePhotoModifier.js`, `ProfileContainer.js`, `UserProfileContainer.js`, `ProfileTabs.js`, `UserConnections.js`, `SearchContainer.js`, `SearchBar.js`, `Navbar.js`, `FeedContainer.js`, `PostContainer.js`, `NotificationContainer.js` | Other views (12 files) |
| 9 | — | `bootstrap.js` | Full DI wiring |
| 10 | `test/utils/testContainer.js`, `test/unit/*.test.js` | `jest.config.cjs` (if needed) | Test infra |

---

## Verification Checklist

After each phase:
- [ ] `npm run build` succeeds
- [ ] `npx jest --forceExit` — all 665 tests pass
- [ ] No `import` from `@/services/`, `@/api/`, `@/services/store/zustand` in modified view files
- [ ] Modified files accept dependencies via constructor parameters
- [ ] New unit tests added for modified components (target: 80%+ unit test coverage)

---

## Rollback Plan

If issues arise:
1. All changes are additive (new factories alongside old exports)
2. Old singleton exports kept during transition (`export const StompService = createStompService()`)
3. Revert single file at a time — no big-bang rewrite
4. Git history provides exact revert points per phase
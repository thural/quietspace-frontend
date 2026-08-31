# DIP Remediation Plan: Dependency Injection for Testability & Decoupling

## Status: NOT STARTED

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
| 2 | Infrastructure Services (Stomp, Store, Cache) | ~15 services/views | Low | 6 files |
| 3 | Data Services (Post, Comment, Notification, Chat, User) | ~20 views | Medium | 12 files |
| 4 | Auth Services (Forms, Token) | ~8 views/forms | Medium | 8 files |
| 5 | View Components — Feed (PostCard, NotificationList, CommentPanel) | 0 new | Medium | 6 files |
| 6 | View Components — Chat (ChatPanel, MessageList, ChatSidebar) | 0 new | Medium | 6 files |
| 7 | View Components — Auth (Login, Signup, Activation) | 0 new | Low | 4 files |
| 8 | View Components — Settings, Profile, Search | 0 new | Low | 6 files |
| 9 | Bootstrap Refactor + Registration | 0 new | Low | 2 files |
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
  QUERY_CACHE: Symbol('queryCache'),
  ROUTER: Symbol('router'),
  EVENT_BUS: Symbol('eventBus'),

  // Data Services
  POST_DATA: Symbol('postData'),
  COMMENT_DATA: Symbol('commentData'),
  NOTIFICATION_DATA: Symbol('notificationData'),
  CHAT_DATA: Symbol('chatData'),
  USER_DATA: Symbol('userData'),

  // Domain Services
  POST_SERVICE: Symbol('postService'),
  COMMENT_SERVICE: Symbol('commentService'),
  REPOST_SERVICE: Symbol('repostService'),
  REACTION_SERVICE: Symbol('reactionService'),
  NOTIFICATION_SERVICE: Symbol('notificationService'),
  CHAT_SERVICE: Symbol('chatService'),
  AUTH_SERVICE: Symbol('authService'),
  SEARCH_SERVICE: Symbol('searchService'),

  // Utilities
  NAVIGATION: Symbol('navigation'),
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

### 2.2 Auth Store — Wrap Zustand

**`src/services/store/authStoreAdapter.js`** — New adapter
```js
import { createStore } from '@/core/createStore';
import { useAuthStore } from './zustand';

/** Adapter to match our Store interface */
export function createAuthStoreAdapter() {
  // Wrap existing zustand store with our createStore API
  // OR create fresh createStore instance and sync with zustand
  return createStore({
    isAuthenticated: false,
    isLoading: false,
    isError: false,
    error: null,
    data: null,
  });
}

// Bridge to existing zustand (for gradual migration)
export function createZustandAuthBridge() {
  return {
    getState: () => useAuthStore.getState(),
    setState: (partial) => useAuthStore.setState(partial),
    subscribe: (fn) => useAuthStore.subscribe(fn),
    // ... other methods
  };
}
```

**Registration:**
```js
import { createAuthStoreAdapter } from '@/services/store/authStoreAdapter';
import { DI } from '@/core/di-tokens';

container.register(DI.AUTH_STORE, () => createAuthStoreAdapter());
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

**`src/services/data/usePostData.js`** — Refactor to factory
```js
// BEFORE: export const getPosts = () => { ... uses usePostQueryCache directly }

// AFTER: Factory accepting dependencies
export function createPostDataService({ queryCache, apiClient }) {
  return {
    getPosts: (params) => queryCache.fetch(['posts', params], () => apiClient.getPosts(params)),
    getPost: (id) => queryCache.fetch(['post', id], () => apiClient.getPost(id)),
    createPost: (data) => apiClient.createPost(data).then(invalidatePosts),
    deletePost: (id) => apiClient.deletePost(id).then(invalidatePosts),
    updatePost: (id, data) => apiClient.updatePost(id, data).then(invalidatePosts),

    // Helper
    invalidatePosts: () => queryCache.invalidate(['posts']),
  };
}
```

**`src/services/data/useCommentData.js`**
```js
export function createCommentDataService({ queryCache, apiClient }) {
  return {
    getComments: (postId) => queryCache.fetch(['comments', postId], () => apiClient.getComments(postId)),
    createComment: (data) => apiClient.createComment(data).then(invalidateComments),
    deleteComment: (id) => apiClient.deleteComment(id).then(invalidateComments),
    invalidateComments: (postId) => queryCache.invalidate(['comments', postId]),
  };
}
```

**`src/services/data/useNotificationData.js`**
```js
export function createNotificationDataService({ queryCache, apiClient }) {
  return {
    getNotifications: () => queryCache.fetch(['notifications'], () => apiClient.getNotifications()),
    markAsRead: (id) => apiClient.markNotificationRead(id).then(invalidateNotifications),
    invalidateNotifications: () => queryCache.invalidate(['notifications']),
  };
}
```

**`src/services/data/useChatData.js`**
```js
export function createChatDataService({ queryCache, apiClient }) {
  return {
    getChats: () => queryCache.fetch(['chats'], () => apiClient.getChats()),
    createChat: (data) => apiClient.createChat(data).then(invalidateChats),
    invalidateChats: () => queryCache.invalidate(['chats']),
  };
}
```

**`src/services/data/useUserData.js`** (if exists) — Similar pattern

---

## Phase 4: Domain Services

### 4.1 Post Service — Inject Data + Auth + Navigation

**`src/services/hook/feed/postService.js`**
```js
// BEFORE: 7 hard imports

// AFTER: Factory with explicit dependencies
export function createPostService({ postData, commentData, authStore, navigation, reactionService, roles }) {
  return (post) => {
    const signedUser = authStore.getState().data; // or getSignedUser(authStore)
    const postId = post.id;

    const handleNavigation = () => navigation.navigate(`/feed/${postId}`);

    const handleDeletePost = async () => {
      await postData.deletePost(postId);
    };

    const handleReaction = reactionService(postId);
    const handleLike = () => handleReaction(ContentType.POST, ReactionType.LIKE);
    const handleDislike = () => handleReaction(ContentType.POST, ReactionType.DISLIKE);

    const comments = commentData.getComments(postId);
    const commentCount = comments?.data?.page?.totalElements ?? 0;
    const isMutable = roles.canMutate(signedUser, post);
    const hasCommented = comments?.data?.content?.some(c => c.userId === signedUser?.id) ?? false;

    return {
      comments, commentCount, hasCommented,
      handleDeletePost, handleLike, handleDislike,
      isMutable, handleNavigation,
    };
  };
}
```

### 4.2 Auth Form Services — Inject Auth Store

**`src/services/hook/auth/loginFormService.js`**
```js
// BEFORE: import { useAuthStore } from '@/services/store/zustand'

// AFTER: Accept authStore as parameter
export function createLoginFormService({ authStore, authenticate }) {
  return ({ setAuthState, authState }) => {
    let formData = { email: '', password: '' };
    if (authState.formData) formData = { ...formData, ...authState.formData };

    const handleLoginForm = async (event) => {
      event.preventDefault();
      authStore.setState({ isLoading: true, isError: false, error: null });

      const result = await authenticate(formData);

      if (result.success) {
        authStore.setState({ isAuthenticated: true });
        authStore.getState().setAuthData?.(result.data);
      } else {
        authStore.getState().resetAuthData?.();
        authStore.setState({ error: result.error, isError: true });
      }
      authStore.setState({ isLoading: false });
    };

    // ... rest unchanged, uses authStore instead of useAuthStore
    return { formData, handleLoginForm, ... };
  };
}
```

### 4.3 Chat Services — Inject StompClient + Stores

**`src/services/socket/useChatSocket.js`**
```js
// BEFORE: import { StompService } from '@/services/socket/StompService.js'

// AFTER: Accept stompClient as parameter
export function createChatSocketService({ stompClient, chatStore, userQueryCache, chatHandler }) {
  // ... replace StompService.sendMessage with stompClient.sendMessage
  // ... replace StompService.subscribe with stompClient.subscribe
  // ... replace StompService.onConnect with stompClient.onConnect

  return { sendChatMessage, deleteChatMessage, ... };
}
```

---

## Phase 5: View Components — Feed

### 5.1 PostCard — Inject PostService

**`src/components/feed/post/PostCard.js`**
```js
// BEFORE:
import { postService } from '@/services/hook/feed/postService';
// constructor: this._postData = postService(post);

// AFTER:
export class PostCardView extends BaseView {
  constructor({ post = null, postService, isBaseCard = false, ... } = {}) {
    super({ post, isBaseCard, ... });
    this._postService = postService; // INJECTED
    this._postData = null;
    try {
      if (isRepost(post)) throw new TypeError('object is not post');
      this._postData = this._postService(post); // USE INJECTED
    } catch (error) { this._error = error; }
  }
  // ... rest unchanged
}

// Factory for DI
export function createPostCardView({ postService, ...deps }) {
  return (props) => {
    const instance = new PostCardView({ ...props, postService, ...deps });
    return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
  };
}
```

### 5.2 NotificationList — Inject NotificationData

**`src/components/notification/list/NotificationList.js`**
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
      // ...
    }
  }
  // ...
}
```

### 5.3 CommentPanel — Inject CommentData

**`src/components/feed/comment/CommentPanel.js`**
```js
// BEFORE: import { getComments as useGetComments } from '@/services/data/useCommentData'
// constructor: this._comments = useGetComments(postId)

// AFTER:
export class CommentPanelView extends BaseView {
  constructor({ postId = null, commentData, commentRenderers = COMMENT_RENDERERS } = {}) {
    super({ postId, commentRenderers });
    this._commentData = commentData; // INJECTED
    if (postId !== undefined) {
      try { this._comments = this._commentData.getComments(postId); }
      catch (error) { this._error = error; }
    }
  }
  // ...
}
```

---

## Phase 6: View Components — Chat

### 6.1 ChatPanel — Inject ChatService + StompClient

**`src/components/chat/message/ChatPanel.js`**
```js
// BEFORE: import { chatService } from '@/services/hook/chat/chatService'

// AFTER:
export class ChatPanelView extends BaseView {
  constructor({ chatId, chatService, stompClient } = {}) {
    super({ chatId });
    this._chatService = chatService;
    this._stompClient = stompClient;
    // ...
  }
}
```

### 6.2 MessageList — Already Uses Renderer Registry (OCP Phase 6)

**`src/components/chat/message/MessageList.js`** — Already good, just ensure data comes from injected service.

---

## Phase 7: View Components — Auth

### 7.1 LoginForm — Inject LoginFormService

**`src/components/auth/LoginForm.js`**
```js
// BEFORE: import { loginFormService } from '@/services/hook/auth/loginFormService'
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

### 7.2 SignupForm, ActivationForm — Same Pattern

---

## Phase 8: Other View Components

Apply same pattern to:
- `SettingContainer` → inject `profileSettingsService`
- `ProfileContainer` → inject `userData`, `postData`
- `SearchContainer` → inject `searchService`
- `Navbar` → inject `authStore`, `navigation`
- `FeedContainer` → inject `postData`, `postService`

---

## Phase 9: Bootstrap Refactor

### 9.1 New Bootstrap with DI

**`src/bootstrap.js`** — Complete rewrite
```js
import { container } from '@/core/DIContainer';
import { DI } from '@/core/di-tokens';

// --- Infrastructure ---
import { createStompService } from '@/services/socket/StompService';
import { createAuthStoreAdapter } from '@/services/store/authStoreAdapter';
import { createQueryClient } from '@/core/queryCache';

// --- Data Services ---
import { createPostDataService } from '@/services/data/usePostData';
import { createCommentDataService } from '@/services/data/useCommentData';
import { createNotificationDataService } from '@/services/data/useNotificationData';
import { createChatDataService } from '@/services/data/useChatData';

// --- Domain Services ---
import { createPostService } from '@/services/hook/feed/postService';
import { createCommentService } from '@/services/hook/feed/commentService';
import { createRepostService } from '@/services/hook/feed/repostService';
import { createReactionService } from '@/services/hook/feed/reactionService';
import { createLoginFormService } from '@/services/hook/auth/loginFormService';
import { createSignupFormService } from '@/services/hook/auth/signupFormService';
import { createActivationFormService } from '@/services/hook/auth/activationFormService';
import { createTokenRefreshService } from '@/services/hook/auth/tokenRefreshService';
import { createChatSocketService } from '@/services/socket/useChatSocket';
import { createNotificationSocketService } from '@/services/hook/notification/notificationSocketService';
import { createUserStatusSocketService } from '@/services/hook/chat/userStatusSocketService';

// --- View Factories ---
import { createPostCardView } from '@/components/feed/post/PostCard';
import { createNotificationListView } from '@/components/notification/list/NotificationList';
import { createCommentPanelView } from '@/components/feed/comment/CommentPanel';
// ... import all view factories

/** Initialize the DI container with all registrations */
export function initializeContainer() {
  // Infrastructure
  container.register(DI.STOMP_CLIENT, () => createStompService());
  container.register(DI.AUTH_STORE, () => createAuthStoreAdapter());
  container.register(DI.QUERY_CACHE, () => createQueryClient());

  // Data Services (depend on QUERY_CACHE + API clients)
  container.register(DI.POST_DATA, (c) => createPostDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createPostApiClient(), // or import from api/
  }));
  container.register(DI.COMMENT_DATA, (c) => createCommentDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createCommentApiClient(),
  }));
  container.register(DI.NOTIFICATION_DATA, (c) => createNotificationDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createNotificationApiClient(),
  }));
  container.register(DI.CHAT_DATA, (c) => createChatDataService({
    queryCache: c.resolve(DI.QUERY_CACHE),
    apiClient: createChatApiClient(),
  }));

  // Domain Services
  container.register(DI.POST_SERVICE, (c) => createPostService({
    postData: c.resolve(DI.POST_DATA),
    commentData: c.resolve(DI.COMMENT_DATA),
    authStore: c.resolve(DI.AUTH_STORE),
    navigation: createNavigationService(),
    reactionService: c.resolve(DI.REACTION_SERVICE),
    roles: createRolesService(),
  }));

  container.register(DI.LOGIN_FORM_SERVICE, (c) => createLoginFormService({
    authStore: c.resolve(DI.AUTH_STORE),
    authenticate: createAuthenticateApi(),
  }));

  // ... register all other services

  // View Factories (resolve their service dependencies)
  container.register(DI.POST_CARD_VIEW, (c) => createPostCardView({
    postService: c.resolve(DI.POST_SERVICE),
  }));

  container.register(DI.NOTIFICATION_LIST_VIEW, (c) => createNotificationListView({
    notificationData: c.resolve(DI.NOTIFICATION_DATA),
  }));

  // ... register all view factories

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
  await container.resolve(DI.POST_DATA).getPosts();
  await container.resolve(DI.NOTIFICATION_DATA).getNotifications();
  // ...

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
| 2 | `authStoreAdapter.js` | `StompService.js`, `queryCache.js` (registration) | Infrastructure DI |
| 3 | — | `usePostData.js`, `useCommentData.js`, `useNotificationData.js`, `useChatData.js` | Data service factories |
| 4 | — | `postService.js`, `loginFormService.js`, `signupFormService.js`, `activationFormService.js`, `useChatSocket.js`, `notificationSocketService.js`, `userStatusSocketService.js` | Domain service factories |
| 5 | — | `PostCard.js`, `NotificationList.js`, `CommentPanel.js`, `RepostCard.js`, `PostLoader.js`, `PostReplyCard.js` | Feed view injection |
| 6 | — | `ChatPanel.js`, `MessageList.js`, `ChatSidebar.js`, `ChatContainer.js` | Chat view injection |
| 7 | — | `LoginForm.js`, `SignupForm.js`, `ActivationForm.js` | Auth view injection |
| 8 | — | `SettingContainer.js`, `ProfileContainer.js`, `SearchContainer.js`, `Navbar.js`, `FeedContainer.js` | Other views |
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
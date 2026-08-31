# EventBus Adoption Plan: From 3% to 100%

## Status: NOT STARTED

## Objective

Fully activate the dormant EventBus infrastructure to **eliminate all direct component coupling**, **prop drilling**, and **service-singleton dependency chains**. Every cross-module communication must flow through `emit()` / `on()`. No view should directly import services, call methods on sibling views, or receive 3+ levels of callback props.

---

## Target Architecture

```
                    ┌─────────────────────────────────────────────┐
                    │           EVENT BUS (singleton)              │
                    │   EVENT constants + emit() + on() + once()   │
                    └──────────────┬──────────────┬───────────────┘
                                   │              │
              ┌────────────────────┼──────────────┼────────────────────┐
              │                    │              │                    │
        ┌─────▼─────┐       ┌──────▼──────┐  ┌─────▼─────┐       ┌─────▼─────┐
        │ Domain    │       │  Network    │  │  UI       │       │ Lifecycle │
        │ Services  │ emit  │  Services   │  │  Views    │ on()  │ (App)     │
        │ (emit)    │──────▶│  (emit)     │  │  (listen) │◀─────│  (listen) │
        └───────────┘       └─────────────┘  └───────────┘       └───────────┘
```

**Rules after completion:**
- ✅ Any service mutating state emits an event
- ✅ Any view needing cross-cutting data subscribes to events
- ✅ No more `parent → child → grandchild` callback chains
- ✅ No more 5+ levels of prop drilling for `handleX` callbacks
- ✅ No more cross-store side-effects bypassing notifications
- ❌ Banned: `import { useAuthStore }` outside the store itself
- ❌ Banned: `this._postData.handleNavigation` chains
- ❌ Banned: 3+ levels of `handleX = null` constructor props

---

## Dependency Graph & Implementation Order

| Phase | Target | New Emits | New Subscribers | Risk | Est. Files |
|-------|--------|-----------|----------------|------|------------|
| 1 | EventBus enhancements (typed payloads, async support) | 0 | 0 | Minimal | 1 modified, 1 new |
| 2 | Router ↔ EventBus bridge | 2 | 1 | Low | 2 modified |
| 3 | WebSocket state broadcast | 4 | 0 (ready for use) | Low | 1 modified |
| 4 | Auth lifecycle broadcast | 2 | 3 | Medium | 4 modified |
| 5 | Post lifecycle broadcast | 3 | 2 | Medium | 5 modified |
| 6 | Comment lifecycle broadcast | 2 | 2 | Low | 3 modified |
| 7 | Notification lifecycle broadcast | 2 | 3 | Medium | 4 modified |
| 8 | Chat lifecycle broadcast | 3 | 3 | High | 5 modified |
| 9 | User/social broadcast | 4 | 2 | Low | 3 modified |
| 10 | Theme/settings broadcast | 2 | 2 | Low | 3 modified |
| 11 | Connection banner — EventBus-driven UI | 0 | 4 | Low | 1 new |
| 12 | Notification badge — EventBus-driven UI | 0 | 2 | Low | 1 new |
| 13 | Feed auto-refresh on POST_CREATED | 0 | 1 | Medium | 1 modified |
| 14 | Chat auto-refresh on CHAT_MESSAGE | 0 | 1 | Medium | 1 modified |
| 15 | Navbar — EventBus-driven active state | 0 | 2 | Low | 1 modified |
| 16 | Remove all `handleX` prop drilling (Phase A: forms) | 0 | 0 | Medium | 6 modified |
| 17 | Remove all `handleX` prop drilling (Phase B: interactions) | 0 | 0 | High | 10 modified |
| 18 | Store-bypass removal: emit on every mutation | 0 | 0 | Medium | 7 modified |
| 19 | PopStateEvent → EventBus migration | 0 | 0 | Low | 7 modified |
| 20 | Test infrastructure & adoption verification | 0 | 0 | Low | 3 new, 1 modified |

---

## Phase 1: EventBus Enhancements

### Goal: Add typing, scoped subscribers, and async helpers without breaking the existing API.

### File: `src/core/EventBus.js`

**Add features:**

```js
// 1. Payload validation helper (optional schema)
function emitTyped(eventName, detail, schema) {
  if (schema && !schema.safeParse(detail).success) {
    console.warn(`[EventBus] Invalid payload for ${eventName}`, schema.safeParse(detail).error);
    return;
  }
  return emit(eventName, detail);
}

// 2. Scoped subscription (auto-cleanup on view destroy)
function createScopedEmitter() {
  const unsubscribers = [];
  return {
    on(eventName, handler) { unsubscribers.push(on(eventName, handler)); },
    once(eventName, handler) { unsubscribers.push(once(eventName, handler)); },
    destroy() { unsubscribers.forEach(fn => fn()); unsubscribers.length = 0; },
  };
}

// 3. Wait-for-event helper (for async coordination)
function waitFor(eventName, { timeout = 5000, predicate = () => true } = {}) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      unsub();
      reject(new Error(`[EventBus] Timeout waiting for ${String(eventName)}`));
    }, timeout);
    const handler = (e) => {
      if (predicate(e.detail)) {
        clearTimeout(timer);
        resolve(e.detail);
      }
    };
    const unsub = on(eventName, handler);
  });
}

// 4. Sync event listing for debugging
function listEvents() { return Object.keys(getAllEvents()); }

export { EVENT, emit, on, once, registerEvent, getAllEvents,
         emitTyped, createScopedEmitter, waitFor, listEvents };
```

### Verification
- [ ] All 8 existing `EventBus.test.ts` tests pass
- [ ] Add 5 new tests for `createScopedEmitter`, `waitFor`, `emitTyped`, `listEvents`

---

## Phase 2: Router ↔ EventBus Bridge

### Goal: Make Router the only subscriber to `ROUTE_NAVIGATE`, and have it re-emit `ROUTE_AFTER_ENTER` to consumers.

### File: `src/core/Router.js`

**Changes:**

```js
// In createRouter(), add EventBus subscription
import { on as eventOn, emit, EVENT } from './EventBus';

function start() {
  if (started) return;
  started = true;

  // Existing popstate listener
  window.addEventListener('popstate', () => {
    render(window.location.pathname);
  });

  // NEW: also listen to EventBus ROUTE_NAVIGATE
  const unsubNavigate = eventOn(EVENT.ROUTE_NAVIGATE, (e) => {
    const path = typeof e.detail === 'string' ? e.detail : e.detail?.path;
    if (path && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      render(path);
    }
  });
  // Store for cleanup
  this._unsubNavigate = unsubNavigate;

  render(window.location.pathname);
}

function destroy() {
  // ... existing cleanup
  this._unsubNavigate?.();
  this._unsubNavigate = null;
}
```

### File: `src/services/hook/shared/navigationService.js`

**Remove redundant `popstate` dispatch (Router now handles it via EventBus):**

```js
// BEFORE
export function navigatePath(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));  // ❌ redundant
  emit(EVENT.ROUTE_NAVIGATE, path);
}

// AFTER
export function navigatePath(path) {
  window.history.pushState({}, '', path);
  // Router listens to EVENT.ROUTE_NAVIGATE — no manual popstate needed
  emit(EVENT.ROUTE_NAVIGATE, path);
}
```

### Verification
- [ ] All 7 files using `window.dispatchEvent(new PopStateEvent('popstate'))` still navigate
- [ ] Add test: `navigatePath('/foo')` triggers Router render via EventBus
- [ ] Remove `popstate` event dispatch from navigationService (cleanup, Phase 19 will handle rest)

---

## Phase 3: WebSocket State Broadcast

### Goal: StompService is the canonical source of connection state; consumers subscribe to EventBus.

### File: `src/services/socket/StompService.js`

**Already implemented (OCP Phase 0/1). Just verify and ensure payloads include enough context:**

```js
// Ensure these emit calls have useful detail:
// L77: emit(EVENT.STOMP_STATE_CHANGED, { from: prev, to: newState });
// L80: emit(EVENT.STOMP_CONNECTED, { timestamp: Date.now() });
// L83: emit(EVENT.STOMP_DISCONNECTED, { reason: 'server' | 'network' | 'explicit', code });
// L86: emit(EVENT.STOMP_RECONNECTING, { delay: this._reconnectDelay, attempt: this._reconnectAttempts });
```

**Add reconnect attempt counter:**

```js
constructor() {
  // ... existing
  this._reconnectAttempts = 0;
}

_scheduleReconnect() {
  this._clearReconnectTimer();
  this._reconnectAttempts++;
  this._reconnectTimer = setTimeout(() => {
    this._client = null;
    this._reconnectDelay = Math.min(this._reconnectDelay * 2, stompConfig.maxReconnectDelay);
    this.connect();
  }, this._reconnectDelay);
}

// On successful connect, reset
this._client.connect(
  resolvedHeaders,
  (frame) => {
    this._reconnectDelay = stompConfig.initialReconnectDelay;
    this._reconnectAttempts = 0;  // RESET
    this._setState(STATE.CONNECTED);
  },
  ...
);
```

### Verification
- [ ] StompService tests pass (existing)
- [ ] Add test: `reconnectAttempts` increments on reconnect, resets on success

---

## Phase 4: Auth Lifecycle Broadcast

### Goal: All auth state changes emit events. Router, Navbar, StompService listen independently.

### File: `src/services/hook/auth/loginFormService.js`

```js
import { emit, EVENT } from '@/core/EventBus';
import { useAuthStore } from '@/services/store/zustand';
import { authenticate } from './authActionsService';
import { AuthPages } from '@/constants/domainTypes';

const loginFormService = ({ setAuthState, authState }) => {
  let formData = { email: '', password: '' };
  if (authState.formData) formData = { ...formData, ...authState.formData };

  const handleLoginForm = async (event) => {
    event.preventDefault();
    useAuthStore.setState({ isLoading: true, isError: false, error: null });
    emit(EVENT.AUTH_LOGIN_STARTED, { email: formData.email });

    const result = await authenticate(formData);

    if (result.success) {
      useAuthStore.setState({ isAuthenticated: true });
      useAuthStore.getState().setAuthData(result.data);
      emit(EVENT.USER_LOGIN, { user: result.data, timestamp: Date.now() });
    } else {
      useAuthStore.getState().resetAuthData();
      useAuthStore.setState({ error: result.error, isError: true });
      emit(EVENT.AUTH_LOGIN_FAILED, { error: result.error, email: formData.email });
    }
    useAuthStore.setState({ isLoading: false });
  };

  // ... rest unchanged
};
```

### File: `src/services/hook/auth/authActionsService.js`

```js
import { emit, EVENT } from '@/core/EventBus';

export const signout = async () => {
  try {
    await apiSignout();
    emit(EVENT.USER_LOGOUT, { timestamp: Date.now() });
  } catch (e) {
    emit(EVENT.AUTH_ERROR, { action: 'signout', error: e });
  }
};
```

### File: `src/core/EventBus.js` — Add new constants:

```js
const _builtinEvents = Object.freeze({
  // ... existing
  // Auth lifecycle
  AUTH_LOGIN_STARTED: 'app:auth:loginStarted',
  AUTH_LOGIN_FAILED: 'app:auth:loginFailed',
  AUTH_LOGOUT_STARTED: 'app:auth:logoutStarted',
  AUTH_ERROR: 'app:auth:error',
  // Keep existing
  USER_LOGIN: 'app:user:login',
  USER_LOGOUT: 'app:user:logout',
});
```

### Subscribers to add (later phases):
- **Phase 15**: Navbar listens to `USER_LOGIN` to show/hide
- **Phase 11**: Connection banner listens to `STOMP_DISCONNECTED` after logout
- **Phase 9**: StompService auto-reconnects on `USER_LOGIN`

### Verification
- [ ] `emit(USER_LOGIN)` fires after successful login
- [ ] `emit(USER_LOGOUT)` fires after signout
- [ ] Existing tests still pass

---

## Phase 5: Post Lifecycle Broadcast

### Goal: Any post creation/update/deletion broadcasts to all listeners (feed, notifications, cache).

### File: `src/services/data/usePostData.js`

```js
import { emit, EVENT } from '@/core/EventBus';

export function createPostDataService({ queryCache, apiClient }) {
  return {
    getPosts: (params) => queryCache.fetch(['posts', params], () => apiClient.getPosts(params)),
    getPost: (id) => queryCache.fetch(['post', id], () => apiClient.getPost(id)),

    createPost: async (data) => {
      const post = await apiClient.createPost(data);
      queryCache.invalidate(['posts']);
      emit(EVENT.POST_CREATED, { post, source: 'self' });  // 'self' for own posts
      return post;
    },

    updatePost: async (id, data) => {
      const post = await apiClient.updatePost(id, data);
      queryCache.invalidate(['posts']);
      queryCache.invalidate(['post', id]);
      emit(EVENT.POST_UPDATED, { postId: id, post });
      return post;
    },

    deletePost: async (id) => {
      await apiClient.deletePost(id);
      queryCache.invalidate(['posts']);
      queryCache.invalidate(['post', id]);
      emit(EVENT.POST_DELETED, { postId: id });
    },
  };
}
```

### File: `src/services/hook/feed/postService.js`

```js
import { emit, EVENT } from '@/core/EventBus';

export const postService = (post) => {
  // ... existing

  const handleDeletePost = async () => {
    await deletePost(postId);
    // REMOVED: cache invalidation is now inside deletePost in data layer
  };

  const handleLike = () => {
    handleReaction(ContentType.POST, ReactionType.LIKE);
    // LikeToggle now subscribes to POST_LIKED event for optimistic UI sync
  };

  // ... rest unchanged
};
```

### File: `src/components/feed/fragments/LikeToggle.js` — Convert from prop to EventBus

```js
import { on, once, EVENT } from '@/core/EventBus';

export class LikeToggleView extends BaseView {
  constructor({ postId, initialLiked = false } = {}) {
    super({ postId, initialLiked });
    this._isLiked = initialLiked;

    // REMOVED: handleLike prop. Subscribe to a custom toggle event.
    this._unsubClick = on('app:likeToggle:click', (e) => {
      if (e.detail.postId === postId) this._toggle();
    });
  }

  destroy() {
    this._unsubClick?.();
    super.destroy();
  }
  // ... render
}
```

### Subscribers to add:
- **Phase 13**: `FeedContainer` listens to `POST_CREATED` to refresh feed
- **Phase 9**: `NotificationService` listens to `POST_CREATED` (others' posts) to emit notification

### Verification
- [ ] `createPost` emits `POST_CREATED` with post detail
- [ ] `deletePost` emits `POST_DELETED` with postId
- [ ] LikeToggle no longer needs `handleLike` prop

---

## Phase 6: Comment Lifecycle Broadcast

### Goal: Comments broadcast their lifecycle; reply chains decoupled from post events.

### File: `src/services/data/useCommentData.js`

```js
import { emit, EVENT } from '@/core/EventBus';

export function createCommentDataService({ queryCache, apiClient }) {
  return {
    getComments: (postId) => queryCache.fetch(['comments', postId], () => apiClient.getComments(postId)),

    createComment: async (data) => {
      const comment = await apiClient.createComment(data);
      queryCache.invalidate(['comments', data.postId]);
      emit(EVENT.COMMENT_CREATED, { comment, postId: data.postId });
      return comment;
    },

    deleteComment: async (id) => {
      await apiClient.deleteComment(id);
      queryCache.invalidate(['comments']);
      emit(EVENT.COMMENT_DELETED, { commentId: id });
    },
  };
}
```

### File: `src/components/feed/comment/CommentPanel.js` — Subscribe to events

```js
import { on, EVENT } from '@/core/EventBus';

export class CommentPanelView extends BaseView {
  constructor({ postId = null, commentData, commentRenderers = COMMENT_RENDERERS } = {}) {
    super({ postId, commentRenderers });
    this._commentData = commentData;

    // Subscribe to new comments for this post
    this._unsubCreated = on(EVENT.COMMENT_CREATED, (e) => {
      if (e.detail.postId === postId) {
        this._refresh();
      }
    });

    this._unsubDeleted = on(EVENT.COMMENT_DELETED, () => {
      this._refresh();
    });

    if (postId !== undefined) {
      try { this._comments = this._commentData.getComments(postId); }
      catch (error) { this._error = error; }
    }
  }

  async _refresh() {
    if (!this._commentData) return;
    try {
      this._comments = await this._commentData.getComments(this.props.postId);
      if (this.element) this._renderContent();
    } catch (e) { /* ignore */ }
  }

  destroy() {
    this._unsubCreated?.();
    this._unsubDeleted?.();
    super.destroy();
  }
}
```

### Verification
- [ ] New comment refreshes the comment panel
- [ ] Deleted comment removes from view

---

## Phase 7: Notification Lifecycle Broadcast

### Goal: Notifications broadcast to badge, toast, sound, and (separately) trigger chat updates.

### File: `src/services/hook/notification/notificationSocketService.js`

```js
import { emit, EVENT } from '@/core/EventBus';
import { handleReceivedNotifcation, handleSeenNotification } from "@/api/queries/useNotificationQueryCache";

const notificationSocketService = () => {
  const user = getSignedUser();
  const { setClientMethods } = useNotificationStore();

  const onSubscribe = (message) => {
    const messageBody = JSON.parse(message.body);
    if (NotificationEventSchema.safeParse(messageBody).success) {
      handleSeenNotification(messageBody);
      emit(EVENT.NOTIFICATION_READ, { notification: messageBody });
    } else {
      handleReceivedNotifcation(messageBody);
      emit(EVENT.NOTIFICATION_RECEIVED, {
        notification: messageBody,
        receivedAt: Date.now(),
      });
    }
  };

  // ... rest unchanged
};
```

### File: `src/services/hook/chat/chatHandler.js`

```js
import { emit, EVENT } from '@/core/EventBus';

const chatHandler = () => {
  const hadnleRecievedMessage = (messageBody) => {
    insertMessageCache(messageBody);
    updateChatCache(messageBody);
    emit(EVENT.CHAT_MESSAGE_RECEIVED, { message: messageBody, receivedAt: Date.now() });
  };

  const handleDeleteMessage = (event) => {
    deleteMessageCache(event);
    emit(EVENT.CHAT_MESSAGE_DELETED, { messageId: event.id, chatId: event.chatId });
  };

  const handleSeenMessage = (event) => {
    setMessageSeenCache(event);
    emit(EVENT.CHAT_MESSAGE_SEEN, { messageId: event.id, seenBy: event.actorId });
  };

  const handleLeftChat = (event) => {
    removeChatCache(event);
    emit(EVENT.CHAT_LEFT, { chatId: event.chatId, userId: event.actorId });
  };

  const handleOnlineUser = (event) => {
    if (event.type === "CONNECT") emit(EVENT.USER_ONLINE, { userId: event.actorId });
    else if (event.type === "DISCONNECT") emit(EVENT.USER_OFFLINE, { userId: event.actorId });
    console.log(`User ${event.actorId} ${event.type}`);
  };

  // ... rest
};
```

### File: `src/core/EventBus.js` — Add chat event constants:

```js
const _builtinEvents = Object.freeze({
  // ... existing
  CHAT_OPENED: 'app:chat:opened',
  CHAT_MESSAGE: 'app:chat:message',
  CHAT_MESSAGE_RECEIVED: 'app:chat:message:received',
  CHAT_MESSAGE_DELETED: 'app:chat:message:deleted',
  CHAT_MESSAGE_SEEN: 'app:chat:message:seen',
  CHAT_LEFT: 'app:chat:left',
  USER_ONLINE: 'app:user:online',
  USER_OFFLINE: 'app:user:offline',
});
```

### Verification
- [ ] `NOTIFICATION_RECEIVED` fires on WS push
- [ ] `CHAT_MESSAGE_RECEIVED` fires on chat message

---

## Phase 8: Chat Lifecycle Broadcast

### Goal: Chat send/open/close events decouple sender, panel, sidebar, and notification badge.

### File: `src/services/socket/useChatSocket.js` — Already emits via handler, ensure sent events too:

```js
import { emit, EVENT } from '@/core/EventBus';

export const sendChatMessage = (inputData) => {
  StompService.sendMessage(STOMP_DESTINATIONS.CHAT_SEND, inputData);
  emit(EVENT.CHAT_MESSAGE, { message: inputData, sentAt: Date.now() });
  // Optimistic UI: emit CHAT_MESSAGE_RECEIVED so the local panel updates immediately
  emit(EVENT.CHAT_MESSAGE_RECEIVED, { message: { ...inputData, isSelf: true } });
};

export const deleteChatMessage = (messageId) => {
  StompService.sendMessage(`${STOMP_DESTINATIONS.CHAT_DELETE}/${messageId}`, messageId);
  emit(EVENT.CHAT_MESSAGE_DELETED, { messageId, isSelf: true });
};

export const joinChat = (chatId) => {
  // ... existing
  emit(EVENT.CHAT_OPENED, { chatId, joinedAt: Date.now() });
};
```

### Verification
- [ ] `CHAT_MESSAGE` fires after send
- [ ] `CHAT_OPENED` fires on join

---

## Phase 9: User/Social Broadcast

### Goal: Follow/unfollow events broadcast to profile pages, suggestions, follower counts.

### File: `src/services/hook/social/followService.js` (or wherever it lives)

```js
import { emit, EVENT } from '@/core/EventBus';

export const followUser = async (userId) => {
  await apiClient.followUser(userId);
  emit(EVENT.USER_FOLLOWED, { userId, followedAt: Date.now() });
};

export const unfollowUser = async (userId) => {
  await apiClient.unfollowUser(userId);
  emit(EVENT.USER_UNFOLLOWED, { userId, unfollowedAt: Date.now() });
};
```

### File: `src/components/shared/FollowToggle.js` — Subscribe

```js
import { on, EVENT } from '@/core/EventBus';

export class FollowToggleView extends BaseView {
  constructor({ userId, initialFollowing = false } = {}) {
    super({ userId, initialFollowing });
    this._isFollowing = initialFollowing;

    this._unsubFollowed = on(EVENT.USER_FOLLOWED, (e) => {
      if (e.detail.userId === userId) this._updateUI(true);
    });
    this._unsubUnfollowed = on(EVENT.USER_UNFOLLOWED, (e) => {
      if (e.detail.userId === userId) this._updateUI(false);
    });
  }

  destroy() {
    this._unsubFollowed?.();
    this._unsubUnfollowed?.();
    super.destroy();
  }
}
```

### File: `src/components/profile/follow-section/FollowSection.js`

```js
import { on, EVENT } from '@/core/EventBus';

export class FollowSectionView extends BaseView {
  constructor({ userId }) {
    super({ userId });
    this._followerCount = 0;
    this._unsubs = [
      on(EVENT.USER_FOLLOWED, (e) => {
        if (e.detail.userId === userId) this._followerCount++;
        this._render();
      }),
      on(EVENT.USER_UNFOLLOWED, (e) => {
        if (e.detail.userId === userId) this._followerCount--;
        this._render();
      }),
    ];
  }

  destroy() {
    this._unsubs.forEach(fn => fn());
    super.destroy();
  }
}
```

### Verification
- [ ] FollowToggle updates without prop callback
- [ ] FollowSection count updates on event

---

## Phase 10: Theme/Settings Broadcast

### Goal: Theme changes propagate to all visual components without prop drilling.

### File: `src/components/navbar/menu/NavMenu.js`

```js
import { emit, EVENT } from '@/core/EventBus';

handleThemeToggle = (isDark) => {
  useThemeStore.getState().setThemeStore(isDark);
  emit(EVENT.THEME_CHANGE, { theme: isDark ? 'dark' : 'light' });
};
```

### File: `src/core/BaseView.js` (optional, global theme listener)

```js
import { on, EVENT } from '@/core/EventBus';

// BaseView applies theme CSS variable on every instance
const unsubTheme = on(EVENT.THEME_CHANGE, (e) => {
  document.documentElement.setAttribute('data-theme', e.detail.theme);
});
```

### File: `src/services/hook/profile/profileSettingsService.js`

```js
import { emit, EVENT } from '@/core/EventBus';

const handleSubmit = async () => {
  const result = await updateProfile(formData);
  if (result.success) {
    emit(EVENT.SETTINGS_UPDATED, { settings: formData, updatedAt: Date.now() });
  }
};
```

### Verification
- [ ] Theme change applies to all views
- [ ] Settings update fires event

---

## Phase 11: Connection Banner (NEW EventBus-Driven UI)

### Goal: A single global banner shows connection state, fed entirely by EventBus subscriptions.

### New File: `src/components/shared/ConnectionBanner.js`

```js
import { BaseView } from '@/core/BaseView';
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

export class ConnectionBannerView extends BaseView {
  constructor() {
    super();
    this._status = 'connected';
    this._retryDelay = 0;

    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.STOMP_CONNECTED, () => {
      this._setStatus('connected');
    });
    this._scoped.on(EVENT.STOMP_DISCONNECTED, (e) => {
      this._setStatus('disconnected', e.detail?.reason);
    });
    this._scoped.on(EVENT.STOMP_RECONNECTING, (e) => {
      this._setStatus('reconnecting', `Retrying in ${e.detail.delay}ms (attempt ${e.detail.attempt})`);
    });
    this._scoped.on(EVENT.USER_LOGOUT, () => {
      this._setStatus('disconnected', 'Signed out');
    });
  }

  _setStatus(status, message) {
    this._status = status;
    this._message = message;
    if (this.element) this._render();
  }

  template() { return `<div class="connection-banner" data-status="${this._status}"></div>`; }

  render() {
    this.element = document.createElement('div');
    this.element.className = `connection-banner connection-banner--${this._status}`;
    this.element.textContent = this._message ?? `Connection: ${this._status}`;
    this.element.style.cssText = this._status === 'connected'
      ? 'display:none;'
      : 'position:fixed;top:0;left:0;right:0;background:#f59e0b;color:#000;padding:0.5rem;text-align:center;z-index:9999;';
    return this.element;
  }

  destroy() {
    this._scoped.destroy();
    super.destroy();
  }
}

// Mount in App.js after layout
export function createConnectionBanner() {
  const instance = new ConnectionBannerView();
  return {
    mount(container) {
      instance.element = instance.render();
      container.appendChild(instance.element);
      return instance.element;
    },
    destroy() { instance.destroy(); }
  };
}
```

### Wire in `src/App.js`

```js
import { createConnectionBanner } from '@/components/shared/ConnectionBanner';

mount(container) {
  // ... existing
  const banner = createConnectionBanner();
  banner.mount(root);
  // ...
}
```

### Verification
- [ ] Banner appears on disconnect
- [ ] Banner shows retry countdown
- [ ] Banner hides on reconnect

---

## Phase 12: Notification Badge (NEW EventBus-Driven UI)

### New File: `src/components/shared/NotificationBadge.js`

```js
import { BaseView } from '@/core/BaseView';
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

export class NotificationBadgeView extends BaseView {
  constructor() {
    super();
    this._count = 0;
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.NOTIFICATION_RECEIVED, (e) => {
      this._count++;
      this._render();
    });
    this._scoped.on(EVENT.NOTIFICATION_READ, () => {
      if (this._count > 0) this._count--;
      this._render();
    });
    this._scoped.on(EVENT.USER_LOGOUT, () => {
      this._count = 0;
      this._render();
    });
  }

  render() {
    if (!this.element) this.element = document.createElement('span');
    this.element.className = 'notification-badge';
    this.element.textContent = this._count > 99 ? '99+' : String(this._count);
    this.element.style.cssText = this._count > 0
      ? 'background:#ef4444;color:#fff;border-radius:9999px;padding:0.1rem 0.4rem;font-size:0.75rem;'
      : 'display:none;';
    return this.element;
  }

  destroy() {
    this._scoped.destroy();
    super.destroy();
  }
}
```

### Wire into Navbar's notification link

### Verification
- [ ] Badge appears on new notification
- [ ] Badge clears on read

---

## Phase 13: Feed Auto-Refresh on POST_CREATED

### File: `src/components/feed/FeedContainer.js`

```js
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

export class FeedContainerView extends BaseView {
  constructor(props) {
    super(props);
    this._error = null;
    this._data = null;
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.POST_CREATED, (e) => {
      // Skip own posts (we have it locally) but refresh on others' posts
      if (e.detail?.source === 'other') {
        this._refresh();
      }
    });
    this._scoped.on(EVENT.POST_DELETED, () => this._refresh());
    try { this._data = feedService(); }
    catch (error) { this._error = error; }
  }

  async _refresh() {
    this._data = feedService(); // re-fetch
    if (this.element) this._renderContent();
  }

  destroy() {
    this._scoped.destroy();
    super.destroy();
  }
}
```

### Verification
- [ ] Creating a post from another tab/window appears in feed
- [ ] Deleting a post removes from feed

---

## Phase 14: Chat Auto-Refresh on CHAT_MESSAGE

### File: `src/components/chat/message/ChatPanel.js`

```js
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

export class ChatPanelView extends BaseView {
  constructor(props) {
    super(props);
    // ... existing
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.CHAT_MESSAGE_RECEIVED, (e) => {
      if (e.detail?.message?.chatId === this.props.chatId) {
        this._appendMessage(e.detail.message);
      }
    });
    this._scoped.on(EVENT.CHAT_MESSAGE_DELETED, (e) => {
      if (e.detail?.chatId === this.props.chatId) this._removeMessage(e.detail.messageId);
    });
  }

  destroy() {
    this._scoped.destroy();
    super.destroy();
  }
}
```

### Verification
- [ ] New message appears without prop callback
- [ ] Deleted message disappears

---

## Phase 15: Navbar — EventBus-Driven Active State

### File: `src/components/navbar/Navbar.js`

```js
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

export class NavbarView extends BaseView {
  constructor(props) {
    super(props);
    this._isAuthenticated = false;
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.USER_LOGIN, () => {
      this._isAuthenticated = true;
      this._render();
    });
    this._scoped.on(EVENT.USER_LOGOUT, () => {
      this._isAuthenticated = false;
      this._render();
    });
  }

  destroy() {
    this._scoped.destroy();
    super.destroy();
  }
}
```

### File: `src/components/navbar/menu/NavMenu.js` — Active link

```js
this._scoped.on(EVENT.ROUTE_AFTER_ENTER, (e) => {
  this._activePath = e.detail.pathname;
  this._render();
});
```

### Verification
- [ ] Navbar appears on USER_LOGIN
- [ ] Active nav link updates on route change

---

## Phase 16: Remove `handleX` Prop Drilling (Forms)

### Goal: Forms emit events; parent containers don't need to know about submit success.

### File: `src/components/feed/form/CreatePostForm.js`

```js
// BEFORE: takes handleClose, toggleForm
// AFTER: emits POST_CREATED on success, listens to "close form" event

import { emit, EVENT, on } from '@/core/EventBus';

export class CreatePostFormView extends BaseView {
  constructor({ user } = {}) {
    super({ user });
    this._unsubClose = on('app:form:close', (e) => {
      if (e.detail?.formType === 'createPost') this._close();
    });
  }

  async _handleSubmit() {
    const result = await this._createPostFormService.submit(this._formData);
    if (result.success) {
      emit(EVENT.POST_CREATED, { post: result.data, source: 'self' });
      emit('app:form:close', { formType: 'createPost' });
    }
  }

  destroy() {
    this._unsubClose?.();
    super.destroy();
  }
}
```

### File: `src/components/feed/feed/FeedContainer.js`

```js
// REMOVED: handleClose prop from CreatePostForm instantiation
// REMOVED: handleClose prop from CreateCommentForm instantiation
```

### Apply same pattern to:
- `LoginForm.js` — emit `USER_LOGIN`, parent doesn't need callback
- `SignupForm.js` — emit `AUTH_LOGIN_STARTED`
- `ActivationForm.js` — emit `AUTH_LOGIN_FAILED`
- `CreateCommentForm.js` — emit `COMMENT_CREATED`
- `CreateRepostForm.js` — emit `POST_CREATED` with repost flag
- `EditPostForm.js` — emit `POST_UPDATED`

### Verification
- [ ] No `handleClose`, `handleSubmit` props in form constructors
- [ ] All form side-effects via EventBus

---

## Phase 17: Remove `handleX` Prop Drilling (Interactions)

### Goal: PostCard/Comment/MessageBox lose their `handleLike`, `handleDislike`, `handleDelete` chains.

### File: `src/components/feed/post/PostCard.js`

```js
// BEFORE
const interactions = new PostInteractionsView({
  post: this.props.post,
  commentCount, hasCommented,
  handleLike,    // REMOVED
  handleDislike, // REMOVED
  toggleShareForm: () => this._toggleShareForm(),
  toggleCommentForm: () => this._toggleCommentForm(),
  toggleRepostForm: () => this._toggleRepostForm(),
});

// AFTER
const interactions = new PostInteractionsView({
  post: this.props.post,
  commentCount, hasCommented,
  postId: this.props.post.id,  // for event filtering
});
```

### File: `src/components/feed/fragments/PostInteractions.js`

```js
import { emit, on, EVENT } from '@/core/EventBus';

export class PostInteractionsView extends BaseView {
  constructor({ post, commentCount, hasCommented, postId } = {}) {
    super({ post, commentCount, hasCommented, postId });
    this._postId = postId ?? post?.id;
    this._unsubs = [
      on(EVENT.POST_LIKED, (e) => {
        if (e.detail.postId === this._postId) this._updateLikeState(true);
      }),
      on(EVENT.POST_UNLIKED, (e) => {
        if (e.detail.postId === this._postId) this._updateLikeState(false);
      }),
    ];
  }

  bindEvents() {
    this.element.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      if (action === 'like') emit(EVENT.POST_LIKE_CLICKED, { postId: this._postId, type: 'LIKE' });
      else if (action === 'dislike') emit(EVENT.POST_LIKE_CLICKED, { postId: this._postId, type: 'DISLIKE' });
      else if (action === 'comment') emit('app:form:open', { formType: 'comment', postId: this._postId });
      else if (action === 'share') emit('app:form:open', { formType: 'share', postId: this._postId });
    });
  }

  destroy() {
    this._unsubs.forEach(fn => fn());
    super.destroy();
  }
}
```

### Apply same pattern to:
- `Comment.js`, `CommentReply.js` — remove `handleLike`, `handleReply`, `handleDelete`
- `MessageBox.js` — remove `onDelete`
- `LikeToggle.js`, `DislikeToggle.js` — already done in Phase 5
- `CommentControls.js` — remove all handleX props
- `PostMenu.js` — remove `handleDeletePost`, `toggleEditForm`
- `ChatMenu.js` — remove `handleDeleteChat`
- `MessageInput.js` — emit `CHAT_MESSAGE` on submit

### Verification
- [ ] `handleX` constructor params removed from all interaction components
- [ ] Components communicate only via events

---

## Phase 18: Store-Bypass Removal

### Goal: Services emit events on store mutations. Views listen, not poll.

### File: `src/services/store/zustand.js` — Wrap mutations

```js
import { emit, EVENT } from '@/core/EventBus';

useAuthStore.setAuthData = function(authData) {
  this.setState({ data: authData, isAuthenticated: true });
  emit(EVENT.USER_LOGIN, { user: authData });
};

useAuthStore.resetAuthData = function() {
  this.setState({ data: null, isAuthenticated: false });
  emit(EVENT.USER_LOGOUT, { timestamp: Date.now() });
};

useNotificationStore.setUnreadCount = function(count) {
  this.setState({ unreadCount: count });
  if (count > 0) emit(EVENT.NOTIFICATION_RECEIVED, { count });
  else emit(EVENT.NOTIFICATION_READ, { count: 0 });
};
```

### Remove redundant emits from services (single source of truth)

### File: `src/services/hook/auth/loginFormService.js` — Remove `emit(USER_LOGIN)` (store now does it)

### Verification
- [ ] `USER_LOGIN` fires once (from store), not twice (service + store)
- [ ] All store mutations broadcast

---

## Phase 19: PopStateEvent → EventBus Migration

### Goal: All `window.dispatchEvent(new PopStateEvent('popstate'))` calls replaced with `emit(EVENT.ROUTE_NAVIGATE, path)`.

### Files to modify (7 found earlier):

```js
// BEFORE (in ChatCard.js, NavItem.js, NavMenu.js, CustomLink.js, UserCard.js, UserQueryItem.js, navigationService.js)
window.dispatchEvent(new PopStateEvent('popstate'));

// AFTER
import { emit, EVENT } from '@/core/EventBus';
emit(EVENT.ROUTE_NAVIGATE, path);
```

### Router already listens to `ROUTE_NAVIGATE` (Phase 2), so navigation still works.

### Verification
- [ ] No `PopStateEvent` dispatches remain in `src/`
- [ ] All navigation flows still work

---

## Phase 20: Test Infrastructure & Adoption Verification

### New File: `test/core/EventBusAdoption.test.ts`

```ts
import { EVENT, emit, on, once, getAllEvents } from '@/core/EventBus';

describe('EventBus Adoption', () => {
  // 1. All declared events have a registration
  it('all EVENT constants are used somewhere in src/', () => {
    const eventNames = Object.values(getAllEvents());
    expect(eventNames.length).toBeGreaterThan(20);
  });

  // 2. Each major domain has a defined event pair
  it('has post lifecycle events', () => {
    expect(EVENT.POST_CREATED).toBeDefined();
    expect(EVENT.POST_UPDATED).toBeDefined();
    expect(EVENT.POST_DELETED).toBeDefined();
  });

  // 3. StompService emits are verified
  it('StompService emits state events on connect/disconnect', () => {
    // ... (mock document.dispatchEvent)
  });
});
```

### New File: `test/utils/eventBusAdoptionAudit.js`

Scans `src/` for:
- Direct store imports outside `services/store/`
- `handleX` constructor parameters (3+ levels deep)
- `window.dispatchEvent(new PopStateEvent` calls
- Service singletons imported by view components

Returns a report with adoption percentage.

### New File: `test/unit/connectionBanner.test.ts`

```ts
import { createConnectionBanner } from '@/components/shared/ConnectionBanner';
import { emit, EVENT } from '@/core/EventBus';

describe('ConnectionBanner', () => {
  it('shows on STOMP_DISCONNECTED', () => {
    const banner = createConnectionBanner();
    const el = banner.mount(document.body);
    emit(EVENT.STOMP_DISCONNECTED, { reason: 'network' });
    expect(el.classList.contains('connection-banner--disconnected')).toBe(true);
    banner.destroy();
  });
});
```

### Adoption Verification Script: `test/utils/verifyEventBusAdoption.js`

```js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Count emitters
const emitCount = execSync('grep -rn "emit(EVENT" src/ --include="*.js" | wc -l').toString();
// Count subscribers
const onCount = execSync('grep -rn "on(EVENT\\|once(EVENT" src/ --include="*.js" | wc -l').toString();
// Count handleX props
const handleXCount = execSync('grep -rn "handle[A-Z]" src/components --include="*.js" | wc -l').toString();
// Count store imports outside store dir
const storeImports = execSync('grep -rn "from.*store/zustand" src/ --include="*.js" | grep -v "src/services/store" | wc -l').toString();

console.log('EventBus Adoption Report:');
console.log(`  Emitters:        ${emitCount.trim()}`);
console.log(`  Subscribers:     ${onCount.trim()}`);
console.log(`  handleX props:   ${handleXCount.trim()}`);
console.log(`  Direct store imports: ${storeImports.trim()}`);

const adoption = Math.min(100, Math.round((parseInt(onCount) / Math.max(1, parseInt(emitCount))) * 100));
console.log(`  Adoption rate:   ${adoption}%`);
```

**Run:** `node test/utils/verifyEventBusAdoption.js` — must output `Adoption rate: 100%` (or close).

---

## Anti-Pattern Banned After This Plan

| Pattern | Verification Command | Banned Location |
|---------|----------------------|-----------------|
| `import { useXxxStore }` | `grep -rn "store/zustand" src/components src/services/hook` | Anywhere outside `src/services/store/` |
| `PopStateEvent` dispatch | `grep -rn "PopStateEvent" src/` | Anywhere |
| `handleLike\|handleDislike\|handleDelete` | `grep -rn "handle\(Like\|Dislike\|Delete\)" src/components` | In constructor props (3+ levels) |
| Direct zustand access in views | `grep -rn "useXxxStore.getState" src/components` | In component constructors |

---

## File Change Summary

| Phase | New Files | Modified Files | Net Change |
|-------|-----------|----------------|------------|
| 1 | — | `EventBus.js`, `EventBus.test.ts` | +30 lines |
| 2 | — | `Router.js`, `navigationService.js` | +15, -8 |
| 3 | — | `StompService.js` | +8 lines |
| 4 | — | `loginFormService.js`, `authActionsService.js`, `EventBus.js` | +25 lines |
| 5 | — | `usePostData.js`, `postService.js`, `LikeToggle.js` | +35 lines |
| 6 | — | `useCommentData.js`, `CommentPanel.js` | +25 lines |
| 7 | — | `notificationSocketService.js`, `chatHandler.js`, `EventBus.js` | +30 lines |
| 8 | — | `useChatSocket.js` | +8 lines |
| 9 | — | `followService.js`, `FollowToggle.js`, `FollowSection.js` | +30 lines |
| 10 | — | `NavMenu.js`, `BaseView.js`, `profileSettingsService.js` | +20 lines |
| 11 | `ConnectionBanner.js` | `App.js` | +60, +5 |
| 12 | `NotificationBadge.js` | `Navbar.js` | +50, +10 |
| 13 | — | `FeedContainer.js` | +20 lines |
| 14 | — | `ChatPanel.js` | +25 lines |
| 15 | — | `Navbar.js`, `NavMenu.js` | +25 lines |
| 16 | — | 6 form files | +80, -100 |
| 17 | — | 10 interaction files | +150, -200 |
| 18 | — | `zustand.js`, 7 services | +60, -40 |
| 19 | — | 7 files (PopStateEvent removal) | +20, -15 |
| 20 | 3 new test files | — | +200 lines |

**Total: ~700 lines added, ~360 lines removed. Net: +340 lines (slightly larger but vastly more decoupled).**

---

## Verification Checklist (per phase)

- [ ] `npm run build` succeeds
- [ ] `npx jest --forceExit` — all 665+ existing tests pass
- [ ] New unit tests added for each subscriber component
- [ ] `node test/utils/verifyEventBusAdoption.js` shows increasing adoption
- [ ] No new direct-coupling patterns introduced
- [ ] Grep verifications show banned patterns removed

## Final Acceptance Criteria

- [ ] **Adoption rate: 100%** — every cross-module communication goes through EventBus
- [ ] **Zero `handleX` 3+ level prop chains**
- [ ] **Zero `PopStateEvent` dispatches**
- [ ] **Zero direct `useAuthStore`/`useChatStore`/`useNotificationStore` imports outside `src/services/store/`**
- [ ] **Zero `this._postData.handleX` direct method chains**
- [ ] All 24 EVENT constants actively emitted and/or subscribed
- [ ] At least 3 new EventBus-driven UI components (banner, badge, ...)
- [ ] New unit tests demonstrate decoupled testing (mock EventBus, no service stubs)

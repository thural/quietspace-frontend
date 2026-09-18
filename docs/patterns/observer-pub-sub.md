# Observer / Pub-Sub Pattern

## Overview
The Observer/Pub-Sub Pattern defines a **one-to-many dependency** between objects so that when one object (the subject/publisher) changes state, all its dependents (observers/subcribers) are notified and updated automatically. In the MVP decoupling refactoring, the Event Bus serves as the centralized pub-sub mechanism, enabling loose coupling between components.

**Required**: All EventBus usage MUST use typed helpers `emitTyped()`/`onTyped()` with `EVENT.*` constants from `DomainEvents.js`. Domain facades MUST export `DOMAIN_EVENTS`, `DOMAIN_EVENT_PAYLOADS`, and `emitDomain()`/`onDomain()` helpers. Dev-mode schema validation on emits.

## Application in Vanilla JS MVP

### The Event Bus as Pub-Sub Hub

```javascript
// ✅ Central Pub-Sub Mechanism with typed helpers
import { emitTyped, onTyped, EVENT } from '@/core/events/DomainEvents.js';

// Publisher (Presenter or other component)
emitTyped(EVENT.POST_CREATED, { postId, source });

// Subscriber (View or other component)
onTyped(EVENT.POST_CREATED, (e) => {
  if (e.detail.source === 'other') {
    this.refresh();
  }
});
```

### Domain Facade Event Dictionaries (Required)

Each domain facade (`src/domains/{domain}/index.js`) MUST export its own frozen event contract:

```javascript
// src/domains/chat/index.js — Required exports
export const CHAT_EVENTS = Object.freeze({
  MESSAGE: 'chat:message',
  MESSAGE_SEEN: 'chat:message:seen',
  // ...
});

/** @typedef {Object} ChatMessagePayload
 *  @property {string} messageId
 *  @property {string} chatId
 *  // ...
 */

export const CHAT_EVENT_PAYLOADS = Object.freeze({
  [CHAT_EVENTS.MESSAGE]: /** @type {ChatMessagePayload} */ ({}),
  // ...
});

// Domain-scoped typed helpers
export function emitChat(eventName, payload) { emitTyped(eventName, payload); }
export function onChat(eventName, handler) { return onTyped(eventName, handler); }
```

### Cross-Domain Consumption

```javascript
import { CHAT_EVENTS, onChat } from '@/domains/chat';
onChat(CHAT_EVENTS.MESSAGE, handleMessage);
```

### Presenter → View Communication via Event Bus

```javascript
// ✅ Presenter publishes events using typed helpers
onInit(props) {
  this.autoDispose(
    onTyped(EVENT.POST_LIKE_CLICKED, (event) => {
      if (event.detail.postId !== props.post.id) return;
      const handleReaction = this.services.reaction(props.post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    })
  );
}

// ✅ View subscribes to global events using typed helpers
bindEvents() {
  this.autoDispose(
    onTyped(EVENT.THEME_CHANGE, (e) => {
      const theme = e.detail.theme;
      if (theme) document.documentElement.setAttribute('data-theme', theme);
    })
  );
}
```

### View → Presenter Communication via Props

```javascript
// ✅ View calls presenter callbacks via props (not EventBus)
<button onClick={() => this.props.onLikeClick()}>Like</button>

// ✅ Presenter subscribes to EventBus, updates View via setProps
onInit(props) {
  this.autoDispose(
    on(EVENT.POST_LIKE_CLICKED, (event) => {
      // Presenter business logic
      this.setState({ ... });
      // Presenter updates View
      this.view.setPostData(this.state.postData);
    })
  );
}
```

## Event Bus Implementation

### src/core/EventBus.js

```javascript
// ✅ Pub-Sub Implementation with typed helpers
const subscribers = {};

export const on = (event, handler) => {
  if (!subscribers[event]) subscribers[event] = [];
  subscribers[event].push(handler);
  return () => {
    subscribers[event] = subscribers[event].filter(h => h !== handler);
    // ✅ Automatic cleanup via returned unsubscribe function
  };
};

export const emit = (event, detail) => {
  if (!subscribers[event]) return;
  subscribers[event].forEach(handler => handler({ detail }));
};

// ✅ Typed helpers for compile-time safety
export const onTyped = (eventName, handler) => on(eventName, handler);
export const emitTyped = (eventName, detail) => emit(eventName, detail);
```

### Dev-Mode Schema Validation (Required)

```javascript
// src/core/EventBus.js — Required dev-mode interceptor
const DEV_VALIDATION = process.env.NODE_ENV === 'development';

if (DEV_VALIDATION) {
  const originalEmit = EventBus.emit;
  EventBus.emit = function(eventName, payload) {
    // Collect schemas from all domain facades
    const schemas = {
      ...DOMAIN_EVENT_PAYLOADS,
      ...chatEvents.CHAT_EVENT_PAYLOADS,
      ...feedEvents.FEED_EVENT_PAYLOADS,
      // ... dynamically loaded from domain facades
    };
    
    const schema = schemas[eventName];
    if (schema && !validatePayload(payload, schema)) {
      console.warn(`[EventBus] Invalid payload for ${eventName}:`, payload);
    }
    return originalEmit.call(this, eventName, payload);
  };
}
```

### Enforcement Rules

- **Required**: All `EventBus.emit()` and `EventBus.on()` calls must use constants from `src/core/events/DomainEvents.js` (`EVENT.DOMAIN_ACTION`)
- **Forbidden**: Raw string literals in `EventBus.emit('chat:message', ...)` or `EventBus.on('chat:message', ...)`
- **Required**: Use typed helpers `emitTyped(EVENT.CHAT_MESSAGE, payload)` and `onTyped(EVENT.CHAT_MESSAGE, handler)` for type safety
- **Required**: Validation code MUST be guarded by `process.env.NODE_ENV === 'development'`
- **Required**: Build MUST strip validation code in production bundles (zero production cost)

---

## State Derivation via L1 Stores (Unidirectional Flow)

### The Rule: Presenters Derive State from L1, Not Siblings

The Event Bus handles **transient signals** only. Domain state (posts, chats, notifications) must flow unidirectionally from **L1 Global State Stores** → **L2 Services** → **L3b Presenters** → **L3a Views**.

```text
L1 Store (zustand)
    ↓ Presenter reads via this.services.* or store.subscribe()
L3b Presenter
    ↓ setState() → onStateChange()
L3a View
```

**Never:**
- ❌ Pass heavy data payloads through the Event Bus (creates invisible dependencies and race conditions)
- ❌ Presenter maintains isolated copies of domain data that can drift from L1
- ❌ Sibling Views communicate directly — use EventBus or parent-mediated props

### `BasePresenter.deriveFromStore()` — Safe State Derivation

```javascript
// src/core/BasePresenter.js

export class BasePresenter {
  constructor(view, _options = {}) {
    this.view = view;
    this.services = {};
    this.state = {};
    this.disposers = [];
    this._stateSources = {};  // Tracks derivation source per state key
  }

  deriveFromStore(key, deriveFn, defaultValue = undefined) {
    try {
      const value = deriveFn();
      this._stateSources[key] = 'store';
      this.setState({ [key]: value });
      return value;
    } catch (error) {
      console.warn(`[BasePresenter] Failed to derive state for "${key}" from store:`, error);
      this._stateSources[key] = 'store-fallback';
      this.setState({ [key]: defaultValue });
      return defaultValue;
    }
  }

  isStateDerivedFromStore(key) {
    return this._stateSources[key] === 'store';
  }

  getStateSource(key) {
    return this._stateSources[key] || 'local';
  }
}
```

### Presenter Using Store-Driven State

```javascript
// ✅ Presenter derives post list from L1 store, not from sibling View
export class FeedContainerPresenter extends BasePresenter {
  onInit(props) {
    this.deriveFromStore(
      'posts',
      () => this.services.feedStore.getPosts(),
      []
    );

    // ✅ EventBus only for transient signals — not for data payloads
    this.autoDispose(
      onTyped(EVENT.POST_CREATED, (e) => {
        // Signal only — Presenter re-derives from L1
        this.deriveFromStore('posts', () => this.services.feedStore.getPosts(), []);
      })
    );
  }
}
```

### ❌ Violation: EventBus Carries Heavy Data

```javascript
// ❌ Anti-pattern — EventBus carries full post payload
emitTyped(EVENT.POST_CREATED, { post: { id, content, author, likes, ... } });

// ✅ Correct — EventBus carries signal only; Presenter re-derives from L1
emitTyped(EVENT.POST_CREATED, { postId, source });
```

### ❌ Violation: Presenter Maintains Isolated Domain Copy

```javascript
// ❌ Anti-pattern — Presenter caches domain data locally
export class FeedContainerPresenter extends BasePresenter {
  onInit(props) {
    this._localPostsCache = []; // ❌ Can drift from L1
    this._loadPosts();
  }
}

// ✅ Correct — Presenter derives from L1 store
export class FeedContainerPresenter extends BasePresenter {
  onInit(props) {
    this.deriveFromStore('posts', () => this.services.feedStore.getPosts(), []);
  }
}
```

---

## Unidirectional Data Flow Rules

### Allowed Flow Directions

```text
L1 (Store) ──────→ L2 (Service) ──────→ L3b (Presenter) ──────→ L3a (View)
     ↑                   ↑                    ↑
     │                   │                    │
     └───────────────────┴────────────────────┘
              (re-derivation on events)
```

### Communication Patterns

#### Presenter → View (State Updates)
```javascript
// ✅ Presenter drives View via setState → onStateChange
presenter.setState({ posts: derivedPosts });
// onStateChange calls: this.view.updatePosts(this.state.posts);
```

#### View → Presenter (User Actions)
```javascript
// ✅ View forwards via props callbacks or EventBus signals
this.props.onPostClick?.(postId);
// OR
emitTyped(EVENT.POST_LIKE_CLICKED, { postId });
```

#### Presenter → Services (Data Access)
```javascript
// ✅ Presenter calls injected services
const posts = this.services.feedStore.getPosts();
const result = await this.services.network.get('/feed');
```

#### Sibling Components
```javascript
// ❌ NEVER: Direct sibling import
import { OtherPresenter } from './OtherPresenter.js';

// ✅ ALWAYS: EventBus signal or parent-mediated props
emitTyped(EVENT.SIGNAL_NAME, { key: value });
// Parent View passes child callback via props
```

---

## Cross-Domain Synchronization

### EventBus for Cross-Domain Events

- **Required**: All cross-domain communication MUST go through EventBus
- **Required**: Use `EVENT.*` constants from `DomainEvents.js`
- **Forbidden**: Direct imports between domains (`@/domains/chat` → `@/domains/feed`)

### Event-Driven Cross-Domain Sync

| Source Domain | Event | Consumer Domain | Handler |
|---------------|-------|-----------------|---------|
| `auth` | `USER_SIGNED_OUT` | `chat`, `feed`, `notification` | `resetAllDomains()`, clear stores |
| `chat` | `CHAT_MESSAGE` | `notification` | Update badge count |
| `feed` | `POST_CREATED` | `notification` | Create notification |
| `chat` | `MESSAGE_SEEN` | `notification` | Mark notification read |
| `profile` | `AVATAR_CHANGED` | `chat`, `feed` | Update avatar in caches |

### Bootstrap Wiring (Only Place for Cross-Domain Wiring)

```javascript
// bootstrap.js — ONLY place for cross-domain wiring
const { store, notification, chatMessaging, chatQuery, search, auth, chat, post, user, post } = ServiceRegistry.getAll();

if (notification && store) notification.setGetSignedUser(store.getSignedUser.bind(store));
if (chatMessaging && user && chat) { chatMessaging.setUserService(user); chatMessaging.setChatService(chat); }
if (chatQuery && user) chatQuery.setUserService(user);
if (search && user && post) { search.setUserService(user); search.setPostService(post); }
```

---

## autoDispose Pattern for Subscription Management

### Critical for Memory Leak Prevention

```javascript
// ✅ Proper cleanup — autoDispose registers cleanup callback
onInit(props) {
  this._unsubscribe = on(EVENT.POST_LIKE_CLICKED, (event) => {
    // ... business logic
  });
  this.autoDispose(this._unsubscribe);
}

// ✅ When destroy() is called, autoDispose runs all cleanup functions
destroy() {
  this.disposers.forEach(fn => fn());
  this.disposers = [];
}
```

### Global Event Bus Subscriptions (BaseView)
```javascript
// ✅ BaseView has a global subscriber — runs when BaseView is imported
on(EVENT.THEME_CHANGE, (e) => {
  const theme = e.detail?.theme;
  if (theme) document.documentElement.setAttribute('data-theme', theme);
});
```

## Use Cases in The Codebase

### 1. Presenter Event Subscriptions
```javascript
// ✅ FeedContainerPresenter subscribes to POST_CREATED / POST_DELETED
_onInit() {
  this._subscribeToEvents();
}

_subscribeToEvents() {
  this._scoped = createScopedEmitter();
  this._scoped.on(EVENT.POST_CREATED, (e) => {
    if (e.detail.source === 'other') this.refresh();
  });
  this._scoped.on(EVENT.POST_DELETED, () => this.refresh());
  this.autoDispose(() => this._scoped.destroy());
}
```

### 2. Cross-Component Communication
```javascript
// ✅ One component publishes, another subscribes — no direct imports
// PostCardPresenter publishes EVENT.POST_LIKE_CLICKED
// FeedContainerPresenter subscribes and refreshes feed

// Event: EVENT.POST_LIKE_CLICKED
// Publisher: PostCardPresenter (via this.autoDispose(on(EVENT.POST_LIKE_CLICKED, handler)))
// Subscriber: FeedContainerPresenter (via this._scoped.on(EVENT.POST_LIKE_CLICKED, handler))
```

### 3. Theme Change Global Subscription
```javascript
// ✅ BaseView global subscriber — runs once on import
on(EVENT.THEME_CHANGE, (e) => {
  document.documentElement.setAttribute('data-theme', e.detail.theme);
});
```

### 4. Notification Subscriptions
```javascript
// ✅ CommentPanelPresenter subscribes to comment events
_subscribeToEvents(postId) {
  this._scoped = createScopedEmitter();
  this._scoped.on(EVENT.COMMENT_CREATED, (e) => {
    if (e.detail.postId === postId) this.refresh();
  });
  this._scoped.on(EVENT.COMMENT_DELETED, (e) => {
    // Note: original plan had no postId filtering — fixed in audit
    this.refresh();
  });
  this.autoDispose(() => this._scoped.destroy());
}
```

## Pub-Sub vs Direct Import Comparison

| Aspect | Pub-Sub (Event Bus) | Direct Import |
|--------|---------------------|---------------|
| **Coupling** | Loose — components never import each other | Tight — View imports Presenter services |
| **Testability** | High — mock EventBus, test subscribers in isolation | Low — must mock concrete service imports |
| **Circular Dependencies** | None — EventBus is central, no cycles | Possible — View → Presenter → Service → View |
| **Scalability** | Excellent — add new subscribers without modifying publisher | Poor — every new subscriber requires code changes |
| **Runtime Coupling** | Decoupled — subscribers discover events at runtime | Tight — import paths resolved at build time |
| **Memory Leaks** | Controlled via `autoDispose()` — cleanup registered | Risk — unsubscribed listeners accumulate |

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Loose Coupling** | Components never directly import each other — only the Event Bus |
| **Scalability** | New subscribers can be added without modifying publishers |
| **Testability** | Event handlers can be tested in isolation with mocked EventBus |
| **Memory Safety** | `autoDispose()` ensures subscriptions are cleaned up on destroy() |
| **Global Events** | Theme changes, route navigation, etc. work across component boundaries |
| **Decoupled Architecture** | Supports the MVP goal of View/Presenter separation |

## In The Codebase

### Event Bus Usage Patterns

| File | Event Type | Publisher | Subscribers | Purpose |
|------|-----------|-----------|-------------|---------|
| `src/components/feed/FeedContainerPresenter.js` | `EVENT.POST_CREATED`, `EVENT.POST_DELETED` | Presenter | FeedContainer View | Refresh feed on external changes |
| `src/components/feed/post/PostCardPresenter.js` | `EVENT.POST_LIKE_CLICKED`, `EVENT.POST_EDIT_REQUESTED`, `EVENT.POST_DELETE_REQUESTED`, `EVENT.FORM_CLOSED` | Presenter | Various views | Handle like clicks, form events |
| `src/components/chat/message/ChatPanelPresenter.js` | `EVENT.CHAT_MESSAGE_RECEIVED`, `EVENT.CHAT_MESSAGE_DELETED` | Presenter | ChatPanel View | Re-fetch messages |
| `src/components/feed/comment/CommentPanelPresenter.js` | `EVENT.COMMENT_CREATED`, `EVENT.COMMENT_DELETED` | Presenter | CommentPanel View | Re-fetch comments |
| `src/core/EventBus.js` | `EVENT.THEME_CHANGE` | Any component | BaseView (global) | Apply theme across app |

### Scoped Emitters (ChatContainer, FeedContainer)
```javascript
// ✅ Scoped emitter — local to container, not global EventBus
_scoped = createScopedEmitter();
_scoped.on(EVENT.POST_CREATED, (e) => { ... });  // Only within this container
this.autoDispose(() => this._scoped.destroy());  // Cleanup on unmount
```

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Loose Component Coupling** | No direct imports between components — only via Event Bus |
| **Global Event System** | Theme changes, route navigation, cross-component signals |
| **Scoped Local Events** | Container-internal events via `createScopedEmitter()` — not global |
| **Memory Leak Prevention** | `autoDispose()` registers cleanup for every subscription |
| **Scalable Architecture** | Add new events/subscribers without touching existing code |
| **Decoupled MVP** | Views don't import Presenters; Presenters don't import Views |
| **Typed Event Contracts** | Domain facade event dictionaries with JSDoc typedefs |
| **Dev-Mode Validation** | Payload schema validation in development only |
| **Cross-Domain Sync** | Structured event-driven synchronization between domains |
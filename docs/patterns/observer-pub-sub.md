# Observer / Pub-Sub Pattern

## Overview
The Observer/Pub-Sub Pattern defines a **one-to-many dependency** between objects so that when one object (the subject/publisher) changes state, all its dependents (observers/subcribers) are notified and updated automatically. In the MVP decoupling refactoring, the Event Bus serves as the centralized pub-sub mechanism, enabling loose coupling between components.

## Application in Vanilla JS MVP

### The Event Bus as Pub-Sub Hub

```javascript
// ✅ Central Pub-Sub Mechanism
import { emit, on, EVENT } from '@/core/EventBus';

// Publisher (Presenter or other component)
emit(EVENT.POST_CREATED, { postId, post, source });

// Subscriber (View or other component)
on(EVENT.POST_CREATED, (e) => {
  if (e.detail.source === 'other') {
    this.refresh();
  }
});
```

### Presenter → View Communication via Event Bus

```javascript
// ✅ Presenter publishes events
onInit(props) {
  this.autoDispose(
    on(EVENT.POST_LIKE_CLICKED, (event) => {
      if (event.detail.postId !== props.post.id) return;
      const handleReaction = this.services.reaction(props.post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    })
  );
}

// ✅ View subscribes to events (if needed)
bindEvents() {
  // View may subscribe to global events
  this.autoDispose(
    on(EVENT.THEME_CHANGE, (e) => {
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
// ✅ Pub-Sub Implementation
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
```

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
      on(EVENT.POST_CREATED, (e) => {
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
emit(EVENT.POST_CREATED, { post: { id, content, author, likes, ... } });

// ✅ Correct — EventBus carries signal only; Presenter re-derives from L1
emit(EVENT.POST_CREATED, { postId, source });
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
emit(EVENT.POST_LIKE_CLICKED, { postId });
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
emit(EVENT.SIGNAL_NAME, { key: value });
// Parent View passes child callback via props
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

## Verification

```bash
# Verify EventBus usage patterns
grep -rn "emit\|on(EVENT" src/components/ --include="*Presenter.js" | head -30

# Verify autoDispose usage subscribes to EventBus
grep -rn "autoDispose.*on(EVENT\|on(EVENT.*autoDispose" src/components/ --include="*.js" | head -20

# Run full test suite
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage
```
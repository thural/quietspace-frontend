# State Derivation & Reconciliation

## Overview

This document defines the Single Source of Truth and Unidirectional Data Flow rules for the application, along with deterministic offline mutation conflict resolution.

- **Presenters must derive state strictly from L1 Global State Stores** rather than local caches or sibling Views.
- **Heavy data payloads are barred from the EventBus** to prevent state drift and race conditions.
- **Offline mutations use idempotent markers** (unique IDs and timestamps) and resolve reconnection conflicts deterministically using precedence rules.

---

## Single Source of Truth: L1 Global State

### The Rule

All domain state (posts, chats, notifications, auth) lives in **L1 Global State Stores**. Presenters are **consumers** of this state — they must never maintain isolated, divergent copies.

```text
L1 Global State (zustand stores)
    ↓ read-only derivation
L3b Presenter
    ↓ setState() / onStateChange()
L3a View
```

### Allowed State in Presenters

Presenters may hold **UI-only state** in `this.state`:

| State Type | Example | Storage |
|------------|---------|---------|
| UI flags | `showEditForm`, `isLoading`, `error` | `this.state` (local) |
| Derived domain | `posts`, `currentChat` | `this.deriveFromStore()` → tracked as `'store'` |
| Form input | `commentText`, `replyDraft` | `this.state` (local) |
| Fallback values | Empty arrays on store failure | `this.state` (local, from `'store-fallback'`) |

### Forbidden State in Presenters

```javascript
// ❌ Forbidden — Presenter maintains isolated domain copy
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

## State Derivation via `deriveFromStore()`

### The `deriveFromStore()` Contract

`BasePresenter` provides `deriveFromStore()` to safely derive state from L1 stores with automatic error handling:

```javascript
// src/core/BasePresenter.js

export class BasePresenter {
  constructor(view, _options = {}) {
    this.view = view;
    this.services = {};
    this.state = {};
    this.disposers = [];
    this._stateSources = {};  // Tracks where each state key is derived from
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

### State Source Tracking

| Source | Meaning | Example |
|--------|---------|---------|
| `'store'` | Successfully derived from L1 store | `posts` from `feedStore.getPosts()` |
| `'store-fallback'` | Store derivation failed; using default | `[]` when store is unavailable |
| `'local'` | Set directly in Presenter (UI state only) | `isLoading`, `error`, `showEditForm` |

### Presenter Using Store-Driven State

```javascript
// ✅ Presenter derives domain state from L1, UI state locally
export class FeedContainerPresenter extends BasePresenter {
  onInit(props) {
    // Domain state — derived from L1
    this.deriveFromStore('posts', () => this.services.feedStore.getPosts(), []);
    this.deriveFromStore('currentUser', () => this.services.authStore.getUser(), null);

    // UI state — local only
    this.setState({ isLoading: true, error: null });

    // Subscribe to store changes for re-derivation
    this.autoDispose(
      this.services.feedStore.subscribe(() => {
        this.deriveFromStore('posts', () => this.services.feedStore.getPosts(), []);
      })
    );
  }

  onStateChange(prevState, nextState) {
    if (prevState.posts !== nextState.posts) {
      this.view.updatePosts(nextState.posts);
    }
    if (prevState.isLoading !== nextState.isLoading) {
      this.view.updateLoading(nextState.isLoading);
    }
  }
}
```

---

## Unidirectional Data Flow

### Flow Diagram

```text
L1 Store (zustand)
    │
    │ 1. Presenter reads via this.services.* or store.subscribe()
    ▼
L3b Presenter
    │
    │ 2. Presenter calls setState(partial)
    ▼
onStateChange(prev, next)
    │
    │ 3. Presenter calls view.updateXxx()
    ▼
L3a View
    │
    │ 4. User interacts
    ▼
props.onXxx?.() or emit(EVENT.SIGNAL)
    │
    │ 5. Presenter receives signal, re-derives from L1
    ▼
(back to step 1)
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
// ✅ View forwards via props callbacks
<button onClick={() => this.props.onLikeClick?.(postId)}>Like</button>

// ✅ View forwards via EventBus signal (transient only)
emit(EVENT.POST_LIKE_CLICKED, { postId }); // signal only — no data payload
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
<ChildView onAction={this.handleChildAction} />
```

---

## EventBus Payload Constraints

### The Rule

The EventBus is for **transient, app-wide signals only**. Heavy data payloads are forbidden.

| Allowed Payloads | Forbidden Payloads |
|-----------------|-------------------|
| `{ postId, source }` — signal with identifier | Full post object `{ id, content, author, likes, ... }` |
| `{ chatId }` — navigation signal | Full chat history |
| `APP_OFFLINE`, `WS_RECONNECTING` — connection signals | Array of notifications |
| `{ tabValue }` — UI state signal | Large JSON payloads from STOMP |

### Why This Matters

```javascript
// ❌ Anti-pattern — EventBus carries heavy data
emit(EVENT.POST_CREATED, {
  post: { id, content, author, likes, comments, reposts, ... } // 5KB payload
});

// ✅ Correct — EventBus carries signal only; Presenter re-derives from L1
emit(EVENT.POST_CREATED, { postId, source }); // ~20 bytes
// Presenter receives signal and re-derives:
this.deriveFromStore('posts', () => this.services.feedStore.getPosts(), []);
```

**Problems with heavy EventBus payloads:**
- Creates invisible dependencies between components
- Bypasses L1 store — state drift when payload differs from store
- Race conditions when multiple subscribers update at different times
- Memory pressure from duplicated data in memory

---

## State Drift Prevention

### The Problem: Divergent State

When Presenters maintain local copies of domain data, mutations can cause state to drift:

```javascript
// ❌ Anti-pattern — Two sources of truth
const storePosts = feedStore.getPosts();    // Source A
const presenterLocalPosts = [...];           // Source B (can drift)

// User likes a post:
presenterLocalPosts[0].likes++;             // Updates B only
// Store still has old value → other components see stale data
```

### The Solution: Single Derivation Point

```javascript
// ✅ Correct — Single source of truth
this.deriveFromStore('posts', () => this.services.feedStore.getPosts(), []);
// Any mutation updates L1 store → all Presenters re-derive
```

### Store Subscription Pattern

```javascript
// Presenter subscribes to store changes
onInit(props) {
  this.autoDispose(
    this.services.feedStore.subscribe(() => {
      this.deriveFromStore('posts', () => this.services.feedStore.getPosts(), []);
    })
  );
}
```

---

## Offline Queue & Reconciliation

### Idempotent Mutation Markers

Every enqueued mutation carries unique identifiers for deduplication and conflict resolution:

```javascript
// src/modules/websocket/offline-queue.js

async enqueue(mutation) {
  const mutationId = `${mutation.type}:${mutation.key}:${Date.now()}`;
  const idempotentKey = `${mutation.type}:${mutation.key}`;

  const entry = {
    ...mutation,
    mutationId,              // Unique ID for this specific enqueue
    idempotentKey,           // Stable key for deduplication (type:key)
    mutationType: mutation.mutationType || MUTATION_TYPE.UPDATE,
    clientTimestamp: Date.now(),
    serverTimestamp: null,
    conflictStrategy: queueConfig.conflictStrategy,
    timestamp: Date.now(),
    retries: 0,
    status: 'pending',
  };

  // ... store in IndexedDB
}
```

| Marker | Purpose |
|--------|---------|
| `mutationId` | Unique ID for this specific enqueue (`type:key:timestamp`) |
| `idempotentKey` | Stable key for deduplication (`type:key`) |
| `clientTimestamp` | When the mutation was created (client-side) |
| `serverTimestamp` | When the server processed the mutation (null until flushed) |

### Deterministic Conflict Resolution

When offline mutations are flushed on reconnection, they may conflict with server state. The `OfflineQueue` resolves conflicts using explicit precedence rules:

```javascript
// src/modules/websocket/offline-queue.js

export const CONFLICT_STRATEGY = {
  SERVER_TIMESTAMP: 'serverTimestamp',   // Server timestamp wins (default)
  CLIENT_OVERRIDE: 'clientOverride',     // Client mutation overrides server
  LAST_WRITE: 'lastWrite',              // Most recent timestamp wins
};
```

### Conflict Detection

```javascript
_hasConflict(entry, serverState) {
  const serverEntry = serverState[entry.idempotentKey];
  if (!serverEntry) return false;

  // Conflict if server has a newer timestamp
  return serverEntry.timestamp > entry.clientTimestamp;
}
```

### Conflict Resolution

```javascript
_resolveConflict(entry, serverState) {
  const strategy = entry.conflictStrategy || queueConfig.conflictStrategy;
  const serverEntry = serverState[entry.idempotentKey];

  switch (strategy) {
    case CONFLICT_STRATEGY.SERVER_TIMESTAMP:
      // Server wins — drop client mutation
      return false;

    case CONFLICT_STRATEGY.CLIENT_OVERRIDE:
      // Client wins — proceed with mutation
      return true;

    case CONFLICT_STRATEGY.LAST_WRITE:
      // Most recent timestamp wins
      return entry.clientTimestamp > serverEntry.timestamp;

    default:
      return false;
  }
}
```

### Flush with Deterministic Ordering

```javascript
async flush(executor, serverState = null) {
  if (this._flushing) return { sent: 0, failed: 0, conflicts: 0 };
  this._flushing = true;

  const pending = await this.getPending();

  // Sort by timestamp for deterministic ordering
  const sorted = pending.sort((a, b) => a.timestamp - b.timestamp);

  for (const entry of sorted) {
    // Check for conflicts with server state
    if (serverState && this._hasConflict(entry, serverState)) {
      const resolved = this._resolveConflict(entry, serverState);
      if (!resolved) {
        conflicts++;
        await this.complete(entry.id); // Skip conflicting mutation
        continue;
      }
    }

    try {
      await executor({
        destination: entry.destination,
        body: entry.body,
        headers: entry.headers,
      });
      await this.complete(entry.id);
      sent++;
    } catch {
      await this.fail(entry.id);
      failed++;
    }
  }

  this._flushing = false;
  return { sent, failed, conflicts };
}
```

### Deduplication

```javascript
async deduplicate() {
  const pending = await this.getPending();
  const seen = new Map();

  // Group by idempotent key, keep most recent
  for (const entry of pending) {
    const existing = seen.get(entry.idempotentKey);
    if (!existing || entry.timestamp > existing.timestamp) {
      if (existing) await this.complete(existing.id);
      seen.set(entry.idempotentKey, entry);
    } else {
      await this.complete(entry.id);
    }
  }

  return pending.length - seen.size;
}
```

---

## Mutation Types

```javascript
export const MUTATION_TYPE = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIKE: 'like',
  FOLLOW: 'follow',
};
```

---

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Single Source of Truth** | All domain state lives in L1 stores — no drift |
| **Predictable Updates** | State changes flow one direction: L1 → Presenter → View |
| **Testability** | Presenter state derivation can be tested with mock stores |
| **Conflict-Free Sync** | Deterministic precedence rules prevent silent data corruption |
| **Idempotent Replay** | Duplicate mutations safely dropped via `idempotentKey` |
| **Offline Resilience** | Queue survives restarts (IndexedDB-backed); flush on reconnect |

---

## In The Codebase

### State Derivation

| File | Role |
|------|------|
| `src/core/BasePresenter.js` | Defines `deriveFromStore()`, `isStateDerivedFromStore()`, `getStateSource()`, `_stateSources` tracking |
| `src/modules/store/stores.js` | L1 domain stores (`useAuthStore`, `useChatStore`, `useNotificationStore`, etc.) |
| `src/components/feed/FeedContainerPresenter.js` | Derives `posts` from `feedStore` |
| `src/components/chat/ChatContainerPresenter.js` | Derives `chats` from chat store |
| `src/components/notification/NotificationContainerPresenter.js` | Derives `notifications` from notification store |

### Offline Queue

| File | Role |
|------|------|
| `src/modules/websocket/offline-queue.js` | `OfflineQueueImpl` — IndexedDB-backed queue with `enqueue`, `flush`, `deduplicate`, conflict resolution |
| `src/modules/websocket/stomp.js` | Consumes `OfflineQueue` primitives for STOMP message queuing |
| `src/modules/pwa/background-sync.js` | Triggers `sync-queue` flush via Service Worker |

---

## Verification

```bash
# Verify Presenters use deriveFromStore for domain state
grep -rn "deriveFromStore" src/components/ --include="*Presenter.js"

# Verify no Presenter maintains local domain caches
grep -rn "_localPosts\|_cachedPosts\|_localData" src/components/ --include="*Presenter.js"

# Verify OfflineQueue conflict strategy
grep -rn "CONFLICT_STRATEGY" src/modules/websocket/ --include="*.js"

# Verify idempotent markers in OfflineQueue
grep -rn "mutationId\|idempotentKey" src/modules/websocket/ --include="*.js"

# Verify no heavy payloads in EventBus emits
grep -rn "emit(EVENT" src/components/ --include="*.js" | grep -v "postId\|chatId\|source"

# Run full test suite
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage
```

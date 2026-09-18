# State Derivation & Reconciliation

## Overview

This document defines the Single Source of Truth and Unidirectional Data Flow rules for the application, along with deterministic offline mutation conflict resolution.

- **Presenters must derive state strictly from L1 Global State Stores** rather than local caches or sibling Views.
- **Heavy data payloads are barred from the EventBus** to prevent state drift and race conditions.
- **Offline mutations use idempotent markers** (unique IDs and timestamps) and resolve reconnection conflicts deterministically using precedence rules.
- **Domain facade event dictionaries** (`DOMAIN_EVENTS`, `DOMAIN_EVENT_PAYLOADS`) are required for all cross-domain events.
- **Dev-mode schema validation** on EventBus emits against domain payloads.
- **Repository Pattern B**: Repositories are the ONLY write path to L1 stores and offline queue.
- **DLQ handling**: Non-retryable 4xx mutations route to `dead-letter:{domain}` with `EVENT.system.DLQ_ENTRY_ADDED`.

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

## Domain Facade Event Dictionaries (Required)

### 3.1 Required Exports per Domain

Each domain facade (`src/domains/{domain}/index.js`) MUST export:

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

export function emitChat(eventName, payload) { emitTyped(eventName, payload); }
export function onChat(eventName, handler) { return onTyped(eventName, handler); }
```

### 3.2 Cross-Domain Consumption

```javascript
import { CHAT_EVENTS, onChat } from '@/domains/chat';
onChat(CHAT_EVENTS.MESSAGE, handleMessage);
```

### 3.3 Event Naming Format

- **Required**: `<domain>:<entity>:<action>` format (e.g., `chat:message`, `feed:post:created`)
- **Forbidden**: Raw string literals in `EventBus.emit()` or `EventBus.on()`

---

## Dev-Mode Schema Validation (Required)

### 3.4 Validation Interceptor

```javascript
// src/core/EventBus.js — Required dev-mode interceptor
const DEV_VALIDATION = process.env.NODE_ENV === 'development';

if (DEV_VALIDATION) {
  const originalEmit = EventBus.emit;
  EventBus.emit = function(eventName, payload) {
    const schemas = {
      ...DOMAIN_EVENT_PAYLOADS,
      ...chatEvents.CHAT_EVENT_PAYLOADS,
      ...feedEvents.FEED_EVENT_PAYLOADS,
    };
    
    const schema = schemas[eventName];
    if (schema && !validatePayload(payload, schema)) {
      console.warn(`[EventBus] Invalid payload for ${eventName}:`, payload);
    }
    return originalEmit.call(this, eventName, payload);
  };
}
```

### 3.5 Enforcement Rules

- **Required**: Validation code MUST be guarded by `process.env.NODE_ENV === 'development'`
- **Required**: Build MUST strip validation code in production bundles (zero production cost)
- **Required**: Validation MUST check payload shape against `DOMAIN_EVENT_PAYLOADS` from domain facades
- **Forbidden**: Runtime validation in production builds

---

## Repository Pattern B (Single Write Path)

### 4.1 Repository Responsibilities

- **Required**: Repositories MUST be the ONLY write path to L1 stores and offline queue
- **Required**: Repositories MUST own all cache key definitions (private `#keys`)
- **Required**: Repositories MUST encapsulate all Tier 2 `cache` and `persistence` module access

### 4.2 Cache Operations

- **Required**: All cache reads MUST use `getQueryData(key)`
- **Required**: All cache writes MUST use `setQueryData(key, data)`
- **Forbidden**: Direct `CacheService` calls in Services or Presenters

### 4.3 Repository Mutation Methods

```javascript
// ✅ Required: Async mutation methods with *Async suffix for offline support
async sendMessageAsync(message) { ... }
async deleteMessageAsync(chatId, messageId) { ... }
async setMessageSeenAsync(chatId, messageId) { ... }

// ✅ Required: Synchronous cache updates for optimistic UI
setMessageSeen(chatId, messageId) { ... } // synchronous, no *Async suffix

// ❌ Forbidden: Direct cache manipulation in Services
async sendMessage() {
  await CacheService.set(...) // FORBIDDEN
}
```

---

> **See also:** [`data/repositories.md`](../data/repositories.md) — Complete Repository Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.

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
    domainName: mutation.domainName,  // Required: domain prefix (e.g., 'chat')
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
| `domainName` | Domain prefix (e.g., `'chat'`) — REQUIRED for DLQ routing |
| `clientTimestamp` | When the mutation was created (client-side) |
| `serverTimestamp` | When the server processed the mutation (null until flushed) |

### Enqueue Rules

- **Required**: ALL mutations MUST include `idempotentKey` (format: `type:key`)
- **Required**: ALL mutations MUST include `clientTimestamp: Date.now()`
- **Required**: ALL mutations MUST include `domainName` (domain prefix)
- **Required**: Deduplication via `idempotentKey` within 5s window
- **Forbidden**: Mutations without `idempotentKey`, `clientTimestamp`, or `domainName`
- **Forbidden**: Non-domain-prefixed `type` — must follow `<domain>:<action>` format

### OfflineQueue Implementation Requirements

- **Required**: `OfflineQueue` MUST use lazy IndexedDB initialization (`#getDB()`)
- **Required**: Auto-flush on `ConnectivityService.onChange(isOnline => true)`
- **Required**: Repositories MUST call `flushOutbox()` in `ConnectivityService.onChange(online => true)`
- **Required**: Mutations flushed in `clientTimestamp` order
- **Required**: Failed mutations requeued with exponential backoff (max 30s)

### Mutation Schema (Enforced)

```javascript
{
  type: 'chat:sendMessage',           // domain:action (required)
  payload: { chatId, content, tempId },
  idempotentKey: 'chat:sendMessage:temp-123',  // required
  domainName: 'chat',                  // required
  clientTimestamp: Date.now(),         // required
  mutationId: crypto.randomUUID(),     // required
  createdAt: Date.now(),
  retryCount: 0,
  nextRetryAt: null
}
```

### Deterministic Conflict Resolution

#### Mandatory Strategy Enum

```javascript
// src/services/conflict-strategy.js
export const CONFLICT_STRATEGY = Object.freeze({
  SERVER_TIMESTAMP: 'SERVER_TIMESTAMP',  // Default
  CLIENT_OVERRIDE: 'CLIENT_OVERRIDE',
  LAST_WRITE: 'LAST_WRITE'
});
```

| Strategy | Behavior | Use Case |
|----------|----------|----------|
| `SERVER_TIMESTAMP` | Server wins if `serverTimestamp > clientTimestamp` | **Default** — safe for most mutations |
| `CLIENT_OVERRIDE` | Client always wins | Critical user actions (payments) |
| `LAST_WRITE` | Latest timestamp wins | Collaborative editing |

#### Resolution Function (Required)

```javascript
export function resolveConflict(mutation, serverResponse, strategy = CONFLICT_STRATEGY.SERVER_TIMESTAMP) {
  const serverTimestamp = serverResponse?.timestamp || serverResponse?.updatedAt || 0;
  const clientTimestamp = mutation.clientTimestamp || 0;

  switch (strategy) {
    case CONFLICT_STRATEGY.SERVER_TIMESTAMP:
      if (serverTimestamp > clientTimestamp) return { action: 'discard', reason: 'Server has newer data' };
      return { action: 'apply' };
    case CONFLICT_STRATEGY.CLIENT_OVERRIDE:
      return { action: 'apply' };
    case CONFLICT_STRATEGY.LAST_WRITE:
      return clientTimestamp >= serverTimestamp ? { action: 'apply' } : { action: 'discard' };
    default:
      return { action: 'discard', reason: 'Unknown strategy' };
  }
}
```

#### Enforcement Rules

- **Required**: Default strategy MUST be `CONFLICT_STRATEGY.SERVER_TIMESTAMP`
- **Required**: Conflict resolution MUST use `CONFLICT_STRATEGY` enum — no raw strings
- **Forbidden**: Custom conflict resolution logic outside the enum

### Dead Letter Queue (DLQ) for Non-Retryable Errors

```javascript
// In Repository flush logic
const resolution = resolveConflict(mutation, serverResponse, CONFLICT_STRATEGY.SERVER_TIMESTAMP);
if (resolution.action === 'discard') {
  return;
}

// Handle non-retryable 4xx errors
if (error.code === 'VALIDATION_FAILED' || error.code === 'UNAUTHORIZED') {
  await deadLetterQueue.enqueue({
    ...mutation,
    errorCode: error.code,
    errorMessage: error.message,
  });
  emit(EVENT.system.DLQ_ENTRY_ADDED, { domain: mutation.domainName, mutation, error });
  return;
}
```

- **Required**: Non-retryable 4xx mutations (VALIDATION_FAILED, UNAUTHORIZED) routed to DLQ in IndexedDB store `dead-letter:{domainName}`
- **Required**: DLQ entries trigger system notification via `EVENT.system.DLQ_ENTRY_ADDED` with full error context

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

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Single Source of Truth** | All domain state lives in L1 stores — no drift |
| **Predictable Updates** | State changes flow one direction: L1 → Presenter → View |
| **Testability** | Presenter state derivation can be tested with mock stores |
| **Conflict-Free Sync** | Deterministic precedence rules prevent silent data corruption |
| **Idempotent Replay** | Duplicate mutations safely dropped via `idempotentKey` |
| **Offline Resilience** | Queue survives restarts (IndexedDB-backed); flush on reconnect |
| **Domain Event Contracts** | Typed events with payload validation in dev mode |
| **Repository Isolation** | Single write path via repositories — no direct cache access |
| **DLQ Safety** | Non-retryable errors captured for debugging |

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

### Domain Event Dictionaries

| File | Role |
|------|------|
| `src/domains/chat/index.js` | Exports `CHAT_EVENTS`, `CHAT_EVENT_PAYLOADS`, `emitChat`, `onChat` |
| `src/domains/feed/index.js` | Exports `FEED_EVENTS`, `FEED_EVENT_PAYLOADS`, `emitFeed`, `onFeed` |
| `src/domains/notification/index.js` | Exports `NOTIFICATION_EVENTS`, `NOTIFICATION_EVENT_PAYLOADS`, `emitNotification`, `onNotification` |
| `src/core/events/DomainEvents.js` | Central `EVENT` constants, `emitTyped`, `onTyped` helpers |

### Offline Queue

| File | Role |
|------|------|
| `src/modules/websocket/offline-queue.js` | `OfflineQueueImpl` — IndexedDB-backed queue with `enqueue`, `flush`, `deduplicate`, conflict resolution |
| `src/modules/websocket/stomp.js` | Consumes `OfflineQueue` primitives for STOMP message queuing |
| `src/modules/pwa/background-sync.js` | Triggers `sync-queue` flush via Service Worker |
| `src/services/conflict-strategy.js` | `CONFLICT_STRATEGY` enum and `resolveConflict()` function |

### Repositories (Pattern B)

| File | Role |
|------|------|
| `src/domains/chat/repository/ChatRepository.js` | Encapsulates cache/persistence, owns cache keys, outbox pattern |
| `src/domains/feed/repository/PostRepository.js` | Encapsulates cache/persistence, owns cache keys, outbox pattern |

# Data Flow & State Synchronization Rules

> **Reference:** For data flow architecture, synchronization patterns, and implementation details, see [`docs/architecture/data-flow-and-state-synchronization.md`](../architecture/data-flow-and-state-synchronization.md).

---

## Overview

This document defines the enforceable rules for data flow, state management, and synchronization across the application. These rules ensure consistency, predictability, and offline-first resilience.

---

## Rule 1: Single Source of Truth (L1 Stores)

### 1.1 L1 Stores as Single Source of Truth
- **Required**: All domain data MUST reside in L1 stores created via `createStore()` from `src/core/createStore.js`
- **Required**: Each domain MUST have exactly one store at `src/domains/{domain}/stores/use{Domain}Store.js`
- **Forbidden**: Duplicate state across stores or components

### 1.2 Store Immutability & Reactivity
- **Required**: State updates MUST use `setState()` or `signals` — never mutate `state` directly
- **Required**: Stores MUST expose `subscribe(fn)` for reactive subscriptions
- **Required**: Stores MUST provide `deriveFromStore(key, deriveFn, defaultValue)` for Presenters

### 1.3 Store Structure
```javascript
createStore({
  state: { /* initial state */ },
  signals: { /* synchronous mutations only */ },
  actions: { /* async operations calling services/repositories */ }
})
```

---

## Rule 2: Signals for Fine-Grained Reactivity

### 2.1 Signal Usage
- **Required**: Fine-grained reactive values MUST use `createSignal()` from `src/core/Signal.js`
- **Required**: Computed values MUST use `createComputed(fn, deps)` with explicit dependencies
- **Forbidden**: Using signals for async operations — signals are for synchronous value propagation only

```javascript
// ✅ Correct: synchronous state mutations
signals: {
  setActiveChatId: (chatId) => { store.setState({ activeChatId: chatId }) }
}

// ❌ Forbidden: async in signals
signals: {
  async loadData() { ... } // Forbidden
}
```

---

## Rule 3: EventBus for Cross-Domain Communication

### 3.1 Event Naming & Catalog
- **Required**: All EventBus events MUST use constants from `src/core/events/DomainEvents.js`
- **Required**: Event names MUST follow `<domain>:<entity>:<action>` format (e.g., `chat:message`, `feed:post:created`)
- **Forbidden**: Raw string literals in `EventBus.emit()` or `EventBus.on()`

### 3.2 Typed Event Helpers
- **Required**: Use `emitTyped(EVENT.domain.ACTION, payload)` and `onTyped(EVENT.domain.ACTION, handler)`
- **Required**: Payload schemas MUST be defined via JSDoc `@typedef` in `DomainEvents.js`

```javascript
// ✅ Correct
import { EVENT, emitTyped, onTyped } from '@/core/events/DomainEvents.js';
emitTyped(EVENT.chat.MESSAGE, { chatId, content });
onTyped(EVENT.chat.MESSAGE, handler);

// ❌ Forbidden
EventBus.emit('chat:message', payload);
```

### 3.3 Payload Size Limit
- **Required**: Event payloads MUST NOT exceed 1KB
- **Required**: Large data MUST be stored in L1 stores; emit only IDs/metadata

### 3.4 Domain Facade Event Dictionaries (Required)
- **Required**: Each domain facade (`src/domains/{domain}/index.js`) MUST export `DOMAIN_EVENTS` and `DOMAIN_EVENT_PAYLOADS` frozen objects
- **Required**: Event names MUST follow `<domain>:<entity>:<action>` format (e.g., `chat:message`, `feed:post:created`)
- **Required**: Payload shapes MUST be defined via JSDoc `@typedef` in the domain facade
- **Required**: Domain-specific typed helpers `emitDomain()` and `onDomain()` MUST be exported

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

**Cross-domain consumption:**
```javascript
import { CHAT_EVENTS, onChat } from '@/domains/chat';
onChat(CHAT_EVENTS.MESSAGE, handleMessage);
```

### 3.5 EventBus Dev-Mode Schema Validation (Required)
- **Required**: `EventBus.emit()` MUST validate payloads against domain event dictionaries in development mode only
- **Required**: Validation code MUST be guarded by `process.env.NODE_ENV === 'development'`
- **Required**: Build MUST strip validation code in production bundles (zero production cost)
- **Required**: Validation MUST check payload shape against `DOMAIN_EVENT_PAYLOADS` from domain facades
- **Forbidden**: Runtime validation in production builds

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

---

## Rule 4: Repositories as Single Write Path (Pattern B)

### 4.1 Repository Responsibilities
- **Required**: Repositories MUST be the ONLY write path to L1 stores and offline queue
- **Required**: Repositories MUST own all cache key definitions (private `#keys`)
- **Required**: Repositories MUST encapsulate all Tier 2 `cache` and `persistence` module access

### 4.2 Cache Operations (Pattern B)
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

## Rule 5: Offline Queue & Mutation Schema

### 5.1 Mandatory Mutation Fields
Every mutation enqueued via `OfflineQueue` MUST include:

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `type` | `string` | ✅ | Domain-prefixed (e.g., `'chat:sendMessage'`) |
| `payload` | `Object` | ✅ | Mutation data |
| `idempotentKey` | `string` | ✅ | Format: `'type:key'` (e.g., `'chat:sendMessage:temp-123'`) |
| `mutationId` | `string` | ✅ | `crypto.randomUUID()` |
| `clientTimestamp` | `number` | ✅ | `Date.now()` for ordering |
| `retryCount` | `number` | ❌ | Auto-managed by `OfflineQueue` |
| `domainName` | `string` | ✅ | Domain prefix (e.g., `'chat'`) |

### 5.2 Enqueue Rules
- **Required**: ALL mutations MUST include `idempotentKey` (format: `type:key`)
- **Required**: ALL mutations MUST include `clientTimestamp: Date.now()`
- **Required**: Deduplication via `idempotentKey` within 5s window
- **Forbidden**: Mutations without `idempotentKey` or `clientTimestamp`

### 5.3 Auto-Flush on Reconnect
- **Required**: `OfflineQueue` MUST auto-flush on `ConnectivityService.onChange(isOnline => true)`
- **Required**: Repositories MUST call `flushOutbox()` in `ConnectivityService.onChange(online => true)`

---

## Rule 6: Conflict Resolution (CONFLICT_STRATEGY)

### 6.1 Mandatory Strategy Enum
```javascript
// src/services/conflict-strategy.js
export const CONFLICT_STRATEGY = Object.freeze({
  SERVER_TIMESTAMP: 'SERVER_TIMESTAMP',  // Default
  CLIENT_OVERRIDE: 'CLIENT_OVERRIDE',
  LAST_WRITE: 'LAST_WRITE'
});
```

### 6.2 Resolution Rules
| Strategy | Behavior | Use Case |
|----------|----------|----------|
| `SERVER_TIMESTAMP` | Server wins if `serverTimestamp > clientTimestamp` | **Default** — safe for most mutations |
| `CLIENT_OVERRIDE` | Client always wins | Critical user actions (payments) |
| `LAST_WRITE` | Latest timestamp wins | Collaborative editing |

### 6.3 Resolution Function (Required)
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

### 6.4 Enforcement Rules
- **Required**: Default strategy MUST be `CONFLICT_STRATEGY.SERVER_TIMESTAMP`
- **Required**: Conflict resolution MUST use `CONFLICT_STRATEGY` enum — no raw strings
- **Forbidden**: Custom conflict resolution logic outside the enum

---

## Rule 7: Offline Queue Implementation

### 7.1 OfflineQueue Requirements
- **Required**: `OfflineQueue` MUST use lazy IndexedDB initialization (`#getDB()`)
- **Required**: Mutations MUST include `idempotentKey`, `mutationId`, `clientTimestamp`
- **Required**: Auto-flush on `ConnectivityService.onChange(isOnline => true)`
- **Required**: Mutations flushed in `clientTimestamp` order
- **Required**: Failed mutations requeued with exponential backoff (max 30s)

### 7.2 Mutation Schema (Enforced)
```javascript
{
  type: 'chat:sendMessage',           // domain:action (required)
  payload: { chatId, content, tempId },
  idempotentKey: 'chat:sendMessage:temp-123',  // required
  clientTimestamp: Date.now(),         // required
  mutationId: crypto.randomUUID(),     // required
  domainName: 'chat',                  // required
  createdAt: Date.now(),
  retryCount: 0,
  nextRetryAt: null
}
```

### 7.3 Forbidden in Offline Queue
- ❌ Missing `idempotentKey` — required for deduplication
- ❌ Missing `clientTimestamp` — required for conflict resolution
- ❌ Missing `mutationId` — required for unique identification
- ❌ Non-domain-prefixed `type` — must follow `<domain>:<action>` format

---

## Rule 8: Cross-Domain Synchronization

### 8.1 EventBus for Cross-Domain Events
- **Required**: All cross-domain communication MUST go through EventBus
- **Required**: Use `EVENT.*` constants from `DomainEvents.js`
- **Forbidden**: Direct imports between domains (`@/domains/chat` → `@/domains/feed`)

### 8.2 Event-Driven Cross-Domain Sync
| Source Domain | Event | Consumer Domain | Handler |
|---------------|-------|-----------------|---------|
| `auth` | `USER_SIGNED_OUT` | `chat`, `feed`, `notification` | `resetAllDomains()`, clear stores |
| `chat` | `CHAT_MESSAGE` | `notification` | Update badge count |
| `feed` | `POST_CREATED` | `notification` | Create notification |
| `chat` | `MESSAGE_SEEN` | `notification` | Mark notification read |
| `profile` | `AVATAR_CHANGED` | `chat`, `feed` | Update avatar in caches |

---

## Rule 9: Presenter Unidirectional Data Flow

### 9.1 State Derivation (Enforced)
- **Required**: Presenters MUST derive domain data via `deriveFromStore(key, deriveFn, defaultValue)`
- **Forbidden**: Presenters holding isolated copies of domain data
- **Required**: Local `this.state` MUST only hold UI state (loading, error, modal flags)

```javascript
// ✅ Correct
onInit() {
  this.deriveFromStore('messages', () => useChatStore.getState().messages[this.props.chatId], []);
  this.deriveFromStore('activeChatId', () => useChatStore.getState().activeChatId, null);
}

// ❌ Forbidden
onInit() {
  this.state.messages = useChatStore.getState().messages; // Isolated copy!
}
```

### 9.2 State Source Tracking
- **Required**: Presenters MUST track state sources via `this._stateSources`
- **Required**: `getStateSource(key)` MUST return `'store'`, `'store-fallback'`, or `'local'`

---

## Rule 10: Optimistic Updates & Offline Support

### 10.1 Optimistic Update Pattern (Required)
1. **Immediate** cache/store update for instant UI feedback
2. **Async** network request
3. **On success**: Replace optimistic data with server response
4. **On failure**: Revert or queue for retry via OfflineQueue

```javascript
// ✅ Correct pattern
async sendMessage(message) {
  const tempId = `temp-${Date.now()}`;
  
  // 1. Optimistic update
  this.insertMessage({ ...message, id: tempId, status: 'pending' });
  
  if (!isOnline) {
    await this.#outbox.enqueue(mutation);
    return { success: true, data: { status: 'pending' } };
  }
  
  try {
    const response = await NetworkService.post('/chat/messages', message);
    this.insertMessage({ ...response.data, id: response.data.id }); // Replace temp
    return { success: true, data: response.data };
  } catch (err) {
    await this.#outbox.enqueue(mutation);
    return { success: false, error: err, code: 'NETWORK_ERROR' };
  }
}
```

---

## Rule 11: Cross-Domain Communication

### 11.1 Allowed Patterns
1. **EventBus** (decoupled): `emitTyped(EVENT.chat.MESSAGE, payload)` → `onTyped(EVENT.chat.MESSAGE, handler)`
2. **ServiceRegistry DI** (explicit): `bootstrap.js` wires cross-domain service dependencies

### 11.2 Forbidden Patterns
- ❌ Direct imports: `import { useChatStore } from '@/domains/chat/stores'`
- ❌ Direct service calls: `import { chatService } from '@/domains/chat/services'`
- ❌ ServiceRegistry access in domain modules: `ServiceRegistry.get('chat')`

### 11.3 Bootstrap Wiring (Only Place for Cross-Domain Wiring)
```javascript
// bootstrap.js — ONLY place for cross-domain wiring
const { store, notification, chatMessaging, chatQuery, search, auth, chat, post, user, post } = ServiceRegistry.getAll();

if (notification && store) notification.setGetSignedUser(store.getSignedUser.bind(store));
if (chatMessaging && user && chat) { chatMessaging.setUserService(user); chatMessaging.setChatService(chat); }
if (chatQuery && user) chatQuery.setUserService(user);
if (search && user && post) { search.setUserService(user); search.setPostService(post); }
```

---

## Enforcement Checklist

Before committing any data flow or state synchronization changes, verify:

- [ ] All domain stores use `createStore` with `signals` and `actions`
- [ ] All repositories implement `*Async` methods for offline support
- [ ] All mutations include `idempotentKey`, `mutationId`, `clientTimestamp`
- [ ] All offline mutations enqueued via `OfflineQueue` with `CONFLICT_STRATEGY.SERVER_TIMESTAMP`
- [ ] All cross-domain communication via `EventBus` with `EVENT.*` constants
- [ ] Each domain facade exports `DOMAIN_EVENTS` and `DOMAIN_EVENT_PAYLOADS` (`Rule 3.4`)
- [ ] Cross-domain EventBus consumption uses domain-specific `onDomain()` helpers (`Rule 3.4`)
- [ ] `EventBus.emit()` validates payloads in development mode only (`Rule 3.5`)
- [ ] Dev-mode validation guarded by `process.env.NODE_ENV === 'development'` (`Rule 3.5`)
- [ ] Build strips validation code in production (`Rule 3.5`)
- [ ] Presenters use `deriveFromStore()` for all domain data
- [ ] No direct `@/domains/*` imports in other domains
- [ ] No `fetch`/`NetworkService` calls in Presenters or Stores
- [ ] All repositories implement `*Async` methods for mutations
- [ ] `OfflineQueue` auto-flushes on `ConnectivityService.onChange(online => true)`
- [ ] `CONFLICT_STRATEGY.SERVER_TIMESTAMP` used as default
- [ ] `idempotentKey` format: `<domain>:<action>:<unique-key>`
- [ ] Non-retryable 4xx mutations routed to DLQ (`dead-letter:{domain}`); `EVENT.system.DLQ_ENTRY_ADDED` emitted
- [ ] Architecture tests pass: `npm run test:arch`

---

## Related Documentation

| Document | Purpose |
|----------|---------|
| `docs/architecture/data-flow-and-state-synchronization.md` | Full architecture specification |
| `docs/architecture/domain-architecture.md` | Domain structure, lifecycle, data flow examples |
| `docs/architecture/service-layer-architecture.md` | Service layer contracts, repositories, offline queue |
| `docs/architecture/layered-architecture.md` | Layer definitions, data flow patterns |
| `docs/rules/domain-architecture-rules.md` | Domain structure, lifecycle, cross-domain rules |
| `docs/rules/service-layer-architecture-rules.md` | Service contracts, offline queue, conflict resolution |
| `docs/rules/layered-architecture-rules.md` | Layer rules, lazy bootstrapping, domain lifecycle |
| `docs/rules/modules-architecture-rules.md` | Module tiers, Tier 1 UI module rules |
| `docs/patterns/data/repositories.md` | Complete Repository Pattern B documentation (outbox, conflict resolution, DLQ) |
| `docs/patterns/infrastructure/service-worker-caching.md` | SW caching strategies, background sync, push notifications |

---

## Architecture Test Coverage

Run architecture compliance tests:
```bash
npm run test:arch  # or: NODE_OPTIONS=--experimental-vm-modules npx jest test/modules/architecture.test.js
```

Key tests:
- DomainModule contract verification
- Cross-domain import restrictions
- Offline queue mutation schema validation
- EventBus constant usage
- Repository Pattern B compliance
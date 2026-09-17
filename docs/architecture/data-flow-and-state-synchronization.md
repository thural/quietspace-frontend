# Data Flow & State Synchronization Architecture

## Overview

This document provides a comprehensive overview of how data flows through the QuietSpace application, covering the complete lifecycle from API/WebSocket ingestion through caching, offline support, and UI synchronization.

## Architecture Overview

The system implements a **unified state management approach** with the following core principles:

1. **Single Source of Truth**: L1 Stores (`createStore`) are the single source of truth for all domain data
2. **Repositories** act as the **single write path** for both cache and mutations
3. **EventBus** enables **loose cross-domain coupling** without direct imports
4. **OfflineQueue** provides **transparent offline support** with deterministic replay
5. **Presenters** derive state **unidirectionally** from L1 stores via `deriveFromStore()`

## Data Flow Patterns

### 1. Data Ingestion Paths

#### REST API Path
```
Component Action
      │
      ▼
Presenter.action() 
      │
      ▼
Repository.method() 
      │
      ▼
NetworkService.get/post/patch/delete()
      │
      ▼
Backend API
      │
      ▼
Repository.setX() → store.setState()
      │
      ▼
Presenter.deriveFromStore() → setState()
      │
      ▼
View.update()
```

#### WebSocket/Real-time Path
```
Backend Event
      │
      ▼
WebSocketService (L0) - raw transport
      │
      ▼
StompService (L2) - domain logic
      │
      ├── parsePayload() → domain event
      │
      ├── Repository.method() → store.setState()
      │
      └── EventBus.emit(EVENT.DOMAIN_EVENT) → Cross-domain sync
```

---

## 2. State Management Hierarchy

### L1 Global Stores (Single Source of Truth)
Each domain owns its store co-located in `src/domains/{domain}/stores/`:

| Domain | Store | Key State |
|--------|-------|-----------|
| auth | `useAuthStore` | auth status, user data, tokens |
| chat | `useChatStore` | chats, messages, unread counts, typing status |
| feed | `useFeedStore` | posts, pagination, form visibility |
| notification | `useNotificationStore` | notifications, unread count, preferences |
| profile | `useProfileStore` | profile data, editing state |
| search | `useSearchStore` | query, results, loading state |
| settings | `useSettingsStore` | theme, notifications, privacy |
| navigation | `useNavigationStore` | current route, navigation state |

### Store Structure (createStore)
```javascript
createStore({
  state: { /* initial state */ },
  signals: { /* synchronous mutations */ },
  actions: { /* async operations */ }
})
```

**Key Methods:**
- `getState()` - read current state
- `setState(partial)` - merge partial state, notify subscribers
- `subscribe(fn)` - reactive updates
- `deriveFromStore(key, deriveFn, defaultValue)` - **Presenter pattern** for unidirectional derivation

---

## 2. Signal System (Fine-grained Reactivity)

**`createSignal` / `createComputed`** for fine-grained reactivity:

```javascript
const signal = createSignal(initialValue)
signal.read()           // get value
signal.write(newValue)  // notify subscribers
signal.subscribe(fn)    // reactive updates

const computed = createComputed(fn, [depSignal1, depSignal2])
computed.read()         // lazy evaluation
```

**Usage in stores:** Defined in `signals:` section for synchronous mutations only.

---

## 3. EventBus - Cross-Domain Communication

### Event Catalog (`src/core/events/DomainEvents.js`)

| Domain | Events |
|--------|--------|
| **auth** | `USER_SIGNED_IN`, `USER_SIGNED_OUT`, `SESSION_REFRESHED`, `SESSION_EXPIRED` |
| **chat** | `MESSAGE`, `MESSAGE_SEEN`, `UNREAD_COUNT_CHANGED`, `TYPING_START`, `TYPING_STOP`, `PRESENCE_CHANGED` |
| **feed** | `POST_CREATED`, `POST_UPDATED`, `POST_DELETED`, `POST_LIKED`, `POST_REPOSTED`, `COMMENT_CREATED`, `COMMENT_DELETED`, `REACTION_ADDED`, `REACTION_REMOVED` |
| **notification** | `RECEIVED`, `READ`, `CLEARED`, `SEEN_REQUESTED` |
| **profile** | `UPDATED`, `AVATAR_CHANGED`, `FOLLOWED`, `UNFOLLOWED` |
| **search** | `QUERY_CHANGED`, `RESULTS_UPDATED` |
| **settings** | `THEME_CHANGED`, `UPDATED` |
| **system** | `APP_OFFLINE`, `APP_ONLINE`, `WS_RECONNECTING`, `WS_CONNECTED`, `WS_DISCONNECTED`, `ERROR` |

### EventBus API
```javascript
// Typed emission (validates schema)
emitTyped(EVENT.chat.MESSAGE, payload)

// Typed subscription
onTyped(EVENT.chat.MESSAGE, (payload) => { ... })

// Raw emission (with payload size limit: 1KB)
emit(EVENT.chat.MESSAGE, payload)

// Scoped emitter for automatic cleanup
const emitter = createScopedEmitter()
emitter.on(EVENT.CHAT_MESSAGE, handler)
emitter.destroy() // cleans up all subscriptions
```

---

## 4. Data Flow Patterns

### 4.1 Initial Load: Chat Section

```
User navigates to /chat
        │
        ▼
Router: getDomainsForPath('/chat') → ['auth', 'chat']
        │
        ▼
Router middleware: initializeDomains(['auth', 'chat'])
        │
        ▼
bootstrap.js → initializeDomain('chat')
        │
        ├── dynamic import('@/domains/chat')
        │
        ├── chatDomainModule.init(registry) → registerChatServices()
        │
        └── chatDomainModule.mount(registry)
              ├── stomp.connect()
              ├── subscribe '/user/queue/chat', '/topic/chat/presence'
              ├── start typing cleanup interval
              └── chatRepository.hydrateFromPersistence()
```

### Chat List Loading
```
ChatCardPresenter.onInit()
  → this.services.chat.getChats(userId)
       → ChatService.getChats(userId)
            → ChatRepository.getChats(userId)
                 → fetchChatByUserId(userId)  // NetworkService.get('/chats')
                 → chatRepository.setChats(data)  // setQueryData(['chats'], data)
                 → return { success: true, data: chats }
           → return { success: true, data: chats }
         → this.setState({ chats: data })
         → onStateChange → view.setChats(chats)
```

---

## 4. Real-time Message Reception

```
Backend sends STOMP frame to /user/queue/chat
        │
        ▼
WebSocketService.onMessage(frame)
        │
        ▼
StompService.onMessage(frame)
        │
        ├─ parsePayload(frame.body) → { parsed, results }
        │
        ├─ if results.chatMessageEvent?.success:
        │     emit(EVENT.CHAT_MESSAGE, parsed)
        │
        └─ if results.chatEvent?.success:
              // handle other events
```

**Repository Updates Cache:**
```javascript
// ChatRepository.insertMessage(messageBody)
insertMessage(messageBody) {
  const chatId = messageBody.chatId
  const queryKey = this.#keys.messages(chatId)
  const data = getQueryData(queryKey)
  
  if (data !== undefined) {
    const lastPageNumber = data.pages[0]?.page?.number
    const predicate = (page) => page.page.number === lastPageNumber
    setQueryData(queryKey, DataUtils.pushToPageContent(data, messageBody, predicate))
  } else {
    setQueryData(queryKey, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [messageBody]))
  }
}
```

**Store → Presenter → View:**
```
Cache.setQueryData(['chats', chatId, 'messages'], newData)
        │
        ▼
Cache subscribers notified
        │
        ▼
ChatStore subscribers notified (via subscribe)
        │
        ▼
useChatStore subscribers notified
        │
        ▼
ChatPresenter.deriveFromStore('messages', () => useChatStore.getState().messages[chatId])
        │
        ▼
Presenter.setState({ messages: newMessages })
        │
        ▼
Presenter.onStateChange() → view.setMessages(newMessages)
```

---

## 5. Sending a Message (Online/Offline)

```mermaid
sequenceDiagram
    participant User
    participant ChatPresenter
    participant ChatMessagingService
    participant ChatRepository
    participant OfflineQueue
    participant NetworkService
    participant ChatStore
    participant StompService

    User->>ChatView: Type message + press Send
    ChatView->>ChatPresenter: onSendMessage(content)
    ChatPresenter->>ChatMessagingService: sendMessage({chatId, content})
    ChatMessagingService->>ChatMessagingService: findOrCreateChat(recipientId, text)
    ChatMessagingService->>ChatRepository: sendMessage({chatId, content, tempId})
    ChatRepository->>ChatRepository: isOnline?
    alt Offline
        ChatRepository->>OfflineQueue: enqueue(mutation)
        ChatRepository->>ChatRepository: insertMessage(optimisticMessage)
        ChatRepository-->>ChatMessagingService: {success: true, data: {status: 'pending'}}
    else Online
        ChatRepository->>NetworkService: POST /chat/messages
        NetworkService-->>ChatRepository: {success, data}
        ChatRepository->>ChatRepository: insertMessage(serverResponse)
        ChatRepository-->>ChatMessagingService: {success: true, data}
    end
    ChatMessagingService-->>ChatPresenter: {success, data}
    ChatPresenter->>ChatStore: setState({messages: updated})
    ChatPresenter->>ChatView: view.updateMessages(messages)
```

---

## 6. Editing/Deleting a Message

### Delete Message Flow

```mermaid
sequenceDiagram
    participant User
    participant ChatPresenter
    participant ChatService
    participant ChatRepository
    participant NetworkService
    participant OfflineQueue
    participant ChatStore
    participant ChatView

    User->>ChatView: Click delete on message
    ChatView->>ChatPresenter: onDeleteMessage(messageId)
    ChatPresenter->>ChatService: deleteMessage(chatId, messageId)
    ChatService->>ChatRepository: deleteMessageAsync(chatId, messageId)
    ChatRepository->>ChatRepository: deleteMessage(chatId, messageId)  // optimistic
    ChatRepository->>ChatRepository: setQueryData (remove from cache)
    ChatRepository-->>ChatService: { success: true }
    ChatService-->>ChatPresenter: { success: true }
    ChatPresenter->>ChatPresenter: setState({ messages: filtered })
    ChatPresenter->>ChatView: view.updateMessages(filtered)
    ChatView->>DOM: Remove message element
    
    alt Online
        ChatRepository->>NetworkService: DELETE /chat/messages/:id
        NetworkService-->>ChatRepository: success
    else Offline
        ChatRepository->>OfflineQueue: enqueue(deleteMessage mutation)
        OfflineQueue->>IndexedDB: put mutation
        OfflineQueue-->>ChatRepository: { success: true, data: { status: 'pending' } }
        alt Reconnect
            OfflineQueue->>OfflineQueue: flush()
            OfflineQueue->>NetworkService: DELETE /chat/messages/:id
        end
    end
```

### Delete Implementation

**Synchronous Cache Update (Optimistic):**
```javascript
// ChatRepository.deleteMessage(chatId, messageId) - SYNCHRONOUS
deleteMessage(chatId, messageId) {
  const queryKey = this.#keys.messages(chatId)
  const data = getQueryData(queryKey)
  if (data) {
    setQueryData(
      queryKey,
      DataUtils.transformInfinitePages(
        data,
        messageId,
        DataUtils.isPageIncludesEntity,
        DataUtils.filterPageContentById  // removes message
      )
    )
  }
}
```

**Async Version with Offline Support:**
```javascript
async deleteMessageAsync(chatId, messageId) {
  const isOnline = this.#connectivity.isOnline()
  const mutation = {
    type: 'chat:deleteMessage',
    payload: { chatId, messageId },
    idempotentKey: `chat:deleteMessage:${messageId}`,
    clientTimestamp: Date.now(),
    mutationId: crypto.randomUUID(),
  }

  if (!isOnline) {
    await this.#outbox.enqueue(mutation)
    this.deleteMessage(chatId, messageId)  // Optimistic removal
    return { success: true, data: { status: 'pending' } }
  }

  try {
    const { NetworkService } = await import('@/modules/network')
    await NetworkService.delete(`/chat/messages/${messageId}`)
    this.deleteMessage(chatId, messageId)
    return { success: true, data: null }
  } catch (err) {
    await this.#outbox.enqueue(mutation)
    return { success: false, error: err, code: 'NETWORK_ERROR' }
  }
}
```

---

## 7. Offline Queue & Conflict Resolution

### OfflineQueue Architecture (`src/services/OfflineQueue.js`)

```javascript
class OfflineQueue {
  #dbPromise = null  // lazy IndexedDB initialization
  
  constructor(domainName = 'default', { persistence, connectivity } = {}) {
    this.domainName = domainName
    this.storeName = `outbox:${domainName}`
    this.persistence = persistence
    this.connectivity = connectivity
    
    // Auto-flush on reconnect
    this._unsubscribeConnectivity = connectivity.onChange((isOnline) => {
      if (isOnline) this.flush()
    })
  }
  
  // Lazy IndexedDB initialization
  async #getDB() {
    if (!this.#dbPromise) {
      const { openDB } = await import('idb')
      this.#dbPromise = openDB('quietspace-pwa', 1, {
        upgrade(db) {
          if (!db.objectStoreNames.contains(this.storeName)) {
            const store = db.createObjectStore(this.storeName, { keyPath: 'id', autoIncrement: true })
            store.createIndex('type', 'type')
            store.createIndex('idempotentKey', 'idempotentKey', { unique: false })
            store.createIndex('clientTimestamp', 'clientTimestamp')
          }
        }
      })
    }
    return this.#dbPromise
  }
}
```

### Mutation Schema (Enforced)
```javascript
{
  type: 'chat:sendMessage',           // domain:action
  payload: { chatId, content, tempId },
  idempotentKey: 'chat:sendMessage:temp-123',  // deduplication key
  clientTimestamp: Date.now(),         // for conflict resolution
  mutationId: crypto.randomUUID(),     // unique ID
  domainName: 'chat',
  createdAt: Date.now(),
  retryCount: 0
}
```

### Conflict Resolution (CONFLICT_STRATEGY)
| Strategy | Behavior | Use Case |
|----------|----------|----------|
| `SERVER_TIMESTAMP` | Server wins if `serverTimestamp > clientTimestamp` | Default - safe for most mutations |
| `CLIENT_OVERRIDE` | Client always wins | Critical user actions (payment) |
| `LAST_WRITE` | Latest timestamp wins | Collaborative editing |

```javascript
export function resolveConflict(mutation, serverResponse, strategy = CONFLICT_STRATEGY.SERVER_TIMESTAMP) {
  const serverTimestamp = serverResponse?.timestamp || serverResponse?.updatedAt || 0
  const clientTimestamp = mutation.clientTimestamp || 0

  switch (strategy) {
    case CONFLICT_STRATEGY.SERVER_TIMESTAMP:
      if (serverTimestamp > clientTimestamp) {
        return { action: 'discard', reason: 'Server has newer data' }
      }
      return { action: 'apply' }
    case CONFLICT_STRATEGY.CLIENT_OVERRIDE:
      return { action: 'apply' }
    case CONFLICT_STRATEGY.LAST_WRITE:
      if (clientTimestamp >= serverTimestamp) return { action: 'apply' }
      return { action: 'discard', reason: 'Server has newer data' }
    default:
      return { action: 'discard', reason: 'Unknown strategy' }
  }
}
```

---

## 8. 4xx Rollback & Dead-Letter Queue

### Problem
All errors were treated identically — enqueued for retry. 4xx errors (400, 403, 404, 422) are client errors that won't succeed on retry. Optimistic updates remain in cache indefinitely.

### Solution: 4xx Rollback with Snapshot

Repositories capture a pre-mutation cache snapshot and restore it on 4xx:

```
Repository.method()
  │
  ├── isOnline()?
  │   ├── No → OfflineQueue.enqueue() + optimistic insert → return pending
  │   │
  │   └── Yes → snapshot = getQueryData(cacheKey)
  │              optimistic insert
  │              try:
  │                NetworkService.post/delete()
  │                server confirm → reconcile tempId → return success
  │              catch:
  │                if 4xx (isClientError): restore snapshot → return CLIENT_ERROR
  │                if 5xx/network: enqueue mutation → return NETWORK_ERROR
```

**Rollback scope:**

| Repository | Methods with rollback |
|------------|----------------------|
| `chatRepository` | `deleteMessageAsync`, `setMessageSeenAsync`, `sendMessage` (4xx only, no enqueue) |
| `postRepository` | `createPost`, `deletePost` |
| `notificationRepository` | `setNotificationSeenAsync`, `clearAll` |

**Note:** `addReaction`, `removeReaction`, `createComment` have no optimistic insert into the main cache, so no rollback is needed — they return `CLIENT_ERROR` on 4xx without restoring cache.

### Dead-Letter Queue (DLQ)

Non-retryable 4xx mutations are moved to a DLQ store in IndexedDB (`dead-letter:{domain}`):

```javascript
// OfflineQueue flush logic
if (isClientError(err)) {
  await this._moveToDeadLetterQueue(mutation, err);
  deadLettered++;
  continue; // skip requeue
}
```

**DLQ mutation shape:**
```javascript
{
  ...mutation,
  error: { status, message, data },
  deadLetteredAt: Date.now(),
  domainName: 'feed'
}
```

**API:**
- `OfflineQueue.getDeadLetterQueue()` — returns all DLQ mutations (via `getAllByIndex`)
- `OfflineQueue.clearDeadLetterQueue()` — removes all DLQ mutations
- DLQ mutations are **not retried automatically** — they require manual resolution

### Snapshot Mechanism (Map keyed by mutationId)

Repositories capture cache state before optimistic insert using a `#snapshotMap` keyed by `mutationId`:

```javascript
// Before optimistic mutation
this.#takeSnapshot(mutation.mutationId, queryKey);
this.insertPost(optimisticPost);

// ... network call ...
if (code === DomainErrorCode.UNAUTHORIZED || code === DomainErrorCode.VALIDATION_FAILED) {
  this.#restoreSnapshot(mutation.mutationId); // rollback
  return { success: false, error: err, code };
}
if (code === DomainErrorCode.NETWORK_ERROR || code === DomainErrorCode.SERVER_ERROR) {
  await this.#outbox.enqueue(mutation);
  this.#discardSnapshot(mutation.mutationId); // cleanup
  return { success: false, error: err, code };
}
// On success
this.#discardSnapshot(mutation.mutationId);
return { success: true, data: serverPost };
```

**Helper methods (in each Repository):**
```javascript
#takeSnapshot(mutationId, queryKey) {
  this.#snapshotMap.set(mutationId, { queryKey, data: getQueryData(queryKey) });
}

#restoreSnapshot(mutationId) {
  const snapshot = this.#snapshotMap.get(mutationId);
  if (snapshot) {
    setQueryData(snapshot.queryKey, snapshot.data);
    this.#snapshotMap.delete(mutationId);
  }
}

#discardSnapshot(mutationId) {
  this.#snapshotMap.delete(mutationId);
}
```

**Properties:**
- `Map<mutationId, { queryKey, data }>` — enables concurrent mutations, explicit lifecycle
- Restored via `setQueryData` on 4xx (`UNAUTHORIZED`/`VALIDATION_FAILED`)
- Discarded on success or enqueue (5xx/network)
- Auto-cleared in `destroy()` for cleanup on sign-out

### tempId Reconciliation

Optimistic entries use `temp-${Date.now()}` as ID. On server confirm, repositories perform atomic in-place swap preserving pagination order:

```javascript
_replaceOptimisticMessage(tempId, serverMessage, onReconciled) {
  // 1. Check if tempId exists in any page using DataUtils.isPageIncludesEntity()
  const hasTemp = data.pages.some(page => DataUtils.isPageIncludesEntity(page, tempId));
  // 2. Remove temp entry
  if (hasTemp) this.deleteMessage(chatId, tempId);
  // 3. Insert server entity at same position
  this.insertMessage({ ...serverMessage, isOptimistic: false });
  // 4. Notify reconciliation complete
  onReconciled?.(serverMessage);
  // 5. Emit domain event for observability
  emitTyped(EVENT.chat.MESSAGE_RECONCILED, { messageId: serverMessage.id, tempId, chatId });
}
```

**Validation & Hardening:**
- Server response must have a non-temp `id` — throws if missing
- Uses `DataUtils.isPageIncludesEntity()` for reliable tempId detection (replaces fragile `JSON.stringify()`)
- Offline path returns `{ status: 'pending' }` without reconciliation
- Online path reconciles immediately after server confirm
- Optional `onReconciled(serverEntity)` callback for downstream handling
- Emits `EVENT.chat.MESSAGE_RECONCILED` / `EVENT.feed.POST_RECONCILED` for observability

### DLQ UI Notification Integration

When mutations are moved to the Dead-Letter Queue, a system notification is displayed:

1. **OfflineQueue** emits `EVENT.system.DLQ_ENTRY_ADDED` with full error context
2. **DLQNotificationService** (Tier 2, registered in notification domain) subscribes to this event
3. Service adds a system notification to `useNotificationStore` with type `dlq_entry`
4. UI can display toast/badge via existing notification system

```javascript
// DLQ mutation shape with full context for UI
{
  mutationId: 'uuid',
  type: 'feed:createPost',
  message: 'Forbidden',
  status: 403,
  code: 'UNAUTHORIZED',
  domainName: 'feed',
  timestamp: Date.now(),
}
```

**API:**
- `DLQNotificationService.getDLQEntries()` — returns all DLQ notifications from store
- `DLQNotificationService.clearDLQEntries()` — removes DLQ notifications from store
- `OfflineQueue.getDeadLetterQueue()` — returns raw DLQ mutations from IndexedDB
- `OfflineQueue.clearDeadLetterQueue()` — removes all DLQ mutations from IndexedDB

---

## 9. Offline Queue & Persistence

### PersistenceService (IndexedDB via idb)
```javascript
// src/modules/persistence/index.js
export const PersistenceService = {
  async init(dbName, stores) { /* ... */ },
  async put(storeName, item) { /* ... */ },
  async getAll(storeName) { /* ... */ },
  async getAllByIndex(storeName, indexName, value) { /* ... */ },
  async delete(storeName, key) { /* ... */ },
  async clear(storeName) { /* ... */ },
  // Legacy localStorage methods for backward compat
  get(key) { /* ... */ },
  set(key, value) { /* ... */ },
  // ...
}
```

### OfflineQueue Operations
```javascript
class OfflineQueue {
  async enqueue(mutation) {
    await this.deduplicate(mutation.idempotentKey)
    const db = await this.#getDB()
    await db.put(this.storeName, fullMutation)
  }
  
  async drain() {
    const db = await this.#getDB()
    return (await db.getAll(this.storeName)).sort((a,b) => a.clientTimestamp - b.clientTimestamp)
  }
  
  async flush() {
    const mutations = await this.drain()
    for (const mutation of mutations) {
      try {
        await this._executeMutation(mutation)
        await db.delete(this.storeName, mutation.id)
        success++
      } catch (err) {
        await this.requeue(mutation, { backoff: true })
        break // Stop on first failure to preserve order
      }
    }
  }
}
```

### Auto-Flush on Reconnect
```javascript
// OfflineQueue constructor
this._unsubscribeConnectivity = connectivity.onChange((isOnline) => {
  if (isOnline) this.flush()
})

// Repository constructor
constructor() {
  this.#connectivity.onChange((isOnline) => {
    if (isOnline) this.flushOutbox()
  })
}
```

### Conflict Resolution (CONFLICT_STRATEGY)
```javascript
export const CONFLICT_STRATEGY = Object.freeze({
  SERVER_TIMESTAMP: 'SERVER_TIMESTAMP',
  CLIENT_OVERRIDE: 'CLIENT_OVERRIDE', 
  LAST_WRITE: 'LAST_WRITE'
})

export function resolveConflict(mutation, serverResponse, strategy = CONFLICT_STRATEGY.SERVER_TIMESTAMP) {
  const serverTimestamp = serverResponse?.timestamp || serverResponse?.updatedAt || 0
  const clientTimestamp = mutation.clientTimestamp || 0

  switch (strategy) {
    case CONFLICT_STRATEGY.SERVER_TIMESTAMP:
      if (serverTimestamp > clientTimestamp) return { action: 'discard', reason: 'Server has newer data' }
      return { action: 'apply' }
    case CONFLICT_STRATEGY.CLIENT_OVERRIDE:
      return { action: 'apply' }
    case CONFLICT_STRATEGY.LAST_WRITE:
      return clientTimestamp >= serverTimestamp ? { action: 'apply' } : { action: 'discard' }
    default:
      return { action: 'discard', reason: 'Unknown strategy' }
  }
}
```

---

## Cross-Domain Synchronization

| Source Domain | Event | Consumer Domain | Handler |
|---------------|-------|-----------------|---------|
| `auth` | `USER_SIGNED_OUT` | `chat`, `feed`, `notification` | `resetAllDomains()`, clear stores |
| `chat` | `CHAT_MESSAGE` | `notification` | Update badge count |
| `feed` | `POST_CREATED` | `notification` | Create notification |
| `chat` | `MESSAGE_SEEN` | `notification` | Mark notification read |
| `profile` | `AVATAR_CHANGED` | `chat`, `feed` | Update avatar in caches |

---

## Presenter Pattern - Unidirectional Data Flow

```javascript
// BasePresenter.js - enforced pattern
deriveFromStore(key, deriveFn, defaultValue) {
  try {
    const value = deriveFn()  // e.g., () => useChatStore.getState().messages[chatId]
    this._stateSources[key] = 'store'
    this.setState({ [key]: value })
    return value
  } catch (error) {
    this._stateSources[key] = 'store-fallback'
    this.setState({ [key]: defaultValue })
    return defaultValue
  }
}

// Usage in Presenter:
onInit() {
  this.deriveFromStore('messages', () => useChatStore.getState().messages[this.props.chatId], [])
  this.deriveFromStore('activeChatId', () => useChatStore.getState().activeChatId, null)
}
```

---

## Summary: Data Flow Decision Matrix

| Scenario | Primary Mechanism | Fallback |
|----------|-------------------|----------|
| Initial data load | REST → Repository → Store | N/A |
| Real-time updates | WebSocket → Repository → Store | N/A |
| User mutation (online) | Repository → Network → Store | Optimistic → Server confirm |
| User mutation (offline) | Optimistic → OfflineQueue | Auto-flush on reconnect |
| Cross-domain sync | EventBus.emit → EventBus.on | Direct store access forbidden |
| Conflict resolution | CONFLICT_STRATEGY enum | SERVER_TIMESTAMP default |
| Conflict resolution | SERVER_TIMESTAMP default | Retry with backoff |

---

## Key Files Reference

| Concept | Files |
|---------|-------|
| Store Primitive | `src/core/createStore.js`, `src/core/Signal.js` |
| Domain Stores | `src/domains/*/stores/use*Store.js` |
| Repositories | `src/domains/*/repository/*.js` |
| Offline Queue | `src/services/OfflineQueue.js` |
| Conflict Strategy | `src/services/conflict-strategy.js` |
| EventBus | `src/core/EventBus.js`, `src/core/events/DomainEvents.js` |
| Domain Stores | `src/domains/*/stores/use*Store.js` |
| Repositories | `src/domains/*/repository/*.js` |
| Offline Queue | `src/services/OfflineQueue.js` |
| Conflict Strategy | `src/services/conflict-strategy.js` |
| EventBus | `src/core/EventBus.js`, `src/core/events/DomainEvents.js` |
| Domain Stores | `src/domains/*/stores/use*Store.js` |
| Repositories | `src/domains/*/repository/*.js` |
| Offline Queue | `src/services/OfflineQueue.js` |
| Conflict Strategy | `src/services/conflict-strategy.js` |
| EventBus | `src/core/EventBus.js`, `src/core/events/DomainEvents.js` |
| Domain Events | `src/core/events/DomainEvents.js` (DOMAIN_EVENTS) |
| Lazy Bootstrap | `src/bootstrap/lazy-bootstrap.js` |
| Router | `src/modules/router/router.js` (middleware) |
| Bootstrap | `src/bootstrap.js` |

---

## Quick Reference: Key Files

| Purpose | File |
|---------|------|
| Store primitive | `src/core/createStore.js`, `src/core/Signal.js` |
| EventBus | `src/core/EventBus.js` |
| Event Catalog | `src/core/events/DomainEvents.js` |
| Offline Queue | `src/services/OfflineQueue.js` |
| Conflict Strategy | `src/services/conflict-strategy.js` |
| Persistence | `src/modules/persistence/index.js` |
| Connectivity | `src/modules/connectivity/index.js` |
| Lazy Bootstrap | `src/bootstrap/lazy-bootstrap.js` |
| Chat Repository | `src/domains/chat/repository/chatRepository.js` |
| Chat Store | `src/domains/chat/stores/useChatStore.js` |
| Chat Service | `src/domains/chat/services/ChatMessagingService.js` |
| Base Presenter | `src/core/BasePresenter.js` |
| Bootstrap | `src/bootstrap.js` |
| Lazy Bootstrap | `src/bootstrap/lazy-bootstrap.js` |
| Router | `src/modules/router/router.js` |
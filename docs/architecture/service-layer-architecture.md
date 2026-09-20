# Service Layer Architecture (L2)

The Service Layer operates as the domain logic engine of the architecture, sitting between low-level state/modules and upper-level UI components. It transforms raw infrastructure primitives into domain workflows while remaining completely isolated from the DOM.

> **Why a Dedicated Service Layer Blueprint is Essential**
> Because Layer 2 binds raw infrastructure primitives (L0/Modules) to domain Presenters (L3), formalizing its rules prevents domain logic from leaking into UI components or becoming scattered across ad-hoc helpers.

| Architectural Concern | Without Dedicated Service Blueprint | With `service-layer-architecture.md` |
| --- | --- | --- |
| **Domain Logic Placement** | Presenters bloat with validation, retry logic, payload transformations, and STOMP parsing. | Presenters stay lightweight, delegating flow execution strictly to injected L2 Services. |
| **State Mutation Discipline** | Components or services mutate stores unpredictably, causing race conditions and UI drift. | Standardized unidirectional mutation flows through L1 Stores are strictly enforced. |
| **Error Handling Consistency** | Network failures cause unhandled promise rejections or raw HTTP error dumps to the UI. | Services normalize network, validation, and timeout errors into standard domain error schemas. |
| **Testing & Mockability** | Presenters import static service instances, making unit testing require complex module mocking. | Services follow standard IoC contracts, allowing instant unit test mocking via `createMockService()`. |

---

## 1. Boundaries of Responsibility

### What the Service Layer Owns

- **Domain Orchestration:** Coordinates multi-step API calls, payload normalization, and data validation.
- **Realtime Domain Handling:** Translates generic WebSocket/STOMP frames into domain events (e.g., `StompService` mapping `/topic/feed` to domain events).
- **Optimistic Updates & Resilience:** Manages optimistic store updates, error handling, and offline queueing (`OfflineQueue`) with conflict resolution (`serverTimestamp > clientTimestamp`).
- **Service Lifecycle:** Provides state cleanup, backoff reconnects, and socket heartbeat management.

### Forbidden Boundaries

- **No DOM Operations:** Never reference `document`, `window` UI elements, or touch component markup.
- **No Component Imports:** Strictly forbidden from importing Views, Presenters, Factories, or Router pages.
- **No UI Flow Logic:** Must not decide UI routing or modal states; return domain results/errors and let L3 Presenters decide how to update views.
- **Presenter Delegation Signal:** If a Presenter accumulates complex business orchestration, multi-step API retries, or heavy payload mapping, that logic belongs in an L2 Service — not in the Presenter or a separate UI logic file. See `component-architecture.md → "UI Logic Extraction Anti-Pattern → Delegate Domain Logic to L2 Services"`.

### L2/L3 Boundary: What Belongs Where

The boundary between Layer 2 Services and Layer 3b Presenters is defined by strictly separating **UI view state and presentation decisions** from **domain business orchestration and transport I/O**.

#### Code That Should NEVER Be in Service Files (L2)

Services must remain pure domain logic with zero UI coupling:

- **UI Component State:** Local display flags and component-specific UI state (e.g., `isModalOpen`, `isEditing`, active tab selections, dropdown toggles)
- **UI Navigation & Flow Decisions:** Code that decides page redirects, route navigation, or modal toggles based on workflow results
- **DOM Operations & Markup:** Any usage of `document`, `window`, direct element references, or HTML component markup
- **Component Layer Imports:** Imports of Views, Presenters, Factories, or Router pages
- **Direct View Updates:** Invocations that drive UI View updates (e.g., `view.updatePosts()`, `view.showEditForm()`)

#### Code That Should NEVER Be in Presenter Files (L3b) — Move to L2 Services

Presenters must not contain raw infrastructure or domain orchestration logic:

- **Raw Network I/O:** Direct `fetch()`, `axios`, or raw HTTP transport calls
- **Payload Normalization:** Logic that transforms raw server responses or JSON responses into clean domain objects before updating stores
- **Complex Domain & Multi-Entity Validation:** Multi-field business validation rules, session authorization checks, or cross-entity rules
- **Realtime Protocol Handling:** WebSocket connections, STOMP subscription management, frame parsing, and socket heartbeats
- **Offline Queuing & Conflict Resolution:** Enqueuing offline mutations (`OfflineQueue`), deduplication handling (`idempotentKey`), and conflict strategies (`serverTimestamp > clientTimestamp`)
- **Resilience & Retry Logic:** Network retry routines, backoff reconnection algorithms, and standard domain error mapping

---

## 2. Service Classification & Taxonomy

Services are categorized by their domain role to prevent monolithic helpers and enforce single-responsibility contracts.

| Classification | Examples | Primary Responsibilities |
| --- | --- | --- |
| **Domain Feature Services** | `feedService`, `chatService`, `postService`, `reactionService`, `pollService`, `repostService`, `commentService`, `userService`, `profileService`, `searchService`, `notificationService`, `chatMessagingService`, `chatQueryService`, `messageService` | Own domain operations, optimistic store updates, payload mapping, and multi-step workflow coordination. |
| **Realtime Orchestrator** | `StompService` | Translates generic transport frames into domain events, manages connection lifecycles (connect/reconnect/heartbeat), and owns STOMP subscription routing. |
| **Infrastructure Glue Services** | `pwaService`, `OfflineQueue` | Interface with browser APIs (`navigator`, ServiceWorker), handle background synchronization (`sync-queue`), and manage persistence layers. |
| **Cross-Cutting Services** | `validationService`, `errorService`, `authService`, `loggerService` | Enforce multi-entity business rules, structured error logging, session checks, and domain-level validation across features. |
| **Domain Repositories** | `commentRepository`, `postRepository`, `chatRepository`, `userRepository`, `notificationRepository`, `reactionRepository` | Strictly manages Tier 2 Cache/Persistence interactions, centralizes cache keys, handles infinite-page transformations/mutations. Must not contain API orchestration, event emission, or multi-step workflow logic. |
| **Thin L2 Form Orchestration** | `*FormService` (e.g., `createPostFormService`, `loginFormService`, `signupFormService`, `activationFormService`, `signoutService`, `createCommentFormService`, `editCommentFormService`, `createRepostFormService`, `replyFormService`, `commentFormService`, `createRepostFormService`, `BatchShareFormService`) | Validates via `ValidationService`, delegates domain ops to domain Services, returns normalized results. No UI state management. |

**Forbidden:** Creating unclassified helper files that combine domain logic with UI concerns or transport primitives outside these categories.

---

## 3. Module Consumption Rules (3-Tier Matrix)

The Service Layer acts as the primary translator for Tier 2 infrastructure modules. Direct consumption of Tier 2 by `L3` components is prohibited.

| Module Tier | Module Examples | Service Layer Consumption Pattern |
| --- | --- | --- |
| **Tier 1 (Utilities)** | `utils/date`, `utils/string`, `utils/type`, `utils/debounce` | **Direct Static Import:** Used for pure data transformations and payload formatting within service methods. |
| **Tier 2 (Infrastructure)** | `cache`, `persistence` → **Repositories only**<br>`network`, `websocket` → **Services only** | **Split Encapsulation:** Repositories exclusively encapsulate `cache`/`persistence`. Services exclusively encapsulate `network`/`websocket`. `L3` must access transport/I/O strictly via DI (`this.services.*`). |
| **Tier 3 (Facades)** | `validation`, `auth`, `logging`, `notification` | **Domain Logic Executor:** Consume facades for complex multi-entity validations, session checks, and structured error reporting. |

**Forbidden Imports:** Direct `fetch()` or `XMLHttpRequest` calls inside services; direct Tier 2 module imports inside `L3` components; skipping Tier 3 cross-cutting checks (e.g., calling APIs without session validation).

---

## 4. Standard Service Contract & Interface

Services must be implemented as clean, mockable units (singletons or class instances) with explicit initialization and destruction interfaces.

### Implementation Requirements

1. **Pure JS Implementations:** Every service must be a concrete class or singleton object exportable without DOM dependencies.
2. **Explicit Lifecycle Contracts:** Must expose initialization (`init()` or constructor) and `destroy()` for state cleanup, subscriber teardown, and socket disconnection.
3. **Normalized Return Types:** All async operations must return standardized domain result objects — never raw API responses:
   - `{ success: true, data: <normalizedPayload> }`
   - `{ success: false, error: <DomainErrorSchema>, code: <errorCode> }`
   - **Exemptions (documented):**
     - `destroy()` → `void`
     - Protocol frame callbacks (e.g., STOMP `onSubscribe`) → `void` by design
     - Raw selector getters (e.g., `SearchService.userQueryList`) → raw by design, documented
     - Fire-and-forget sends (e.g., `ChatMessagingService.sendChatMessage`) → `{ success: true, data: undefined }`
     - Bare `return;` forbidden outside exemptions
4. **Shared Domain Error Enum (`DomainErrorCode`):** The codebase exposes a standardized enum so Presenters handle errors deterministically. Supported codes include `NETWORK_ERROR`, `VALIDATION_FAILED`, `UNAUTHORIZED`, `TIMEOUT`, `OFFLINE`, `SERVER_ERROR`. Every service error response must set `code` to one of these enum values.
5. **Clean Mock Contract:** Every service file must export a mock factory (e.g., `createMockFeedService(overrides = {})`) for instant Presenter unit testing.

---

## 5. Service Implementation Architecture

### Dependency Access

- Services access `L1` Global Stores directly for reads and writes and consume Tier 2 modules for transport/I/O.
- **L2–L2 Constructor Injection:** Sibling services arrive via constructor parameters with defaults; static cross-service imports and dynamic `await import()` for dependencies are banned; bootstrap wires the graph.

### Communication Directions

- **Downward (to `L1` / Modules):** Mutates `L1` Stores, triggers HTTP calls, enqueues offline actions.
- **Upward (to `L3` Presenters):** Communicates strictly via async return values, subscription callbacks, or lightweight `EventBus` signals.

### Error Isolation

Network and validation errors must be caught, mapped to domain error schemas, and returned via normalized promises or signals. Unhandled rejections or raw HTTP dumps are forbidden.

---

## 6. Data Flow & Store Interaction Matrix

Services sit at the intersection of infrastructure I/O and domain state. The matrix below defines allowed touchpoints to prevent unregulated mutations.

| Direction | Source / Target | Allowed Operation | Forbidden Operation |
| --- | --- | --- | --- |
| **Read** | `L1` Global Stores | Derive domain state via store selectors; read auth/session state. | Direct mutation without domain validation. |
| **Write** | `L1` Global Stores | Write normalized domain payloads through service actions; trigger optimistic updates. | Writing raw network responses without normalization. |
| **Consume** | Tier 2 Module Facades | Call `network.get/post`, `cache.get/set`, `websocket.subscribe/send`. | Direct `fetch()` / `XMLHttpRequest` inside services. |
| **Consume** | Tier 3 Facades | Execute `validation.validateAsync`, `auth.checkSession`, `logging.error`. | Skipping cross-cutting checks (e.g., unvalidated API calls). |
| **Return** | `L3` Presenters | Return `{ success, data }` or `{ success, error }`; emit via `EventBus` for realtime events. | Returning raw HTTP bodies, DOM nodes, or unstructured primitives. |

---

## 7. Offline & Realtime Processing Engine

### Offline Queue (`OfflineQueue`)

The `OfflineQueue` manages mutation persistence when the client is disconnected from the transport layer.

- **Deduplication Protocol:** Each enqueued mutation carries `mutationId` (unique) and `idempotentKey` (`type:key`) for safe replay.
- **Idempotent Window:** `OfflineQueue.deduplicate()` drops duplicates within `dedupWindowMs`, keeping only the most recent mutation per key.
- **Flush Ordering:** Mutations sorted by `clientTimestamp` before replay.

### Realtime Domain Translation (`StompService`)

`StompService` is the sole manager translating generic STOMP frames into domain events.

- Subscribes to domain-specific destinations (`STOMP_DESTINATIONS.SUB_CHAT_EVENT`, `/topic/feed`).
- Parses domain event schemas (`ChatEventSchema`, `NotificationEventSchema`).
- Emits structured domain events (`EVENT.CHAT_MESSAGE`, `EVENT.NOTIFICATION_RECEIVED`) that Presenters subscribe to via `EventBus`.
- **Forbidden:** Exposing raw STOMP frames to `L3`.
- **Event Contract**: All event names and payload shapes are defined in the centralized **Domain Event Catalog** (`src/core/events/DomainEvents.js`) — see `docs/architecture/layered-architecture.md#domain-event-catalog`. Raw string literals in `EventBus.emit/on` are forbidden; use `EVENT.CHAT_MESSAGE` constants.

### Conflict Resolution (`OfflineQueue.flush()`)

When reconnecting, queued mutations may conflict with concurrent server updates delivered via STOMP.

- **Deterministic Precedence:** `CONFLICT_STRATEGY` enum defines strict rules: `SERVER_TIMESTAMP` | `CLIENT_OVERRIDE` | `LAST_WRITE`.
- **Default Strategy:** `SERVER_TIMESTAMP`. If `serverTimestamp > clientTimestamp`, server state prevails; conflicting queued mutations for that entity are discarded.
- **Idempotent Replay:** Before applying queued mutations, `OfflineQueue` verifies `idempotentKey` against server state to avoid double application.

---

## Pattern B Offline Outbox Queue (PWA Resilience)

### Purpose

Modern PWAs need to handle intermittent offline connectivity gracefully. The **Outbox pattern** is formalized within Pattern B Repositories. If `ConnectivityService` reports the network is down, repository mutation calls (e.g., `sendMessage`, `addReaction`) persist to IndexedDB via `PersistenceService`. Once reconnected, the Repository automatically flushes the queue without the Presenter or View needing to track retry states.

### Architecture

```javascript
// src/domains/chat/repository/ChatRepository.js
import { PersistenceService } from '@/modules/persistence';
import { ConnectivityService } from '@/modules/connectivity';
import { OfflineQueue } from '@/services/OfflineQueue.js';

export class ChatRepository {
  #persistence = PersistenceService;
  #connectivity = ConnectivityService;
  #outbox = new OfflineQueue('chat-outbox', { persistence: this.#persistence });
  
  constructor() {
    // Auto-flush on reconnect
    this.#connectivity.onChange((isOnline) => {
      if (isOnline) this.flushOutbox();
    });
  }

  /**
   * Send a chat message — auto-queues if offline
   * @param {Object} message - { chatId, content, tempId, clientTimestamp }
   * @returns {Promise<{success: boolean, data?: any, error?: any}>}
   */
  async sendMessage(message) {
    const isOnline = this.#connectivity.isOnline();
    const tempId = message.tempId || `temp-${Date.now()}`;
    
    const mutation = {
      type: 'chat:sendMessage',
      payload: { ...message, tempId },
      idempotentKey: `chat:sendMessage:${tempId}`,
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };
    
    if (!isOnline) {
      await this.#outbox.enqueue(mutation);
      // Optimistic UI update already handled by Presenter via L1 store
      return { success: true, data: { ...message, status: 'pending' } };
    }
    
    // Online: direct API call
    try {
      const response = await this.#api.post('/chat/messages', message);
      return { success: true, data: response.data };
    } catch (err) {
      // Network error during online: queue for retry
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

---

## Pattern B Offline Outbox Queue (PWA Resilience)

### Purpose

Modern PWAs need to handle intermittent offline connectivity gracefully. The **Outbox pattern** is formalized within Pattern B Repositories. If `ConnectivityService` reports the network is down, repository mutation calls (e.g., `sendMessage`, `addReaction`) persist to IndexedDB via `PersistenceService`. Once reconnected, the Repository automatically flushes the queue without the Presenter or View needing to track retry states.

### Architecture

```javascript
// src/domains/chat/repository/ChatRepository.js
import { PersistenceService } from '@/modules/persistence';
import { ConnectivityService } from '@/modules/connectivity';
import { OfflineQueue } from '@/services/OfflineQueue.js';

export class ChatRepository {
  #persistence = PersistenceService;
  #connectivity = ConnectivityService;
  #outbox = new OfflineQueue('chat-outbox', { persistence: this.#persistence });
  
  constructor() {
    // Auto-flush on reconnect
    this.#connectivity.onChange((isOnline) => {
      if (isOnline) this.flushOutbox();
    });
  }

  /**
   * Send a chat message — auto-queues if offline
   * @param {Object} message - { chatId, content, tempId, clientTimestamp }
   * @returns {Promise<{success: boolean, data?: any, error?: any}>}
   */
  async sendMessage(message) {
    const isOnline = this.#connectivity.isOnline();
    
    if (!isOnline) {
      // Offline: persist to IndexedDB outbox
      const mutation = {
        type: 'chat:sendMessage',
        payload: message,
        idempotentKey: `chat:sendMessage:${message.tempId}`,
        clientTimestamp: Date.now(),
        mutationId: crypto.randomUUID(),
      };
      
      await this.#outbox.enqueue(mutation);
      // Optimistic UI update already handled by Presenter via L1 store
      return { success: true, data: { ...message, status: 'pending' } };
    }
    
    // Online: direct API call
    try {
      const response = await this.#api.post('/chat/messages', message);
      return { success: true, data: response.data };
    } catch (err) {
      // Network error during online: queue for retry
      const mutation = {
        type: 'chat:sendMessage',
        payload: message,
        idempotentKey: `chat:sendMessage:${message.tempId}`,
        clientTimestamp: Date.now(),
        mutationId: crypto.randomUUID(),
      };
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  /**
   * Add reaction — auto-queues if offline
   */
  async addReaction({ postId, reactionType, tempId }) {
    const isOnline = this.#connectivity.isOnline();
    const mutation = {
      type: 'feed:addReaction',
      payload: { postId, reactionType, tempId },
      idempotentKey: `feed:addReaction:${postId}:${reactionType}`,
      clientTimestamp: Date.now(),
      mutationId: crypto.randomUUID(),
    };
    
    if (!isOnline) {
      await this.#outbox.enqueue(mutation);
      return { success: true, data: { status: 'pending' } };
    }
    
    try {
      const response = await this.#api.post(`/posts/${postId}/reactions`, { reactionType });
      return { success: true, data: response.data };
    } catch (err) {
      await this.#outbox.enqueue(mutation);
      return { success: false, error: err, code: 'NETWORK_ERROR' };
    }
  }

  /**
   * Flush outbox — called automatically on reconnect
   */
  async flushOutbox() {
    const mutations = await this.#outbox.drain();
    
    for (const mutation of mutations) {
      try {
        await this.#executeMutation(mutation);
        // Mutation succeeded — removed from queue automatically
      } catch (err) {
        // Re-queue with exponential backoff
        await this.#outbox.requeue(mutation, { backoff: true });
        break; // Stop flushing on first failure to preserve order
      }
    }
  }

  async #executeMutation(mutation) {
    switch (mutation.type) {
      case 'chat:sendMessage':
        await this.#api.post('/chat/messages', mutation.payload);
        break;
      case 'feed:addReaction':
        await this.#api.post(`/posts/${mutation.payload.postId}/reactions`, { 
          reactionType: mutation.payload.reactionType 
        });
        break;
      // ... other mutation types
    }
  }

  destroy() {
    this.#connectivity.offChange(this.flushOutbox);
    this.#outbox.destroy();
  }
}
```

### Persistence Service Contract (IndexedDB)

```javascript
// src/modules/persistence/index.js
export const PersistenceService = {
  /**
   * Initialize IndexedDB database
   * @param {string} dbName
   * @param {Object} stores - { storeName: { keyPath, indexes } }
   */
  async init(dbName, stores) { /* ... */ },

  /**
   * Put item in object store
   * @param {string} storeName
   * @param {Object} item
   */
  async put(storeName, item) { /* ... */ },

  /**
   * Get all items from store
   * @param {string} storeName
   */
  async getAll(storeName) { /* ... */ },

  /**
   * Delete item by key
   * @param {string} storeName
   * @param {IDBValidKey} key
   */
  async delete(storeName, key) { /* ... */ },

  /**
   * Clear entire store
   * @param {string} storeName
   */
  async clear(storeName) { /* ... */ },
};
```

### OfflineQueue Implementation

```javascript
// src/services/OfflineQueue.js
export class OfflineQueue {
  constructor(queueName, { persistence }) {
    this.queueName = queueName;
    this.persistence = persistence;
    this.storeName = `outbox:${queueName}`;
  }

  async enqueue(mutation) {
    await this.persistence.put(this.storeName, mutation);
  }

  async drain() {
    const mutations = await this.persistence.getAll(this.storeName);
    // Sort by clientTimestamp for deterministic replay order
    return mutations.sort((a, b) => a.clientTimestamp - b.clientTimestamp);
  }

  async requeue(mutation, { backoff = false } = {}) {
    if (backoff) {
      mutation.retryCount = (mutation.retryCount || 0) + 1;
      mutation.nextRetryAt = Date.now() + Math.min(1000 * 2 ** mutation.retryCount, 30000);
    }
    await this.persistence.put(this.storeName, mutation);
  }

  async clear() {
    await this.persistence.clear(this.storeName);
  }

  destroy() { /* cleanup listeners */ }
}
```

### Presenter Usage (Zero Retry Logic)

```javascript
// Presenter — NO retry logic, NO offline state tracking
class ChatPresenter {
  async handleSendMessage(content) {
    const tempId = `temp-${Date.now()}`;
    
    // Optimistic update immediately
    this.services.chatStore.addOptimisticMessage({ tempId, content, status: 'sending' });
    
    // Repository handles offline queuing transparently
    const result = await this.services.chatRepository.sendMessage({
      chatId: this.state.chatId,
      content,
      tempId,
      clientTimestamp: Date.now(),
    });
    
    if (result.success) {
      // Replace optimistic with server response (or keep pending)
      this.services.chatStore.confirmMessage(tempId, result.data);
    } else {
      // Mark as failed — Repository will retry automatically
      this.services.chatStore.markMessageFailed(tempId, result.error);
    }
  }
}
```

### Conflict Resolution (Deterministic)

When flushing, mutations may conflict with server state delivered via STOMP:

```javascript
// In Repository flushOutbox()
async #executeMutation(mutation) {
  const response = await this.#api.post(/* ... */);
  
  // Check for conflict using CONFLICT_STRATEGY
  if (mutation.type === 'chat:sendMessage') {
    const serverMessage = response.data;
    const strategy = CONFLICT_STRATEGY.SERVER_TIMESTAMP; // default
    
    if (strategy === CONFLICT_STRATEGY.SERVER_TIMESTAMP) {
      // If server has newer version, discard local mutation
      if (serverMessage.timestamp > mutation.payload.clientTimestamp) {
        // Server version wins — notify Presenter to replace
        EventBus.emit(EVENT.CHAT_MESSAGE, serverMessage);
        return; // Mutation discarded
      }
    }
  }
  
  // Local mutation wins — confirm in store
  EventBus.emit(`${mutation.type}:confirmed`, { idempotentKey: mutation.idempotentKey });
}
```

---

## Offline Queue Mutation Schema (Enforced)

Every mutation enqueued via `OfflineQueue` **must** include the following properties:

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `type` | `string` | ✅ | Domain-prefixed type (e.g., `'chat:sendMessage'`) |
| `payload` | `Object` | ✅ | Mutation payload data |
| `idempotentKey` | `string` | ✅ | Format: `'type:key'` (e.g., `'chat:sendMessage:temp-123'`) |
| `mutationId` | `string` | ✅ | Unique `crypto.randomUUID()` |
| `clientTimestamp` | `number` | ✅ | `Date.now()` for ordering |
| `retryCount` | `number` | ❌ | Auto-managed by `OfflineQueue` |
| `domainName` | `string` | ✅ | Domain prefix (e.g., `'chat'`) |

### Forbidden in Offline Queue Mutations

- ❌ Missing `idempotentKey` — required for deduplication
- ❌ Missing `clientTimestamp` — required for conflict resolution ordering
- ❌ Missing `mutationId` — required for unique identification
- ❌ Non-domain-prefixed `type` — must follow `<domain>:<action>` format

---

## CONFLICT_STRATEGY Enum (Conflict Resolution Strategies)

The `CONFLICT_STRATEGY` enum defines three explicit resolution paths for handling conflicts between queued mutations and server state during auto-flush:

| Strategy | Behavior | Use Case |
|----------|----------|----------|
| `SERVER_TIMESTAMP` | Server state wins if `serverTimestamp > clientTimestamp` | Default — safe for most mutations |
| `CLIENT_OVERRIDE` | Client mutation always wins | Critical user actions (e.g., payment) |
| `LAST_WRITE` | Latest timestamp wins | Collaborative editing |

### Conflict Resolution Function

```javascript
/**
 * Resolve conflict between local mutation and server response
 * @param {Object} mutation - Local mutation from queue
 * @param {Object} serverResponse - Server response with current state
 * @param {string} strategy - CONFLICT_STRATEGY value
 * @returns {Object} Resolution result
 *   - { action: 'discard' } — Discard local mutation
 *   - { action: 'apply', payload: Object } — Apply with modified payload
 *   - { action: 'retry' } — Requeue for later
 */
export function resolveConflict(mutation, serverResponse, strategy = CONFLICT_STRATEGY.SERVER_TIMESTAMP) {
  const serverTimestamp = serverResponse?.timestamp || serverResponse?.updatedAt || 0;
  const clientTimestamp = mutation.clientTimestamp || 0;

  switch (strategy) {
    case CONFLICT_STRATEGY.SERVER_TIMESTAMP:
      if (serverTimestamp > clientTimestamp) {
        return { action: 'discard', reason: 'Server has newer data' };
      }
      return { action: 'apply' };

    case CONFLICT_STRATEGY.CLIENT_OVERRIDE:
      return { action: 'apply' };

    case CONFLICT_STRATEGY.LAST_WRITE:
      if (clientTimestamp >= serverTimestamp) {
        return { action: 'apply' };
      }
      return { action: 'discard', reason: 'Server has newer data' };

    default:
      return { action: 'discard', reason: 'Unknown strategy' };
  }
}
```

### Conflict Resolution Rules (Enforced)

- **Required**: All repositories implementing outbox pattern **must** use `CONFLICT_STRATEGY.SERVER_TIMESTAMP` as default
- **Required**: Conflict resolution **must** use `clientTimestamp` from mutation for ordering
- **Required**: `CONFLICT_STRATEGY` enum **must** be used — no raw string comparisons
- **Forbidden**: Custom conflict resolution logic outside the enum

---

## Enforcement Rules

- **Required**: All Repository mutation methods check `ConnectivityService.isOnline()` before API calls
- **Required**: Offline mutations enqueued with `idempotentKey`, `mutationId`, `clientTimestamp`
- **Required**: `OfflineQueue` auto-flushes on `ConnectivityService.onChange(isOnline => true)`
- **Required**: Conflict resolution uses `CONFLICT_STRATEGY` enum (`SERVER_TIMESTAMP` | `CLIENT_OVERRIDE` | `LAST_WRITE`)
- **Forbidden**: Presenters checking `isOnline` or implementing retry logic — Repository handles transparently
- **Forbidden**: Domain Services calling `fetch` directly for mutations — must delegate to Repository
- **CI Check**: Architecture test verifies all Repositories implement outbox pattern for mutations

---

## Chat Feature: Data Flow & Synchronization Example

This section illustrates the complete data flow and synchronization patterns using the **Chat** feature as a canonical example. These patterns apply across all domains.

### Initial Load: Navigating to Chat Section

When a user navigates to the Chat section (`/chat`), the following sequence occurs:

```mermaid
sequenceDiagram
    participant User
    participant Router
    participant App
    participant Bootstrap
    participant ChatDomain
    participant ChatRepository
    participant ChatService
    participant NetworkService
    participant ChatStore
    participant EventBus
    participant StompService

    User->>Router: Navigate to /chat
    Router->>App: matchRoute('/chat')
    Router->>App: initializeDomains(['auth', 'chat'])
    App->>Bootstrap: initializeDomains(['auth', 'chat'])
    Bootstrap->>ChatDomain: domainModule.mount(registry)
    ChatDomain->>ChatRepository: .mount() → connect STOMP, subscribe
    Bootstrap->>ChatService: initStompService(getSignedUser)
    StompService->>WebSocketService: connect() → subscribe('/user/queue/chat')
    StompService->>EventBus: on(CONNECTED) → subscribe()
    Bootstrap->>App: initializeServices(['chat'])
    App->>Router: render('/chat')
    Router->>ChatPage: render()
    ChatPage->>ChatContainer: mount()
    ChatContainer->>ChatPanel: mount()
    ChatPanel->>ChatCard: mount()
    ChatCard->>ChatCardPresenter: onInit()
    ChatCardPresenter->>ChatService: getChats(userId)
    ChatService->>ChatRepository: getChats(userId)
    ChatRepository->>NetworkService: fetchChatByUserId(userId)
    NetworkService-->>ChatRepository: { chats }
    ChatRepository->>ChatRepository.setChats(data)
    ChatRepository-->>ChatService: { success, data: chats }
    ChatService-->>ChatCardPresenter: { success, data: chats }
    ChatCardPresenter->>ChatCardPresenter.setState({ chats })
    ChatCardPresenter->>ChatCardView: setChats(chats)
    ChatCardView->>DOM: render chat list
```

#### Detailed Flow:

1. **Route Resolution & Domain Initialization**
   - User navigates to `/chat`
   - Router middleware `getDomainsForPath('/chat')` → `['auth', 'chat']`
   - Router middleware calls `initializeDomains(['auth', 'chat'])`
   - `lazy-bootstrap.js`:
     - `initializeDomain('chat')` → dynamic import `@/domains/chat`
     - `chatDomainModule.init(registry)` → `registerChatServices(registry)`
     - `chatDomainModule.mount(registry)`:
       - Gets `stomp` and `connectivity` from registry
       - `stomp.connect()` → WebSocket connection
       - Subscribes to `/user/queue/chat` and `/topic/chat/presence`
       - Starts typing cleanup interval (30s)
       - `chatRepository.hydrateFromPersistence()` (if implemented)

2. **Chat List Loading**
```
ChatCardPresenter.onInit(props)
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

3. **Opening a Specific Chat**
```
User clicks chat card
  → ChatCardPresenter.onOpenChat(chatId)
    → this.services.navigatePath?.(`/chat/${chatId}`)
      → Router.navigate(`/chat/${chatId}`)
        → Router middleware: getDomainsForPath('/chat/123') → ['auth', 'chat']
        → Already initialized, no new domain init
        → Router renders ChatPage with params { chatId: '123' }
        → ChatPage → ChatContainer → ChatPanel → ChatPanelPresenter.onInit({ chatId })
        → ChatPanelPresenter.onInit({ chatId })
          → this.services.chat.getMessagesByChatId(chatId)
            → ChatService.getMessagesByChatId(chatId, 0)
              → ChatRepository.getMessagesByChatId(chatId, 0)
                → fetchMessages(chatId, pageParams)
                → chatRepository.setMessages(chatId, data)
                → return { success: true, data: messages }
              → this.setState({ messages, activeChatId: chatId })
              → onStateChange → view.setMessages(messages)
```

---

### Receiving a Message

When a message is received via WebSocket, the following flow occurs:

```mermaid
sequenceDiagram
    participant Backend
    participant WebSocketService
    participant StompService
    participant EventBus
    participant ChatRepository
    participant ChatStore
    participant ChatPresenter
    participant ChatView

    Backend->>WebSocketService: STOMP frame to /user/queue/chat
    WebSocketService->>StompService: onMessage(frame)
    StompService->>StompService: parsePayload(frame.body)
    StompService->>EventBus: emit(EVENT.CHAT_MESSAGE, parsedMessage)
    StompService->>ChatRepository: handleChatEvent(parsedMessage)
    ChatRepository->>ChatRepository: insertMessage(messageBody)
    ChatRepository->>ChatRepository.setMessages(chatId, data)
    ChatRepository->>ChatStore: setMessages(chatId, data) via cache
    ChatStore->>ChatStore: setState({ messages: updated })
    ChatStore-->>ChatPresenter: subscribers notified
    ChatPresenter->>ChatPresenter: deriveFromStore('messages', ...)
    ChatPresenter->>ChatPresenter: setState({ messages })
    ChatPresenter->>ChatView: view.updateMessages(messages)
```

#### Detailed Flow:

**1. WebSocket Message Reception**
```
WebSocketService.onMessage(frame)
  → StompService.onMessage(frame)
    → parsePayload(frame.body) → { parsed: message, results }
    → if results.chatMessageEvent?.success:
         emit(EVENT.CHAT_MESSAGE, parsed)
       else if results.chatEvent?.success:
         // handle other chat events
```

**2. EventBus Emission**
```javascript
// StompService.js
emit(EVENT.CHAT_MESSAGE, parsedMessage)
// EVENT.CHAT_MESSAGE = 'chat:message'
```

**3. Repository Handles Event**
```javascript
// ChatRepository is NOT directly subscribed to EventBus
// Instead, StompService calls repository methods directly:

// In StompService.setupSubscriptions():
const onSubscribe = async (message) => {
  const { parsed } = await parsePayload(message.body, ['chatMessageEvent']);
  if (results.chatMessageEvent?.success) {
    // Handle incoming message
    this.#repo.insertMessage(parsed);  // Direct repository call
    emit(EVENT.CHAT_MESSAGE, parsed);  // Also emit for cross-domain
  }
}
```

**4. Repository Updates Cache & Store**
```javascript
// ChatRepository.insertMessage(messageBody)
insertMessage(messageBody) {
  const chatId = messageBody.chatId;
  const queryKey = this.#keys.messages(chatId);
  const data = getQueryData(queryKey);
  
  if (data !== undefined) {
    const lastPageNumber = data.pages[0]?.page?.number;
    const predicate = (page) => page.page.number === lastPageNumber;
    setQueryData(queryKey, DataUtils.pushToPageContent(data, messageBody, predicate));
  } else {
    setQueryData(queryKey, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [messageBody]));
  }
}
```

**5. Store Notification & Presenter Reaction**
```
Cache.setQueryData(['chats', chatId, 'messages'], newData)
  → Cache subscribers notified
  → ChatStore subscribers notified (via subscribe)
  → useChatStore subscribers notified
    → ChatPresenter.deriveFromStore('messages', () => useChatStore.getState().messages[chatId])
    → Presenter.setState({ messages: newMessages })
    → Presenter.onStateChange() → view.setMessages(newMessages)
```

---

### Sending a Message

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

### Editing/Deleting a Message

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

### Delete Message Implementation

**Synchronous Cache Update (Optimistic):**
```javascript
// ChatRepository.deleteMessage(chatId, messageId) - SYNCHRONOUS
deleteMessage(chatId, messageId) {
  const queryKey = this.#keys.messages(chatId);
  const data = getQueryData(queryKey);
  if (data) {
    setQueryData(
      queryKey,
      DataUtils.transformInfinitePages(
        data,
        messageId,
        DataUtils.isPageIncludesEntity,
        DataUtils.filterPageContentById  // removes message
      )
    );
  }
}
```

**Async Version with Offline Support:**
```javascript
async deleteMessageAsync(chatId, messageId) {
  const isOnline = this.#connectivity.isOnline();
  const mutation = {
    type: 'chat:deleteMessage',
    payload: { chatId, messageId },
    idempotentKey: `chat:deleteMessage:${messageId}`,
    clientTimestamp: Date.now(),
    mutationId: crypto.randomUUID(),
  };

  if (!isOnline) {
    await this.#outbox.enqueue(mutation);
    this.deleteMessage(chatId, messageId);  // Optimistic removal
    return { success: true, data: { status: 'pending' } };
  }

  try {
    const { NetworkService } = await import('@/modules/network');
    await NetworkService.delete(`/chat/messages/${messageId}`);
    this.deleteMessage(chatId, messageId);  // Confirm removal
    return { success: true, data: null };
  } catch (err) {
    await this.#outbox.enqueue(mutation);
    return { success: false, error: err, code: 'NETWORK_ERROR' };
  }
}
```

**Presenter Calls Async Version:**
```javascript
// ChatPresenter.onDeleteMessage(messageId)
async onDeleteMessage(messageId) {
  const result = await this.services.chat.deleteMessageAsync(
    this.state.activeChatId, 
    messageId
  );
  if (!result.success) {
    this.view.showError(result.error);
  }
}
```

### Edit Message Flow

**Similar pattern - async method with offline support:**

```javascript
async editMessageAsync(chatId, messageId, newText) {
  const isOnline = this.#connectivity.isOnline();
  const mutation = {
    type: 'chat:editMessage',
    payload: { chatId, messageId, text: newText },
    idempotentKey: `chat:editMessage:${messageId}`,
    clientTimestamp: Date.now(),
    mutationId: crypto.randomUUID(),
  };

  if (!isOnline) {
    await this.#outbox.enqueue(mutation);
    // Optimistic update
    this.updateMessageText(chatId, messageId, newText);
    return { success: true, data: { status: 'pending' } };
  }

  try {
    const { NetworkService } = await import('@/modules/network');
    const response = await NetworkService.patch(`/chat/messages/${messageId}`, { text: newText });
    this.updateMessageText(chatId, messageId, newText);
    return { success: true, data: response.data };
  } catch (err) {
    await this.#outbox.enqueue(mutation);
    return { success: false, error: err, code: 'NETWORK_ERROR' };
  }
}

// Synchronous cache update for optimistic UI
updateMessageText(chatId, messageId, newText) {
  const queryKey = this.#keys.messages(chatId);
  const data = getQueryData(queryKey);
  if (data) {
    setQueryData(
      queryKey,
      DataUtils.transformInfinitePages(
        data,
        messageId,
        DataUtils.isPageIncludesEntity,
        (page) => page.content.map(msg => 
          msg.id === messageId ? { ...msg, text: newText, edited: true } : msg
        )
      )
    );
  }
}
```

---

## Cross-Domain Synchronization

When a message is received, multiple domains may need to react:

| Source Domain | Event | Consumer Domain | Handler |
|---------------|-------|-----------------|---------|
| `auth` | `USER_SIGNED_OUT` | `chat`, `feed`, `notification` | `resetAllDomains()`, clear stores |
| `chat` | `CHAT_MESSAGE` | `notification` | Update badge count |
| `feed` | `POST_CREATED` | `notification` | Create notification |
| `chat` | `MESSAGE_SEEN` | `notification` | Mark notification read |
| `profile` | `AVATAR_CHANGED` | `chat`, `feed` | Update avatar in caches |

The EventBus enables **loose cross-domain coupling** without direct imports.
---

## Data Flow Summary Table

| Operation | Online Path | Offline Path | Cache Update | UI Update |
|-----------|-------------|--------------|--------------|-----------|
| **Load Chats** | `NetworkService.get()` → `repo.setChats()` → `store.setChats()` | N/A (requires online) | `setQueryData(['chats'], data)` → `store.setChats()` | `store.subscribe` → `Presenter.setState` → `view.setChats()` |
| **Load Messages** | `NetworkService.get()` → `repo.setMessages()` → `store.setMessages()` | N/A | `setQueryData(['chats', id, 'messages'], data)` | Same as above |
| **Receive Message** | WebSocket → `StompService` → `repo.insertMessage()` → `repo.setMessages()` | N/A (real-time only online) | `setQueryData` with `pushToPageContent` | Reactive via `store.subscribe()` |
| **Send Message** | `NetworkService.post()` → `repo.insertMessage()` | `outbox.enqueue()` + optimistic `insertMessage()` | Optimistic: `insertMessage()`; Confirmed: replace temp ID | Optimistic: immediate; Confirmed: replace temp ID |
| **Delete Message** | `NetworkService.delete()` → `repo.deleteMessage()` | `outbox.enqueue()` + optimistic `deleteMessage()` | `deleteMessage()` removes from cache | Reactive via store subscription |
| **Edit Message** | `NetworkService.patch()` → `repo.updateMessageText()` | `outbox.enqueue()` + optimistic `updateMessageText()` | `updateMessageText()` updates cache | Reactive via store subscription |

### Key Synchronization Principles

1. **Single Source of Truth**: L1 Stores (`createStore`) are the single source of truth for all domain data
2. **Repositories** = Single write path for both cache and mutations
3. **Optimistic Updates First**: UI updates immediately, server sync happens async
4. **OfflineQueue** = Transparent offline support with deterministic replay
5. **EventBus** = Loose cross-domain coupling (no direct imports)
6. **Presenters** derive state **unidirectionally** from L1 stores via `deriveFromStore()`

---

## 8. Service Consumption & Dependency Injection Pipeline

To maintain complete decoupling, `L2` Services are registered centrally and injected into `L3` Presenters through Dependency Injection (IoC).

```text
L5 Bootstrap                     L0 ServiceRegistry                 L3c Component Factory               L3b Presenter
+------------------------+       +------------------------+         +--------------------------+       +------------------------+
| Registers L2 Services  | ----> | Stores instances in    | ------> | Retrieves via            | ----> | Receives services via  |
| in ServiceRegistry     |       | IoC Container          |         | ServiceRegistry.getAll() |       | injectServices()       |
+------------------------+       +------------------------+         +--------------------------+       +------------------------+
```

### Pipeline Steps

1. **Registration (L5):** During app initialization (`bootstrap.js`), services are instantiated and registered once in the `ServiceRegistry`.
2. **Factory Wiring (L3c):** Component Factories pull required services from `ServiceRegistry.getAll()`.
3. **Presenter Injection (L3b):** The Factory passes services via `presenter.injectServices(services)` before `presenter.onInit()`.
4. **Presenter Usage:** Access exclusively via `this.services.<serviceName>`. Direct static imports of `L2` Services inside Presenters or Views are strictly forbidden.

---

## 9. Testing & Mocking Specification

Every `L2` service must provide a standardized mock contract to ensure Presenters and Factories can be unit-tested without complex module stubbing.

### Mock Factory Requirements

Each service module must export:

- `createMock<ServiceName>(overrides = {})`: Returns a mock instance that respects the service contract (same methods, same normalized return types).
- **Default Behavior:** Mock instances return successful empty results (`{ success: true, data: null }`) unless overridden.
- **Error Simulation:** Overrides must allow injecting failure states (`{ success: false, error: ... }`) for error-boundary testing.

### Example Mock Contract

```javascript
// In feedService module
export function createMockFeedService(overrides = {}) {
  return {
    load: async () => ({ success: true, data: [] }),
    post: async () => ({ success: true, data: null }),
    destroy: () => {},
    ...overrides,
  };
}
```

### Testing Rules

- **Presenter Tests:** Must inject mock services via `presenter.injectServices({ feed: createMockFeedService() })`. Never import real service instances.
- **Service Tests:** Must test domain logic in isolation by mocking Tier 2 modules (`network`, `cache`) via their facade mocks, not by mocking global state directly.
- **Integration Tests:** Must verify the full pipeline (`bootstrap` → `ServiceRegistry` → `Factory` → `Presenter`) to ensure DI contracts are preserved.

---

## 10. Cache & Pagination Discipline (Pattern B)

### Must Do

- Cache key arrays (e.g., `["posts", postId, "comments"]`) and infinite-page mutation algorithms (e.g., pushing to a specific page block) must be strictly isolated as private members inside `src/domains/<domain>/repository/*Repository.js`.
- Domain Services must delegate state persistence to injected Repositories (e.g., `this.#repo.insertComment(data)`).
- **Cross-repo invalidation (Hybrid Approach — Option C):**
  - **Intra-domain (same bounded context):** Use shared key builders exported from the owning Repository (e.g., `postCacheKeys.byUser(userId)` from `PostRepository` for `PostService`/`FeedService` internal use). This satisfies Rule 11.
  - **Cross-domain (different bounded contexts):** Use EventBus-driven invalidation instead of importing foreign cache keys. The owning domain emits a domain event (e.g., `EVENT.feed.POST_DELETED`), and dependent repositories subscribe via EventBus in their `mount()` lifecycle (e.g., `ReactionRepository` subscribes to `EVENT.feed.POST_DELETED` and calls `invalidateQueries(["posts", postId])` internally). This decouples domains while maintaining cache consistency.

### Forbidden

- Placing cache mutation logic in `src/api/queries/` or inside the main `*Service.js` files.
- Duplicating cache key literals across services and repositories.
- Direct `invalidateQueries` / `getQueryData` / `setQueryData` calls in Domain Services — must delegate via Repository.

### Delegation Pattern

```text
L3c Factory → L3b Presenter → L2 Service → L2 Repository → Tier 2 Cache
```

Example: `PostCardPresenter` → `this.services.post.postComment()` → `CommentService.postComment()` → `commentRepository.insertComment()` → `Tier 2 Cache`

---

## 11. L2–L2 Constructor Injection

Sibling services arrive via constructor parameters with defaults; static cross-service imports and dynamic `await import()` for dependencies are banned; bootstrap wires the graph.

```javascript
// Example: ChatMessagingService injects userService and chatService
export class ChatMessagingService {
  #userService;
  #chatService;

  constructor(repository = chatRepository, userSvc = userService, chatSvc = null) {
    this.#repo = repository;
    this.#userService = userSvc;
    this.#chatService = chatSvc;
  }

  setUserService(userSvc) { this.#userService = userSvc; }
  setChatService(chatSvc) { this.#chatService = chatSvc; }
  ...
}
```

**Bootstrap wiring** (in `bootstrap.js` after all services registered):
```javascript
chatMessagingService.setUserService(userService);
chatMessagingService.setChatService(chatService);
searchService.setUserService(userService);
searchService.setPostService(postService);
```

---

## 12. Normalized Return Type Exemptions

The following patterns are explicitly permitted deviations from the standard `{success, data}` / `{success, false, error, code}` contract:

| Pattern | Return | Rationale |
|---------|--------|-----------|
| `destroy()` | `void` | Lifecycle cleanup, no meaningful payload |
| Protocol frame callbacks (STOMP `onSubscribe`, `onErrorSubscribe`) | `void` | By design — transport-layer callbacks, not domain operations |
| Raw selector getters (e.g., `SearchService.userQueryList`) | Raw state | Documented as intentional selector exemption; use `fetch*` for normalized results |
| Fire-and-forget sends (`sendChatMessage`, `setOnlineStatus`) | `{ success: true, data: undefined }` | Explicit acknowledgment; never bare `return;` |
| `setRefreshInterval`, `startTokenAutoRefresh`, `stopTokenAutoRefresh` | `{ success: true, data: undefined }` | Lifecycle control, no payload |

**Forbidden:** Bare `return;` outside documented exemptions.

---

## 13. Testing & Mocking Specification

Every `L2` service must provide a standardized mock contract to ensure Presenters and Factories can be unit-tested without complex module stubbing.

### Mock Factory Requirements

Each service module must export:

- `createMock<ServiceName>(overrides = {})`: Returns a mock instance that respects the service contract (same methods, same normalized return types).
- **Default Behavior:** Mock instances return successful empty results (`{ success: true, data: null }`) unless overridden.
- **Error Simulation:** Overrides must allow injecting failure states (`{ success: false, error: ... }`) for error-boundary testing.

### Example Mock Contract

```javascript
// In feedService module
export function createMockFeedService(overrides = {}) {
  return {
    load: async () => ({ success: true, data: [] }),
    post: async () => ({ success: true, data: null }),
    destroy: () => {},
    ...overrides,
  };
}
```

### Testing Rules

- **Presenter Tests:** Must inject mock services via `presenter.injectServices({ feed: createMockFeedService() })`. Never import real service instances.
- **Service Tests:** Must test domain logic in isolation by mocking Tier 2 modules (`network`, `cache`) via their facade mocks, not by mocking global state directly.
- **Integration Tests:** Must verify the full pipeline (`bootstrap` → `ServiceRegistry` → `Factory` → `Presenter`) to ensure DI contracts are preserved.

---

## 14. Domain Facade Pattern (`domains/{domain}/index.js`)

Each vertical slice exposes a formal barrel file acting as its **public API**. Outer layers (including `bootstrap.js`) must import from the facade, never deep internal paths.

*Concept:* `src/domains/auth/index.js` re-exports `authService`, `loginFormService`, `AuthService` class, and `registerAuthServices(registry)`.
*Rule:* `import { authService } from '@/domains/auth/services/AuthService.js'` is **forbidden** outside the domain; use `import { authService } from '@/domains/auth'` or `@auth-domain` alias. The facade is the only stable contract; internal `services/` layout may change without affecting consumers. `bootstrap.js` must use facades.

## 15. Pluggable Adapter Registration (`register<Domain>Services`)

Domain facades export a `registerAuthServices(registry)` helper that registers all domain services at once.

*Concept:* `export function registerAuthServices(registry){ registry.register('auth', authService); registry.register('loginForm', loginFormService); }`
*Rule:* `bootstrap.js` stops manually `new AuthService()` for every service and instead calls `registerAuthServices(ServiceRegistry)`, `registerChatServices`, `registerFeedServices`, etc., turning `bootstrap.js` into a declarative **assembly board**. Domain registration is the only place that knows its internal service list.

## 16. Cross-Repository Shared Key Builders

Repositories export explicit key-builder functions for cross-entity invalidation, avoiding string duplication and raw cache access.

*Concept:* `src/domains/feed/repository/postRepository.js` exports `export const postCacheKeys = { byUser:(userId)=>["posts",userId], feed:["posts"], byId:(postId)=>["posts",postId] }`
*Rule:* A repository needing to invalidate another entity's cache (e.g., `ReactionRepository` invalidating a post) **must** call `postCacheKeys.byUser(userId)` from `PostRepository`, never hardcode `["posts", userId]` or call `invalidateQueries` with raw literals. `ReactionRepository` therefore `import { postCacheKeys } from "@feed-domain/repository/postRepository.js"` (same domain, allowed) instead of duplicating keys.

## 17. Co-Located Domain State (`domains/{domain}/stores/`)

L1 state is no longer a monolithic `src/modules/store/stores.js` — each domain owns an isolated slice co-located with its services/components.

*Concept:* `src/domains/auth/stores/useAuthStore.js`, `src/domains/chat/stores/chatStore.js`, `src/domains/feed/stores/feedStore.js` — each domain's `stores/` holds only its `useXStore` definitions.
*Rule:* Domain stores must maintain **Tier 1 purity** (only `createStore`, `signal`, `computed` primitives, no domain schemas leaked into `src/modules/store` primitives) and expose a facade (`useAuthStore`) for `L2`/`L3` inside the same domain. Cross-domain state reads use selectors or `EventBus`, never direct `import { useAuthStore } from '@/domains/chat/stores/…'` — that would be a cross-domain violation.

## 18. Back-Referenced Cross-Domain Regex Guardrail

`.dependency-cruiser.js` uses regex back-references to automatically forbid cross-domain static imports without maintaining a manual matrix.

*Concept:* `forbidden: [{ name:'no-cross-domain-imports', from:{path:'^src/domains/([^/]+)/'}, to:{path:'^src/domains/([^/]+)/', pathNot:'^src/domains/$1/'} }]`
*Rule:* Any file under `src/domains/auth/` that statically `import … from '@/domains/chat/…'` or `from '@/domains/feed/…'` fails the graph check — `$1` is the captured domain of the `from` file, so `pathNot: '^src/domains/$1/'` allows only same-domain imports. `src/core` and `src/modules` are globally excluded, so they remain portable. This is the concrete wall that makes the `Ag-nostic Core = src/core + src/modules` liftable to a new app.

---

## Enforcement Checklist

Before committing any service file, verify:

- [ ] Service belongs to exactly one taxonomy category (`Rule 1` — now 6 categories).
- [ ] No `document`, `window`, View, Presenter, Factory, or Router imports (`Rule 2`).
- [ ] No UI routing or modal logic; only domain results returned (`Rule 2`).
- [ ] Tier 2 modules consumed only through service/repository encapsulation; `L3` uses `this.services.*` (`Rule 3`).
- [ ] **L2/L3 Boundary:** No UI state, navigation, DOM, component imports, or view updates in services (`Rule 4`).
- [ ] **L2/L3 Boundary:** No raw I/O, payload normalization, domain validation, realtime protocols, offline queuing, retry logic in Presenters (`Rule 4`).
- [ ] Normalized return types used; `DomainErrorCode` enum set on every error (`Rule 5`).
- [ ] Normalized return exemptions documented: `destroy()` void, frame callbacks void, raw selectors documented, fire-and-forget `{success: true, data: undefined}`.
- [ ] `createMock<ServiceName>` exported (`Rule 5` / `Rule 10`).
- [ ] `destroy()` implemented for lifecycle cleanup (`Rule 5`).
- [ ] Downward mutations go through `L1` Stores only; upward communication uses async values / `EventBus` (`Rule 6`).
- [ ] Raw network errors mapped to domain schemas (`Rule 6`).
- [ ] Offline mutations use `mutationId` + `idempotentKey`; `OfflineQueue` uses `CONFLICT_STRATEGY` (`Rule 8`).
- [ ] `StompService` does not expose raw STOMP frames (`Rule 8`).
- [ ] Services registered in `ServiceRegistry`; Presenters receive via `injectServices()` (`Rule 9`).
- [ ] L2–L2 constructor injection used; no static cross-service imports or dynamic `await import()` (`Rule 9`).
- [ ] Cache keys and infinite-page transforms isolated in Repositories; services delegate (`Rule 11`).
- [ ] No duplicate cache key literals; shared key builders used (`Rule 11`).
- [ ] Mock contract exported and integration pipeline tested (`Rule 10`).

---

## Related Documentation

- [`docs/architecture/service-layer-architecture.md`](./../architecture/service-layer-architecture.md) — Canonical specification with full taxonomy, data flow matrix, and DI pipeline.
- [`docs/architecture/layered-architecture.md`](./../architecture/layered-architecture.md) — Layer reference (`L0`–`L5`) and dependency direction rules.
- [`docs/rules/layered-architecture-rules.md`](./layered-architecture-rules.md) — Enforceable rules for all architecture layers.
- [`docs/rules/component-architecture-rules.md`](./component-architecture-rules.md) — Enforceable rules for L3 MVP components.
- [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Repository Pattern B documentation (outbox, conflict resolution, DLQ).
- [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging.
- [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md) — SW caching strategies, background sync, push notifications.
- [`docs/rules/service-layer-architecture-rules.md`](./service-layer-architecture-rules.md) — Enforceable rules for L2 Services.
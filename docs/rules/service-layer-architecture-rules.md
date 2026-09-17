# Service Layer Architecture Rules (L2)

> **Reference:** For full responsibility descriptions, diagrams, and rationale, see [`docs/architecture/service-layer-architecture.md`](./../architecture/service-layer-architecture.md).

---

## Overview

The Service Layer (L2) operates as the domain logic engine between low-level state/modules and upper-level UI components. It transforms raw infrastructure primitives into domain workflows and remains completely isolated from the DOM. All rules below are enforceable and must be satisfied by every service file.

---

## Rule 1: Service Classification & Taxonomy

Every L2 service must belong to exactly one of the six standard classifications. Mixed-responsibility helpers are forbidden.

| Classification | Examples | Enforceable Contract |
|---|---|---|
| **Domain Feature Services** | `feedService`, `chatService`, `postService` | Own domain operations, optimistic store updates, payload mapping, multi-step workflow coordination. |
| **Realtime Orchestrator** | `StompService` | Sole manager translating generic STOMP frames into domain events; owns connection lifecycle (lazy init, reconnect, heartbeat, subscription routing). |
| **Infrastructure Glue Services** | `pwaService`, `OfflineQueue` | Interface with browser APIs (`navigator`, ServiceWorker); handle background sync (`sync-queue`) and persistence layers only. |
| **Cross-Cutting Services** | `validationService`, `errorService`, `authService` | Enforce multi-entity business rules, structured error logging, session checks, domain-level validation. |
| **Domain Repositories** | `commentRepository`, `postRepository` | Strictly manages Tier 2 Cache/Persistence interactions, centralizes cache keys, handles infinite-page transformations/mutations. Must not contain API orchestration, event emission, or multi-step workflow logic. |
| **Thin L2 Form Orchestration** | `*FormService` (e.g., `createPostFormService`, `loginFormService`) | Validates via `ValidationService`, delegates domain ops to domain Services, returns normalized results. No UI state management. |

**Forbidden:** Creating unclassified helper files that combine domain logic with UI concerns or transport primitives outside these categories.

---

## Rule 2: Boundaries of Responsibility

### Ownership Rules (Must Do)

- **Domain Orchestration:** Coordinate multi-step API calls, payload normalization, and data validation.
- **Realtime Domain Handling:** Translate generic WebSocket/STOMP frames into domain events (e.g., `/topic/feed` → domain event objects).
- **Optimistic Updates & Resilience:** Manage optimistic store updates, error handling, and offline queueing (`OfflineQueue`).
- **Service Lifecycle:** Provide state cleanup, backoff reconnects, and socket heartbeat management.

### Forbidden Boundaries (Must Not Do)

- **No DOM Operations:** Never reference `document`, `window`, UI elements, or component markup.
- **No Component Imports:** Strictly forbidden to import Views (`L3a`), Presenters (`L3b`), Factories (`L3c`), or Router pages (`L5`).
- **No UI Flow Logic:** Must not decide UI routing, modal states, or view updates. Return domain results/errors; let `L3` Presenters decide view changes.
- **No Raw Response Leakage:** Services must never return raw HTTP bodies, DOM nodes, unstructured primitives, or unnormalized transport frames.

---

## Rule 3: Module Consumption (3-Tier Matrix)

Services are the primary translator for infrastructure modules. Direct consumption of Tier 2 by `L3` components is prohibited.

| Tier | Module Examples | Consumption Pattern |
|---|---|---|
| **Tier 1 (Utilities)** | `utils/date`, `utils/string`, `utils/type`, `utils/debounce` | **Direct Static Import:** Used for pure data transformations and payload formatting within service methods. |
| **Tier 2 (Infrastructure)** | `cache`, `persistence` → **Repositories only**<br>`network`, `websocket` → **Services only** | **Split Encapsulation:** Repositories exclusively encapsulate `cache`/`persistence`. Services exclusively encapsulate `network`/`websocket`. `L3` must access transport/I/O strictly via DI (`this.services.*`). |
| **Tier 3 (Facades)** | `validation`, `auth`, `logging`, `notification` | **Domain Logic Executor:** Consume facades for complex multi-entity validations, session checks, and structured error reporting. |

**Forbidden Imports:** Direct `fetch()` or `XMLHttpRequest` calls inside services; direct Tier 2 module imports inside `L3` components; skipping Tier 3 cross-cutting checks (e.g., calling APIs without session validation).

---

## Rule 4: L2/L3 Boundary — What Belongs Where

The boundary between Layer 2 Services and Layer 3b Presenters is defined by strictly separating **UI view state and presentation decisions** from **domain business orchestration and transport I/O**.

### Code That Must NEVER Be in Service Files (L2)

- ❌ **UI Component State:** Local display flags (`isModalOpen`, `isEditing`, active tabs, dropdown toggles)
- ❌ **UI Navigation & Flow Decisions:** Page redirects, route navigation, modal toggles
- ❌ **DOM Operations & Markup:** `document`, `window`, element references, HTML markup
- ❌ **Component Layer Imports:** Views, Presenters, Factories, Router pages
- ❌ **Direct View Updates:** `view.updatePosts()`, `view.showEditForm()`, etc.

### Code That Must NEVER Be in Presenter Files (L3b) — Move to L2 Services

- ❌ **Raw Network I/O:** `fetch()`, `axios`, raw HTTP calls
- ❌ **Payload Normalization:** Transforming raw server responses into domain objects
- ❌ **Complex Domain & Multi-Entity Validation:** Cross-field rules, session auth checks, cross-entity rules
- ❌ **Realtime Protocol Handling:** WebSocket connections, STOMP subscriptions, frame parsing, heartbeats
- ❌ **Offline Queuing & Conflict Resolution:** `OfflineQueue`, `idempotentKey`, conflict strategies
- ❌ **Resilience & Retry Logic:** Retry routines, backoff algorithms, domain error mapping

---

## Rule 5: Standard Service Contract & Interface

Every service file must export a clean, mockable unit with an explicit contract.

### Implementation Requirements

1. **Pure JS:** Concrete class or singleton object exportable without DOM dependencies.
2. **Lifecycle Contracts:** Must expose initialization (`init()` or constructor) and `destroy()` for state cleanup, subscriber teardown, and socket disconnection.
3. **Normalized Return Types:** All async operations must return standardized domain result objects — never raw API responses:
   - `{ success: true, data: <normalizedPayload> }`
   - `{ success: false, error: <DomainErrorSchema>, code: <errorCode> }`
   - **Exemptions (documented):**
     - `destroy()` → `void`
     - Protocol frame callbacks (e.g., STOMP `onSubscribe`) → `void` by design
     - Raw selector getters (e.g., `SearchService.userQueryList`) → raw by design, documented
     - Fire-and-forget sends (e.g., `ChatMessagingService.sendChatMessage`) → `{ success: true, data: undefined }`
     - Bare `return;` forbidden outside exemptions
4. **Shared Domain Error Enum (`DomainErrorCode`):** The codebase exposes a standardized enum so Presenters handle errors deterministically. Every service error response must set `code` to one of:
    - `NETWORK_ERROR`
    - `VALIDATION_FAILED`
    - `UNAUTHORIZED`
    - `TIMEOUT`
    - `OFFLINE`
    - `SERVER_ERROR`

  **Repository Error Code Mapping:** Pattern B Repositories map HTTP status codes to `DomainErrorCode` via internal `#mapErrorToCode()`:
  | HTTP Status | DomainErrorCode | Retry Behavior |
  |-------------|-----------------|----------------|
  | 400, 404, 422 | `VALIDATION_FAILED` | No retry, rollback optimistic |
  | 401, 403 | `UNAUTHORIZED` | No retry, rollback optimistic |
  | 5xx | `SERVER_ERROR` | Enqueue to OfflineQueue |
  | Network/Timeout | `NETWORK_ERROR` | Enqueue to OfflineQueue |
  | Unknown | `SERVER_ERROR` | Enqueue to OfflineQueue |

  **Error Classification Consolidation:** The codebase provides a unified error classification facade at `src/utils/errorUtils.js` which re-exports core classifiers from `src/modules/error/classifiers.js`:
  - `classifyError(error)` — categorizes error as `'network' | 'auth' | 'validation' | 'timeout' | 'server' | 'client' | 'unknown'`
  - `getUserMessage(error)` — returns user-friendly message for the error category
  - `getSeverity(error)` — returns `'low' | 'medium' | 'high' | 'critical'` for alerting
  - `isRetryableError(error)`, `isClientError(error)`, `isServerError(error)`, `isNetworkError(error)` — predicate helpers for control flow
  - `getErrorStatus(error)` — extracts HTTP status code
  This eliminates duplication and provides single source of truth for error handling across repositories, services, and presenters.
5. **Clean Mock Contract:** Every service file must export a mock factory (e.g., `createMockFeedService(overrides = {})`) for instant Presenter testing.

---

## Rule 6: Service Implementation Architecture

### Dependency Access

- Services access `L1` Global Stores directly for reads and writes.
- Services consume Tier 2 modules exclusively for transport/I/O.

### Communication Directions

- **Downward (to `L1` / Modules):** Mutate `L1` Stores, trigger HTTP calls, enqueue offline actions.
- **Upward (to `L3` Presenters):** Communicate strictly via async return values, subscription callbacks, or lightweight `EventBus` signals.

### Error Isolation

Network and validation errors must be caught, mapped to domain error schemas, and returned via normalized promises or signals. Unhandled rejections or raw HTTP dumps are forbidden.

---

## Rule 7: Data Flow & Store Interaction Matrix

This matrix defines allowed touchpoints to prevent unregulated mutations.

| Direction | Source / Target | Allowed Operation | Forbidden Operation |
|---|---|---|---|
| **Read** | `L1` Global Stores | Derive domain state via store selectors; read auth/session state. | Direct mutation without domain validation. |
| **Write** | `L1` Global Stores | Write normalized domain payloads through service actions; trigger optimistic updates. | Writing raw network responses without normalization. |
| **Consume** | Tier 2 Module Facades | Call `network.get/post`, `cache.get/set`, `websocket.subscribe/send`. | Direct `fetch()` / `XMLHttpRequest` inside services. |
| **Consume** | Tier 3 Facades | Execute `validation.validateAsync`, `auth.checkSession`, `logging.error`. | Skipping cross-cutting checks (e.g., unvalidated API calls). |
| **Return** | `L3` Presenters | Return `{ success, data }` or `{ success, error }`; emit via `EventBus` for realtime events. | Returning raw HTTP bodies, DOM nodes, or unstructured primitives. |

---

## Rule 8: Offline & Realtime Processing Engine

### Offline Queue (`OfflineQueue`)

- **Deduplication Protocol:** Each mutation carries `mutationId` (unique) and `idempotentKey` (`type:key`).
- **Idempotent Window:** `OfflineQueue.deduplicate()` drops duplicates within `dedupWindowMs`, keeping only the most recent mutation per key.
- **Flush Ordering:** Mutations sorted by `clientTimestamp` before replay.

### Realtime Translation (`StompService`)

- Sole manager translating generic STOMP frames into domain events.
- Subscribes to domain-specific destinations (`STOMP_DESTINATIONS.SUB_CHAT_EVENT`, `/topic/feed`).
- Parses domain event schemas (`ChatEventSchema`, `NotificationEventSchema`).
- Emits structured domain events (`EVENT.CHAT_MESSAGE`, `EVENT.NOTIFICATION_RECEIVED`).
- **Forbidden:** Exposing raw STOMP frames to `L3`.

### Conflict Resolution (`OfflineQueue.flush()`)

- **Precedence Enum (`CONFLICT_STRATEGY`):** `SERVER_TIMESTAMP` | `CLIENT_OVERRIDE` | `LAST_WRITE`.
- **Default Strategy:** `SERVER_TIMESTAMP`. If `serverTimestamp > clientTimestamp`, server state prevails; conflicting queued mutations for that entity are discarded.
- **Idempotent Replay:** Before applying queued mutations, `OfflineQueue` verifies `idempotentKey` against server state to prevent double application.

---

## Rule 8a: Domain Event Catalog (Cross-Domain Signaling)

### Event Contract Enforcement

- **Required**: All `EventBus.emit()` and `EventBus.on()` calls must use constants from `src/core/events/DomainEvents.js` (`EVENT.DOMAIN_ACTION`)
- **Forbidden**: Raw string literals in `EventBus.emit('chat:message', ...)` or `EventBus.on('chat:message', ...)`
- **Required**: Use typed helpers `emitTyped(EVENT.CHAT_MESSAGE, payload)` and `onTyped(EVENT.CHAT_MESSAGE, handler)` for type safety
- **Payload Validation**: Services should validate payloads against `EVENT_PAYLOADS` shape in development mode
- **CI Check**: ESLint rule `no-restricted-syntax` flags direct EventBus string usage outside `DomainEvents.js`

### Event Catalog Structure

The catalog (`src/core/events/DomainEvents.js`) defines:
- Frozen `EVENT` constant object with all event names (e.g., `EVENT.CHAT_MESSAGE`, `EVENT.USER_SIGNED_OUT`)
- JSDoc `@typedef` for each payload shape (e.g., `ChatMessagePayload`, `AuthUserSignedInPayload`)
- `EVENT_PAYLOADS` map for type inference
- Typed `emitTyped()` and `onTyped()` helpers

---

## Rule 8b: Domain Module Lifecycle (`DomainModule`)

### Contract Enforcement

- **Required**: Every domain facade (`domains/{domain}/index.js`) exports a default object implementing:
  - `init(registry)` — Register domain services via `register<Domain>Services(registry)`
  - `mount(registry)` — Connect sockets, start timers, hydrate caches (called on route enter)
  - `unmount(registry)` — Disconnect sockets, stop timers, clear ephemeral caches (called on route leave)
  - `reset(registry)` — Full cleanup for sign-out (unmount + clear all domain stores)

- **Forbidden**: Domain services auto-connecting sockets or starting timers in `register<Domain>Services()` — must defer to `mount()`
- **Forbidden**: Domain services accessing `ServiceRegistry` directly in module scope — must receive via `init(registry)` or `mount(registry)`
- **Required**: `bootstrap.js` provides `initializeDomain(domainName, registry)` for lazy loading
- **Required**: Router calls `mount()`/`unmount()` on route transitions
- **Required**: On `EVENT.USER_SIGNED_OUT`, `resetAllDomains(registry)` is called

---

## Rule 8c: Pattern B Offline Outbox Queue (PWA Resilience)

### Repository Mutation Contract

- **Required**: All Repository mutation methods (e.g., `sendMessage`, `addReaction`, `createPost`) check `ConnectivityService.isOnline()` before API calls
- **Required**: Offline mutations enqueued via `OfflineQueue` with:
  - `idempotentKey` (`type:key` format, e.g., `chat:sendMessage:temp-123`)
  - `mutationId` (unique `crypto.randomUUID()`)
  - `clientTimestamp` (`Date.now()`)
  - `type` (domain-prefixed, e.g., `chat:sendMessage`, `feed:addReaction`)
- **Required**: `OfflineQueue` auto-flushes on `ConnectivityService.onChange(isOnline => true)`
- **Required**: Conflict resolution uses `CONFLICT_STRATEGY` enum (`SERVER_TIMESTAMP` | `CLIENT_OVERRIDE` | `LAST_WRITE`)
- **Required**: Presenter receives immediate optimistic update; Repository handles retry transparently
- **Required**: Non-retryable 4xx mutations (VALIDATION_FAILED, UNAUTHORIZED) routed to Dead-Letter Queue (DLQ) in IndexedDB store `dead-letter:{domainName}`
- **Required**: DLQ entries trigger system notification via `EVENT.system.DLQ_ENTRY_ADDED` with full error context

### Forbidden Patterns

- **Forbidden**: Presenters checking `isOnline` or implementing retry logic — Repository handles transparently
- **Forbidden**: Domain Services calling `fetch`/`network` directly for mutations — must delegate to Repository
- **Forbidden**: Repositories exposing raw `OfflineQueue` to Presenters — internal implementation detail
- **Forbidden**: Mutations without `idempotentKey` — required for deduplication and conflict resolution

### Persistence Service Contract

- **Required**: `PersistenceService` provides IndexedDB abstraction: `init()`, `put()`, `getAll()`, `delete()`, `clear()`
- **Required**: Each domain's outbox uses isolated store: `outbox:{domainName}`
- **Required**: `OfflineQueue` sorts mutations by `clientTimestamp` before replay

---

## Rule 9: Service Consumption & Dependency Injection Pipeline

To maintain complete decoupling, `L2` Services are registered centrally and injected into `L3` Presenters via Dependency Injection (`ServiceRegistry` IoC container).

```text
L5 Bootstrap -> L0 ServiceRegistry -> L3c Component Factory -> L3b Presenter
```

### Pipeline Steps

1. **Registration (`L5`):** During `bootstrap.js`, services instantiated once and registered in `ServiceRegistry`.
2. **Factory Wiring (`L3c`):** Component Factories pull required services from `ServiceRegistry.getAll()`.
3. **Presenter Injection (`L3b`):** Factory passes services via `presenter.injectServices(services)` before `presenter.onInit()`.
4. **Presenter Usage:** Access exclusively via `this.services.<serviceName>`. Direct static imports of `L2` Services inside Presenters or Views are strictly forbidden.

### L2–L2 Constructor Injection

Sibling services arrive via constructor parameters with defaults; static cross-service imports and dynamic `await import()` for dependencies are banned; bootstrap wires the graph.

---

## Rule 10: Testing & Mocking Specification

Every `L2` service must provide a standardized mock contract so Presenters and Factories can be unit-tested without complex module stubbing.

### Mock Factory Requirements

- `createMock<ServiceName>(overrides = {})`: Returns a mock instance that respects the service contract (same methods, same normalized return types).
- **Default Behavior:** Mock instances return successful empty results (`{ success: true, data: null }`) unless overridden.
- **Error Simulation:** Overrides must allow injecting failure states (`{ success: false, error: ... }`) for error-boundary testing.

### Example Mock Contract

```javascript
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

## Rule 11: Cache & Pagination Discipline (Pattern B)

### Must Do

- Cache key arrays (e.g., `["posts", postId, "comments"]`) and infinite-page mutation algorithms (e.g., pushing to a specific page block) must be strictly isolated as private members inside `src/domains/<domain>/repository/*Repository.js`.
- Domain Services must delegate state persistence to injected Repositories (e.g., `this.#repo.insertComment(data)`).
- **Cross-repo invalidation (Hybrid Approach — Option C):**
  - **Intra-domain (same bounded context):** Use shared key builders exported from the owning Repository (e.g., `postCacheKeys.byUser(userId)` from `PostRepository` for `PostService`/`FeedService` internal use).
  - **Cross-domain (different bounded contexts):** Use EventBus-driven invalidation instead of importing foreign cache keys. The owning domain emits a domain event (e.g., `EVENT.feed.POST_DELETED`), and dependent repositories subscribe via EventBus in their `mount()` lifecycle (e.g., `ReactionRepository` subscribes to `EVENT.feed.POST_DELETED` and calls `invalidateQueries(["posts", postId])` internally).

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

## Rule 12: Domain Facade Pattern (`domains/{domain}/index.js`)

Each vertical slice exposes a formal barrel file (`src/domains/auth/index.js`) as its **public API**. Outer layers (including `bootstrap.js`) must import from the facade, never deep internal paths.

* **Must Do:** `import { authService } from '@/domains/auth'` or `@auth-domain` — facade re-exports `authService`, `AuthService` class, and `registerAuthServices(registry)`.
* **Forbidden:** `import { authService } from '@/domains/auth/services/AuthService.js'` outside the domain. Internal `services/` layout may change without affecting consumers.

## Rule 13: Pluggable Adapter Registration (`register<Domain>Services`)

Domain facades export a `registerAuthServices(registry)` helper that registers all domain services at once.

* **Must Do:** `export function registerAuthServices(registry){ registry.register('auth', authService); registry.register('loginForm', loginFormService); }` — one call per domain.
* **Forbidden:** Manually `new AuthService()` for every service in `bootstrap.js`. `bootstrap.js` must be a declarative **assembly board**: `registerAuthServices(ServiceRegistry)`, `registerChatServices`, `registerFeedServices`, etc.

## Rule 14: Co-Located Domain State (`domains/{domain}/stores/`)

L1 state is no longer a monolithic `src/modules/store/stores.js` — each domain owns an isolated slice co-located with its services/components.

* **Must Do:** `src/domains/auth/stores/useAuthStore.js`, `src/domains/chat/stores/chatStore.js` — each domain's `stores/` holds only its `useXStore` definitions, using `src/core` primitives (`createStore`, `signal`).
* **Forbidden:** Centralizing all domain schemas in a single `stores.js` or importing `useAuthStore` from `src/domains/chat/stores/…` — cross-domain state reads must use selectors or `EventBus`, never direct cross-domain store imports.

## Rule 15: Back-Referenced Cross-Domain Regex Guardrail

`.dependency-cruiser.js` uses regex back-references to automatically forbid cross-domain static imports without maintaining a manual matrix.

* **Must Do:** `forbidden: [{ name:'no-cross-domain-imports', from:{path:'^src/domains/([^/]+)/'}, to:{path:'^src/domains/([^/]+)/', pathNot:'^src/domains/$1/'} }]` — `$1` is the captured domain of the `from` file.
* **Forbidden:** Any file under `src/domains/auth/` that statically `import … from '@/domains/chat/…'` or `from '@/domains/feed/…'` — fails the graph check. `src/core` and `src/modules` are globally excluded, so they remain portable.

---

## Rule 16: Domain Facade Event Dictionaries (Typed Events)

Each domain facade MUST export its own frozen event contract for domain-owned payload validation.

### Required Domain Facade Exports

```javascript
// src/domains/chat/index.js — MUST export
export const CHAT_EVENTS = Object.freeze({
  MESSAGE: 'chat:message',
  MESSAGE_SEEN: 'chat:message:seen',
  UNREAD_COUNT_CHANGED: 'chat:unread-count-changed',
  // ...
});

/** @typedef {Object} ChatMessagePayload
 *  @property {string} messageId
 *  @property {string} chatId
 *  @property {string} senderId
 *  @property {string} content
 *  @property {number} timestamp
 *  @property {boolean} isOptimistic
 */

export const CHAT_EVENT_PAYLOADS = Object.freeze({
  [CHAT_EVENTS.MESSAGE]: /** @type {ChatMessagePayload} */ ({}),
  // ...
});

// Domain-scoped typed helpers
export function emitChat(eventName, payload) { emitTyped(eventName, payload); }
export function onChat(eventName, handler) { return onTyped(eventName, handler); }
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Event Dictionary Export** | Each domain facade MUST export `DOMAIN_EVENTS` and `DOMAIN_EVENT_PAYLOADS` |
| **Payload Typedefs** | All event payloads MUST have JSDoc `@typedef` in the facade |
| **Domain Helpers** | Facade MUST export `emitDomain()` and `onDomain()` helpers |
| **Cross-Domain Usage** | Consumers MUST import from `@/domains/{domain}` facade, not central `DomainEvents.js` |
| **Architecture Test** | CI verifies all domain facades export event dictionaries |

---

## Rule 17: AbortSignal Integration for L2 Services

L2 Services MUST implement `AbortSignal` support for automatic cancellation of in-flight operations during domain unmount.

### Required Service Contract

```javascript
// L2 Service base pattern
export class ChatService {
  constructor() {
    this.abortController = new AbortController();
    this.signal = this.abortController.signal;
  }

  // All async operations MUST accept signal
  async sendMessage(message, options = {}) {
    const signal = options.signal || this.signal;
    const response = await NetworkService.post('/chat/messages', message, { signal });
    return response;
  }

  // Abort all in-flight operations
  abort() {
    this.abortController.abort();
    this.abortController = new AbortController();
    this.signal = this.abortController.signal;
  }

  destroy() {
    this.abort();
  }
}
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Service AbortSignal** | Every L2 Service MUST have `abortController` and `signal` properties |
| **Async Operations** | All async methods MUST accept `{ signal }` option and pass to fetch/websocket |
| **abort() Method** | Every L2 Service MUST implement `abort()` to cancel in-flight operations |
| **Domain Unmount** | Domain `unmount()` MUST call `service.abort()` for all domain services |
| **destroy() Contract** | `destroy()` MUST call `abort()` for cleanup |

---

## Rule 10: Testing & Mocking Specification

Every `L2` service must provide a standardized mock contract so Presenters and Factories can be unit-tested without complex module stubbing.

### Mock Factory Requirements

- `createMock<ServiceName>(overrides = {})`: Returns a mock instance that respects the service contract (same methods, same normalized return types).
- **Default Behavior:** Mock instances return successful empty results (`{ success: true, data: null }`) unless overridden.
- **Error Simulation:** Overrides must allow injecting failure states (`{ success: false, error: ... }`) for error-boundary testing.

### Example Mock Contract

```javascript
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
- [ ] All EventBus emit/on use `EVENT.*` constants from `DomainEvents.js`; no raw strings (`Rule 8a`).
- [ ] Domain facade exports default `DomainModule` with `init`, `mount`, `unmount`, `reset` (`Rule 8b`).
- [ ] Domain services defer socket connections/timers to `mount()` — not in `register<Domain>Services()` (`Rule 8b`).
- [ ] Repositories implement outbox pattern: check `isOnline()`, enqueue with `idempotentKey`, auto-flush on reconnect (`Rule 8c`).
- [ ] Presenters contain zero offline/retry logic — Repository handles transparently (`Rule 8c`).
- [ ] Mutations include `clientTimestamp` for conflict resolution via `CONFLICT_STRATEGY` (`Rule 8c`).
- [ ] Non-retryable 4xx mutations routed to DLQ (`dead-letter:{domain}`); `EVENT.system.DLQ_ENTRY_ADDED` emitted (`Rule 8c`).
- [ ] Each domain facade exports `DOMAIN_EVENTS` and `DOMAIN_EVENT_PAYLOADS` (`Rule 16`).
- [ ] Domain facade exports `emitDomain()` and `onDomain()` helpers (`Rule 16`).
- [ ] Every L2 Service implements `abortController`, `signal`, and `abort()` method (`Rule 17`).
- [ ] All L2 async methods accept `{ signal }` option and pass to fetch/websocket (`Rule 17`).
- [ ] Domain `unmount()` calls `service.abort()` for all domain services (`Rule 17`).
- [ ] Service `destroy()` calls `abort()` for cleanup (`Rule 17`).

---

## Related Documentation

- [`docs/architecture/service-layer-architecture.md`](./../architecture/service-layer-architecture.md) — Canonical specification with full taxonomy, data flow matrix, and DI pipeline.
- [`docs/architecture/layered-architecture.md`](./../architecture/layered-architecture.md) — Layer reference (`L0`–`L5`) and dependency direction rules.
- [`docs/rules/layered-architecture-rules.md`](./layered-architecture-rules.md) — Enforceable rules for all architecture layers.
- [`docs/rules/component-architecture-rules.md`](./component-architecture-rules.md) — L3 MVP component rules.
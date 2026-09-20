# Layered Project Architecture

This document describes the target layering, per-layer responsibilities,
and allowed communication / dependency directions.

See `docs/patterns/` for formal documentation of each pattern referenced below.

## Pattern Index

The following 16 patterns are documented in `docs/patterns/` and enforced across the architecture layers:

| # | Pattern | File | Key Concepts |
|---|---------|------|-------------|
| 1 | **Single Responsibility Principle** | `docs/patterns/core/single-responsibility.md` | View = DOM only; Presenter = business logic only |
| 2 | **Open/Closed Principle** | `docs/patterns/core/open-closed-principle.md` | Extension via subclassing/hooks without modifying base |
| 3 | **Liskov Substitution Principle** | `docs/patterns/ui/liskov-substitution.md` | Behavioral subtyping contracts for `render()`, `destroy()`, `setState()` |
| 4 | **Dependency Injection / IoC** | `docs/patterns/core/dependency-injection.md` | `ServiceRegistry` as IoC container, `injectServices()`, mocking |
| 5 | **Explicit Lifecycle** | `docs/patterns/ui/explicit-lifecycle.md` | `instantiate → render → bindEvents → destroy` pipeline |
| 6 | **Observer / Pub-Sub** | `docs/patterns/data/observer-pub-sub.md` | EventBus signals, `deriveFromStore()`, unidirectional flow |
| 7 | **Flyweight / Delegation** | `docs/patterns/ui/flyweight-delegation.md` | `this.delegate()`, 1 listener for N children |
| 8 | **Module Facade & Adapter** | `docs/patterns/core/module-facade-adapter.md` | Single facade exports, `validateAsync`, `createMock` |
| 9 | **Component Composition** | `docs/patterns/core/component-composition.md` | Parent-Child factory injection, `mountChildren`, `renderItem` |
| 10 | **State Derivation & Reconciliation** | `docs/patterns/data/state-derivation-reconciliation.md` | L1 store-driven state, `OfflineQueue`, deterministic conflict resolution |
| 11 | **Error Boundaries** | `docs/patterns/ui/error-boundaries.md` | Three-tier error boundaries (Factory/Presenter/Router) |
| 12 | **Router Coordinator** | `docs/patterns/ui/router-coordinator-pattern.md` | Navigation intents, route guards, domain lifecycle |
| 13 | **Repositories (Pattern B)** | `docs/patterns/data/repositories.md` | Outbox pattern, conflict resolution, DLQ, cross-repo invalidation |
| 14 | **Service Worker Caching** | `docs/patterns/infrastructure/service-worker-caching.md` | SW strategies, background sync, push notifications |
| 15 | **Dynamic Import Registry** | `docs/patterns/infrastructure/dynamic-import-registry.md` | Route-based code splitting, preloading, bundle budgets |
| 16 | **Telemetry Logger Facade** | `docs/patterns/infrastructure/telemetry-logger-facade.md` | Structured logging, crash reporting, vendor abstraction |
| 17 | **Domain Facade** | `docs/architecture/service-layer-architecture.md#14` | `domains/{domain}/index.js` barrel, public API |
| 18 | **Pluggable Adapter Registration** | `docs/architecture/service-layer-architecture.md#15` | `register<Domain>Services(registry)` assembly board |
| 19 | **Cross-Repository Shared Key Builders** | `docs/architecture/service-layer-architecture.md#16` | `postCacheKeys.byUser()` cross-repo invalidation |
| 20 | **Co-Located Domain State** | `docs/architecture/layered-architecture.md#co-located` | `domains/{domain}/stores/` isolated L1 |
| 21 | **Back-Referenced Cross-Domain Guardrail** | `.dependency-cruiser.js:31` | `no-cross-domain-imports` with `$1` |
| 21 | **Domain Event Catalog** | `docs/architecture/layered-architecture.md#domain-event-catalog` | Frozen event names, payload shape contracts, typed EventBus |
| 22 | **Domain Module Lifecycle** | `docs/architecture/modules-architecture.md#domain-module-lifecycle` | `init`, `mount`, `unmount`, `reset` contract for domain facades |
| 23 | **Lazy Domain Bootstrapping** | `docs/architecture/layered-architecture.md#lazy-domain-bootstrapping` | Route-driven domain initialization, PWA FCP optimization |
| 24 | **Pattern B Offline Outbox** | `docs/architecture/service-layer-architecture.md#pattern-b-offline-outbox` | IndexedDB mutation queue, auto-flush on reconnect |

---

## Layer overview (bottom = least dependent)

```text
L5  App Composition (App.js, bootstrap.js, Router, pages)
         | calls only Factories, registers Services
         v
L4  Platform / PWA + Realtime Infra (sw.js, manifest, Background Sync)
         | exposes registration / sync APIs to Services
         v
L3  MVP Components (View [dumb] + Presenter [brain] + Factory [wiring])
         | View <-> Presenter via narrow interface; Presenter -> Services/Stores
         v
L2  Services (StompService singleton, hook/*Service, pwaService, OfflineQueue, errorService)
         | pure logic + I/O, no DOM
         v
L1  Global State / Data Access (zustand stores, src/services/data/*, src/api/*, constants)
         | stores + fetchers, no DOM, no View imports
         v
L0  Core Foundations (BaseView, BasePresenter, ViewPresenterFactory, ServiceRegistry,
                       EventBus, delegation, dom, queryCache, createStore, Signal)
         | zero app dependencies, pure JS + scoped DOM utils
```

Cross-cutting: **Module Facades** (`src/modules/`) — 13 infrastructure + cross-cutting modules
with stable facade interfaces, DI registration, and test mocks. Replace scattered primitives
in L0/L1/L2 with unified, swappable abstractions.

### Module Categorization & Consumption Rules

Modules are categorized into three distinct tiers governing which layers may import them directly versus through L2 encapsulation[cite: 13]:

| Tier | Category | Modules | Allowed Consumers | Access Pattern |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1** | **Pure Utilities** | `utils/*` (string, date, type, data, storage, etc.) | L1, L2, **L3**, L4, L5 | **Direct Import** (no L2 wrapper required) |
| **Tier 2** | **Infrastructure & Transport** | `websocket`, `network`, `pwa`, `persistence`, `cache` | **L2 Services Only** | **Encapsulated by L2** (Injected into L3 via DI) |
| **Tier 3** | **Cross-Cutting Facades** | `router`, `validation`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error` | L2 Services, **L3 Components** | **Context-Dependent** (UI flow = L3; Domain rules = L2) |

Testing / lint (`test/`, `npm run lint`, `NODE_OPTIONS=--experimental-vm-modules jest`).
Baseline: 111 suites / 1188 tests green; keep green after each phase.

## L0 — Core Foundations (`src/core/`)

Files: `BaseView.js`, `BasePresenter.js`, `ViewPresenterFactory.js`,
`ServiceRegistry.js`, `EventBus.js`, `delegation.js`, `dom.js`,
`queryCache.js`, `createStore.js`, `Signal.js`, `AbortManager.js`,
`escapeHtml.js`, `mergeDeep.js`, `Router.js` (routing primitive only).

Responsibilities:

- `BaseView`: strict lifecycle `instantiate -> render -> bindEvents -> destroy` (**Explicit Lifecycle** pattern).
  Provides `template()`, `render()`, `mountChildren()`, `bindEvents()`,
  `setProps(partial)` + `patchProps(prev,next)` no-op hook,
  `delegate(actionMap)`, `autoDispose(fn)`, `destroy()`,
  scoped `$()` / `$$()`. Subclasses must honor the **Liskov Substitution Principle**: overriding `render()`, `destroy()`, `mountChildren()`, `bindEvents()`, or `setState()` must preserve base preconditions and postconditions — see `docs/patterns/liskov-substitution.md`.
- `BasePresenter`: pure JS, no DOM. Owns `state`, `services`,
  `injectServices()`, `setState()` + `onStateChange()`,
  `autoDispose()`, `destroy()`. Subclasses must call `super.destroy()` and `super.setState()` — see **LSP** in `docs/patterns/liskov-substitution.md`.
- `ViewPresenterFactory.createViewPresenterFactory(View, Presenter, services)`:
  only place that constructs View+Presenter pairs and wires `mount/destroy`.
- `ServiceRegistry`: `register(name, svc)`, `get(name)`, `getAll()`. Acts as the **IoC container** (**Dependency Injection / IoC** pattern — `docs/patterns/dependency-injection.md`).
- `EventBus`: centralized pub/sub (**Observer / Pub-Sub** pattern — `docs/patterns/observer-pub-sub.md`). Presenters derive domain state from L1 via `deriveFromStore()` rather than local caches.
- `delegation.js`: `createDelegationTracker(element, actionMap)` — implements the **Flyweight / Delegation** pattern (**`docs/patterns/flyweight-delegation.md`**).
- `queryCache.js`, `createStore.js`, `Signal.js`: cache/store primitives.

Depends on: nothing in the app.

Used by: all upper layers.

Forbidden: importing `src/services/*`, `src/components/*/`, `src/api/*`,
`src/pages/*`; any `document.querySelector` (use `this.$`).

---
 
## Module Facades (`src/modules/`) — Cross-Cutting Layer

Governed by the **Module Facade & Adapter** pattern (**`docs/patterns/module-facade-adapter.md`**). Every module exports a single facade object, a registration function, a `createMock` factory, and JSDoc types. Validation module supports the **Adapter Pattern** for Zod-ready swapping via `registerSchemaAdapter` and `validateAsync`. Store module provides **primitive-only** abstractions (`createStore`, `signal`, `computed`, `persist`); domain schemas live in L1.
 
### Module Categories
 
| Category | Modules | Purpose |
|----------|---------|---------|
| **Infrastructure** | `network`, `websocket`, `cache`, `store` | HTTP, real-time, caching, state primitives |
| **Cross-Cutting** | `validation`, `error`, `auth`, `logging`, `connectivity`, `persistence`, `config`, `notification` | App-wide concerns with swappable implementations |
| **Platform** | `pwa`, `router` | PWA/offline, navigation |
| **Utilities** | `utils/` (date, string, storage, type, data, enum, assertion, notification, random) | Pure helper functions, no side effects |
 
### The WebSocket Boundary (Critical)
 
The **websocket module** (`WebSocketService`) sits in the **Infrastructure** category and must remain **strictly domain-agnostic**. It provides only raw transport primitives:
 
| Primitive | Purpose |
|-----------|---------|
| `connect()` / `disconnect()` | Raw WebSocket/STOMP connection lifecycle |
| `subscribe(topic, callback)` | Generic STOMP subscription, returns unsubscribe function |
| `send(destination, message)` | Raw STOMP frame send |
| `onConnectionChange(cb)` | Connection state notifications (connected/disconnected/reconnecting) |
| `offlineQueue.enqueue(mutation)` | Generic offline mutation queuing |
 
**Forbidden in the websocket module:**
- Domain-specific STOMP destination constants (e.g., `SUB_CHAT_EVENT`, `SUB_NOTIFICATIONS`)
- Domain event schemas (`ChatEventSchema`, `NotificationEventSchema`)
- Application event emissions (`EVENT.CHAT_MESSAGE`, `EVENT.NOTIFICATION_RECEIVED`)
- Business logic for message routing, seen-state handling, etc.
 
**L2 `StompService` (in `src/services/socket/StompService.js`)** owns the domain layer:
- Singleton with lazy init, exponential backoff, heartbeat handling
- Knows domain-specific STOMP destinations (`STOMP_DESTINATIONS.SUB_CHAT_EVENT`, etc.)
- Parses domain event schemas (`ChatEventSchema`, `NotificationEventSchema`)
- Emits domain events (`EVENT.CHAT_MESSAGE`, `EVENT.NOTIFICATION_RECEIVED`)
- Handles application-specific logic: seen-state, message deduplication, optimistic UI updates
 
**Rule**: The websocket module knows **nothing** about `/topic/feed`, `/user/queue/chat`, `ChatEventSchema`, or `EVENT.CHAT_MESSAGE`. The L2 `StompService` is the **sole domain manager** that consumes the websocket module's primitives to implement application-specific logic.
 
---
 
## Module Facade Contract (Enforced)

Every module **MUST** provide:

```javascript
// 1. Main facade (stable API)
export const ModuleNameService = { ... };

// 2. Registration function
export function registerModuleNameService(registry) { ... }

// 3. Mock factory
export function createMockModuleNameService(overrides = {}) { ... }

// 4. Types in types.js (JSDoc typedefs)
```

- **Adapter Pattern**: Validation module ready for Zod swap via schema adapters

### Design Principles

- **Facade Pattern**: One export per module (`ModuleNameService`)
- **Dependency Inversion**: Consumers depend on facade, not implementation
- **Swappable**: Implementation hidden; can swap `fetch` → `axios` → `ky` without consumer changes
- **Testable**: `createMockModuleNameService()` in every module
- **JSDoc Types**: IDE support without TypeScript
- **Zero Legacy**: Delete old code after migration, no shims
- **Adapter Pattern**: Validation module ready for Zod swap via schema adapters

### Module Implementations

| Module | Facade | Key Features | Source Migration |
|--------|--------|--------------|------------------|
| `utils/date` | `DateUtils` | format, parse, relative time | `src/utils/dateUtils.js` |
| `utils/string` | `StringUtils` | truncate, slugify, escape | `src/utils/stringUtils.js` |
| `utils/storage` | `StorageUtils` | local/sessionStorage JSON wrappers | `src/utils/storageUtils.js` |
| `utils/type` | `TypeUtils` | guards, coercion, shapes | `src/utils/typeUtils.js` |
| `utils/data` | `DataUtils` | transform, compare, merge | `src/utils/dataUtils.js` + `src/core/mergeDeep.js` |
| `utils/enum` | `EnumUtils` | values, flags | `src/utils/enumUtils.js` |
| `utils/assertion` | `AssertionUtils` | assert, invariant, unreachable | `src/utils/assertions.js` |
| `utils/notification` | `NotificationUtils` | format, group | `src/utils/notificationUtils.js` |
| `utils/random` | `RandomUtils` | pfp, id generation | `src/utils/randomPfp.js` |
| `network` | `NetworkService` | get/post/put/patch/delete, interceptors, auth token | `src/api/client.js` + `src/utils/fetchUtils.js` + `src/api/errors.js` |
| `websocket` | `WebSocketService` | connect/disconnect/subscribe/send, STOMP, offline queue | `src/services/socket/` |
| `cache` | `CacheService` | get/set/invalidate/clear/subscribe | `src/core/queryCache.js` |
| `store` | `StoreService` | createStore, signal, computed, persist | `src/services/store/zustand.js` + `src/core/Signal.js` + `src/core/createStore.js` |
| `validation` | `ValidationService` | validate*, registerValidator, schemas, adapter pattern | `src/services/validation/` + `src/utils/validations.js` + `src/api/schemas/` |
| `pwa` | `OfflineService` | register, requestSync, onOnline, isOnline | `src/services/pwaService.js` |
| `router` | `RouterService` | navigate, goBack, registerRoute, guards | `src/core/Router.js` + `src/services/hook/shared/navigationService.js` |
| `logging` | `LoggerService` | debug/info/warn/error, levels, transports | (new) replaces `console.*` |
| `connectivity` | `ConnectivityService` | isOnline, onChange, check | (new) wraps `navigator.onLine` |
| `persistence` | `PersistenceService` | localStorage/sessionStorage + **IndexedDB (idb)** | (new) |
| `config` | `ConfigService` | env vars, feature flags, defaults | (new) wraps `import.meta.env` |
| `notification` | `NotificationService` | socket + badge services | `src/services/hook/notification/` + `src/services/hook/navbar/notificationService.js` |
206: 
207: ### Async PersistenceService (IndexedDB / idb)
208: 
209: The `persistence` module provides an **asynchronous IndexedDB abstraction** via the `idb` library (v8+). This replaces the previous synchronous `localStorage`/`sessionStorage` implementation to support the offline outbox pattern and large data caching.
209: 
210: ### Persistence Service Contract (IndexedDB)
210: 
211: ```javascript
211: // src/modules/persistence/index.js
212: export const PersistenceService = {
213:   /**
214:    * Initialize IndexedDB database
214:    * @param {string} dbName
215:    * @param {Object} stores - { storeName: { keyPath, indexes } }
216:    */
217:   async init(dbName, stores) { /* ... */ },
218: 
219:   /**
217:    * Put item in object store
218:    * @param {string} storeName
219:    * @param {Object} item
220:    */
220:   async put(storeName, item) { /* ... */ },
222: 
223:   /**
223:    * Get all items from store
224:    * @param {string} storeName
224:    */
224:   async getAll(storeName) { /* ... */ },
226: 
227:   /**
228:    * Get all items by index
229:    * @param {string} storeName
230:    * @param {string} indexName
231:    * @param {any} value
232:    */
232:   async getAllByIndex(storeName, indexName, value) { /* ... */ },
233: 
234:   /**
235:    * Delete item by key
236:    * @param {string} storeName
236:    * @param {IDBValidKey} key
237:    */
238:   async delete(storeName, key) { /* ... */ },
239: 
240:   /**
241:    * Clear entire store
241:    * @param {string} storeName
242:    */
242:   async clear(storeName) { /* ... */ },
243: 
244:   // Legacy localStorage methods (for backward compatibility)
245:   get(key) { /* ... */ },
246:   set(key, value) { /* ... */ },
247:   remove(key) { /* ... */ },
248:   clear() { /* ... */ },
250:   getSession(key) { /* ... */ },
251:   setSession(key, value) { /* ... */ },
252:   removeSession(key) { /* ... */ },
253:   clearSession() { /* ... */ },
254: };
254: ```
254: 
255: ### Key Characteristics
255: 
256: - **Async/await API**: All IndexedDB operations return promises
257: - **Schema versioning**: Uses `idb` v8+ with proper upgrade handling
240: - **Store isolation**: Each domain gets isolated store (e.g., `outbox:chat`, `outbox:feed`)
257: - **Index support**: Compound indexes for `idempotentKey`, `clientTimestamp` queries
258: - **Legacy compatibility**: Synchronous `localStorage`/`sessionStorage` methods preserved for backward compatibility
259: 
260: ### Forbidden
260: - ❌ Synchronous `localStorage` for outbox mutations — must use async IndexedDB
261: - ❌ Direct `indexedDB` calls — must go through `PersistenceService` facade
261: - ❌ Raw `indexedDB` in repositories — must use `PersistenceService` facade
262: 
262: ---
263: 
263: ## Data Flow & Synchronization Patterns
264: 
264: The system implements a **unified state management approach** where:
268: 
268: 1. **`createStore` (L1 Stores)** is the **single source of truth** for all domain data
269: 2. **Repositories** act as the **single write path** for both cache and mutations
269: 3. **EventBus** enables **loose cross-domain coupling** without direct imports
270: 4. **OfflineQueue** provides **transparent offline support** with deterministic replay
270: 5. **Presenters** derive state **unidirectionally** from L1 stores via `deriveFromStore()`
270: 
270: ### Data Flow Summary Table
271: 
271: | Operation | Online Path | Offline Path | Cache Update | UI Update |
271: |-----------|-------------|--------------|--------------|-----------|
272: | **Load Chats** | `NetworkService.get()` → `repo.setChats()` → `store.setChats()` | N/A (requires online) | `setQueryData(['chats'], data)` → `store.setChats()` | `store.subscribe` → `Presenter.setState` → `view.setChats()` |
| **Load Messages** | `NetworkService.get()` → `repo.setMessages()` → `store.setMessages()` | N/A | `setQueryData(['chats', id, 'messages'], data)` | Same as above |
| **Receive Message** | WebSocket → `StompService` → `repo.insertMessage()` → `repo.setMessages()` | N/A (real-time only online) | `setQueryData` with `pushToPageContent` | Reactive via `store.subscribe()` |
| **Send Message** | `NetworkService.post()` → `repo.insertMessage()` | `outbox.enqueue()` + optimistic `insertMessage()` | Optimistic: `insertMessage()`; Confirmed: replace temp ID | Optimistic: immediate; Confirmed: replace temp ID |
| **Delete Message** | `NetworkService.delete()` → `repo.deleteMessage()` | `outbox.enqueue()` + optimistic `deleteMessage()` | `deleteMessage()` removes from cache | Reactive via store subscription |
| **Edit Message** | `NetworkService.patch()` → `repo.updateMessageText()` | `outbox.enqueue()` + optimistic `updateMessageText()` | `updateMessageText()` updates cache | Reactive via store subscription |
278: 
278: ### Key Synchronization Principles
279: 
279: 1. **Single Source of Truth**: L1 Stores (`createStore`) are the single source of truth for all domain data
280: 2. **Repositories** act as the **single write path** for both cache and mutations
281: 3. **Optimistic Updates First**: UI updates immediately, server sync happens async
282: 4. **OfflineQueue** provides **transparent offline support** with deterministic replay
283: 5. **EventBus** enables **loose cross-domain coupling** without direct imports
284: 6. **Presenters** derive state **unidirectionally** from L1 stores via `deriveFromStore()`
285: 
285: ---
286: 
286: ## L1 — Global State / Data Access

Files: `src/modules/store/stores.js`, `src/modules/store/selectors.js`,
`src/api/*`, `src/constants/*`.

Responsibilities:

- Own shared client state (auth, chat, feed snapshots) and fetch/transform helpers.
- No DOM access, no View imports, no STOMP lifecycle.
- Expose subscribe/get/mutate APIs consumed by L2 and L3-Presenter only.
- Provide selectors (`getSignedUser`, `getSignedUserElseThrow`) for signed-in user access.

Depends on: L0 only (`createStore`, `queryCache`, `Signal`).

Used by: L2 Services, L3 Presenters.

Forbidden: importing Views, Presenters, Factories, Router pages; direct DOM work.

## L2 — Services

Files: `src/domains/chat/services/StompService.js` (singleton),
`src/domains/chat/services/OfflineQueue.js` (if present),
`src/domains/<domain>/services/*Service.js` (e.g. `feed/FeedService.js`,
`feed/PostService.js`, `feed/ReactionService.js`, `chat/ChatService.js`, `auth/AuthService.js`),
`src/domains/<domain>/repository/*Repository.js` (Pattern B),
`src/workers/payloadParserService.js`, `src/modules/error/*`.

Responsibilities:

- `StompService`: sole WebSocket owner. Singleton with lazy init,
  reconnect with exponential backoff, heartbeat handling,
  central `subscribe(topic, cb)` / `unsubscribe` / `send()`.
  Components never open sockets directly.
- Hook services: API calls, payload transform, validation, optimistic-update helpers.
- `OfflineQueue`: IndexedDB-backed mutation queue + `enqueueAndSync()`;
  calls `pwaService.requestBackgroundSync()`.
- `pwaService`: SW registration, `registerBackgroundSync()`,
  `requestBackgroundSync()`, push handling glue.
- No DOM access.

Depends on: L0 + L1.

Used by: L3 Presenters (via DI only), L5 bootstrap registration.

Communication:

- Upward to Presenter: return values / promises, subscription callbacks,
  EventBus emits.
- Downward to L1: store reads/writes, `api/*` calls.
- Forbidden: importing Views/Presenters/Factories; calling
  `view.*` methods; touching `this.element`.

DI rule: Services are registered once in `src/bootstrap.js`
(`ServiceRegistry.register(...)`) and injected into Presenters by
Factories. Views never import Services directly.

> **Authoritative Specification:** See `docs/architecture/service-layer-architecture.md` for the full L2 service contract, taxonomy, and DI pipeline.

### Repository Pattern (Pattern B) — Enforced

- **Repositories** (`src/domains/<domain>/repository/`) exclusively encapsulate Tier 2 Cache/Persistence (`cache`, `persistence`). They own cache key definitions and infinite-page transformations.
- **Domain Services** (`src/services/<domain>/`) exclusively encapsulate Tier 2 Transport (`network`, `websocket`). They delegate persistence to injected Repositories.
- **Direct `invalidateQueries` / `getQueryData` / `setQueryData` calls in Domain Services are forbidden** — must delegate via Repository.
- Shared cache key builders (e.g., `postCacheKeys`) exported from `PostRepository` for cross-repo invalidation.

---

## Vertical Domain Slices (DDD Bounded Contexts) — Hybrid Clean Architecture

The codebase blends strict horizontal layering (L0–L5) with **Domain-Driven Design** vertical slices (`src/domains/*`) to make `src/core` + `src/modules` portable.

```
src/
├── core/          # L0 agnostic engine (reusable) — BaseView, ServiceRegistry, EventBus
├── modules/       # Tier 2 pure infra — network, websocket, cache, store
├── domains/       # Vertical slices — auth, chat, feed, notification, profile, search, shared, navigation
│   ├── auth/services + components + stores + index.js (facade)
│   ├── chat/services + repository + components + stores
│   └── feed/services + repository + components + stores
├── pages/         # L5
└── bootstrap.js   # L5 assembly board
```

## Domain Facade Pattern (`domains/{domain}/index.js`)

Each slice exposes a barrel `src/domains/auth/index.js` as its **public API** (`registerAuthServices`, `authService`, `useAuthStore`). Outer layers must `import from '@/domains/auth'` (`@auth-domain`), never `from '@/domains/auth/services/AuthService.js'`.

## Pluggable Adapter Registration

`bootstrap.js` is an assembly board: `registerAuthServices(ServiceRegistry)`, `registerChatServices`, `registerFeedServices` … — one call per domain, not manual `new AuthService()` per service. Domain facades own their internal service list.

## Co-Located Domain State (`domains/{domain}/stores/`)

L1 is co-located, not monolithic: `src/domains/auth/stores/useAuthStore.js` owns `auth` state, `src/domains/chat/stores/*` owns chat. Stores use `src/core` primitives (`createStore`) and remain Tier 1 pure. Cross-domain reads via selectors/`EventBus`, never `import {useAuthStore} from '@/domains/chat/stores/…'`.

## Domain Event Catalog (`core/events/DomainEvents.js`)

### Purpose

Because static cross-domain imports are strictly forbidden by the back-referenced guardrail (`.dependency-cruiser.js:31`), domains rely on the L0 `EventBus` for cross-boundary signaling. A centralized **Domain Event Catalog** prevents magic string typos from silently breaking asynchronous cross-domain flows.

### Structure

```javascript
// src/core/events/DomainEvents.js

// Frozen event name constants — single source of truth
export const EVENT = Object.freeze({
  // Auth domain
  USER_SIGNED_IN: 'auth:user:signed-in',
  USER_SIGNED_OUT: 'auth:user:signed-out',
  SESSION_REFRESHED: 'auth:session:refreshed',
  SESSION_EXPIRED: 'auth:session:expired',

  // Chat domain
  CHAT_MESSAGE: 'chat:message',
  CHAT_MESSAGE_SEEN: 'chat:message:seen',
  CHAT_UNREAD_COUNT_CHANGED: 'chat:unread-count-changed',
  CHAT_TYPING_START: 'chat:typing:start',
  CHAT_TYPING_STOP: 'chat:typing:stop',
  CHAT_PRESENCE_CHANGED: 'chat:presence:changed',

  // Feed domain
  POST_CREATED: 'feed:post:created',
  POST_UPDATED: 'feed:post:updated',
  POST_DELETED: 'feed:post:deleted',
  POST_LIKED: 'feed:post:liked',
  POST_REPOSTED: 'feed:post:reposted',

  // Notification domain
  NOTIFICATION_RECEIVED: 'notification:received',
  NOTIFICATION_READ: 'notification:read',
  NOTIFICATION_CLEARED: 'notification:cleared',

  // System / App-wide
  APP_OFFLINE: 'app:offline',
  APP_ONLINE: 'app:online',
  WS_RECONNECTING: 'ws:reconnecting',
  WS_CONNECTED: 'ws:connected',
  WS_DISCONNECTED: 'ws:disconnected',
});

// Payload shape contracts (JSDoc typedefs for IDE support)
/**
 * @typedef {Object} AuthUserSignedInPayload
 * @property {string} userId
 * @property {string} email
 * @property {Object} permissions
 */

/**
 * @typedef {Object} ChatMessagePayload
 * @property {string} messageId
 * @property {string} chatId
 * @property {string} senderId
 * @property {string} content
 * @property {number} timestamp
 * @property {boolean} isOptimistic
 */

/**
 * @typedef {Object} ChatUnreadCountChangedPayload
 * @property {string} chatId
 * @property {number} count
 */

/**
 * @typedef {Object} FeedPostCreatedPayload
 * @property {string} postId
 * @property {string} authorId
 * @property {boolean} isOptimistic
 */

/**
 * @typedef {Object} NotificationReceivedPayload
 * @property {string} notificationId
 * @property {string} type
 * @property {string} title
 * @property {string} body
 * @property {Object} data
 */

// Payload map for type inference
/** @type {Object.<string, any>} */
export const EVENT_PAYLOADS = Object.freeze({
  [EVENT.USER_SIGNED_IN]: /** @type {AuthUserSignedInPayload} */ ({}),
  [EVENT.USER_SIGNED_OUT]: /** @type {{ userId: string }} */ ({}),
  [EVENT.SESSION_REFRESHED]: /** @type {{ accessToken: string }} */ ({}),
  [EVENT.CHAT_MESSAGE]: /** @type {ChatMessagePayload} */ ({}),
  [EVENT.CHAT_UNREAD_COUNT_CHANGED]: /** @type {ChatUnreadCountChangedPayload} */ ({}),
  [EVENT.POST_CREATED]: /** @type {FeedPostCreatedPayload} */ ({}),
  [EVENT.NOTIFICATION_RECEIVED]: /** @type {NotificationReceivedPayload} */ ({}),
  [EVENT.APP_OFFLINE]: /** @type {{ timestamp: number }} */ ({}),
  [EVENT.APP_ONLINE]: /** @type {{ timestamp: number }} */ ({}),
});

// Typed emit helper (optional but recommended)
/**
 * @template T
 * @param {string} eventName
 * @param {T} payload
 */
export function emitTyped(eventName, payload) {
  EventBus.emit(eventName, payload);
}

// Typed subscribe helper
/**
 * @template T
 * @param {string} eventName
 * @param {(payload: T) => void} handler
 * @returns {() => void} unsubscribe
 */
export function onTyped(eventName, handler) {
  return EventBus.on(eventName, handler);
}
```

### Usage Rules

**Producers (L2 Services):**
```javascript
import { EVENT, emitTyped } from '@/core/events/DomainEvents.js';
// In StompService or domain service
emitTyped(EVENT.CHAT_MESSAGE, { messageId, chatId, senderId, content, timestamp });
```

**Consumers (L3 Presenters):**
```javascript
import { EVENT, onTyped } from '@/core/events/DomainEvents.js';

onInit() {
  this.disposers.push(
    onTyped(EVENT.CHAT_MESSAGE, (payload) => this.handleChatMessage(payload))
  );
}
```

### Enforcement

- **Forbidden**: Raw string literals in `EventBus.emit('chat:message', ...)` or `EventBus.on('chat:message', ...)`
- **Required**: Import from `@/core/events/DomainEvents.js` and use `EVENT.CHAT_MESSAGE` constant
- **CI Check**: ESLint rule `no-restricted-syntax` flags direct EventBus string usage outside `DomainEvents.js`
- **Payload Validation**: Services should validate payloads against `EVENT_PAYLOADS` shape in development (stripped in production)

## Back-Referenced Cross-Domain Regex Guardrail

`.dependency-cruiser.js:31` `no-cross-domain-imports` uses `from:'^src/domains/([^/]+)/' → to:'^src/domains/([^/]+)/', pathNot:'^src/domains/$1/'` — `$1` is the `from` domain. `src/domains/auth` cannot import `src/domains/chat`. `src/core`/`src/modules` excluded, so they stay portable.

---

## L3 — MVP Components (`src/domains/<domain>/components/{component-name}/`)

Split into three sub-roles governed by the **Component Composition & Factory Method** pattern (**`docs/patterns/component-composition.md`**).

### State Management Discipline (L3b)

- **Unidirectional flow:** If a post is liked, the Presenter must immediately dispatch the mutation to L1 Global State. All relevant Presenters should derive their state from L1 — never maintain isolated, divergent copies of domain data. (**State Derivation & Reconciliation** pattern — `docs/patterns/state-derivation-reconciliation.md`)
- **EventBus scope:** Limit the L0 `EventBus` to transient, app-wide signals (e.g., `APP_OFFLINE`, `WS_RECONNECTING`). Do not pass heavy data payloads through the EventBus; this creates invisible dependencies and race conditions that bypass L1 entirely. (**Observer / Pub-Sub** pattern — `docs/patterns/observer-pub-sub.md`)
- **State derivation rule:** Presenters must read domain data from L1 Stores via `deriveFromStore(key, deriveFn, defaultValue)`, tracking sources in `_stateSources` (`'store'`, `'store-fallback'`, `'local'`). Never maintain isolated domain copies.

### LSP Subtyping Contract (All L3 Classes)

All View and Presenter subclasses must honor the **Liskov Substitution Principle** (`docs/patterns/liskov-substitution.md`):

- **`render()`**: Must set `this.element` and return it. Must ensure `mountChildren()` and `bindEvents()` are called (via `super.render()` or manually).
- **`destroy()`**: Must recursively destroy `this.children`, run all `this.disposers`, remove DOM, set `this.element = null`. Must be idempotent. Subclasses may add cleanup before/after `super.destroy()`.
- **`mountChildren()`**: Must push all child instances into `this.children` for recursive teardown.
- **`bindEvents()`**: Must pair every `addEventListener` with `autoDispose(() => removeEventListener(...))`.
- **`setState()`**: Must call `this.onStateChange(prevState, nextState)` after merging state.
- **`onStateChange()`**: Must drive View updates via `this.view.updateXxx()` or `this.view.setXxx()`.

### L3c — Factory (wiring only)

Factories implement the **Factory Method** sub-pattern (**`docs/patterns/component-composition.md`**):

- Sole constructor of View+Presenter pairs.
- Pull services from `ServiceRegistry.getAll()`, call `presenter.injectServices(services)`, call `presenter.onInit(props)`.
- Return `{ mount(container), destroy() }` with
  `presenter.destroy(); view.destroy();` ordering.
- No business logic, no DOM building.
- Depends on: L0 (`ViewPresenterFactory`, `ServiceRegistry`), L3a+L3b classes.
- Used by: L5 Router/pages.

Parent Factories compose Child Factories by injecting them as props via `mountChildren()` — never via direct View instantiation in business logic. Stateless leaf views use `createViewFactory()` for a `{ mount, destroy }` interface. Virtualized lists receive `renderItem` builders that return `{ mount, destroy }` adapters.

## L3b — Presenter Validation & Error Isolation

Governed by the **Error Boundaries** pattern (**`docs/patterns/ui/error-boundaries.md`**), which defines a **three-tier error boundary** strategy:

- **Tier 1 (Factory):** `ViewPresenterFactory` wraps `presenter.onInit()` in `try/catch`; on failure, destroys both Presenter and View and re-throws.
- **Tier 2 (Presenter):** `createPresenterErrorBoundary()` wraps `onInit` with error handling, calls `presenter.view.setError()` or `onFallback()` for inline fallback UI.
- **Tier 3 (Router):** `router.js` wraps component mounting in `try/catch`; on failure, mounts an inline fallback with retry button.

Key utilities: `destroyComponentPair(presenter, view)` for safe teardown, `mountFallbackUI({ container, message, onRetry })` for inline fallback rendering.

- **Dedicated validation service:** Extract complex input validation from Presenters into a dedicated L2 Validation Service. This keeps Presenters purely focused on flow coordination and keeps validation logic easily testable.
- **Orchestrator error boundaries:** Wrap Presenter `onInit` and data parsing in L5 View Orchestrators with `try/catch` to catch localized failures. Destroy the broken component pair and mount a fallback UI without crashing the entire routing layer.
- **State derivation rule:** Presenters must read domain data from L1 Global State via `deriveFromStore()`, never maintain isolated copies that can drift out of sync.

## L4 — Platform / PWA + Realtime Infra

Files: `public/sw.js`, `public/manifest.json`, `public/index.html`
(manifest link, theme-color), `src/services/pwaService.js` glue
(service impl lives in L2; SW script + manifest live here).

Responsibilities:

- SW `install` (cache-first shell: HTML/CSS/JS), `activate` (purge old caches),
  `fetch` (network-first API, cache-first static), `sync` (`sync-queue` flush),
  `push` (notifications), `SKIP_WAITING`.
- Manifest for installability (`start_url`, `display: standalone`, icons).
- Background Sync: app calls `registration.sync.register('sync-queue')`;
  SW `sync` event flushes `OfflineQueue`.

Depends on: browser APIs; build output.

Used by: L2 (`OfflineQueue`, `pwaService`).

Forbidden: importing app Views/Presenters; business logic in SW beyond
cache routing + queue flush trigger.

## L5 — App Composition (`src/App.js`, `src/bootstrap.js`, `src/pages/`, `src/core/Router.js` usage)

Responsibilities:

- `bootstrap.js`: register all L2 services once in `ServiceRegistry`.
- `App.js`: routes map paths to factory functions only
  (e.g. `component: createFeedContainerFactory()`), never to View classes.
- Pages (`pages/feed/FeedPage.js`, `pages/auth/AuthPage.js`):
  call factory `mount()`, on navigation call `instance.destroy()`
  so `destroy()` recurses into `children` + `disposers`.
- `Router.js`: call `currentInstance.destroy()` on route change.

Depends on: L0-L4 (consumes Factories + ServiceRegistry).

Forbidden: direct `new XxxView()`, direct service instantiation in routes,
business logic in pages.

## Lazy Domain Bootstrapping (PWA Performance)

### Purpose

Currently, `bootstrap.js` registers all domain services upfront at initial application boot. For PWA first-contentful-paint (FCP) optimization, we enable **route-driven domain loading**: when a user lands on the feed, only the Auth and Feed domains initialize; the Chat domain initializes on-demand when navigating to `/chat`. This keeps the initial JavaScript payload minimal.

### Architecture

```javascript
// src/bootstrap.js — Lazy Domain Loader

// Domain registration map (loaded on demand)
const domainRegistrations = new Map([
  ['auth', () => import('@/domains/auth').then(m => m.registerAuthServices)],
  ['chat', () => import('@/domains/chat').then(m => m.registerChatServices)],
  ['feed', () => import('@/domains/feed').then(m => m.registerFeedServices)],
  ['notification', () => import('@/domains/notification').then(m => m.registerNotificationServices)],
  ['profile', () => import('@/domains/profile').then(m => m.registerProfileServices)],
  ['search', () => import('@/domains/search').then(m => m.registerSearchServices)],
]);

// Core services always loaded (required for app shell)
const coreRegistrations = [
  { name: 'network', fn: registerNetworkService },
  { name: 'websocket', fn: registerWebSocketService },
  { name: 'cache', fn: registerCacheService },
  { name: 'store', fn: registerStoreService },
  { name: 'validation', fn: registerValidationService },
  { name: 'connectivity', fn: registerConnectivityService },
  { name: 'persistence', fn: registerPersistenceService },
  { name: 'pwa', fn: registerPwaService },
  { name: 'router', fn: registerRouterService },
  { name: 'logging', fn: registerLoggingService },
  { name: 'config', fn: registerConfigService },
];

let initializedDomains = new Set(['core']);

/**
 * Initialize core services (runs once at app start)
 */
export async function initializeCoreServices(registry) {
  for (const { fn } of coreRegistrations) {
    fn(registry);
  }
}

/**
 * Initialize a domain on demand (route-driven)
 * @param {string} domainName - Domain identifier (e.g., 'chat', 'feed')
 * @param {ServiceRegistry} registry
 */
export async function initializeDomain(domainName, registry) {
  if (initializedDomains.has(domainName)) return;
  
  const loader = domainRegistrations.get(domainName);
  if (!loader) {
    console.warn(`[bootstrap] Unknown domain: ${domainName}`);
    return;
  }
  
  try {
    const registerFn = await loader();
    registerFn(registry);
    initializedDomains.add(domainName);
    console.log(`[bootstrap] Domain "${domainName}" initialized`);
  } catch (err) {
    console.error(`[bootstrap] Failed to initialize domain "${domainName}":`, err);
    throw err;
  }
}

/**
 * Initialize multiple domains (for routes that need multiple)
 * @param {string[]} domainNames
 * @param {ServiceRegistry} registry
 */
export async function initializeDomains(domainNames, registry) {
  await Promise.all(domainNames.map(d => initializeDomain(d, registry)));
}

/**
 * Unmount a domain (cleanup on sign-out or route leave)
 * @param {string} domainName
 * @param {ServiceRegistry} registry
 */
export async function unmountDomain(domainName, registry) {
  // Domain facades must export `unmount()` for cleanup
  // This calls domainModule.unmount() which cleans up sockets, timers, caches
  const facade = await import(`@/domains/${domainName}`);
  if (facade.default?.unmount) {
    await facade.default.unmount(registry);
  }
  initializedDomains.delete(domainName);
}

/**
 * Reset all domains (e.g., on sign-out)
 * @param {ServiceRegistry} registry
 */
export async function resetAllDomains(registry) {
  for (const domain of initializedDomains) {
    if (domain !== 'core') {
      await unmountDomain(domain, registry);
    }
  }
}
```

### Route Integration

```javascript
// src/App.js — Route-driven domain loading
import { initializeDomain, initializeDomains, resetAllDomains } from './bootstrap.js';

const routes = [
  {
    path: '/feed',
    domains: ['auth', 'feed'],  // Initialize these domains
    component: createFeedContainerFactory(),
  },
  {
    path: '/chat/:chatId?',
    domains: ['auth', 'chat'],  // Chat loads on-demand
    component: createChatContainerFactory(),
  },
  {
    path: '/profile/:userId?',
    domains: ['auth', 'profile'],
    component: createProfileContainerFactory(),
  },
];

// Router guard for domain initialization
router.beforeEach(async (to, from, next) => {
  const route = routes.find(r => matchRoute(r.path, to.path));
  if (route?.domains) {
    await initializeDomains(route.domains, ServiceRegistry);
  }
  next();
});

// On sign-out: reset all domains
EventBus.on(EVENT.USER_SIGNED_OUT, async () => {
  await resetAllDomains(ServiceRegistry);
});
```

### Domain Module Contract (Required)

Each domain facade (`domains/{domain}/index.js`) must export a default object implementing:

```javascript
// domains/chat/index.js
export const chatDomainModule = {
  /** Initialize domain services in ServiceRegistry */
  init(registry) { registerChatServices(registry); },
  
  /** Mount: connect sockets, start timers, hydrate caches */
  async mount(registry) { 
    const stomp = registry.get('stomp');
    await stomp.connect(); // Lazy STOMP connection
  },
  
  /** Unmount: disconnect sockets, stop timers, clear caches */
  async unmount(registry) {
    const stomp = registry.get('stomp');
    stomp.unsubscribeAll(); // Clean up chat subscriptions only
    // Clear chat-specific caches via Repository
  },
  
  /** Reset: full cleanup for sign-out */
  async reset(registry) {
    await this.unmount(registry);
    // Clear chat stores
  },
};

export default chatDomainModule;
```

### Enforcement

- **Required**: Every domain facade exports `default` with `init`, `mount`, `unmount`, `reset`
- **Forbidden**: Domain services auto-connecting sockets in `register<Domain>Services` — must defer to `mount()`
- **CI Check**: Architecture test verifies all domain facades implement the contract

## Dependency rules (enforced)

Allowed direction is strictly downward (higher number may depend on lower
number; never upward):

```text
L5 -> L3c -> { L3a, L3b } -> L2 -> L1 -> Module Facades -> L0
L4 <-> L2 (platform API boundary only)
```

- **Module Facades** sit between L1 and L0. L1, L2, L3, L5 may depend on them.
- Module Facades depend **only** on L0 (ServiceRegistry, EventBus, BaseView, etc.).
- Views (L3a) must not import Services (L2), Stores (L1 beyond props),
  sibling Views, or `document`. (**Single Responsibility Principle** — `docs/patterns/single-responsibility.md`)
- Presenters (L3b) must not touch DOM or import Views/Factories/Router.
  Presenters must use `this.services.*` via DI, never direct imports.
  (**Dependency Injection / IoC** pattern — `docs/patterns/dependency-injection.md`)
- Services (L2) must not import Views/Presenters/Factories.
- L0 must not import anything from L1-L5.
- Cross-component traffic goes via EventBus (L0) or props callbacks,
  never via direct sibling imports. (**Observer / Pub-Sub** pattern — `docs/patterns/observer-pub-sub.md`)
- Event listeners: prefer `this.delegate()` (**Flyweight / Delegation** pattern — `docs/patterns/flyweight-delegation.md`);
  any raw `addEventListener` must be paired with `autoDispose(() => removeEventListener(...))`.
- Rendering: `setProps/patchProps` for prop-only changes; `render()` only
  for mount or structural change; never keep thousands of feed nodes
  (**Component Composition** pattern — `docs/patterns/component-composition.md`).
- Virtualization: `IntersectionObserver` renders only visible items + buffer
  (**Resilience & Performance** pattern — `docs/patterns/infrastructure/resilience-performance.md`).
- Animations: `transform` / `opacity` (+ `will-change`), never `top/left/height`
  loops; heavy work (large STOMP JSON, image compression, search index)
  goes to Web Workers (**Resilience & Performance** pattern — `docs/patterns/infrastructure/resilience-performance.md`).
- Subclassing: all overrides must preserve base contracts for render/destroy/mountChildren/bindEvents/setState
  (**Liskov Substitution Principle** — `docs/patterns/liskov-substitution.md`).
- State management: Presenters derive from L1 via `deriveFromStore()`, never maintain isolated domain copies
  (**State Derivation & Reconciliation** pattern — `docs/patterns/state-derivation-reconciliation.md`).
- Offline queue: mutations use `idempotentKey` and `CONFLICT_STRATEGY` for deterministic conflict resolution
  (**State Derivation & Reconciliation** pattern — `docs/patterns/state-derivation-reconciliation.md`).
- Error boundaries: three-tier strategy (factory → presenter → router) with `destroyComponentPair` and `mountFallbackUI`
  (**Error Boundaries** pattern — `docs/patterns/ui/error-boundaries.md`).
- Service Worker Caching: SW handles cache routing (Stale-While-Revalidate, Network-First, Cache-First) and background sync (`sync-queue`) only. No business logic in SW. See [`Service Worker Caching` pattern](../patterns/infrastructure/service-worker-caching.md).
- Dynamic Import Registry: Route-based code splitting via `DynamicImportRegistry`. Preloading via hover/intent/viewport. Bundle budgets enforced in CI. See [`Dynamic Import Registry` pattern](../patterns/infrastructure/dynamic-import-registry.md).
- Telemetry Logger Facade: All logging via `LoggerService` facade (structured logging, crash reporting, vendor abstraction). No direct `console.*` or vendor SDK calls in feature code. See [`Telemetry Logger Facade` pattern](../patterns/infrastructure/telemetry-logger-facade.md).
- Router Coordinator: Navigation intents via `RouterService.navigate()`; route guards for auth/domain lifecycle; deep linking support. See [`Router Coordinator` pattern](../patterns/ui/router-coordinator-pattern.md).

## Success criteria traceability

- No View contains API/STOMP/state logic -> enforced by L3a Forbidden list (**Single Responsibility Principle** — `docs/patterns/single-responsibility.md`).
- All Presenters pure JS, no DOM -> enforced by L3b Forbidden list (**Single Responsibility Principle**).
- Services injected, not imported by Views -> L2 DI rule + L3a Forbidden list (**Dependency Injection / IoC** — `docs/patterns/dependency-injection.md`).
- Factory lifecycle used everywhere -> L3c sole-constructor rule + L5 route rule (**Explicit Lifecycle** — `docs/patterns/explicit-lifecycle.md`).
- Subclass contracts preserved -> **Liskov Substitution Principle** — `docs/patterns/liskov-substitution.md`.
- State flows unidirectionally from L1 -> **State Derivation & Reconciliation** — `docs/patterns/state-derivation-reconciliation.md`.
- Error boundaries isolate failures -> **Error Boundaries** — `docs/patterns/ui/error-boundaries.md`.
- Functionality preserved + tests green -> L5 destroy-chain + cross-cutting suite.
- Module facades provide single stable API -> **Module Facade & Adapter** — `docs/patterns/module-facade-adapter.md`.
- Cache keys and infinite-page transforms isolated in Repositories; services delegate via Repository (**Pattern B** — `docs/architecture/service-layer-architecture.md`).
- No direct `invalidateQueries` / `getQueryData` / `setQueryData` in Domain Services — must delegate via Repository.
- **AbortSignal** propagated to Views/Presenters for automatic lifecycle cleanup.
- **Memory leak detection** via `FinalizationRegistry` in CI.
- **EventBus schema validation** in development mode.
- **ESLint boundaries** enforce tier/domain import rules.
- **Cascading domain unmount** on route transitions.

---

## AbortSignal Lifecycle Integration (L0 → L3)

To eliminate manual `destroy()` boilerplate and prevent memory leaks from forgotten `autoDispose()` calls, the architecture adopts native `AbortController`/`AbortSignal` for automatic resource cleanup.

### BaseView AbortSignal Integration

```javascript
// src/core/BaseView.js
export class BaseView {
  constructor(props = {}) {
    this.props = props;
    this.element = null;
    this.children = [];
    this.disposers = [];
    // AbortSignal for automatic cleanup
    this.abortController = new AbortController();
    this.signal = this.abortController.signal;
  }

  // Auto-attach listeners with signal
  addEventListener(type, listener, options) {
    this.element?.addEventListener(type, listener, { ...options, signal: this.signal });
  }

  // Delegate with automatic signal binding
  delegate(actionMap) {
    // ... existing delegation logic, but attach signal to listeners
  }

  destroy() {
    this.abortController.abort(); // Auto-cleanup all signal-bound listeners
    this.children.forEach(child => child.destroy());
    this.disposers.forEach(d => d());
    this.element?.remove();
    this.element = null;
  }
}
```

### BasePresenter AbortSignal Integration

```javascript
// src/core/BasePresenter.js
export class BasePresenter {
  constructor(view, options = {}) {
    this.view = view;
    this.props = options.props || {};
    this.services = {};
    this.state = {};
    this.disposers = [];
    this._stateSources = {};
    // Shared AbortSignal from View or own controller
    this.abortController = options.signal ? null : new AbortController();
    this.signal = options.signal || this.abortController.signal;
  }

  // Auto-dispose with signal
  autoDispose(cleanupFn) {
    if (this.signal?.addEventListener) {
      const abortHandler = () => cleanupFn();
      this.signal.addEventListener('abort', abortHandler, { once: true });
      this.disposers.push(() => this.signal.removeEventListener('abort', abortHandler));
    } else {
      this.disposers.push(cleanupFn);
    }
  }

  // EventBus subscription with automatic cleanup
  onTyped(eventName, handler) {
    const unsubscribe = onTyped(eventName, handler);
    this.autoDispose(unsubscribe);
    return unsubscribe;
  }

  destroy() {
    this.abortController?.abort();
    this.disposers.forEach(d => d());
    this.services = {};
    this.state = {};
  }
}
```

### Factory Wiring

```javascript
// L3c Factory passes signal to both View and Presenter
function createXxxFactory() {
  return createViewPresenterFactory(
    XxxView,
    XxxPresenter,
    services,
    { signal: new AbortSignal() } // or share from parent
  );
}
```

### Benefits

- **Zero manual `autoDispose()`** for DOM listeners, timers, EventBus subscriptions
- **Automatic cleanup** on `view.destroy()` / `presenter.destroy()` via `abortController.abort()`
- **Native browser primitive** — zero runtime overhead, compiles to minimal code
- **Composable** — parent components can share a single `AbortController` for cascading abort

---

## Cascading Domain Unmount on Route Transitions

Router middleware executes top-down `unmount()` across active domain facades, immediately aborting L2 network calls and purging L1 store listeners.

```javascript
// src/App.js — Router middleware with cascading unmount
router = RouterService.createRouter({
  routes,
  middleware: [
    async (ctx, next) => {
      const requiredDomains = getDomainsForPath(ctx.pathname);
      
      // 1. Unmount departed domains BEFORE mounting new ones
      const previousDomains = Array.from(currentDomains).filter(d => d !== 'core');
      const requiredDomainSet = new Set(requiredDomains);
      const toUnmount = previousDomains.filter(d => !requiredDomainSet.has(d));
      
      if (toUnmount.length > 0) {
        await unmountDomains(toUnmount); // Cascading unmount
      }
      
      // 2. Mount new domains
      await initializeDomains(requiredDomains);
      
      currentDomains = new Set(['core', ...requiredDomains]);
      next();
    },
  ],
  outlet,
  onNotFound: (outletEl) => { /* ... */ },
});

// src/bootstrap.js — Cascading unmount with AbortSignal
export async function unmountDomains(domainNames, registry) {
  for (const domainName of domainNames) {
    const facade = await import(`@/domains/${domainName}`);
    if (facade.default?.unmount) {
      await facade.default.unmount(registry);
    }
    // Abort any in-flight L2 service calls for this domain
    const abortController = registry.get(`${domainName}:abort`);
    abortController?.abort();
  }
}
```

---

## Domain Facade Event Dictionaries (Typed Events)

Each domain facade exports its own frozen event contract, eliminating central `DomainEvents.js` bottleneck and enabling domain-owned payload validation.

```javascript
// src/domains/chat/index.js
export const CHAT_EVENTS = Object.freeze({
  MESSAGE: 'chat:message',
  MESSAGE_SEEN: 'chat:message:seen',
  UNREAD_COUNT_CHANGED: 'chat:unread-count-changed',
  TYPING_START: 'chat:typing:start',
  TYPING_STOP: 'chat:typing:stop',
  PRESENCE_CHANGED: 'chat:presence:changed',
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

// Typed helpers scoped to domain
export function emitChat(eventName, payload) { emitTyped(eventName, payload); }
export function onChat(eventName, handler) { return onTyped(eventName, handler); }
```

**Cross-domain consumption:**
```javascript
import { CHAT_EVENTS, onChat } from '@/domains/chat';
onChat(CHAT_EVENTS.MESSAGE, handleMessage);
```

---

## EventBus Dev-Mode Schema Validation

```javascript
// src/core/EventBus.js — validation interceptor (dev only)
const DEV_VALIDATION = process.env.NODE_ENV === 'development';

if (DEV_VALIDATION) {
  const originalEmit = EventBus.emit;
  EventBus.emit = function(eventName, payload) {
    const schema = EVENT_PAYLOADS[eventName] || 
                   (DOMAIN_EVENT_PAYLOADS?.[eventName]);
    if (schema && !validatePayload(payload, schema)) {
      console.warn(`[EventBus] Invalid payload for ${eventName}:`, payload);
    }
    return originalEmit.call(this, eventName, payload);
  };
}
```

- **Zero production cost** — validation stripped by build-time env guard
- **Early detection** — malformed payloads caught during development
- **Domain-owned** — each domain facade exports its `EVENT_PAYLOADS` for validation

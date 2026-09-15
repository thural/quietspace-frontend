# Layered Architecture Rules

> **Reference:** For detailed layer descriptions, responsibilities, and dependency diagrams, see [`docs/architecture/layered-architecture.md`](./../architecture/layered-architecture.md).

## Overview

This document is the **enforceable rules checklist** for the QuietSpace frontend codebase. All contributions must comply with these rules. For the full layer reference, responsibilities, and rationale, see the linked architecture document above.

## Layer Reference

```
L5  App Composition (Routes, Pages)
L4  Platform (PWA / Realtime Infra)
L3  MVP Components
  L3a Views
  L3b Presenters
  L3c Factories
L2  Services
L1  Global State / Data Access
L0  Core Foundations (EventBus, BaseView, BasePresenter)
Module Facades (src/modules/*)
```

### Dependency Flow

```
L5 -> L3c -> { L3a, L3b } -> L2 -> L1 -> Module Facades -> L0
```

**Rule:** Dependencies must strictly flow downward. L4 and L2 may communicate only across a defined platform API boundary.

---

## L0 Core Foundations

**Rule:** L0 must have zero application dependencies.

- **Forbidden:** Importing from `src/services/*`, `src/components/*`, `src/api/*`, or `src/pages/*`
- **Forbidden:** Direct use of `document.querySelector` — must use scoped `this.$` (provided by `BaseView`)

L0 provides: `EventBus`, `BaseView`, `BasePresenter`, `ServiceRegistry`, `RouterService` interface

---

## L1 Global State / Data Access

**Rule:** L1 must own all shared client state and expose subscribe/get/mutate APIs.

- **Forbidden:** Direct DOM access
- **Forbidden:** View imports
- **Forbidden:** STOMP lifecycle management

L1 provides: Stores (Zustand), selectors (`getSignedUser`, `getSignedUserElseThrow`), API query utilities

---

## L2 Services

**Rule:** Services contain business logic only. They must be registered once in `bootstrap.js` and injected into Presenters via Factories.

- **StompService:** Must act as a singleton, managing the WebSocket lifecycle (lazy init, exponential backoff) and serving as the sole domain manager that parses schemas and emits domain events
- **Validation:** Logic must be extracted from Presenters and centralized in a dedicated L2 Validation Service
- **OfflineQueue:** Must utilize a formal, deterministic merging strategy with explicit conflict precedence rules and idempotent mutation markers
- **Repository Pattern:** Domain Services must delegate cache/persistence operations to injected Repository classes (Pattern B)
- **Forbidden:**
  - DOM access, touching `this.element`, calling `view.*` methods
  - Importing Views, Presenters, or Factories
  - `alert()` — use `emit(EVENT.ERROR, ...)` or return error objects
  - `window.location.href` — use `RouterService.navigatePath()`

---

## L3 MVP Components

### L3a Views

**Rule:** Views are dumb UI components that handle only DOM rendering and event binding.

- Updates must be incremental using `patchProps`; `render()` is reserved for mount or structural changes
- Event listeners must be handled via `this.delegate()` or paired with `autoDispose` if using raw `addEventListener`
- **Sibling Views must not import each other** — use factory injection (`createXxxView` props)
- **Forbidden:**
  - Service/store imports
  - `fetch`, STOMP subscriptions
  - EventBus subscriptions for business logic
  - Business state
  - `document.querySelector`

### L3b Presenters

**Rule:** Presenters handle pure JavaScript logic with no DOM interaction. They drive the View through its narrow update API.

- Must derive domain state directly from L1 Stores; creating isolated, divergent local caches of domain data is prohibited
- **Forbidden:**
  - Use of `document`, `this.element`, `querySelector`
  - Importing Views, Factories, or Router directly (use `injectServices` for navigation)

### L3c Factories

**Rule:** Factories are the sole constructor of View+Presenter pairs, handling DI wiring and returning `mount()` and `destroy()` methods.

- Must inject all child View factories into parent Views via props
- Must inject all L2 services into Presenters via `injectServices()`
- **Forbidden:** Business logic and DOM building

---

## L4 Platform (PWA / Realtime Infra)

**Rule:** L4 handles platform concerns only.

- **Forbidden:** Importing application Views or Presenters
- **Forbidden:** Housing business logic in the Service Worker beyond cache routing and queue flushing

---

## L5 App Composition

**Rule:** L5 wires the application together. Routes must map to factory functions, never directly to View classes.

- Pages must call `instance.destroy()` upon route navigation to clean up children and disposers
- Presenter `onInit` and data parsing must be wrapped in try/catch error boundaries to prevent routing layer crashes
- **Forbidden:**
  - Directly instantiating views (`new XxxView()`)
  - Directly instantiating services in routes
  - Placing business logic in pages

---

## Cross-Cutting UI / Performance Rules

1. **Animations:** Must solely use `transform` and `opacity` (with `will-change`). Loops manipulating `top`, `left`, or `height` are prohibited.

2. **Web Workers:** Heavy operations (large STOMP payloads, image compression) must be offloaded to Web Workers, keeping the UI thread unblocked.

3. **Virtualization:** Rendering large lists requires virtualization (IntersectionObserver). Holding thousands of nodes in the DOM is not allowed.

4. **EventBus:** The L0 EventBus is limited to transient, app-wide signals (like offline status). Passing heavy data payloads through the EventBus is forbidden.

5. **Module Facades:** Cross-module imports are forbidden. Use `@/modules/utils` unified facade instead of direct sub-module paths.

6. **Domain Event Catalog:** All cross-domain EventBus communication must use constants from `src/core/events/DomainEvents.js`. Raw string literals in `EventBus.emit()` or `EventBus.on()` are forbidden. Use `EVENT.DOMAIN_ACTION` constants and typed helpers `emitTyped()` / `onTyped()`.

7. **Domain Module Lifecycle:** Every domain facade (`domains/{domain}/index.js`) must export a default object implementing `DomainModule` contract: `init(registry)`, `mount(registry)`, `unmount(registry)`, `reset(registry)`. Domain services must not auto-connect sockets or start timers in `register<Domain>Services()` — must defer to `mount()`.

8. **Lazy Domain Bootstrapping:** `bootstrap.js` must support route-driven domain initialization via `initializeDomain(domainName, registry)`. Core services load at app start; domain services load on-demand when routes are accessed. On sign-out, `resetAllDomains(registry)` must be called.

**Module Tier Compliance:**
- Tier 1 (`utils/*`) utilities may be imported directly by any layer
- Tier 2 (`websocket`, `network`, `pwa`, `persistence`, `cache`) modules must be accessed through L2 Services via DI (`this.services.*`)
- Tier 3 (`router`, `validation`, `notification`, `logging`) facades may be conditionally used by L3 Presenters for UI state checks only

---

## Repository Pattern (Pattern B) — Enforced

- **Repositories** (`src/domains/<domain>/repository/`) exclusively encapsulate Tier 2 Cache/Persistence (`cache`, `persistence`). They own cache key definitions and infinite-page transformations.
- **Domain Services** (`src/domains/<domain>/services/`) exclusively encapsulate Tier 2 Transport (`network`, `websocket`). They delegate persistence to injected Repositories.
- **Direct `invalidateQueries` / `getQueryData` / `setQueryData` calls in Domain Services are forbidden** — must delegate via Repository.
- Shared cache key builders (e.g., `postCacheKeys`) exported from `PostRepository` for cross-repo invalidation.

---

## Domain Facade Pattern (`domains/{domain}/index.js`) — Enforced

Each vertical slice exposes a formal barrel file (`src/domains/auth/index.js`) as its **public API**. Outer layers (including `bootstrap.js`, `pages/`, other domains) must import from the facade, never deep internal paths.

- **Must Do:** `import { authService } from '@/domains/auth'` or `@auth-domain` — facade re-exports `authService`, `AuthService` class, and `registerAuthServices(registry)`.
- **Forbidden:** `import { authService } from '@/domains/auth/services/AuthService.js'` outside the domain. Internal `services/` layout may change without affecting consumers.

## Pluggable Adapter Registration (`register<Domain>Services`)

Domain facades export a `registerAuthServices(registry)` helper that registers all domain services at once.

- **Must Do:** `export function registerAuthServices(registry){ registry.register('auth', authService); registry.register('loginForm', loginFormService); }` — one call per domain.
- **Forbidden:** Manually `new AuthService()` for every service in `bootstrap.js`. `bootstrap.js` must be a declarative **assembly board**: `registerAuthServices(ServiceRegistry)`, `registerChatServices`, `registerFeedServices`, etc.

## Co-Located Domain State (`domains/{domain}/stores/`)

L1 state is no longer a monolithic `src/modules/store/stores.js` — each domain owns an isolated slice co-located with its services/components.

- **Must Do:** `src/domains/auth/stores/useAuthStore.js`, `src/domains/chat/stores/chatStore.js` — each domain's `stores/` holds only its `useXStore` definitions, using `src/core` primitives (`createStore`, `signal`).
- **Forbidden:** Centralizing all domain schemas in a single `stores.js` or importing `useAuthStore` from `src/domains/chat/stores/…` — cross-domain state reads must use selectors or `EventBus`, never direct cross-domain store imports.

## Back-Referenced Cross-Domain Regex Guardrail

`.dependency-cruiser.js` uses regex back-references to automatically forbid cross-domain static imports without maintaining a manual matrix.

- **Must Do:** `forbidden: [{ name:'no-cross-domain-imports', from:{path:'^src/domains/([^/]+)/'}, to:{path:'^src/domains/([^/]+)/', pathNot:'^src/domains/$1/'} }]` — `$1` is the captured domain of the `from` file.
- **Forbidden:** Any file under `src/domains/auth/` that statically `import … from '@/domains/chat/…'` or `from '@/domains/feed/…'` — fails the graph check. `src/core` and `src/modules` are globally excluded, so they remain portable.

---

---

## Async PersistenceService / IndexedDB (New Rule)

The `persistence` module (`src/modules/persistence/`) provides an **asynchronous IndexedDB abstraction** via the `idb` library (v8+). This replaces the previous synchronous `localStorage`/`sessionStorage` implementation to support the offline outbox pattern and large data caching.

### Persistence Service Contract (IndexedDB) — Enforced

The `PersistenceService` **must** implement the following async API:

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
   * Get all items by index
   * @param {string} storeName
   * @param {string} indexName
   * @param {any} value
   */
  async getAllByIndex(storeName, indexName, value) { /* ... */ },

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

  // Legacy localStorage methods (for backward compatibility)
  get(key) { /* ... */ },
  set(key, value) { /* ... */ },
  remove(key) { /* ... */ },
  clear() { /* ... */ },
  getSession(key) { /* ... */ },
  setSession(key, value) { /* ... */ },
  removeSession(key) { /* ... */ },
  clearSession() { /* ... */ },
};
```

### Key Requirements (Enforced)

| Requirement | Rule |
|-------------|------|
| **Async/await API** | All IndexedDB operations **must** return promises |
| **Schema versioning** | Uses `idb` v8+ with proper upgrade handling |
| **Store isolation** | Each domain gets isolated store (e.g., `outbox:chat`, `outbox:feed`) |
| **Index support** | Compound indexes for `idempotentKey`, `clientTimestamp` queries |
| **Legacy compatibility** | Synchronous `localStorage`/`sessionStorage` methods preserved for backward compatibility |

### Forbidden (Enforced)

- ❌ Synchronous `localStorage` for outbox mutations — **must** use async IndexedDB
- ❌ Direct `indexedDB` calls — **must** go through `PersistenceService` facade
- ❌ Raw `indexedDB` in repositories — **must** use `PersistenceService` facade
- ❌ Synchronous `localStorage` for outbox mutations — **must** use async IndexedDB

### Module Tier Update

| Module | Tier | Change |
|--------|------|--------|
| `persistence` | Tier 2 | Now provides **async** IndexedDB primitives (was sync localStorage only) |

---

## Enforcement
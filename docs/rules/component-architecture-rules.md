# Component Architecture Rules (MVP Pattern — L3)

> **Reference:** For full responsibility descriptions, diagrams, and rationale, see [`docs/architecture/component-architecture.md`](./../architecture/component-architecture.md).

---

## Overview

The MVP triad enforces strict decoupling across three sub-layers within L3 (MVP Components):
- **L3a View** — Dumb render engine (DOM/render logic only)
- **L3b Presenter** — UI state & business orchestrator (presentation logic, UI state, service calls)
- **L3c Factory** — Lifecycle & DI wiring (instantiation, service injection, mount/destroy)

All rules below are enforceable and must be satisfied by every component file.

---

## Rule 1: MVP Triad File Structure

Every component **must** consist of exactly three files:

| File | Suffix | Layer | Responsibility |
|------|--------|-------|----------------|
| `XxxView.js` | `View` | L3a | Template, render, bindEvents, update methods |
| `XxxPresenter.js` | `Presenter` | L3b | State, onInit, onStateChange, service calls |
| `createXxxFactory.js` | `Factory` | L3c | Creates View+Presenter, injects services, returns `{ mount, destroy }` |

**Forbidden:** Creating a 4th "UI Logic" file (e.g., `XxxUiLogic.js`). The Presenter **is** the UI logic owner. See `Rule 6`.

**Naming Convention Note:** React-style `use*` file prefixes (e.g., `useAuth.js`) are strictly forbidden in this Vanilla JS architecture. Store facade exports (e.g., `useAuthStore`) are the sole exception.

### File Size Limits (Enforceable Hard Limits)

| Sub-layer | Target | Hard Limit | Violation Signal |
|-----------|--------|------------|------------------|
| **L3c Factory** | 30–60 lines | **100 lines** | Inline DOM assembly or business logic in factory |
| **L3a View** | 100–200 lines | **300 lines** | Massive template or manual sub-view lifecycle management |
| **L3b Presenter** | 120–220 lines | **300 lines** | Domain validation, payload transformation, or excessive sub-view orchestration in Presenter |

**Enforcement:** Lint rule or CI check should fail if any component file exceeds its hard limit.

---

## Rule 2: Module Tier Compliance (3-Tier Matrix)

| Component Layer | Tier 1 (Pure Utils) | Tier 2 (Infra/Transport) | Tier 3 (Cross-Cutting Facades) |
|-----------------|----------------------|--------------------------|--------------------------------|
| **L3a View** | ✅ Direct import (`@/modules/utils/*`) | ❌ FORBIDDEN — access via `this.services.*` DI only | ⚠️ Conditional — UI state checks / navigation only |
| **L3b Presenter** | ✅ Direct import | ❌ FORBIDDEN — must use `this.services.*` DI | ✅ Conditional — UI checks (e.g., `validation.validate()`) |
| **L3c Factory** | ✅ Direct import | ❌ FORBIDDEN — no direct module consumption | ✅ Allowed — facade APIs for wiring config |

**Forbidden:** Views importing Services, Stores, or Tier 2 modules directly.

---

## Rule 3: View Responsibilities (L3a) — Dumb Render Engine

### Must Do
- `template()` — returns HTML string
- `render()` — creates DOM elements (calls `mountChildren()`, `bindEvents()` via BaseView)
- `mountChildren()` — creates and mounts child views
- `bindEvents()` — captures raw events, forwards via delegation or `props.onXxx?.()` callbacks
- Update methods: `updatePosts()`, `updateLoading()`, `updateError()`, `updateLikeCount()`, `showEditForm()`, `hideEditForm()`, etc.
- `setProps()` — for incremental prop updates via `patchProps()`
- `setError()`, `setData()`, `setLoaded()` — state setters
- **Composition via render() overrides**: Fully overriding `render()` without calling `super.render()` is approved ONLY when the View utilizes `mountChildren` and `bindEvents` for composition. Substitutability holds via the identical `mount`/`destroy` contract.

### Forbidden in Views
- ❌ Service imports (`import { feedService }`)
- ❌ Store imports
- ❌ `fetch()` calls
- ❌ EventBus `on(EVENT.*)` subscriptions for business logic
- ❌ `document.querySelector` (use `this.$()` scoped methods)
- ❌ Business state management
- ❌ Any logic beyond DOM rendering and event delegation
- ❌ Manual `removeEventListener` / `clearTimeout` / `clearInterval` when `this.signal` is available

### AbortSignal Integration (Required for Views)
- **Required**: View MUST receive `signal` (AbortSignal) via constructor options
- **Required**: All `addEventListener` calls MUST use `{ signal: this.signal }`
- **Required**: `delegate()` MUST bind `this.signal` to all delegated listeners
- **Required**: `destroy()` MUST call `this.abortController?.abort()` for automatic cleanup
- **Required**: View constructor MUST create `this.abortController = new AbortController()` and `this.signal = this.abortController.signal` if not provided

---

## Rule 4: Presenter Responsibilities (L3b) — UI State & Business Orchestrator

### Must Do
- **Own component state & UI presentation logic**: `this.state = { ... }` — single owner of UI state (`loading`, `isEditing`, `error`) and presentation logic (deriving view state from L1 Stores, mapping user actions to L2 Service calls)
- Call L2 Services + L1 Stores via `this.services.*` DI
- Subscribe to EventBus: `on(EVENT.EVENT_NAME, handler)` with `autoDispose()` cleanup
- Drive View via update API: `onStateChange(prev, next)` calls `view.updateXxx()`
- `constructor(view, options)` — stores view reference, initializes `this.services = {}`, `this.state = {}`, `this.disposers = []`, `this.signal = options.signal` (AbortSignal for auto-cleanup)
- `injectServices(services)` — receives injected services map
- `onInit(props)` — business logic, API calls, EventBus subscriptions
- `onStateChange(prev, next)` — updates View when state changes
- `setState(partialState)` — merges state and triggers `onStateChange`
- `autoDispose(cleanupFn)` — registers cleanup callbacks; auto-binds to `this.signal` if available
- `onTyped(eventName, handler)` — subscribes to EventBus with automatic `autoDispose()` via `this.signal`
- `destroy()` — runs all disposers, cleans up subscriptions; calls `this.abortController?.abort()`

### Forbidden in Presenters
- ❌ `document` access
- ❌ `this.element` manipulation
- ❌ `querySelector` calls
- ❌ View imports (`import { XxxView }`)
- ❌ Factory imports (`import { createXxxFactory }`)
- ❌ Direct service imports (must use `this.services.*` via DI)
- ❌ Tier 2 Infrastructure modules directly
- ❌ Tier 3 facades for business validation (use L2 Validation Service instead)
- ❌ **Direct consumption or DI injection of L2 Repositories** — Presenters must only interact with L2 Domain Services
- ❌ Manual `removeEventListener` / `clearTimeout` / `clearInterval` when `this.signal` is available
- ❌ Manual `autoDispose()` for EventBus subscriptions — use `onTyped()` which auto-binds to signal

### AbortSignal Integration (Required for Presenters)
- **Required**: Presenter MUST receive `signal` (AbortSignal) via constructor options (shared with View)
- **Required**: Presenter MUST create `this.abortController = new AbortController()` and `this.signal = this.abortController.signal` if not provided via options
- **Required**: All EventBus subscriptions MUST use `onTyped()` which auto-registers cleanup via `this.signal`
- **Required**: All timers/intervals MUST use `this.signal` for automatic cleanup
- **Required**: `destroy()` MUST call `this.abortController?.abort()` for automatic cleanup of all signal-bound resources
- **Forbidden**: Manual cleanup code in `destroy()` when `this.signal` handles it automatically

---

## Rule 5: Factory Responsibilities (L3c) — Lifecycle & DI Wiring

### Must Do
- Sole constructor of View+Presenter pairs
- Pull services from `ServiceRegistry.getAll()` or receive as third argument
- Call `presenter.injectServices(services)`
- Call `presenter.onInit(props)`
- Return `{ mount(container), destroy() }` with proper ordering:
  - `presenter.destroy(); view.destroy()`
- **Create shared `AbortController` and pass `signal` to both View and Presenter**
- **Inject bound methods for cross-boundary callbacks**: When passing service methods to Presenters as callables, Factories must explicitly bind them (e.g., `fetchUserQuery: search.fetchUserQuery.bind(search)`). Never pass unbound instances to be invoked as functions — this crashes when the service attempts to access private fields (`this.#repo`).

### Forbidden in Factories
- ❌ Business logic
- ❌ DOM building
- ❌ Service implementation
- ❌ View class importing other Views
- ❌ Fetching `*Repository` instances from the `ServiceRegistry` to pass to Presenters. Factories should only inject the top-level Domain Services into the Presenter.
- ❌ Creating View/Presenter without shared `AbortSignal`

### AbortSignal Integration (Required for Factories)
- **Required**: Factory MUST create `const abortController = new AbortController()` for each component instance
- **Required**: Factory MUST pass `{ signal: abortController.signal }` to both View and Presenter constructors
- **Required**: Factory MUST ensure View and Presenter share the same `AbortSignal` for cascading cleanup

---

## Rule 6: UI Logic Extraction Anti-Pattern (No 4th File)

**Forbidden:** Extracting UI presentation logic into a separate file (e.g., `XxxUiLogic.js`).

The MVP triad already cleanly divides UI responsibilities:

| Sub-layer | Role | What "UI Logic" Lives Here |
|-----------|------|----------------------------|
| **L3a View** | Dumb Render Engine | DOM/Render: HTML templates, DOM event delegation, CSS toggling, DOM updates |
| **L3b Presenter** | UI State & Business Orchestrator | Presentation Logic: UI state (`loading`, `isEditing`, `error`), deriving view state from L1, mapping actions to L2 Services |
| **L3c Factory** | Lifecycle & DI Wiring | Instantiation: Creates View+Presenter, injects services, wires mount/destroy |

### Why a 4th File is Forbidden
1. **Hollow Presenter Anti-Pattern:** Presenter becomes a pass-through proxy
2. **Unnecessary Indirection:** 4-file jump for simple actions (`View` → `UiLogic` → `Presenter` → `Service` → `Store`)
3. **File Explosion:** 4 files per component instead of 3

### If Presenter Feels Bloated — Apply These Refactorings Instead
| Refactoring | When | How |
|-------------|------|-----|
| **Extract to Tier 1 Utils** | Stateless UI formatting (dates, truncation, currency) | Move to `@/modules/utils/*` pure functions |
| **Delegate to L2 Services** | Complex business orchestration, retries, payload mapping | Move logic down to L2 Domain Service |
| **Decompose to Sub-MVP Triads** | Component handles multiple features | Break into parent/child MVP components (e.g., `FeedContainer`, `PostCard`, `CommentSection`) |

---

## Rule 7: L2/L3 Boundary — What Belongs Where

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

## Rule 7a: Three-Tier Error Boundary Enforcement

Error containment is structurally guaranteed across three tiers per [`docs/patterns/ui/error-boundaries.md`](../patterns/ui/error-boundaries.md):

| Tier | Layer | Responsibility |
|------|-------|----------------|
| **1** | **L3c Factory** | Wrap `presenter.onInit()` in try/catch; on failure, destroy both Presenter+View, re-throw |
| **2** | **L3b Presenter** | `createPresenterErrorBoundary()` wraps `onInit`; calls `view.setError()` or `onFallback()` for inline UI fallback. **Must evaluate `DomainErrorCode` (e.g., `VALIDATION_FAILED` vs `SERVER_ERROR`) returned by L2 services to determine appropriate localized UI state or fallback behavior.** |
| **3** | **L5 Router** | Wraps component mounting in try/catch; mounts inline fallback with retry button on catastrophic failure |

**Required**: All three tiers implemented.
**Forbidden**: Presenters/Factories handling errors outside their designated tier.
**Required**: Utilities `destroyComponentPair(presenter, view)` and `mountFallbackUI({ container, message, onRetry })` used for safe teardown and fallback rendering.
**Required**: Presenters MUST use `DomainErrorCode` enum and `classifyError()` helpers from `LoggerService`/`ErrorService` to determine fallback behavior.

> **See also:** [`docs/patterns/ui/error-boundaries.md`](../patterns/ui/error-boundaries.md) — Complete three-tier error boundary implementation.

---

## Rule 8: State Management Discipline (L3b)

- **Unidirectional flow:** Mutations dispatch to L1 Global State immediately. Presenters derive state from L1 — never maintain isolated copies of domain data.
- **EventBus scope:** Limit `EventBus` to transient app-wide signals (`APP_OFFLINE`, `WS_RECONNECTING`). No heavy data payloads.
- **State derivation:** Presenters read domain data from L1 Stores, not from sibling Views or local `this.state` caches.
- **UI state ownership:** UI state (`loading`, `isEditing`, `error`, form dirty flags) lives in the Presenter — not extracted to a separate file.

---

## Rule 9: Communication Patterns

| Direction | Mechanism |
|-----------|-----------|
| **View → Presenter** | Constructor `props`, `props.onXxx?.()` callbacks, `setProps()` |
| **Presenter → View** | `view.updateXxx()` methods, `view.setXxx()` setters, `onStateChange()` |
| **Presenter → Services** | `this.services.xxxFn()` (injected) |
| **View → Presenter (EventBus)** | Presenters subscribe: `on(EVENT.EVENT_NAME, handler)` with `autoDispose()` |
| **Sibling Components** | Never import each other — use EventBus or props callbacks only |
| **Component → Router** | Factory `mount(container)` returns `view.element`; pages call `instance.destroy()` on navigation |

---

## Rule 10: Dependency Rules (Component-Level)

```text
- Views (L3a) must NOT import: Services, Stores (beyond props), Sibling Views, document, EventBus on() for business logic, Tier 2 modules, Tier 3 facades for business logic
- Presenters (L3b) must NOT touch: DOM, View imports, Factory imports, Direct service imports, Tier 2 modules, Tier 3 facades for business validation
- Factories (L3c) must NOT contain: Business logic, DOM building, Service implementation, Direct module consumption
- Services (L2) must NOT import: Views, Presenters, Factories
- L0 Core must NOT import anything from L1-L5
- Cross-component traffic: EventBus or props callbacks only (never direct sibling imports)
- Presenters (L3b) must NOT consume Repositories → Services (L2) consume Repositories → Repositories consume Tier 2 Cache.
```

---

## Rule 11: Component Lifecycle (Enforced by Factory)

1. **Factory creates View instance**: `new ViewClass(props)`
2. **Factory creates Presenter instance**: `new PresenterClass(view, { props })`
3. **Presenter injects services**: `presenter.injectServices(services)`
4. **Presenter initializes**: `presenter.onInit(props)`
5. **Factory returns `{ mount, destroy }`**:
   - `mount(container)`: `container.appendChild(view.render())`
   - `destroy()`: `presenter.destroy(); view.destroy()`

---

## Enforcement Checklist

Before committing any component file, verify:

### MVP Triad Structure
- [ ] Component has exactly 3 files: `XxxView.js`, `XxxPresenter.js`, `createXxxFactory.js` (`Rule 1`)
- [ ] No 4th "UI Logic" file exists (`Rule 6`)

### File Size Limits
- [ ] Factory ≤ 100 lines (`Rule 1`)
- [ ] View ≤ 300 lines (`Rule 1`)
- [ ] Presenter ≤ 300 lines (`Rule 1`)

### View (L3a)
- [ ] No service imports, store imports, fetch calls, EventBus business subscriptions (`Rule 3`)
- [ ] No `document.querySelector` — uses `this.$()` only (`Rule 3`)
- [ ] Only DOM rendering, event delegation, and update methods (`Rule 3`)
- [ ] Receives `signal` (AbortSignal) via constructor options (`Rule 3`)
- [ ] All `addEventListener` calls use `{ signal: this.signal }` (`Rule 3`)
- [ ] `delegate()` binds `this.signal` to all delegated listeners (`Rule 3`)
- [ ] `destroy()` calls `this.abortController?.abort()` for automatic cleanup (`Rule 3`)
- [ ] No manual `removeEventListener`/`clearTimeout` when `this.signal` available (`Rule 3`)

### Presenter (L3b)
- [ ] No DOM access, no View/Factory imports, no direct service imports (`Rule 4`)
- [ ] UI state (`loading`, `isEditing`, `error`) lives in `this.state` (`Rule 4`, `Rule 8`)
- [ ] Uses `this.services.*` for all service calls (`Rule 4`)
- [ ] Implements `constructor`, `injectServices`, `onInit`, `onStateChange`, `setState`, `autoDispose`, `destroy`, `onTyped` (`Rule 4`)
- [ ] No raw network I/O, payload normalization, domain validation, realtime handling, offline queuing, retry logic (`Rule 7`)
- [ ] **No direct consumption or DI injection of L2 Repositories** (`Rule 4`)
- [ ] Receives `signal` (AbortSignal) via constructor options (shared with View) (`Rule 4`)
- [ ] All EventBus subscriptions use `onTyped()` with auto-cleanup via `this.signal` (`Rule 4`)
- [ ] All timers/intervals use `this.signal` for automatic cleanup (`Rule 4`)
- [ ] `destroy()` calls `this.abortController?.abort()` for automatic cleanup (`Rule 4`)
- [ ] No manual `autoDispose()` for EventBus subscriptions (`Rule 4`)

### Factory (L3c)
- [ ] No business logic, DOM building, service implementation (`Rule 5`)
- [ ] Pulls services from `ServiceRegistry.getAll()` or receives as arg (`Rule 5`)
- [ ] Calls `injectServices()` before `onInit()` (`Rule 5`)
- [ ] Returns `{ mount, destroy }` with `presenter.destroy(); view.destroy()` ordering (`Rule 5`)
- [ ] **No fetching `*Repository` instances from the `ServiceRegistry`** (`Rule 5`)
- [ ] Creates shared `AbortController` and passes `signal` to View + Presenter (`Rule 5`)
- [ ] Ensures View and Presenter share the same `AbortSignal` for cascading cleanup (`Rule 5`)

### Module Tier Compliance
- [ ] Views only import Tier 1 utils directly (`Rule 2`)
- [ ] Presenters only import Tier 1 utils + conditional Tier 3 facades for UI checks (`Rule 2`)
- [ ] Factories only import Tier 1 utils + conditional Tier 3 facades for wiring (`Rule 2`)

### State & Communication
- [ ] Unidirectional flow: mutations → L1 Stores (`Rule 8`)
- [ ] EventBus only for transient app-wide signals (`Rule 8`)
- [ ] No direct sibling component imports — EventBus or props only (`Rule 9`)
- [ ] UI state not extracted to separate file (`Rule 6`, `Rule 8`)

### L2/L3 Boundary
- [ ] Services contain no UI state, navigation, DOM, component imports, or view updates (`Rule 7`)
- [ ] Presenters contain no raw I/O, payload normalization, domain validation, realtime protocols, offline queuing, retry logic (`Rule 7`)
- [ ] **Presenters must NOT consume Repositories → Services consume Repositories → Repositories consume Tier 2 Cache** (`Rule 10`)

### Three-Tier Error Boundaries
- [ ] L3c Factory wraps `onInit()` in try/catch; destroys Presenter+View on failure (`Rule 7a`)
- [ ] L3b Presenter uses `createPresenterErrorBoundary()` for inline fallback UI (`Rule 7a`)
- [ ] L5 Router wraps mounting in try/catch; mounts fallback with retry button (`Rule 7a`)
- [ ] `destroyComponentPair()` and `mountFallbackUI()` used for safe teardown/fallback (`Rule 7a`)

---

## Related Documentation

- [`docs/architecture/component-architecture.md`](./../architecture/component-architecture.md) — Canonical specification with full MVP triad, lifecycle, and anti-pattern guidance.
- [`docs/architecture/service-layer-architecture.md`](./../architecture/service-layer-architecture.md) — L2 Service contract that Presenters consume via DI.
- [`docs/architecture/layered-architecture.md`](./../architecture/layered-architecture.md) — Layer reference (`L0`–`L5`) and dependency direction rules.
- [`docs/rules/layered-architecture-rules.md`](./layered-architecture-rules.md) — Enforceable rules for all architecture layers.
- [`docs/rules/service-layer-architecture-rules.md`](./service-layer-architecture-rules.md) — Enforceable rules for L2 Services.
- [`docs/patterns/ui/error-boundaries.md`](../patterns/ui/error-boundaries.md) — Three-tier error boundary implementation.
- [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging.
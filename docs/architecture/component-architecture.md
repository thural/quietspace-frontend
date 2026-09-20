# UI Components Architecture (MVP Pattern)

## Overview
This document describes the UI component architecture following the Model-View-Presenter (MVP) pattern. The architecture achieves strict decoupling between component View and component logic, where Views are "dumb" render engines and Presenters handle all business logic, state management, and network subscriptions.

The architecture is organized into three sub-layers within L3 (MVP Components):

```text
L3a — View (dumb render engine)       ← Tier 1 utils only; Tier 2/3 via L2 DI
L3b — Presenter (business logic + state mgmt)  ← Tier 1 utils; Tier 3 facades cond.; Tier 2 via L2 DI
L3c — Factory (View + Presenter lifecycle wiring)  ← Tier 1 utils direct; Tier 2/3 via DI
```

### File Size Limits (Hard Limits)

Enforceable per-file line limits to prevent bloat and enforce layer responsibility:

| Component Sub-layer | Target Size | Hard Limit | Signal You Exceeded the Limit |
|---------------------|-------------|------------|------------------------------|
| **L3c Factory** | 30–60 lines | **100 lines** | Writing inline DOM assembly or business logic inside the factory instead of pure wiring |
| **L3a View** | 100–200 lines | **300 lines** | Template string is massive, or you are managing complex sub-view lifecycles manually |
| **L3b Presenter** | 120–220 lines | **300 lines** | Presenter is handling domain validation, payload transformation, or orchestrating too many sub-views |

**L3c Factory Limit Breakdown (Max 100 lines)**
Factories are thin lifecycle glue. They should only resolve dependencies from `ServiceRegistry`, instantiate the View/Presenter pair, and expose `mount()`/`destroy()` hooks. If a factory exceeds 100 lines, service initialization or mock setups are leaking into the instantiation pipeline.

**L3a View Limit Breakdown (Max 300 lines)**
Views are "dumb" rendering engines. If a View exceeds 300 lines:
- **Extract child views:** Break large HTML templates into nested, reusable View instances
- **Offload transformations:** Pure formatting logic (e.g., date parsing, currency formatting) should be moved to Tier 1 `@/modules/utils/*` functions rather than computed inline

**L3b Presenter Limit Breakdown (Max 300 lines)**
Because Presenters own state management, event listeners, and view driving, they are at highest risk of file bloat. When a Presenter crosses 300 lines:
- **Move logic to L2 Services:** Move heavy domain workflows, multi-step retries, or payload normalization into dedicated Layer 2 Services
- **Move rules to L2 Validation:** Delegate complex inputs and cross-field checks to an L2 Validation Service
- **Decompose into Sub-MVP Triads:** Break a parent component into child MVP components (e.g., split a `FeedPresenter` into `FeedContainer`, `PostCard`, and `CommentSection` triads)

### Module Tiering & Component Imports

To maintain strict layer boundaries and avoid unnecessary boilerplate, components interact with modules according to the 3-Tier Module Categorization Model[cite: 13]:

| Component Layer | Tier 1 (Pure Utils) | Tier 2 (Infra/Transport) | Tier 3 (Cross-Cutting Facades) |
|-----------------|----------------------|--------------------------|--------------------------------|
| **L3a View**    | ✅ Direct import allowed (`@/modules/utils/*`) | ❌ FORBIDDEN — access via L2 Services (`this.services.*`) only | ⚠️ Conditional — Tier 3 facades only for UI state checks/navigation |
| **L3b Presenter** | ✅ Direct import allowed | ❌ FORBIDDEN — must access transport/I/O via L2 DI (`this.services.*`) | ✅ Conditional — may use facade methods for UI checks (e.g., `validation.validate()`) |
| **L3c Factory** | ✅ Direct import allowed | ❌ FORBIDDEN — no direct module consumption | ✅ Allowed — may reference facade APIs for wiring configuration |



## Component Pattern

### The MVP Triad

Every component follows this structure:

```text
┌─────────────────────────────────────────────────────────┐
│                    Factory/Orchestrator                  │
│              (creates View + Presenter pair)              │
└─────────────────────┬───────────────────────────────────┘
                       │
               ┌───────┴───────┐
               │               │
               ▼               ▼
┌─────────────────┐   ┌─────────────────┐
│      View       │   │    Presenter    │
│  (Dumb UI)      │   │  (Business)     │
│                 │   │                 │
│ - template()    │   │ - State mgmt    │
│ - render()      │   │ - API calls     │
│ - bindEvents()  │   │ - STOMP subs    │
│ - patchProps()  │   │ - Validation    │
│ - setProps()    │   │ - Transform     │
└─────────────────┘   └────────┬────────┘
                          │
                        ┌─┴─┐
                        │ Services │
                        │ (injected)│
                        └──────────┘
```

### Component Lifecycle (Enforced by Factory)

1. **Factory creates View instance**: `new ViewClass(props)`
2. **Factory creates Presenter instance**: `new PresenterClass(view, { props })`
3. **Presenter injects services**: `presenter.injectServices(services)`
4. **Presenter initializes**: `presenter.onInit(props)`
5. **Factory returns mount/destroy**:
   - `mount(container)`: `container.appendChild(view.render())`
   - `destroy()`: `presenter.destroy(); view.destroy()`

### State Management Discipline (L3b)

- **Unidirectional flow:** If a post is liked, the Presenter must immediately dispatch the mutation to L1 Global State. All relevant Presenters should derive their state from L1 — never maintain isolated, divergent copies of domain data.
- **EventBus scope:** Limit the L0 `EventBus` to transient, app-wide signals (e.g., `APP_OFFLINE`, `WS_RECONNECTING`). Do not pass heavy data payloads through the EventBus; this creates invisible dependencies and race conditions that bypass L1 entirely.
- **State derivation rule:** Presenters must read domain data from L1 Stores, not from sibling Views or local `this.state` caches that can drift out of sync.
- **UI state ownership:** UI state (`loading`, `isEditing`, `error`, form dirty flags) lives in the Presenter — not extracted to a separate file.

### Dedicated Validation & Error Isolation

- **Dedicated validation service:** Extract complex input validation from Presenters into a dedicated L2 Validation Service. This keeps Presenters purely focused on flow coordination and keeps validation logic easily testable.
- **Orchestrator error boundaries:** Wrap Presenter `onInit` and data parsing in L5 View Orchestrators with `try/catch` to catch localized failures. Destroy the broken component pair and mount a fallback UI without crashing the entire routing layer.


### View Responsibilities (L3a)

Views are **dumb render engines** that:

- ✅ **Only render HTML** based on props/state
- ✅ **Only capture events** via `this.delegate()` or `props.onXxx?.()`
- ✅ **Expose update methods** for Presenter to call (e.g., `updatePosts()`, `updateLikeCount()`, `showEditForm()`)
- ✅ **No service imports** — no direct API calls, no EventBus subscriptions
- ✅ **No business logic** — no state management, no data fetching
- ✅ **Scoped DOM only**: `this.element.querySelector` / `this.$()`

**Forbidden in Views:**
- ❌ Service imports (`import { feedService }`)
- ❌ Store imports
- ❌ `fetch()` calls
- ❌ EventBus `on(EVENT.*)` subscriptions for business logic
- ❌ `document.querySelector` (use `this.$()` scoped methods)
- ❌ Business state management

**Required in Views:**
- ✅ `template()` — returns HTML string
- ✅ `render()` — creates DOM elements (calls `this.mountChildren()` and `this.bindEvents()` via BaseView)
- ✅ `mountChildren()` — creates and mounts child views
- ✅ `bindEvents()` — captures raw events, forwards via delegation or `props.onXxx?.()` callbacks
- ✅ Update methods: `updatePosts()`, `updateLoading()`, `updateError()`, `updateLikeCount()`, `showEditForm()`, `hideEditForm()`, etc.
- ✅ `setProps()` — for incremental prop updates via `patchProps()`
- ✅ `setError()`, `setData()`, `setLoaded()`, etc. — state setters
- ✅ **Composition via render() overrides**: Fully overriding `render()` without calling `super.render()` is approved ONLY when the View utilizes `mountChildren` and `bindEvents` for composition. Substitutability holds via the identical `mount`/`destroy` contract.

### Presenter Responsibilities (L3b)

Presenters are **pure JS objects with no DOM access** that:

- ✅ **Own component state & UI presentation logic**: `this.state = { ... }` — the Presenter is the single owner of UI state (`loading`, `isEditing`, `error`) and presentation logic (deriving view state from L1 Stores, mapping user actions to L2 Service calls)
- ✅ **Call L2 Services + L1 Stores**: API calls, payload transforms, validation
- ✅ **Subscribe to EventBus**: `on(EVENT.EVENT_NAME, handler)` with `autoDispose()` cleanup
- ✅ **Drive View via update API**: `onStateChange(prev, next)` calls `view.updateXxx()`
- ✅ **No DOM access**: No `document`, no `this.element`, no `querySelector`
- ✅ **No View imports**: Presenters don't import Views or other Components

**Critical: Do not extract UI presentation logic into a separate file.** The Presenter's explicit role in the MVP triad *is* to own UI presentation logic and component state. Splitting UI logic out of the Presenter creates the Hollow Presenter Anti-Pattern — the Presenter becomes a hollow pass-through proxy, adding unnecessary indirection (View → UiLogic → Presenter → Service → Store) and file explosion (4 files per component instead of 3).

**Forbidden in Presenters:**
- ❌ `document` access
- ❌ `this.element` manipulation
- ❌ `querySelector` calls
- ❌ View imports (`import { XxxView }`)
- ❌ Factory imports (`import { createXxxFactory }`)
- ❌ Direct service imports (must use `this.services.*` via DI)

**Required in Presenters:**
- ✅ `constructor(view, options)` — stores view reference, initializes `this.services = {}`, `this.signal = options.signal` (AbortSignal for auto-cleanup)
- ✅ `injectServices(services)` — receives injected services map
- ✅ `onInit(props)` — business logic, API calls, EventBus subscriptions
- ✅ `onStateChange(prev, next)` — updates View when state changes
- ✅ `setState(partialState)` — merges state and triggers `onStateChange`
- ✅ `autoDispose(cleanupFn)` — registers cleanup callbacks (unsubscribes, timers); auto-binds to `this.signal` if available
- ✅ `onTyped(eventName, handler)` — subscribes to EventBus with automatic `autoDispose()` via `this.signal`
- ✅ `destroy()` — runs all disposers, cleans up subscriptions; calls `this.abortController?.abort()`

---

### AbortSignal Integration (Automatic Lifecycle Cleanup)

To eliminate manual `autoDispose()` boilerplate and prevent memory leaks from forgotten cleanup, Presenters receive an `AbortSignal` via DI that automatically detaches all listeners, timers, and subscriptions on `destroy()`.

```javascript
// BasePresenter.js — AbortSignal support
constructor(view, options) {
  this.view = view;
  this.props = options?.props || {};
  this.services = {};
  this.state = {};
  this.disposers = [];
  this._stateSources = {};
  
  // AbortSignal from Factory (shared with View) or own controller
  this.abortController = options?.signal ? null : new AbortController();
  this.signal = options?.signal || this.abortController.signal;
}

autoDispose(cleanupFn) {
  this.disposers.push(cleanupFn);
  // If signal available, also auto-remove on abort
  if (this.signal?.addEventListener) {
    const handler = () => cleanupFn();
    this.signal.addEventListener('abort', handler, { once: true });
    this.disposers.push(() => this.signal.removeEventListener('abort', handler));
  }
}

// Convenience: EventBus subscription with auto-cleanup
onTyped(eventName, handler) {
  const unsubscribe = onTyped(eventName, handler);
  this.autoDispose(unsubscribe);
  return unsubscribe;
}

destroy() {
  this.abortController?.abort(); // Triggers all signal-bound cleanups
  this.disposers.forEach(d => d());
  this.services = {};
  this.state = {};
}
```

**Factory wiring:**
```javascript
function createXxxFactory() {
  const abortController = new AbortController();
  return createViewPresenterFactory(
    XxxView,
    XxxPresenter,
    services,
    { signal: abortController.signal } // Shared signal for View + Presenter
  );
}
```

**Benefits:**
- **Zero manual `autoDispose()`** for EventBus, timers, DOM listeners
- **Automatic cleanup** on `destroy()` via `abortController.abort()`
- **Native browser primitive** — zero runtime overhead
- **Composable** — parent/child components share signal for cascading abort

---

### UI Logic Extraction Anti-Pattern (Why Not a 4th File)

The MVP triad already cleanly divides UI responsibilities across three distinct files:

| Sub-layer | Role | What "UI Logic" Lives Here |
|-----------|------|----------------------------|
| **L3a View** | **Dumb Render Engine** | DOM/Render Logic: HTML template string creation, raw DOM event delegation, CSS toggling, DOM element updating (e.g., `view.updatePosts()`) |
| **L3b Presenter** | **UI State & Business Orchestrator** | Presentation Logic: UI state management (`loading`, `isEditing`, `error`), deriving view state from L1 Stores, mapping user actions to L2 Service calls |
| **L3c Factory** | **Lifecycle & DI Wiring** | Instantiation Logic: Creates View and Presenter instances, injects L2 Services, wires `mount`/`destroy` lifecycles |

Extracting a 4th "UI Logic" file is an anti-pattern because:

1. **Hollow Presenter Anti-Pattern:** If a separate `UiLogic.js` handles UI states and formatting, the Presenter is left doing nothing except forwarding calls between `UiLogic` and L2 Services.
2. **Unnecessary Indirection:** A simple user action requires jumping through four files (`View` → `UiLogic` → `Presenter` → `Service` → `Store`).
3. **File Explosion:** Every UI component would require four files (`WidgetView.js`, `WidgetPresenter.js`, `WidgetFactory.js`, `WidgetUiLogic.js`), drastically increasing cognitive overhead.

**Naming Convention Note:** React-style `use*` file prefixes (e.g., `useAuth.js`) are strictly forbidden in this Vanilla JS architecture. Store facade exports (e.g., `useAuthStore`) are the sole exception.

#### What to Do When a Presenter Gets Too Large

If a Presenter feels bloated with "UI logic," it usually indicates a boundary violation or poor component sizing — not a need for a fourth file. Apply these refactorings instead:

| Refactoring | When to Apply | How |
|-------------|---------------|-----|
| **Extract Pure UI Transformations to Tier 1 Utils** | Stateless UI data formatting (relative dates, string truncation, currency) | Move to `@/modules/utils/*` pure functions |
| **Delegate Domain Logic to L2 Services** | Complex business orchestration, multi-step API retries, heavy payload mapping | Move logic down to an L2 Domain Service |
| **Decompose into Sub-MVP Triads** | Component handles multiple distinct features (e.g., feed + post editing + comments) | Break into parent/child MVP components: `FeedContainer`, `PostCard`, `CommentSection` |

---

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

**Required Service Injection Pattern:**
```javascript
// Presenter constructor
constructor(view, { props }) {
  super(view, { props });
  this.services = {};          // Abstraction — will be filled by injectServices
  this.state = {};
  this.disposers = [];
}

// Factory injects services
function createFeedContainerFactory() {
  const services = ServiceRegistry.getAll();
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    { feed: services.feed }     // Service names/keys — pulled from IoC container, not concrete imports
  );
}

// Presenter uses abstraction
_loadData() {
  const data = this.services.feed();   // ✅ Via this.services, not direct import
  this.setState({ data });
}
```

### Factory Responsibilities (L3c)

Factories are **thin wrappers** that:

- ✅ **Sole constructor** of View+Presenter pairs
- ✅ Pull services from `ServiceRegistry.getAll()` (Phase 4 pattern), or receive as third argument
- ✅ Call `presenter.injectServices(services)`
- ✅ Call `presenter.onInit(props)`
- ✅ Return `{ mount(container), destroy() }` with proper ordering:
  - `presenter.destroy(); view.destroy()`
- ✅ **Inject bound methods for cross-boundary callbacks**: When passing service methods to Presenters as callables, Factories must explicitly bind them (e.g., `fetchUserQuery: search.fetchUserQuery.bind(search)`). Never pass unbound instances to be invoked as functions — this crashes when the service attempts to access private fields (`this.#repo`).
- ✅ **No business logic**, no DOM building, no service implementation
- ✅ **No View class imports** — factories are framework glue only

**Forbidden in Factories:**
- ❌ Business logic
- ❌ DOM building
- ❌ Service implementation
- ❌ View class importing other Views
- ❌ Fetching `*Repository` instances from the `ServiceRegistry` to pass to Presenters. Factories should only inject the top-level Domain Services into the Presenter.

**Required in Factories:**
- ✅ `createViewPresenterFactory(ViewClass, PresenterClass, services)`
- ✅ Proper mount/destroy ordering
- ✅ Service injection before `onInit()` call
- ✅ Inject bound methods for all service methods passed to Presenters


## Component Dependency Diagram

```text
L5 App Composition        (App.js, bootstrap.js, pages)
    ↓ (uses factories + ServiceRegistry)
L3c Factories             (FeedContainerFactory, PostCardFactory, etc.)
    ↓ (inject services + onInit)
L3b Presenters            (FeedContainerPresenter, PostCardPresenter, etc.)
    ↓ (inject services from L0 + call L1/L2)
L1 Global State / Data    (zustand stores, api/*,
                         data/*Service hooks)
    ↓ (fetchers, no DOM access)
L0 Core Foundations       (BaseView, BasePresenter,
                         ViewPresenterFactory,
                         ServiceRegistry, EventBus,
                         delegation, dom utils)
```

### Communication Patterns

#### View → Presenter
- Constructor `props`: `{ post, chatId, notification, ... }`
- `props.onXxx?.()` callbacks (e.g., `onLikeClick`, `onEditClick`)
- `setProps()` for prop-only changes

#### Presenter → View
- `view.updateXxx()` methods (e.g., `view.updateLikeCount(n)`, `view.showEditForm()`)
- `view.setXxx()` setters (e.g., `view.setData(posts)`, `view.setError(error)`)
- `onStateChange(prev, next)` — called by `presenter.setState()`

#### Presenter → Services
- `this.services.xxxFn()` — injected service calls
- Example: `this.services.feed()`, `this.services.post(postId)`, `this.services.chat(chatId)`

#### View → Presenter (Event Bus)
- Presenters subscribe: `on(EVENT.EVENT_NAME, handler)` with `autoDispose()`
- Example: `on(EVENT.POST_LIKE_CLICKED, handler)`, `on(EVENT.POST_DELETED, handler)`

#### Sibling Components
- **Never import each other** — use EventBus or props callbacks
- Example: `EVENT.POST_CREATED` published by one component, subscribed by another via EventBus

#### Component → Router/Navigation
- Factory `mount(container)` returns `view.element`
- Pages call `instance.destroy()` on navigation (recursive — children + disposers)
- Router calls `currentInstance.destroy()` on route change

## Dependency Rules (Component-Level)

```text
- Views (L3a) must NOT import:
    • Services (L2) — transport/I/O must go through `this.services.*` DI
    • Stores (L1 beyond props)
    • Sibling Views
    • document (use `this.$()` instead)
    • EventBus `on()` for business logic
    • ❌ Tier 2 Infrastructure modules directly (`websocket`, `network`, `pwa`, `persistence`)
    • ❌ Tier 3 facades for business logic — only UI state checks/navigation

- Presenters (L3b) must NOT touch:
    • DOM (no document, no this.element, no querySelector)
    • View imports
    • Factory imports
    • ❌ Direct service imports (must use `this.services.*` via DI)
    • ❌ Tier 2 Infrastructure modules directly
    • ❌ Tier 3 facades for business validation — use L2 Validation Service instead
    • ✅ May conditionally use Tier 3 facades for UI state checks (e.g., `validation.validate()`)

- Factories (L3c) must NOT contain:
    • Business logic
    • DOM building
    • ❌ Service implementation
    • ❌ Direct module consumption — all services must come via DI or `ServiceRegistry.getAll()`

- Services (L2) must NOT import:
    • Views
    • Presenters
    • Factories

- L0 Core Foundations must NOT import anything from L1-L5

- Cross-component traffic: EventBus or props callbacks only
  (never direct sibling imports)

- Event listeners: prefer this.delegate(); 
  any raw addEventListener must be paired with 
  autoDispose(() => removeEventListener(...))

- Rendering: setProps/patchProps for prop-only changes;
  render() only for mount or structural change;
  virtualize with IntersectionObserver for large feeds

- Animations: transform / opacity (+ will-change), 
  never top/left/height loops;
  heavy work (large STOMP JSON, image compression, 
  search index) goes to Web Workers, never the UI thread

- **Module Tier Compliance**: Views/Presenters/Factories must follow the 3-Tier Module Categorization Model — Tier 1 utilities may be imported directly; Tier 2 and Tier 3 modules must be accessed through appropriate layer boundaries (L2 DI for Tier 2, conditional facade usage for Tier 3 in UI contexts only).
```
---

## Enforcement Checklist

Before committing any component file, verify:

### MVP Triad Structure
- [ ] Component has exactly 3 files: `XxxView.js`, `XxxPresenter.js`, `createXxxFactory.js` (`Rule 1`)
- [ ] No 4th "UI Logic" file exists (`Rule 6`)
- [ ] No `use*` prefix file names (store facade exports like `useAuthStore` are the sole exception) (`Rule 1`)

### File Size Limits
- [ ] Factory ≤ 100 lines (`Rule 1`)
- [ ] View ≤ 300 lines (`Rule 1`)
- [ ] Presenter ≤ 300 lines (`Rule 1`)

### View (L3a)
- [ ] No service imports, store imports, fetch calls, EventBus business subscriptions (`Rule 3`)
- [ ] No `document.querySelector` — uses `this.$()` only (`Rule 3`)
- [ ] Only DOM rendering, event delegation, and update methods (`Rule 3`)
- [ ] Fully overriding `render()` without `super.render()` is approved ONLY when View uses `mountChildren`/`bindEvents` composition (`Rule 3`)

### Presenter (L3b)
- [ ] No DOM access, no View/Factory imports, no direct service imports (`Rule 4`)
- [ ] UI state (`loading`, `isEditing`, `error`) lives in `this.state` (`Rule 4`, `Rule 8`)
- [ ] Uses `this.services.*` for all service calls (`Rule 4`)
- [ ] Implements `constructor`, `injectServices`, `onInit`, `onStateChange`, `setState`, `autoDispose`, `destroy` (`Rule 4`)
- [ ] No raw network I/O, payload normalization, domain validation, realtime handling, offline queuing, retry logic (`Rule 7`)
- [ ] **No direct consumption or DI injection of L2 Repositories** (`Rule 4`)

### Factory (L3c)
- [ ] No business logic, DOM building, service implementation (`Rule 5`)
- [ ] Pulls services from `ServiceRegistry.getAll()` or receives as arg (`Rule 5`)
- [ ] Calls `injectServices()` before `onInit()` (`Rule 5`)
- [ ] Returns `{ mount, destroy }` with `presenter.destroy(); view.destroy()` ordering (`Rule 5`)
- [ ] **No fetching `*Repository` instances from the `ServiceRegistry`** (`Rule 5`)
- [ ] **Injects bound methods for all service methods passed to Presenters** (`Rule 5`)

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
- [ ] **Presenters must NOT consume Repositories → Services (L2) consume Repositories → Repositories consume Tier 2 Cache** (`Rule 10`)

### LSP Contracts
- [ ] Presenters extending base classes implement `super.destroy()` in `destroy()` and `super.setState()` in `setState()`

---

## Related Documentation

- [`docs/architecture/component-architecture.md`](./../architecture/component-architecture.md) — Canonical specification with full MVP triad, lifecycle, and anti-pattern guidance.
- [`docs/architecture/service-layer-architecture.md`](./../architecture/service-layer-architecture.md) — L2 Service contract that Presenters consume via DI.
- [`docs/architecture/layered-architecture.md`](./../architecture/layered-architecture.md) — Layer reference (`L0`–`L5`) and dependency direction rules.
- [`docs/rules/layered-architecture-rules.md`](./layered-architecture-rules.md) — Enforceable rules for all architecture layers.
- [`docs/rules/service-layer-architecture-rules.md`](./service-layer-architecture-rules.md) — Enforceable rules for L2 Services.
- [`docs/rules/component-architecture-rules.md`](./component-architecture-rules.md) — Enforceable rules for L3 MVP components.
- [`docs/patterns/ui/error-boundaries.md`](../patterns/ui/error-boundaries.md) — Three-tier error boundary implementation.
- [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging.


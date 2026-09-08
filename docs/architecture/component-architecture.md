# UI Components Architecture (MVP Pattern)

## Overview
This document describes the UI component architecture following the Model-View-Presenter (MVP) pattern. The architecture achieves strict decoupling between component View and component logic, where Views are "dumb" render engines and Presenters handle all business logic, state management, and network subscriptions.

The architecture is organized into three sub-layers within L3 (MVP Components):

```text
L3a — View (dumb render engine)       ← Tier 1 utils only; Tier 2/3 via L2 DI
L3b — Presenter (business logic + state mgmt)  ← Tier 1 utils; Tier 3 facades cond.; Tier 2 via L2 DI
L3c — Factory (View + Presenter lifecycle wiring)  ← Tier 1 utils direct; Tier 2/3 via DI
```

### Module Tiering & Component Imports

To maintain strict layer boundaries and avoid unnecessary boilerplate, components interact with modules according to the 3-Tier Module Categorization Model[cite: 13]:

| Component Layer | Tier 1 (Pure Utils) | Tier 2 (Infra/Transport) | Tier 3 (Cross-Cutting Facades) |
|-----------------|----------------------|--------------------------|--------------------------------|
| **L3a View**    | ✅ Direct import allowed (`@/modules/utils/*`) | ❌ FORBIDDEN — access via L2 Services (`this.services.*`) only | ⚠️ Conditional — Tier 3 facades only for UI state checks/navigation |
| **L3b Presenter** | ✅ Direct import allowed | ❌ FORBIDDEN — must access transport/I/O via L2 DI (`this.services.*`) | ✅ Conditional — may use facade methods for UI checks (e.g., `validation.validate()`) |
| **L3c Factory** | ✅ Direct import allowed | ❌ FORBIDDEN — no direct module consumption | ✅ Allowed — may reference facade APIs for wiring configuration |

```
L3a — View (dumb render engine)
L3b — Presenter (business logic + state management)
L3c — Factory (View + Presenter lifecycle wiring)
```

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

### Dedicated Validation & Error Isolation

- **Dedicated validation service:** Extract complex input validation from Presenters into a dedicated L2 Validation Service. This keeps Presenters purely focused on flow coordination and keeps validation logic easily testable.
- **Orchestrator error boundaries:** Wrap Presenter `onInit` and data parsing in L5 View Orchestrators with `try/catch` to catch localized failures. Destroy the broken component pair and mount a fallback UI without crashing the entire routing layer.
- **State derivation rule:** Presenters must read domain data from L1 Global State, never maintain isolated copies that can drift out of sync.

### Offline Sync Conflict Resolution (L2)

- **Deterministic merging strategy:** Establish a formal conflict resolution strategy within the L2 `OfflineQueue`. If a user mutates a post offline, but a real-time STOMP event updates the exact same post upon reconnection, the system needs a strict rule (e.g., server-timestamp wins or client-override) before flushing the queue.
- **Conflict precedence rules:** Define explicit precedence (e.g., `serverTimestamp > clientTimestamp`) so that `OfflineQueue.flush()` always applies mutations in a deterministic order, preventing silent data corruption or conflicting UI state.
- **Idempotent mutation markers:** Tag enqueued mutations with unique IDs and timestamps so that duplicate or out-of-order replays can be safely dropped without violating application invariants.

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
- ✅ `bindEvents()` — captures raw events, forwards via delegation or props callbacks
- ✅ Update methods: `updatePosts()`, `updateLoading()`, `updateError()`, `updateLikeCount()`, `showEditForm()`, `hideEditForm()`, etc.
- ✅ `setProps()` — for incremental prop updates via `patchProps()`
- ✅ `setError()`, `setData()`, `setLoaded()`, etc. — state setters

### Presenter Responsibilities (L3b)

Presenters are **pure JS objects with no DOM access** that:

- ✅ **Own component state**: `this.state = { ... }`
- ✅ **Call L2 Services + L1 Stores**: API calls, payload transforms, validation
- ✅ **Subscribe to EventBus**: `on(EVENT.EVENT_NAME, handler)` with `autoDispose()` cleanup
- ✅ **Drive View via update API**: `onStateChange(prev, next)` calls `view.updateXxx()`
- ✅ **No DOM access**: No `document`, no `this.element`, no `querySelector`
- ✅ **No View imports**: Presenters don't import Views or other Components

**Forbidden in Presenters:**
- ❌ `document` access
- ❌ `this.element` manipulation
- ❌ `querySelector` calls
- ❌ View imports (`import { XxxView }`)
- ❌ Factory imports (`import { createXxxFactory }`)
- ❌ Direct service imports (must use `this.services.*` via DI)

**Required in Presenters:**
- ✅ `constructor(view, options)` — stores view reference, initializes `this.services = {}`
- ✅ `injectServices(services)` — receives injected services map
- ✅ `onInit(props)` — business logic, API calls, EventBus subscriptions
- ✅ `onStateChange(prev, next)` — updates View when state changes
- ✅ `setState(partialState)` — merges state and triggers `onStateChange`
- ✅ `autoDispose(cleanupFn)` — registers cleanup callbacks (unsubscribes, timers)
- ✅ `destroy()` — runs all disposers, cleans up subscriptions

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
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    { feed: feedService }     // Service names/keys — not concrete imports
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
- ✅ **No business logic**, no DOM building, no service implementation
- ✅ **No View class imports** — factories are framework glue only

**Forbidden in Factories:**
- ❌ Business logic
- ❌ DOM building
- ❌ Service implementation
- ❌ View class importing other Views

**Required in Factories:**
- ✅ `createViewPresenterFactory(ViewClass, PresenterClass, services)`
- ✅ Proper mount/destroy ordering
- ✅ Service injection before `onInit()` call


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


# Layered Project Architecture (Post MVP-Decoupling Refactor)

Projected final architecture after `docs/plans/mvp-decoupling-refactoring-plan.md` is complete.

Source of truth for implementation order: the refactoring plan.
This document describes the target layering, per-layer responsibilities,
and allowed communication / dependency directions.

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

Cross-cutting: Testing / lint (`test/`, `npm run lint`, `NODE_OPTIONS=--experimental-vm-modules jest`).
Baseline: 112 suites / 1020 tests green; keep green after each phase.

## L0 — Core Foundations (`src/core/`)

Files: `BaseView.js`, `BasePresenter.js`, `ViewPresenterFactory.js`,
`ServiceRegistry.js`, `EventBus.js`, `delegation.js`, `dom.js`,
`queryCache.js`, `createStore.js`, `Signal.js`, `AbortManager.js`,
`escapeHtml.js`, `mergeDeep.js`, `Router.js` (routing primitive only).

Responsibilities:

- `BaseView`: strict lifecycle `instantiate -> render -> bindEvents -> destroy`.
  Provides `template()`, `render()`, `mountChildren()`, `bindEvents()`,
  `setProps(partial)` + `patchProps(prev,next)` no-op hook,
  `delegate(actionMap)`, `autoDispose(fn)`, `destroy()`,
  scoped `$()` / `$$()`.
- `BasePresenter`: pure JS, no DOM. Owns `state`, `services`,
  `injectServices()`, `setState()` + `onStateChange()`,
  `autoDispose()`, `destroy()`.
- `ViewPresenterFactory.createViewPresenterFactory(View, Presenter, services)`:
  only place that constructs View+Presenter pairs and wires `mount/destroy`.
- `ServiceRegistry`: `register(name, svc)`, `get(name)`, `getAll()`.
- `EventBus`: centralized pub/sub (`POST_CREATED`, `WS_CONNECTED`, etc.).
- `delegation.js`: `createDelegationTracker(element, actionMap)`.
- `queryCache.js`, `createStore.js`, `Signal.js`: cache/store primitives.

Depends on: nothing in the app.

Used by: all upper layers.

Forbidden: importing `src/services/*`, `src/components/*/`, `src/api/*`,
`src/pages/*`; any `document.querySelector` (use `this.$`).

## L1 — Global State / Data Access

Files: `src/services/store/zustand.js`, `src/services/data/use*Data.js`,
`src/api/*`, `src/constants/*`.

Responsibilities:

- Own shared client state (auth, chat, feed snapshots) and fetch/transform helpers.
- No DOM access, no View imports, no STOMP lifecycle.
- Expose subscribe/get/mutate APIs consumed by L2 and L3-Presenter only.

Depends on: L0 only (`createStore`, `queryCache`, `Signal`).

Used by: L2 Services, L3 Presenters.

Forbidden: importing Views, Presenters, Factories, Router pages; direct DOM work.

## L2 — Services

Files: `src/services/socket/StompService.js` (singleton),
`src/services/socket/OfflineQueue.js`, `src/services/socket/useSocket.js`,
`src/services/hook/*/*Service.js` (e.g. `feed/feedService.js`,
`feed/postService.js`, `feed/reactionService.js`, `chat/chatService.js`),
`src/services/pwaService.js`, `src/services/errorService.js`.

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

## L3 — MVP Components (`src/components/{domain}/{component-name}/`)

Split into three sub-roles. This is the main output of plan Phases 2-3.

### State Management Discipline (L3b)

- **Unidirectional flow:** If a post is liked, the Presenter must immediately dispatch the mutation to L1 Global State. All relevant Presenters should derive their state from L1 — never maintain isolated, divergent copies of domain data.
- **EventBus scope:** Limit the L0 `EventBus` to transient, app-wide signals (e.g., `APP_OFFLINE`, `WS_RECONNECTING`). Do not pass heavy data payloads through the EventBus; this creates invisible dependencies and race conditions that bypass L1 entirely.
- **State derivation rule:** Presenters must read domain data from L1 Stores, not from sibling Views or local `this.state` caches that can drift out of sync.

Examples: `feed/feed-container/FeedContainer.js`, `feed/post-card/PostCard.js`,
`chat/*`, `notification/NotificationContainer.js`,
`shared/*` leaf views (`PostStats.js`, `CountdownTimer.js`, `UserAvatar.js`).

Responsibilities:

- `template()` HTML string, `render()`, `mountChildren()`,
  `bindEvents()` that only captures raw DOM events and forwards via
  `this.delegate({...})` or `props.onXxx?.()`.
- Incremental updates only: `patchProps(prev,next)` updates targeted nodes
  (e.g. `element.querySelector('.count').textContent = newCount`).
  `setProps()` for prop-only changes; full `render()` only for initial
  mount or structural template change.
- Expose narrow update API for Presenter: `updatePosts()`,
  `updateLikeCount()`, `showEditForm()` / `hideEditForm()`, etc.
- Scoped DOM only: `this.element.querySelector` / `this.$()`.

Depends on: L0 only (`BaseView`, delegation).

Forbidden: service imports, store imports, `fetch`, STOMP subscribe,
EventBus subscribe for business logic, business state, `document.querySelector`.

### L3b — Presenter (brain, no DOM)

Examples: `*Presenter.js` next to each View
(e.g. `FeedContainerPresenter.js`, `PostCardPresenter.js`;
already-present examples: `ConnectionBannerPresenter.js`,
`FollowTogglePresenter.js`, `SettingContainerPresenter.js`).

Responsibilities:

- Own component state (`this.state`), call L2 Services + L1 Stores,
  handle STOMP/API payloads, validation, transforms.
- Subscribe to `EventBus` (`POST_CREATED`, `CHAT_MESSAGE_RECEIVED`, etc.)
  with `autoDispose`.
- Drive View via its update API in `onStateChange(prev,next)`.
- No `document`, no `this.element`, no `querySelector`.

Depends on: L0 (`BasePresenter`), L1 + L2 (via injected `services`).

Communication:

- Presenter -> View: direct interface calls (`view.setLikeCount(n)`).
- View -> Presenter: constructor `props`, `setProps()`, `props.onXxx` callbacks.
- Presenter -> Services/Stores: direct calls on injected services.
- Services -> Presenter: callbacks / promises / EventBus events.
- Sibling Views: never import each other; use EventBus or props callbacks.

### L3c — Factory (wiring only)

Examples: `*Factory.js` next to each pair
(e.g. `FeedContainerFactory.js`, `ChatContainerFactory.js`).

Responsibilities:

- Sole constructor of View+Presenter pairs.
- Pull services from `ServiceRegistry.getAll()` (Phase 4 pattern),
  call `presenter.injectServices(services)`, call `presenter.onInit(props)`.
- Return `{ mount(container), destroy() }` with
  `presenter.destroy(); view.destroy();` ordering.
- No business logic, no DOM building.

Depends on: L0 (`ViewPresenterFactory`, `ServiceRegistry`), L3a+L3b classes.

Used by: L5 Router/pages.

## L3b — Presenter Validation & Error Isolation

- **Dedicated validation service:** Extract complex input validation from Presenters into a dedicated L2 Validation Service. This keeps Presenters purely focused on flow coordination and keeps validation logic easily testable.
- **Orchestrator error boundaries:** Wrap Presenter `onInit` and data parsing in L5 View Orchestrators with `try/catch` to catch localized failures. Destroy the broken component pair and mount a fallback UI without crashing the entire routing layer.
- **State derivation rule:** Presenters must read domain data from L1 Global State, never maintain isolated copies that can drift out of sync.

## Offline Sync Conflict Resolution (L2)

- **Deterministic merging strategy:** Establish a formal conflict resolution strategy within the L2 `OfflineQueue`. If a user mutates a post offline, but a real-time STOMP event updates the exact same post upon reconnection, the system needs a strict rule (e.g., server-timestamp wins or client-override) before flushing the queue.
- **Conflict precedence rules:** Define explicit precedence (e.g., `serverTimestamp > clientTimestamp`) so that `OfflineQueue.flush()` always applies mutations in a deterministic order, preventing silent data corruption or conflicting UI state.
- **Idempotent mutation markers:** Tag enqueued mutations with unique IDs and timestamps so that duplicate or out-of-order replays can be safely dropped without violating application invariants.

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

## Dependency rules (enforced)

Allowed direction is strictly downward (higher number may depend on lower
number; never upward):

```text
L5 -> L3c -> { L3a, L3b } -> L2 -> L1 -> L0
L4 <-> L2 (platform API boundary only)
```

- Views (L3a) must not import Services (L2), Stores (L1 beyond props),
  sibling Views, or `document`.
- Presenters (L3b) must not touch DOM or import Views/Factories/Router.
- Services (L2) must not import Views/Presenters/Factories.
- L0 must not import anything from L1-L5.
- Cross-component traffic goes via EventBus (L0) or props callbacks,
  never via direct sibling imports.
- Event listeners: prefer `this.delegate()`; any raw `addEventListener`
  must be paired with `autoDispose(() => removeEventListener(...))`.
- Rendering: `setProps/patchProps` for prop-only changes; `render()` only
  for mount or structural change; never keep thousands of feed nodes
  (virtualize with `IntersectionObserver`; existing `shared/VirtualList.js`,
  `InfinateScrollContainer.js` are the extension points).
- Animations: `transform` / `opacity` (+ `will-change`), never `top/left/height`
  loops; heavy work (large STOMP JSON, image compression, search index)
  goes to Web Workers, never the UI thread.

## Mapping to refactoring plan phases (why this order is efficient)

- Phase 1 builds L0 (`BasePresenter`, `ViewPresenterFactory`,
  `ServiceRegistry`, bootstrap registration). Zero app dependencies,
  so it can land first with no rework risk.
- Phases 2-3 build L3a+L3b+L3c per component batch (feed, chat,
  notification). Each batch depends only on L0; batches are independent
  and parallelizable.
- Phase 4 wires L2 -> L3 via DI (factories pull from `ServiceRegistry`).
  Placed after the pair structure exists, so DI is additive, not restructuring.
- Real-time/PWA steps build L4 + harden L2 singleton (`StompService`
  reconnect/backoff/heartbeat, `OfflineQueue.enqueueAndSync`).
  Presenters consume them via injection, so L4 can land without View churn.
- Phase 5 wires L5 (routes use factories). Last app wiring step, so
  navigation never breaks mid-refactor.
- Phase 6 verifies cross-cutting (presenter unit tests with mocked View +
  mocked services; View+Presenter integration; lint + full jest suite).

## Success criteria traceability

- No View contains API/STOMP/state logic -> enforced by L3a Forbidden list.
- All Presenters pure JS, no DOM -> enforced by L3b Forbidden list.
- Services injected, not imported by Views -> L2 DI rule + L3a Forbidden list.
- Factory lifecycle used everywhere -> L3c sole-constructor rule + L5 route rule.
- Functionality preserved + tests green -> L5 destroy-chain + cross-cutting suite.

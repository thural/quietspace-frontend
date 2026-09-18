# Single Responsibility Principle (SRP)

## Overview
The Single Responsibility Principle states that a class should have only one reason to change — meaning it should have only one job or responsibility. In the MVP decoupling refactoring, this principle is fundamental to achieving a clean separation between Views and Presenters.

**Required**: File size limits (Factory ≤100, View ≤300, Presenter ≤300), Module tier compliance matrix, AbortSignal integration, no 4th "UI Logic" file, 3-tier error boundaries, component lifecycle enforcement.

## Application in Vanilla JS MVP

### MVP Triad File Structure (Rule 1)

Every component **must** consist of exactly three files:

| File | Suffix | Layer | Responsibility |
|------|--------|-------|----------------|
| `XxxView.js` | `View` | L3a | Template, render, bindEvents, update methods |
| `XxxPresenter.js` | `Presenter` | L3b | State, onInit, onStateChange, service calls |
| `createXxxFactory.js` | `Factory` | L3c | Creates View+Presenter, injects services, returns `{ mount, destroy }` |

**Forbidden:** Creating a 4th "UI Logic" file (e.g., `XxxUiLogic.js`). The Presenter **is** the UI logic owner. See Rule 6.

### File Size Limits (Enforceable Hard Limits)

| Sub-layer | Target | Hard Limit | Violation Signal |
|-----------|--------|------------|------------------|
| **L3c Factory** | 30–60 lines | **100 lines** | Inline DOM assembly or business logic in factory |
| **L3a View** | 100–200 lines | **300 lines** | Massive template or manual sub-view lifecycle management |
| **L3b Presenter** | 120–220 lines | **300 lines** | Domain validation, payload transformation, or excessive sub-view orchestration in Presenter |

**Enforcement:** Lint rule or CI check should fail if any component file exceeds its hard limit.

### Module Tier Compliance (Rule 2)

| Component Layer | Tier 1 (Pure Utils) | Tier 2 (Infra/Transport) | Tier 3 (Cross-Cutting Facades) |
|-----------------|----------------------|--------------------------|--------------------------------|
| **L3a View** | ✅ Direct import (`@/modules/utils/*`) | ❌ FORBIDDEN — access via `this.services.*` DI only | ⚠️ Conditional — UI state checks / navigation only |
| **L3b Presenter** | ✅ Direct import | ❌ FORBIDDEN — must use `this.services.*` DI | ✅ Conditional — UI checks (e.g., `validation.validate()`) |
| **L3c Factory** | ✅ Direct import | ❌ FORBIDDEN — no direct module consumption | ✅ Allowed — facade APIs for wiring config |

**Forbidden:** Views importing Services, Stores, or Tier 2 modules directly.

---

### View Class (SRP Compliance) — Dumb Render Engine (Rule 3)

The View class should **only** handle DOM rendering and nothing else:

```javascript
// ✅ SRP-Compliant View
export class PostCardView extends BaseView {
  constructor(props = {}) {
    super(props);
    // ✅ No service calls, no EventBus subscriptions, no DOM access
    // ✅ Only initialize state, no side effects
  }

  template() {
    return `<div class="post-card" data-action="post-card"></div>`;
  }

  render() {
    // ✅ Only DOM rendering
    this.element = document.createElement('div');
    // ... render children
    return this.element;
  }

  bindEvents() {
    // ✅ Only event delegation, no business logic
    this.delegate({ like: ... });
  }
}
```

### AbortSignal Integration (Required for Views - Rule 3)

- **Required**: View MUST receive `signal` (AbortSignal) via constructor options
- **Required**: All `addEventListener` calls MUST use `{ signal: this.signal }`
- **Required**: `delegate()` MUST bind `this.signal` to all delegated listeners
- **Required**: `destroy()` MUST call `this.abortController?.abort()` for automatic cleanup
- **Required**: View constructor MUST create `this.abortController = new AbortController()` and `this.signal = this.abortController.signal` if not provided

---

### Presenter Class (SRP Compliance) — UI State & Business Orchestrator (Rule 4)

The Presenter class handles **all business logic**, keeping the View dumb:

```javascript
// ✅ SRP-Compliant Presenter
export class PostCardPresenter extends BasePresenter {
  constructor(view, { props }) {
    super(view, { props });
    this.state = {
      postData: null,
      showEditForm: false,
    };
  }

  onInit(props) {
    // ✅ All business logic here
    this._postData = this.services.post(props.post);
    this.setState({ postData: this._postData });

    // ✅ Event subscriptions using onTyped for auto-cleanup via signal
    this._onLikeClick = (event) => {
      if (event.detail.postId !== props.post.id) return;
      const handleReaction = this.services.reaction(props.post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
    this.onTyped(EVENT.POST_LIKE_CLICKED, this._onLikeClick);
  }
}
```

### AbortSignal Integration (Required for Presenters - Rule 4)

- **Required**: Presenter MUST receive `signal` (AbortSignal) via constructor options (shared with View)
- **Required**: Presenter MUST create `this.abortController = new AbortController()` and `this.signal = this.abortController.signal` if not provided via options
- **Required**: All EventBus subscriptions MUST use `onTyped()` which auto-registers cleanup via `this.signal`
- **Required**: All timers/intervals MUST use `this.signal` for automatic cleanup
- **Required**: `destroy()` MUST call `this.abortController?.abort()` for automatic cleanup of all signal-bound resources
- **Forbidden**: Manual cleanup code in `destroy()` when `this.signal` handles it automatically
- **Forbidden**: Manual `autoDispose()` for EventBus subscriptions — use `onTyped()` which auto-binds to signal

---

## L2/L3 Boundary — What Belongs Where (Rule 7)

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

## Three-Tier Error Boundary Enforcement (Rule 7a)

Error containment is structurally guaranteed across three tiers:

| Tier | Layer | Responsibility |
|------|-------|----------------|
| **1** | **L3c Factory** | Wrap `presenter.onInit()` in try/catch; on failure, destroy both Presenter+View, re-throw |
| **2** | **L3b Presenter** | `createPresenterErrorBoundary()` wraps `onInit`; calls `view.setError()` or `onFallback()` for inline UI fallback |
| **3** | **L5 Router** | Wraps component mounting in try/catch; mounts inline fallback with retry button on catastrophic failure |

**Required**: All three tiers implemented.
**Forbidden**: Presenters/Factories handling errors outside their designated tier.
**Required**: Utilities `destroyComponentPair(presenter, view)` and `mountFallbackUI({ container, message, onRetry })` used for safe teardown and fallback rendering.

---

## UI Logic Extraction Anti-Pattern (No 4th File) (Rule 6)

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

## Component Lifecycle (Enforced by Factory) (Rule 11)

1. **Factory creates View instance**: `new ViewClass(props)`
2. **Factory creates Presenter instance**: `new PresenterClass(view, { props, signal })`
3. **Presenter injects services**: `presenter.injectServices(services)`
4. **Presenter initializes**: `presenter.onInit(props)`
5. **Factory returns `{ mount, destroy }`**:
   - `mount(container)`: `container.appendChild(view.render())`
   - `destroy()`: `presenter.destroy(); view.destroy()`

---

## Dependency Rules (Component-Level) (Rule 10)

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

## Violation Example (Anti-Pattern)
```javascript
// ❌ SRP Violation - View has multiple responsibilities
export class PostCardView extends BaseView {
  constructor({ post }) {
    super({ post });
    this._postData = postService(post);           // ❌ Business logic in constructor
    this._handleLikeClick = (event) => {          // ❌ Business logic
      const handleReaction = reactionService(post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
  }

  bindEvents() {
    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, this._handleLikeClick));  // ❌ EventBus sub in View
  }
}
```

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Maintainability** | Each component has one reason to change — Views only change for UI/UX, Presenters only change for business logic |
| **Testability** | Views can be tested in isolation with mock DOM; Presenters can be tested with mocked Views |
| **Reusability** | Views can be reused with different Presenters; Presenters can be swapped without affecting View DOM structure |
| **Clear Ownership** | Team members know exactly where to make changes — UI goes to Views, logic goes to Presenters |
| **File Size Limits** | Enforced limits prevent bloated components (Factory ≤100, View ≤300, Presenter ≤300) |
| **Tier Compliance** | Module tier matrix enforces proper dependency direction |
| **AbortSignal Safety** | Automatic cleanup prevents memory leaks |
| **No UI Logic Files** | Presenter owns all UI logic — no 4th file indirection |
| **3-Tier Error Boundaries** | Structured error containment at Factory, Presenter, Router levels |

## In The Codebase

### Files Following SRP
- `src/core/BaseView.js` — Foundation with lifecycle hooks only, no business logic
- `src/core/BasePresenter.js` — Foundation for state management and service injection only
- `src/components/feed/post/PostCard.js` — View only renders HTML, delegates events to props
- `src/components/feed/post/PostCardPresenter.js` — Handles likes, forms, reactions, EventBus subscriptions

### Violations (Known Deferred)
- Some Views still have constructor side effects (data fetching, EventBus subscriptions)
- These are tracked as known deviations and planned for future fixes
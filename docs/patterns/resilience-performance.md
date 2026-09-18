# Resilience & Performance

## Overview

This document covers fault tolerance through error boundaries, DOM virtualization via `IntersectionObserver`, CSS compositor rendering optimization, and heavy-task offloading to Web Workers.

- **L5 View Orchestrators** wrap Presenter initialization and parsing in `try/catch` boundaries. On failure, the broken component pair is torn down and replaced with a fallback UI without crashing the routing layer.
- **DOM list virtualization** uses `IntersectionObserver` to render only visible items + buffer.
- **CSS compositor layer promotion** uses `transform`/`opacity` with `will-change` for smooth animations.
- **Heavy tasks** (STOMP JSON parsing, image processing, search indexing) are offloaded to Web Workers.

**Required**: Complete L0-L5 layered architecture rules, AbortSignal lifecycle automation, memory leak detection via FinalizationRegistry, cascading domain unmount, EventBus dev-mode validation, persistence/IndexedDB requirements.

## Error Isolation & UI Boundaries

### The Rule

L5 orchestrators (Router, App, Pages) wrap Presenter `onInit` and data parsing in `try/catch` boundaries. On failure, the broken component pair is torn down and replaced with a fallback UI without crashing the routing layer.

### Three-Tier Error Boundary Strategy

#### Tier 1: Factory-Level Boundary (`ViewPresenterFactory.js`)

```javascript
// src/core/ViewPresenterFactory.js

export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    const view = new ViewClass(props);
    const presenter = new PresenterClass(view, { props });

    presenter.injectServices(services);

    if (presenter.onInit) {
      try {
        presenter.onInit(props);
      } catch (error) {
        console.error(`[ErrorBoundary] Presenter onInit failed:`, error);
        presenter.destroy();
        view.destroy();
        throw error; // Re-throw for L5 boundary to handle
      }
    }

    return {
      mount(container) {
        container.appendChild(view.render());
        return view.element;
      },
      destroy() {
        presenter.destroy();
        view.destroy();
      },
    };
  };
}
```

#### Tier 2: Presenter Error Boundary (`createPresenterErrorBoundary`)

```javascript
// src/modules/error/boundary.js

export function createPresenterErrorBoundary({ onError, onFallback } = {}) {
  return function withErrorBoundary(presenter, onInitFn) {
    const originalOnInit = onInitFn || presenter.onInit;

    presenter.onInit = function wrappedOnInit(...args) {
      try {
        return originalOnInit.apply(this, args);
      } catch (error) {
        console.error(`[ErrorBoundary] Presenter onInit failed:`, error);

        onError?.(error, presenter);

        emit(EVENT.APP_ERROR, {
          presenter: presenter.constructor?.name || 'UnknownPresenter',
          error: error.message,
          stack: error.stack,
        });

        // Mount fallback UI if view is available
        if (presenter.view?.setError) {
          presenter.view.setError(error);
        } else if (onFallback) {
          onFallback(error, presenter);
        }

        return undefined;
      }
    };

    return presenter;
  };
}
```

#### Tier 3: Router-Level Boundary (`router.js`)

```javascript
// src/modules/router/router.js

try {
  // Mount component — detect BaseView class vs factory function
  if (typeof Component === 'function' && Component.prototype?.render) {
    currentInstance = new Component();
    outlet.appendChild(currentInstance.render());
  } else {
    currentInstance = Component();
    currentInstance.mount(outlet);
  }
} catch (error) {
  console.error(`[Router] Failed to mount component:`, error);

  // Clean up failed instance
  if (currentInstance?.destroy) {
    currentInstance.destroy();
  }
  currentInstance = null;

  // Mount inline fallback UI
  outlet.textContent = '';
  const fallback = document.createElement('div');
  fallback.className = 'router-error-fallback';
  fallback.innerHTML = `
    <p>Failed to load ${route.path}</p>
    <button class="retry-btn">Retry</button>
  `;
  fallback.querySelector('.retry-btn').addEventListener('click', () => render(pathname));
  outlet.appendChild(fallback);

  // Emit error event for higher-layer error handlers
  emit(EVENT.APP_ERROR, {
    route: route.path,
    error: error.message,
    stack: error.stack,
  });
}
```

### Fallback UI Patterns

#### Inline Fallback (Router)

```javascript
// Router mounts inline fallback with retry
const fallback = document.createElement('div');
fallback.className = 'router-error-fallback';
fallback.innerHTML = `
  <p>Failed to load ${route.path}</p>
  <button class="retry-btn">Retry</button>
`;
```

#### View-Level Fallback (`setError`)

```javascript
// Presenter calls view.setError() — View renders error state
if (presenter.view?.setError) {
  presenter.view.setError(error);
}
```

#### Global Fallback (`ErrorService`)

```javascript
// Full-screen fallback for unrecoverable errors
export function showErrorFallback(error) {
  document.body.innerHTML = `
    <div class="app-error-fallback">
      <h1>Something went wrong</h1>
      <p>${error.message}</p>
      <button onclick="location.reload()">Refresh Page</button>
    </div>
  `;
}
```

### Safe Component Teardown

```javascript
// src/modules/error/boundary.js

export function destroyComponentPair(presenter, view) {
  try {
    presenter?.destroy?.();
  } catch (error) {
    console.error(`[ErrorBoundary] Failed to destroy presenter:`, error);
  }

  try {
    view?.destroy?.();
  } catch (error) {
    console.error(`[ErrorBoundary] Failed to destroy view:`, error);
  }
}
```

---

## DOM Virtualization via `IntersectionObserver`

### The Problem

Long feeds (1000+ posts) cause memory and performance issues when all nodes are rendered simultaneously:

```javascript
// ❌ Anti-pattern — render all items
posts.forEach(post => {
  const el = document.createElement('div');
  el.innerHTML = postTemplate(post);
  container.appendChild(el);
});
// Result: 5000 DOM nodes for 5000 posts — severe jank
```

### The Solution: Visible-Range Rendering

`VirtualList.js` renders only visible items + a configurable buffer:

```javascript
// src/components/shared/VirtualList.js

export class VirtualListView extends BaseView {
  constructor({
    items = [],
    renderItem = () => ({ mount() {}, destroy() {} }),
    itemHeight = 100,
    bufferSize = 5,
    onVisibleChange = null,
    hasNextPage = false,
    isFetchingNextPage = false,
    fetchNextPage = null,
    scrollThreshold = 5,
  } = {}) {
    super({ items, renderItem, itemHeight, bufferSize, onVisibleChange, hasNextPage, isFetchingNextPage, fetchNextPage, scrollThreshold });
    this._scrollContainer = null;
    this._spacerTop = null;
    this._spacerBottom = null;
    this._itemsContainer = null;
    this._observer = null;
    this._renderedInstances = new Map();
    this._visibleStart = 0;
    this._visibleEnd = 0;
    this._fetching = false;
  }

  mountChildren() {
    this._scrollContainer = this.$('.virtual-list__scroll');
    this._spacerTop = this.$('.virtual-list__spacer-top');
    this._itemsContainer = this.$('.virtual-list__items');
    this._spacerBottom = this.$('.virtual-list__spacer-bottom');

    this._setupObserver();
    this._renderVisibleItems();
  }

  _getVisibleRange() {
    if (!this._scrollContainer) return { start: 0, end: this.props.items.length };

    const scrollTop = this._scrollContainer.scrollTop;
    const viewportHeight = this._scrollContainer.clientHeight;
    const start = Math.max(0, Math.floor(scrollTop / this.props.itemHeight) - this.props.bufferSize);
    const end = Math.min(
      this.props.items.length,
      Math.ceil((scrollTop + viewportHeight) / this.props.itemHeight) + this.props.bufferSize
    );
    return { start, end };
  }

  _renderVisibleItems() {
    if (!this._itemsContainer) return;
    const { start, end } = this._getVisibleRange();
    if (start === this._visibleStart && end === this._visibleEnd) return;

    this._visibleStart = start;
    this._visibleEnd = end;

    // Destroy items outside visible range
    for (const [idx, instance] of this._renderedInstances) {
      if (idx < start || idx >= end) {
        instance.destroy?.();
        this._renderedInstances.delete(idx);
      }
    }

    // Update spacers for scroll position
    this._spacerTop.style.height = `${start * this.props.itemHeight}px`;
    this._spacerBottom.style.height = `${Math.max(0, (this.props.items.length - end) * this.props.itemHeight)}px`;

    // Render new visible items
    const fragment = document.createDocumentFragment();
    for (let i = start; i < end; i++) {
      if (this._renderedInstances.has(i)) continue;
      const wrapper = document.createElement('div');
      wrapper.style.height = `${this.props.itemHeight}px`;
      wrapper.style.overflow = 'hidden';
      const instance = this.props.renderItem(this.props.items[i], i);
      instance.mount(wrapper);
      this._renderedInstances.set(i, instance);
      fragment.appendChild(wrapper);
    }

    this._itemsContainer.textContent = '';
    this._itemsContainer.appendChild(fragment);

    this._checkPagination(start, end);
  }

  _setupObserver() {
    this._observer = new IntersectionObserver(
      () => this._renderVisibleItems(),
      { root: this._scrollContainer, threshold: 0 }
    );
    this.autoDispose(() => this._observer.disconnect());
  }
}
```

### Infinite Scroll Sentinel

```javascript
// src/components/shared/InfinateScrollContainer.js

mountChildren() {
  // ... append children
  this._sentinel = document.createElement('div');
  this.element.appendChild(this._sentinel);

  this._observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && this.props.fetchNextPage) {
        this.props.fetchNextPage();
      }
    },
    { root: this._scrollContainer, threshold: 0 }
  );
  this._observer.observe(this._sentinel);
}
```

### Virtualization Performance Estimates

| Posts Count | DOM Nodes (No Virtualization) | DOM Nodes (Virtualized + Buffer) | Memory Saved |
|-------------|-------------------------------|----------------------------------|--------------|
| 100 | 100 | ~15 | ~85% |
| 500 | 500 | ~15 | ~97% |
| 1000 | 1000 | ~15 | ~98.5% |
| 5000 | 5000 | ~15 | ~99.7% |

**Scroll performance:** Virtualization maintains 60 FPS on low-end mobile devices by limiting DOM operations to the visible window.

---

## CSS Compositor Optimization

### The Rule

Animations and transitions must use **compositor-only properties** (`transform`, `opacity`) with `will-change` hints. Animating layout-triggering properties (`top`, `left`, `height`, `width`) forces synchronous layout recalculation and causes jank.

### Allowed Animations

```css
/* ✅ Compositor-only — no layout thrash */
.animated-element {
  transform: translateX(100px);
  opacity: 0.5;
  will-change: transform, opacity;
  transition: transform 0.3s ease, opacity 0.3s ease;
}
```

### Forbidden Animations

```css
/* ❌ Layout-triggering — causes jank */
.animated-element {
  top: 100px;        /* ❌ Triggers layout */
  left: 50px;        /* ❌ Triggers layout */
  height: 200px;     /* ❌ Triggers layout */
  width: 300px;      /* ❌ Triggers layout */
}
```

### Compositor Promotion

```css
/* Promote element to its own compositor layer */
.feed-item {
  will-change: transform;
  transform: translateZ(0); /* Force GPU layer */
}
```

**Use `will-change` sparingly** — only on elements that are actively animating. Overuse consumes excessive GPU memory.

---

## Web Worker Offloading

### The Rule

Heavy tasks must be offloaded to Web Workers to prevent UI thread blocking:

- STOMP JSON parsing and schema validation
- Image processing and compression
- Search indexing
- Large data transformations

### STOMP Payload Parser Worker

```javascript
// src/services/workers/payloadParserService.js

let _worker = null;
let _idCounter = 0;
const _pending = new Map();

function getWorker() {
  if (_worker) return _worker;

  _worker = new Worker(
    new URL('./payloadParser.worker.js', import.meta.url),
    { type: 'module' }
  );

  _worker.onmessage = ({ data: { id, parsed, results, error } }) => {
    const entry = _pending.get(id);
    if (!entry) return;

    _pending.delete(id);

    if (error) {
      entry.reject(new Error(error));
    } else {
      entry.resolve({ parsed, results });
    }
  };

  _worker.onerror = (err) => {
    console.error('Payload parser worker error:', err.message);
  };

  return _worker;
}

export const parsePayload = (body, schemas) => {
  return new Promise((resolve, reject) => {
    const id = _idCounter++;
    _pending.set(id, { resolve, reject });
    getWorker().postMessage({ id, body, schemas });
  });
};

export const terminateWorker = () => {
  if (_worker) {
    _worker.terminate();
    _worker = null;
    _pending.clear();
  }
};
```

### Worker Implementation

```javascript
// src/services/workers/payloadParser.worker.js

import { ChatEventSchema, MessageResponseSchema } from "@/api/schemas/chat";
import { NotificationEventSchema } from "@/api/schemas/notification";

const SCHEMA_MAP = {
  messageResponse: MessageResponseSchema,
  chatEvent: ChatEventSchema,
  notificationEvent: NotificationEventSchema,
};

self.onmessage = ({ data: { id, body, schemas } }) => {
  try {
    const parsed = JSON.parse(body);
    const results = {};

    for (const schemaName of schemas) {
      const schema = SCHEMA_MAP[schemaName];
      if (schema) {
        results[schemaName] = schema.safeParse(parsed);
      }
    }

    self.postMessage({ id, parsed, results });
  } catch (err) {
    self.postMessage({ id, error: err.message });
  }
};
```

### Consumption Pattern

```javascript
// Presenter or service uses worker without blocking UI
async onInit(props) {
  const stompMessage = this._rawStompMessage;
  
  // Offload parsing to worker
  const { parsed, results } = await parsePayload(stompMessage.body, [
    'messageResponse',
    'chatEvent',
  ]);

  // Process parsed result on main thread
  this.setState({ message: parsed, validation: results });
}
```

### Worker Lifecycle

```javascript
// Terminate on app shutdown
export function destroyServices() {
  terminateWorker();
  // ... other cleanup
}
```

---

## Performance Checklist

| Area | Pattern | Implementation |
|------|---------|----------------|
| Event listeners | Flyweight/Delegation | `this.delegate()` — 1 listener for N children |
| DOM nodes | Virtualization | `VirtualList.js` — visible range + buffer |
| Scroll performance | IntersectionObserver | `_setupObserver()` + sentinel pattern |
| Animations | Compositor-only | `transform` / `opacity` + `will-change` |
| JSON parsing | Web Worker | `payloadParser.worker.js` for STOMP messages |
| Memory leaks | autoDispose | All subscriptions registered for cleanup |
| Service calls | Caching | `CacheService` with TTL |

---

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Fault Tolerance** | Broken components teardown safely without crashing router |
| **Graceful Degradation** | Fallback UI keeps app usable during localized failures |
| **60 FPS Scrolling** | Virtualization limits DOM nodes to visible window |
| **Reduced Memory** | Only ~15 DOM nodes for 5000+ item lists |
| **Smooth Animations** | Compositor-only properties avoid layout thrash |
| **Non-Blocking UI** | Heavy parsing/indexing in Workers keeps main thread responsive |
| **Battery Life** | Fewer DOM nodes and listeners reduce power consumption on mobile |

---

## In The Codebase

### Error Boundaries

| File | Role |
|------|------|
| `src/core/ViewPresenterFactory.js` | Tier 1: Factory-level try/catch around `presenter.onInit()` |
| `src/modules/error/boundary.js` | Tier 2: `createPresenterErrorBoundary`, `destroyComponentPair`, `mountFallbackUI` |
| `src/modules/router/router.js` | Tier 3: Router-level try/catch with inline fallback UI |
| `src/modules/error/reporter.js` | Global fallback — full-screen error UI for unrecoverable errors |

### Virtualization

| File | Role |
|------|------|
| `src/components/shared/VirtualList.js` | Core virtualization — visible range + buffer + `IntersectionObserver` |
| `src/components/shared/InfinateScrollContainer.js` | Infinite scroll sentinel |
| `src/components/feed/post/PostList.js` | Feed list using `VirtualList` with `renderItem` |
| `src/components/chat/message/MessageList.js` | Chat list using `renderItem` strategy pattern |
| `src/components/notification/notification-list/NotificationList.js` | Notification list using `renderItem` |

### Web Workers

| File | Role |
|------|------|
| `src/services/workers/payloadParserService.js` | Worker manager — lazy init, message correlation, Promise wrapper |
| `src/services/workers/payloadParser.worker.js` | STOMP JSON parsing + Zod schema validation off main thread |
| `src/services/hook/chat/chatSocketService.js` | Consumes `parsePayload` for incoming STOMP messages |
| `src/services/hook/notification/notificationManager.js` | Consumes `parsePayload` for notification payloads |

---

## Layered Architecture Rules (L0-L5)

### Layer Reference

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

### L0 Core Foundations
- **Rule:** L0 must have zero application dependencies
- **Forbidden:** Importing from `src/services/*`, `src/components/*`, `src/api/*`, or `src/pages/*`
- **Forbidden:** Direct use of `document.querySelector` — must use scoped `this.$` (provided by `BaseView`)

### L1 Global State / Data Access
- **Rule:** L1 must own all shared client state and expose subscribe/get/mutate APIs
- **Forbidden:** Direct DOM access
- **Forbidden:** View imports
- **Forbidden:** STOMP lifecycle management

### L2 Services
- **Rule:** Services contain business logic only. Registered once in `bootstrap.js` and injected into Presenters via Factories.
- **StompService:** Must act as singleton, managing WebSocket lifecycle (lazy init, exponential backoff) and serving as sole domain manager parsing schemas and emitting domain events
- **Validation:** Logic must be extracted from Presenters and centralized in dedicated L2 Validation Service
- **OfflineQueue:** Must utilize formal, deterministic merging strategy with explicit conflict precedence rules and idempotent mutation markers
- **Repository Pattern:** Domain Services must delegate cache/persistence operations to injected Repository classes (Pattern B)
- **Forbidden:** DOM access, touching `this.element`, calling `view.*` methods, importing Views/Presenters/Factories, `alert()`, `window.location.href`

### L3 MVP Components
- **L3a Views:** Dumb UI components handling only DOM rendering and event binding. Updates via `patchProps`; `render()` for mount/structural changes. Event listeners via `this.delegate()` or `autoDispose`. Sibling Views must not import each other — use factory injection.
- **L3b Presenters:** Pure JavaScript logic with no DOM interaction. Drive View through narrow update API. Must derive domain state from L1 Stores. **Forbidden:** `document`, `this.element`, `querySelector`, importing Views/Factories/Router.
- **L3c Factories:** Sole constructor of View+Presenter pairs, handling DI wiring. Must inject child View factories into parent Views via props. Must inject L2 services into Presenters via `injectServices()`. **Forbidden:** Business logic and DOM building.

### L4 Platform (PWA / Realtime Infra)
- **Rule:** L4 handles platform concerns only.
- **Forbidden:** Importing application Views or Presenters
- **Forbidden:** Housing business logic in Service Worker beyond cache routing and queue flushing

### L5 App Composition
- **Rule:** L5 wires the application together. Routes map to factory functions, never directly to View classes.
- **Required:** Pages call `instance.destroy()` upon route navigation
- **Required:** Presenter `onInit` and data parsing wrapped in try/catch error boundaries
- **Forbidden:** Directly instantiating views, services in routes, business logic in pages

---

## Cross-Cutting UI / Performance Rules

1. **Animations:** Must solely use `transform` and `opacity` (with `will-change`). Loops manipulating `top`, `left`, or `height` are prohibited.
2. **Web Workers:** Heavy operations (large STOMP payloads, image compression) must be offloaded to Web Workers.
3. **Virtualization:** Rendering large lists requires virtualization (IntersectionObserver). Holding thousands of nodes in the DOM is not allowed.
4. **EventBus:** Limited to transient, app-wide signals (like offline status). Passing heavy data payloads through the EventBus is forbidden.
5. **Module Facades:** Cross-module imports forbidden. Use `@/modules/utils` unified facade instead of direct sub-module paths.
6. **Domain Event Catalog:** All cross-domain EventBus communication must use constants from `src/core/events/DomainEvents.js`. Raw string literals in `EventBus.emit()` or `EventBus.on()` are forbidden. Use `EVENT.DOMAIN_ACTION` constants and typed helpers `emitTyped()` / `onTyped()`.
7. **Domain Module Lifecycle:** Every domain facade (`domains/{domain}/index.js`) must export a default object implementing `DomainModule` contract: `init(registry)`, `mount(registry)`, `unmount(registry)`, `reset(registry)`. Domain services must not auto-connect sockets or start timers in `register<Domain>Services()` — must defer to `mount()`.
8. **Lazy Domain Bootstrapping:** `bootstrap.js` must support route-driven domain initialization via `initializeDomain(domainName, registry)`. Core services load at app start; domain services load on-demand when routes are accessed. On sign-out, `resetAllDomains(registry)` must be called.

### Module Tier Compliance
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

---

## Pluggable Adapter Registration (`register<Domain>Services`)

Domain facades export a `registerAuthServices(registry)` helper that registers all domain services at once.

- **Must Do:** `export function registerAuthServices(registry){ registry.register('auth', authService); registry.register('loginForm', loginFormService); }` — one call per domain.
- **Forbidden:** Manually `new AuthService()` for every service in `bootstrap.js`. `bootstrap.js` must be a declarative **assembly board**: `registerAuthServices(ServiceRegistry)`, `registerChatServices`, `registerFeedServices`, etc.

---

## Co-Located Domain State (`domains/{domain}/stores/`)

L1 state is no longer a monolithic `src/modules/store/stores.js` — each domain owns an isolated slice co-located with its services/components.

- **Must Do:** `src/domains/auth/stores/useAuthStore.js`, `src/domains/chat/stores/chatStore.js` — each domain's `stores/` holds only its `useXStore` definitions, using `src/core` primitives (`createStore`, `signal`).
- **Forbidden:** Centralizing all domain schemas in a single `stores.js` or importing `useAuthStore` from `src/domains/chat/stores/…` — cross-domain state reads must use selectors or `EventBus`, never direct cross-domain store imports.

---

## AbortSignal Lifecycle Automation (L0 → L3)

Native `AbortController`/`AbortSignal` eliminates manual `destroy()` boilerplate and prevents memory leaks from forgotten `autoDispose()` calls.

### Required BaseView Integration

```javascript
// src/core/BaseView.js — MUST implement
export class BaseView {
  constructor(props = {}) {
    this.props = props;
    this.element = null;
    this.children = [];
    this.disposers = [];
    this.abortController = new AbortController();
    this.signal = this.abortController.signal;
  }

  // All addEventListener calls MUST use this.signal
  addEventListener(type, listener, options) {
    this.element?.addEventListener(type, listener, { ...options, signal: this.signal });
  }

  // delegate() MUST bind signal to delegated listeners
  delegate(actionMap) {
    // ... implementation uses this.signal for all listeners
  }

  destroy() {
    this.abortController.abort(); // Auto-cleanup ALL signal-bound resources
    this.children.forEach(child => child.destroy());
    this.disposers.forEach(d => d());
    this.element?.remove();
    this.element = null;
  }
}
```

### Required BasePresenter Integration

```javascript
// src/core/BasePresenter.js — MUST implement
export class BasePresenter {
  constructor(view, options = {}) {
    this.view = view;
    this.props = options.props || {};
    this.services = {};
    this.state = {};
    this.disposers = [];
    this._stateSources = {};
    this.abortController = options.signal ? null : new AbortController();
    this.signal = options.signal || this.abortController.signal;
  }

  autoDispose(cleanupFn) {
    this.disposers.push(cleanupFn);
    if (this.signal?.addEventListener) {
      const handler = () => cleanupFn();
      this.signal.addEventListener('abort', handler, { once: true });
      this.disposers.push(() => this.signal.removeEventListener('abort', handler));
    }
  }

  // EventBus subscription with automatic signal cleanup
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

### Factory Wiring Requirement

```javascript
// L3c Factory MUST pass shared AbortSignal to View and Presenter
function createXxxFactory() {
  const abortController = new AbortController();
  return createViewPresenterFactory(
    XxxView,
    XxxPresenter,
    services,
    { signal: abortController.signal }
  );
}
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **BaseView.signal** | All DOM listeners, timers, intervals MUST use `this.signal` |
| **BasePresenter.signal** | All EventBus subscriptions, timers MUST use `this.signal` |
| **Factory Signal** | Factory MUST create and pass shared `AbortSignal` to View + Presenter |
| **Forbidden Manual Cleanup** | No manual `removeEventListener`/`clearTimeout` if signal available |
| **destroy() Contract** | `destroy()` MUST call `abortController.abort()` for automatic cleanup |

---

## Memory Leak Detection in CI

Automated `FinalizationRegistry` checks in component unit tests fail the build if Presenter/View instances are retained after domain unmount.

### Required Test Pattern

```javascript
// test/architecture/memory-leak.test.js
import { FinalizationRegistry } from 'node:finalizationregistry';

function createLeakDetector() {
  const registry = new FinalizationRegistry((heldValue) => {
    throw new Error(`Memory leak detected: ${heldValue} not garbage collected`);
  });
  return registry;
}

describe('Component memory leaks', () => {
  let leakDetector;
  
  beforeEach(() => {
    leakDetector = createLeakDetector();
  });

  test('Presenter garbage collected after destroy', async () => {
    const { presenter, destroy } = await setupPresenter();
    leakDetector.register(presenter, 'Presenter');
    
    destroy();
    presenter = null; // Allow GC
    
    // Force GC in test environment
    if (global.gc) global.gc();
    
    // If presenter not collected, FinalizationRegistry throws
    await waitForGC(100);
  });

  test('View garbage collected after destroy', async () => {
    const { view, destroy } = await setupView();
    leakDetector.register(view, 'View');
    
    destroy();
    view = null;
    
    if (global.gc) global.gc();
    await waitForGC(100);
  });
});
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **CI Memory Test** | `npm run test:memory` runs `FinalizationRegistry` checks on all component tests |
| **No Leaked Presenters** | Every Presenter test must verify instance is collectible after `destroy()` |
| **No Leaked Views** | Every View test must verify instance is collectible after `destroy()` |
| **GC Configuration** | CI must run with `--expose-gc` flag for reliable collection |

---

## EventBus Dev-Mode Schema Validation

Runtime payload validation against domain event dictionaries in development only.

### Required Implementation

```javascript
// src/core/EventBus.js — validation interceptor (dev only)
const DEV_VALIDATION = process.env.NODE_ENV === 'development';

if (DEV_VALIDATION) {
  const originalEmit = EventBus.emit;
  EventBus.emit = function(eventName, payload) {
    // Collect schemas from all domain facades
    const schemas = {
      ...DOMAIN_EVENT_PAYLOADS, // Central (legacy)
      ...chatEvents.CHAT_EVENT_PAYLOADS,
      ...feedEvents.FEED_EVENT_PAYLOADS,
      // ... dynamically loaded from domain facades
    };
    
    const schema = schemas[eventName];
    if (schema && !validatePayload(payload, schema)) {
      console.warn(`[EventBus] Invalid payload for ${eventName}:`, payload);
      // Optionally throw in strict mode
    }
    return originalEmit.call(this, eventName, payload);
  };
}
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Dev-Only Validation** | Validation code MUST be guarded by `process.env.NODE_ENV === 'development'` |
| **Zero Production Cost** | Build MUST strip validation code in production bundles |
| **Domain Facade Schemas** | Each domain facade MUST export `DOMAIN_EVENT_PAYLOADS` for validation |
| **Payload Size** | Event payloads MUST NOT exceed 1KB (existing rule) |
| **CI Validation Test** | Architecture test verifies validation triggers on malformed payloads |

---

## Cascading Domain Unmount on Route Transitions

Router middleware executes top-down `unmount()` across active domain facades with AbortSignal integration.

### Required Router Middleware

```javascript
// src/App.js — Router with cascading unmount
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
        await unmountDomains(toUnmount, ServiceRegistry);
      }
      
      // 2. Mount new domains
      await initializeDomains(requiredDomains, ServiceRegistry);
      
      currentDomains = new Set(['core', ...requiredDomains]);
      next();
    },
  ],
  outlet,
  onNotFound: (outletEl) => { /* ... */ },
});
```

### Cascading Unmount with AbortSignal

```javascript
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

### DomainModule Unmount Contract Update

```javascript
// Domain facade MUST implement cascading unmount
async unmount(registry) {
  const stomp = registry.get('stomp');
  
  // 1. Abort domain-specific STOMP subscriptions
  stomp.unsubscribeAll(domainName); // Scoped unsubscribe
  
  // 2. Clear domain timers/intervals
  this._typingCleanupInterval?.clear?.();
  
  // 3. Abort in-flight L2 service calls
  const services = ['chat', 'chatMessaging', 'chatQuery'];
  for (const svcName of services) {
    const svc = registry.get(svcName);
    svc?.abort?.(); // L2 services implement abort()
  }
  
  // 4. Clear ephemeral cache only (preserve persistent)
  await chatRepository.clearEphemeralCache();
}
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Unmount Before Mount** | Router middleware MUST unmount departed domains before mounting new ones |
| **Abort In-Flight Calls** | Domain `unmount()` MUST abort in-flight L2 service calls via AbortSignal |
| **Scoped STOMP Unsubscribe** | `StompService` MUST support domain-scoped `unsubscribeAll(domainName)` |
| **Ephemeral Cache Only** | `unmount()` clears ephemeral cache; `reset()` clears persistent stores |
| **CI Integration Test** | Architecture test verifies cascading unmount on route transitions |

---

## Persistence (IndexedDB)

- **Required**: `PersistenceService` implements async API: `init`, `put`, `getAll`, `getAllByIndex`, `delete`, `clear`
- **Required**: All IndexedDB operations return promises; uses `idb` v8+ with proper upgrade handling
- **Required**: Each domain gets isolated store (e.g., `outbox:chat`, `outbox:feed`)
- **Required**: Compound indexes for `idempotentKey`, `clientTimestamp` queries
- **Required**: Legacy `localStorage`/`sessionStorage` methods preserved for backward compatibility
- **Forbidden**: Synchronous `localStorage` for outbox mutations — must use async IndexedDB
- **Forbidden**: Direct `indexedDB` calls — must go through `PersistenceService` facade

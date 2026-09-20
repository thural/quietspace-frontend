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

> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle integration.

8. **Lazy Domain Bootstrapping:** `bootstrap.js` must support route-driven domain initialization via `initializeDomain(domainName, registry)`. Core services load at app start; domain services load on-demand when routes are accessed. On sign-out, `resetAllDomains(registry)` must be called.

9. **Service Worker Caching:** SW handles cache routing (Stale-While-Revalidate, Network-First, Cache-First) and background sync (`sync-queue`) only. No business logic in SW. See [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md).

10. **Dynamic Import Registry:** Route-based code splitting via `DynamicImportRegistry`. Preloading via hover/intent/viewport. Bundle budgets enforced in CI. See [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md).

11. **Telemetry Logger Facade:** All logging via `LoggerService` facade (structured logging, crash reporting, vendor abstraction). No direct `console.*` or vendor SDK calls in feature code. See [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md).

12. **Router Coordinator:** Navigation intents via `RouterService.navigate()`; route guards for auth/domain lifecycle; deep linking support. See [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md).

**Module Tier Compliance:**
- Tier 1 (`utils/*`) utilities may be imported directly by any layer
- Tier 2 (`websocket`, `network`, `pwa`, `persistence`, `cache`) modules must be accessed through L2 Services via DI (`this.services.*`)
- Tier 3 (`router`, `validation`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error`) facades may be conditionally used by L3 Presenters for UI state checks only

---

## Repository Pattern (Pattern B) — Enforced

- **Repositories** (`src/domains/<domain>/repository/`) exclusively encapsulate Tier 2 Cache/Persistence (`cache`, `persistence`). They own cache key definitions and infinite-page transformations.
- **Domain Services** (`src/domains/<domain>/services/`) exclusively encapsulate Tier 2 Transport (`network`, `websocket`). They delegate persistence to injected Repositories.
- **Direct `invalidateQueries` / `getQueryData` / `setQueryData` calls in Domain Services are forbidden** — must delegate via Repository.
- Shared cache key builders (e.g., `postCacheKeys`) exported from `PostRepository` for cross-repo invalidation.

> **See also:** [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.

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

## Static Boundary Enforcement (ESLint Plugin Boundaries)

Tier and domain import rules are codified as ESLint rules for IDE feedback and CI enforcement.

### Required ESLint Configuration

```javascript
// .eslintrc.cjs — boundaries plugin config
module.exports = {
  plugins: ['boundaries'],
  rules: {
    // Tier 1 (utils) cannot import Tier 2/3
    'boundaries/element-types': [
      'error',
      {
        default: 'disallow',
        rules: [
          { from: 'tier1', allow: ['tier1'] },
          { from: 'tier2', allow: ['tier1', 'tier2'] },
          { from: 'tier3', allow: ['tier1', 'tier2', 'tier3'] },
          { from: 'domain', allow: ['tier1', 'domain:same'] },
        ],
      },
    ],
    
    // Cross-domain imports forbidden
    'boundaries/entry-points': [
      'error',
      {
        default: 'disallow',
        rules: [
          { from: 'src/domains/*', allow: ['src/domains/*/index.js', 'src/core/*', 'src/modules/*'] },
        ],
      },
    ],
  },
  settings: {
    'boundaries/elements': [
      { type: 'tier1', pattern: 'src/modules/utils/**' },
      { type: 'tier2', pattern: 'src/modules/{network,websocket,cache,store,persistence,pwa}' },
      { type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },
      { type: 'domain', pattern: 'src/domains/**' },
      { type: 'core', pattern: 'src/core/**' },
    ],
  },
};
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Tier 1 Isolation** | `src/modules/utils/*` must not import from Tier 2/3 modules or domain code |
| **Tier 2 Encapsulation** | `network`, `websocket`, `cache`, `persistence` only importable by Repositories (L2) |
| **Tier 3 Facade Access** | `validation`, `router`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error` accessible by L2 Services and L3 Presenters |
| **Cross-Domain Block** | `src/domains/{A}/**` cannot import `src/domains/{B}/**` for A ≠ B |
| **Facade-Only Imports** | Cross-domain access only via `@/domains/{domain}` barrel (facade) |

### CI Integration

```bash
# package.json
"lint:boundaries": "eslint --rule 'boundaries/element-types: error' --rule 'boundaries/entry-points: error' src/"
```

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

## Enforcement Checklist

Before committing any architecture layer changes, verify:

### Layer Separation (L0–L5)
- [ ] L0 has zero application dependencies (no `src/services/*`, `src/components/*`, `src/api/*`, `src/pages/*`)
- [ ] L1 owns all shared client state; no DOM access, View imports, or STOMP lifecycle
- [ ] L2 Services contain business logic only; registered once in `bootstrap.js`, injected via Factories
- [ ] L3 MVP Components: Views (L3a) are dumb render engines; Presenters (L3b) pure JS no DOM; Factories (L3c) sole constructors
- [ ] L4 Platform handles PWA/realtime infra only; no app Views/Presenters, no business logic in SW
- [ ] L5 App Composition wires via factory functions only; Pages call `destroy()` on navigation

### Dependency Flow
- [ ] Dependencies strictly flow downward: `L5 → L3c → { L3a, L3b } → L2 → L1 → Module Facades → L0`
- [ ] L4 ↔ L2 communication only across defined platform API boundary
- [ ] Module Facades between L1 and L0; depend only on L0
- [ ] Views (L3a) do not import Services (L2), Stores (L1), sibling Views, or `document`
- [ ] Presenters (L3b) do not touch DOM or import Views/Factories/Router; use `this.services.*` via DI
- [ ] Services (L2) do not import Views/Presenters/Factories
- [ ] L0 does not import anything from L1-L5

### Cross-Cutting Rules
- [ ] Animations use only `transform`/`opacity` with `will-change`; no `top/left/height` loops
- [ ] Heavy operations (large STOMP JSON, image compression) offloaded to Web Workers
- [ ] Large lists virtualized with `IntersectionObserver`; no thousands of DOM nodes
- [ ] EventBus limited to transient app-wide signals; no heavy data payloads
- [ ] Module Facades: cross-module imports forbidden; use `@/modules/utils` unified facade
- [ ] Domain Event Catalog: all cross-domain EventBus uses `EVENT.*` constants from `DomainEvents.js`
- [ ] Domain Module Lifecycle: every domain facade exports `DomainModule` with `init/mount/unmount/reset`
- [ ] Lazy Domain Bootstrapping: `bootstrap.js` supports `initializeDomain(domainName, registry)`
- [ ] Service Worker handles cache routing and queue flushing only; no business logic
- [ ] Dynamic imports via DynamicImportRegistry; preloading strategies implemented
- [ ] Telemetry via LoggerService facade only; no direct `console.*` or vendor SDK calls
- [ ] Router Coordinator for navigation intents; route guards for auth/domain lifecycle

### Module Tier Compliance
- [ ] Tier 1 (`utils/*`) imported directly by any layer
- [ ] Tier 2 (`websocket`, `network`, `pwa`, `persistence`, `cache`) accessed via L2 Services DI only
- [ ] Tier 3 (`router`, `validation`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error`) conditional use by L3 Presenters for UI checks only

### Repository Pattern (Pattern B)
- [ ] Repositories exclusively encapsulate Tier 2 Cache/Persistence; own cache key definitions
- [ ] Domain Services exclusively encapsulate Tier 2 Transport; delegate persistence to Repositories
- [ ] No direct `invalidateQueries`/`getQueryData`/`setQueryData` in Domain Services — delegate via Repository
- [ ] Shared cache key builders (e.g., `postCacheKeys`) exported from Repository for cross-repo invalidation

### Domain Facade & Registration
- [ ] Domain facades expose public API via `@/domains/{domain}` barrel; no deep internal imports
- [ ] `register<Domain>Services(registry)` helper registers all domain services in one call
- [ ] Domain state co-located in `src/domains/{domain}/stores/` using `src/core` primitives

### Cross-Domain Boundaries
- [ ] Dependency Cruiser regex guardrail forbids cross-domain static imports
- [ ] ESLint `boundaries` plugin enforces tier isolation and cross-domain blocks
- [ ] Cross-domain communication only via EventBus (with `EVENT.*` constants) or ServiceRegistry DI

### Lifecycle Automation
- [ ] BaseView implements `AbortController`/`AbortSignal` for automatic DOM listener cleanup
- [ ] BasePresenter implements `AbortSignal` for EventBus subscriptions, timers, automatic cleanup
- [ ] L3c Factories create and pass shared `AbortSignal` to View + Presenter
- [ ] CI memory leak detection via `FinalizationRegistry` on component tests

### EventBus Validation
- [ ] Dev-mode schema validation on `EventBus.emit()` against domain facade `DOMAIN_EVENT_PAYLOADS`
- [ ] Validation guarded by `process.env.NODE_ENV === 'development'`; stripped in production

### Cascading Domain Unmount
- [ ] Router middleware unmounts departed domains BEFORE mounting new ones
- [ ] Domain `unmount()` aborts in-flight L2 service calls via AbortSignal
- [ ] `StompService` supports domain-scoped `unsubscribeAll(domainName)`
- [ ] `unmount()` clears ephemeral cache only; `reset()` clears persistent stores

### Persistence (IndexedDB)
- [ ] `PersistenceService` implements async API: `init`, `put`, `getAll`, `getAllByIndex`, `delete`, `clear`
- [ ] All IndexedDB operations return promises; uses `idb` v8+ with proper upgrade handling
- [ ] Each domain gets isolated store (e.g., `outbox:chat`, `outbox:feed`)
- [ ] Compound indexes for `idempotentKey`, `clientTimestamp` queries
- [ ] Legacy `localStorage`/`sessionStorage` methods preserved for backward compatibility
- [ ] No synchronous `localStorage` for outbox mutations — must use async IndexedDB
- [ ] No direct `indexedDB` calls — must go through `PersistenceService` facade
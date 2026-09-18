# New Pattern Files Implementation Plan

## Overview
Create 6 new pattern files organized into 4 subdirectories, extracting and expanding content from `resilience-performance.md` while documenting existing RouterService facade.

## Directory Structure (New)

```
docs/patterns/
├── core/
│   ├── dependency-injection.md          (move existing)
│   ├── component-composition.md         (move existing)
│   └── module-facade-adapter.md         (move existing)
├── ui/
│   ├── explicit-lifecycle.md            (move existing)
│   ├── flyweight-delegation.md          (move existing)
│   ├── error-boundaries.md              (extract from resilience-performance.md)
│   └── router-coordinator-pattern.md    (new - document existing RouterService)
├── data/
│   ├── state-derivation-reconciliation.md (move existing)
│   ├── observer-pub-sub.md              (move existing)
│   └── repositories.md                  (new - consolidate Pattern B from rules)
├── infrastructure/
│   ├── service-worker-caching.md        (extract from resilience-performance.md)
│   ├── dynamic-import-registry.md       (new)
│   ├── telemetry-logger-facade.md       (new)
│   └── resilience-performance.md        (trimmed to high-level overview)
└── open-closed-principle.md             (stay at root - design principle)
```

---

## File-by-File Plan

### 1. `docs/patterns/ui/error-boundaries.md` (Extract from resilience-performance.md)

**Source:** `resilience-performance.md` lines 14-198 (Three-Tier Error Boundary Strategy)

**Content to extract:**
- Tier 1: Factory-Level Boundary (`ViewPresenterFactory.js`)
- Tier 2: Presenter Error Boundary (`createPresenterErrorBoundary`)
- Tier 3: Router-Level Boundary (`router.js`)
- Fallback UI Patterns (Inline, View-Level, Global)
- Safe Component Teardown (`destroyComponentPair`, `mountFallbackUI`)
- Enforcement rules from resilience-performance.md verification section

**Rule alignment:**
- `layered-architecture-rules.md` line 122: "Presenter `onInit` and data parsing must be wrapped in try/catch error boundaries"
- `component-architecture-rules.md` Rule 7a: Three-tier error boundary enforcement

---

### 2. `docs/patterns/ui/router-coordinator-pattern.md` (New)

**Document existing RouterService facade** (per `modules-architecture-rules.md` line 443)

**Content:**
- RouterService facade contract (from `src/modules/router/index.js`)
- Navigation intent pattern: `navigate(ROUTE.PROFILE, { id })` via DI
- Route guards: authentication checks in middleware
- Domain lifecycle integration: `initializeDomains`/`unmountDomains` in router middleware
- Deep linking support
- History API encapsulation
- Testing: mock RouterService via `createMockRouterService`

**Rule alignment:**
- `component-architecture-rules.md` Rule 10: "Component → Router: Factory `mount(container)` returns `view.element`; pages call `instance.destroy()` on navigation"
- `service-layer-architecture-rules.md` line 69: "❌ UI Navigation & Flow Decisions: Page redirects, route navigation"
- `layered-architecture-rules.md` lines 480-526: Router middleware for domain lifecycle

---

### 3. `docs/patterns/data/repositories.md` (New - Consolidate Pattern B)

**Consolidate Pattern B repository rules** scattered across multiple rule files

**Content:**
- Repository responsibilities (cache key ownership, infinite-page transforms)
- Outbox Pattern: `*Async` mutation methods, offline queue integration
- Cache operations: `getQueryData`/`setQueryData`/`invalidateQueries` via Repository only
- Cross-repo invalidation: Hybrid Approach (Option C) - intra-domain key builders + cross-domain EventBus
- Delegation chain: Factory → Presenter → Service → Repository → Tier 2 Cache
- Testing: mock repositories via facade mocks

**Rule alignment:**
- `data-flow-and-state-synchronization-rules.md` Rule 4, 5, 7
- `service-layer-architecture-rules.md` Rule 11
- `domain-architecture-rules.md` Rule 7
- `layered-architecture-rules.md` lines 155-161

---

### 4. `docs/patterns/infrastructure/service-worker-caching.md` (Extract from resilience-performance.md)

**Source:** `resilience-performance.md` lines 639, 113, and modules-architecture-rules.md

**Content:**
- Service Worker role: cache routing, queue flushing only (no business logic)
- Caching strategies: Stale-While-Revalidate, Network-First, Cache-First
- Push notification handling
- Background sync: `sync-queue` trigger via Service Worker
- Cache API integration with `PersistenceService` facade
- Offline-first: SW serves cached responses when offline
- Versioning and cache invalidation on deploy

**Rule alignment:**
- `layered-architecture-rules.md` line 113: "Forbidden: Housing business logic in the Service Worker beyond cache routing and queue flushing"
- `modules-architecture-rules.md` Tier 3 PWA module
- `resilience-performance.md` line 639

---

### 5. `docs/patterns/infrastructure/dynamic-import-registry.md` (New)

**Content:**
- Route-based code splitting: `const { Component } = await import('@/pages/...')`
- Dynamic Import Registry pattern: central registry of lazy-loadable modules
- Preloading strategies: hover/intent-based, route-configuration-based
- Loading states: skeleton UI during dynamic import
- Error boundaries for failed dynamic imports
- Module registry API: `registry.registerLazy('feature', () => import(...))`
- Tier 1 UI Module lazy loading (already in `modules-architecture-rules.md` Rule 5)
- Bundle size budgets per route

**Rule alignment:**
- `domain-architecture-rules.md` Rule 11: "Router Guard for Domain Lifecycle (Lazy Loading)"
- `modules-architecture-rules.md` Rule 5: Tier 1 UI Module lazy loading
- `layered-architecture-rules.md` line 146: "Lazy Domain Bootstrapping"

---

### 6. `docs/patterns/infrastructure/telemetry-logger-facade.md` (New)

**Content:**
- LoggerService facade contract (from `modules-architecture-rules.md` line 280)
- Structured logging: levels (debug/info/warn/error/critical), context enrichment
- Crash reporting integration: automatic error capture with stack traces
- Vendor abstraction: swap Sentry/Datadog/console without feature code changes
- Context propagation: trace IDs, user context, component context
- Sampling and rate limiting
- Testing: `createMockLoggerService` with assertion helpers

**Rule alignment:**
- `modules-architecture-rules.md` line 280: `logging` → `LoggerService` (Tier 3)
- `service-layer-architecture-rules.md` line 22: Cross-Cutting Services include `errorService`
- `dependency-injection.md` pattern for facade-based DI

---

### 7. `docs/patterns/infrastructure/resilience-performance.md` (Trimmed)

**Retain only high-level overview:**
- Performance checklist table (keep)
- Purpose & Benefits table (keep)
- In The Codebase table (keep)
- Remove: Three-tier error boundaries (→ error-boundaries.md)
- Remove: Service Worker details (→ service-worker-caching.md)
- Remove: Router cleanup details (→ router-coordinator-pattern.md)

---

## Rule Conflict Verification

| New Pattern | Existing Rule Coverage | Conflict Risk |
|-------------|------------------------|---------------|
| error-boundaries.md | layered-arch Rule 122, component-arch Rule 7a | Low - documents existing enforcement |
| router-coordinator-pattern.md | layered-arch lines 480-526, modules-arch line 443 | Low - documents existing RouterService |
| repositories.md | data-flow Rule 4/5/7, service-layer Rule 11 | Low - consolidates existing rules |
| service-worker-caching.md | layered-arch line 113, modules-arch | Low - documents existing restriction |
| dynamic-import-registry.md | domain-arch Rule 11, layered-arch line 146 | Low - extends existing lazy loading |
| telemetry-logger-facade.md | modules-arch line 280, service-layer line 22 | Low - documents existing facade |

---

## Implementation Order

1. **Create subdirectories** and move existing files
2. **Extract error-boundaries.md** from resilience-performance.md
3. **Extract service-worker-caching.md** from resilience-performance.md
4. **Create router-coordinator-pattern.md** documenting existing RouterService
5. **Create repositories.md** consolidating Pattern B
6. **Create dynamic-import-registry.md**
7. **Create telemetry-logger-facade.md**
8. **Trim resilience-performance.md** to high-level overview
9. **Update cross-references** in all pattern files
10. **Update verification commands** in each file (if keeping verification sections)

---

## Cross-Reference Updates Needed

After reorganization, update imports/references in:
- `explicit-lifecycle.md` → reference `error-boundaries.md`
- `dependency-injection.md` → reference `telemetry-logger-facade.md`
- `component-composition.md` → reference `dynamic-import-registry.md`
- `observer-pub-sub.md` → reference `repositories.md` for cross-domain sync
- `module-facade-adapter.md` → reference `service-worker-caching.md` for PWA module
- `resilience-performance.md` → reference all extracted files

---

## Verification Strategy

Each new pattern file should include verification commands aligned with existing rules:
```bash
# Example for error-boundaries.md
grep -rn "try {" src/core/ViewPresenterFactory.js
grep -rn "createPresenterErrorBoundary" src/modules/error/
grep -rn "router-error-fallback" src/modules/router/

# Example for router-coordinator-pattern.md
grep -rn "RouterService" src/modules/router/index.js
grep -rn "initializeDomains\|unmountDomains" src/bootstrap.js

# Example for repositories.md
grep -rn "CacheService\|PersistenceService" src/domains/*/services/ --include="*.js" | grep -v "repository"
grep -rn "invalidateQueries" src/domains/*/repository/
```
# Rules Documentation Update Plan

## Overview
Update all 6 rules files to align with:
1. New patterns subdirectory structure (core/, ui/, data/, infrastructure/)
2. 6 new pattern files
3. 4 critical alignment fixes identified

---

## Files to Update (6 rules files)

| File | Priority | Est. Changes |
|------|----------|--------------|
| `layered-architecture-rules.md` | HIGH | Cross-cutting rules, ESLint boundaries, module tiers, references |
| `component-architecture-rules.md` | HIGH | Error boundaries ref, Presenter error boundary integration |
| `data-flow-and-state-synchronization-rules.md` | MEDIUM | Repository pattern, service worker, cross-refs |
| `domain-architecture-rules.md` | MEDIUM | Router coordinator, repositories, ESLint boundaries |
| `service-layer-architecture-rules.md` | MEDIUM | Error facade, repositories, error codes |
| `modules-architecture-rules.md` | MEDIUM | Module count, ESLint boundaries, Tier 1 UI module |

---

## Detailed Changes by File

### 1. `layered-architecture-rules.md` (HIGH - Most comprehensive)

#### A. Cross-Cutting UI/Performance Rules (Section after L5)
**Add new rules referencing new patterns:**

```markdown
## Cross-Cutting UI / Performance Rules

... existing rules 1-8 ...

9. **Service Worker Caching:** SW handles cache routing (Stale-While-Revalidate, Network-First, Cache-First) and background sync (`sync-queue`) only. No business logic in SW. See [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md).

10. **Dynamic Import Registry:** Route-based code splitting via `DynamicImportRegistry`. Preloading via hover/intent/viewport. Bundle budgets enforced in CI. See [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md).

11. **Telemetry Logger Facade:** All logging via `LoggerService` facade (structured logging, crash reporting, vendor abstraction). No direct `console.*` or vendor SDK calls in feature code. See [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md).

12. **Router Coordinator:** Navigation intents via `RouterService.navigate()`; route guards for auth/domain lifecycle; deep linking support. See [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md).
```

#### B. Module Tier Compliance (Update Tier 3 glob)
```markdown
### Module Tier Compliance:
- Tier 1 (`utils/*`) utilities may be imported directly by any layer
- Tier 2 (`websocket`, `network`, `pwa`, `persistence`, `cache`) modules must be accessed through L2 Services via DI (`this.services.*`)
- Tier 3 (`router`, `validation`, `notification`, `logging`, `auth`, `config`, `connectivity`, **`error`**) facades may be conditionally used by L3 Presenters for UI state checks only
```

#### C. Repository Pattern Section
```markdown
## Repository Pattern (Pattern B) — Enforced
- **Repositories** (`src/domains/<domain>/repository/`) exclusively encapsulate Tier 2 Cache/Persistence (`cache`, `persistence`). They own cache key definitions and infinite-page transformations.
- **Domain Services** (`src/domains/<domain>/services/`) exclusively encapsulate Tier 2 Transport (`network`, `websocket`). They delegate persistence to injected Repositories.
- **Direct `invalidateQueries` / `getQueryData` / `setQueryData` calls in Domain Services are forbidden** — must delegate via Repository.
- Shared cache key builders (e.g., `postCacheKeys`) exported from `PostRepository` for cross-repo invalidation.

> **See also:** [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.
```

#### D. Domain Module Lifecycle (Add router coordinator reference)
```markdown
7. **Domain Module Lifecycle:** Every domain facade (`domains/{domain}/index.js`) must export a default object implementing `DomainModule` contract: `init(registry)`, `mount(registry)`, `unmount(registry)`, `reset(registry)`. Domain services must not auto-connect sockets or start timers in `register<Domain>Services()` — must defer to `mount()`.

> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle integration.
```

#### E. ESLint Boundaries Configuration (Update Tier 3 glob)
```javascript
settings: {
  'boundaries/elements': [
    { type: 'tier1', pattern: 'src/modules/utils/**' },
    { type: 'tier2', pattern: 'src/modules/{network,websocket,cache,store,persistence,pwa}' },
    { type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },  // Added 'error'
    { type: 'domain', pattern: 'src/domains/**' },
    { type: 'core', pattern: 'src/core/**' },
  },
};
```

#### F. Enforcement Checklist - Add new pattern references
```markdown
### Cross-Cutting Rules
- [ ] Service Worker handles cache routing and queue flushing only; no business logic
- [ ] Dynamic imports via DynamicImportRegistry; preloading strategies implemented
- [ ] Telemetry via LoggerService facade only; no direct console.* or vendor SDK calls
- [ ] Router Coordinator for navigation intents; route guards for auth/domain lifecycle
```

---

### 2. `component-architecture-rules.md` (HIGH)

#### A. Rule 7a: Three-Tier Error Boundary Enforcement (Fix alignment issue #3)
```markdown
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
```

#### B. Rule 4: Presenter Responsibilities (Add error service reference)
```markdown
- `onTyped(eventName, handler)` — subscribes to EventBus with automatic `autoDispose()` via `this.signal`
- `captureError(error, context)` — reports errors via `LoggerService` facade with structured context
```

#### C. Related Documentation Table (Update)
```markdown
## Related Documentation

| Document | Purpose |
|----------|---------|
| [`docs/architecture/component-architecture.md`](../architecture/component-architecture.md) | Canonical specification with full MVP triad, lifecycle, and anti-pattern guidance. |
| [`docs/architecture/service-layer-architecture.md`](../architecture/service-layer-architecture.md) | L2 Service contract that Presenters consume via DI. |
| [`docs/architecture/layered-architecture.md`](../architecture/layered-architecture.md) | Layer reference (`L0`–`L5`) and dependency direction rules. |
| [`docs/rules/layered-architecture-rules.md`](../layered-architecture-rules.md) | Enforceable rules for all architecture layers. |
| [`docs/rules/service-layer-architecture-rules.md`](../service-layer-architecture-rules.md) | Enforceable rules for L2 Services. |
| [`docs/patterns/ui/error-boundaries.md`](../patterns/ui/error-boundaries.md) | Three-tier error boundary implementation. |
| [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) | LoggerService facade for crash reporting and structured logging. |
```

---

### 3. `data-flow-and-state-synchronization-rules.md`

#### A. Related Documentation Table (Add new patterns)
```markdown
## Related Documentation

| Document | Purpose |
|----------|---------|
| `docs/architecture/data-flow-and-state-synchronization.md` | Full architecture specification |
| `docs/architecture/domain-architecture.md` | Domain structure, lifecycle, data flow examples |
| `docs/architecture/service-layer-architecture.md` | Service layer contracts, repositories, offline queue |
| `docs/architecture/layered-architecture.md` | Layer definitions, data flow patterns |
| `docs/rules/domain-architecture-rules.md` | Domain structure, lifecycle, cross-domain rules |
| `docs/rules/service-layer-architecture-rules.md` | Service contracts, offline queue, conflict resolution |
| `docs/rules/layered-architecture-rules.md` | Layer rules, lazy bootstrapping, domain lifecycle |
| `docs/rules/modules-architecture-rules.md` | Module tiers, Tier 1–3 consumption |
| `docs/patterns/data/repositories.md` | Complete Repository Pattern B documentation (outbox, conflict resolution, DLQ, cross-repo invalidation) |
| `docs/patterns/infrastructure/service-worker-caching.md` | SW caching strategies, background sync, push notifications |
```

#### B. Rule 4: Repositories as Single Write Path
```markdown
> **See also:** [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Repository Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.
```

#### C. Rule 5: Offline Queue & Mutation Schema
```markdown
> **See also:** 
> - [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Outbox pattern, conflict resolution, DLQ
> - [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md) — SW background sync (`sync-queue`) trigger
```

#### D. Enforcement Checklist (Add new items)
```markdown
- [ ] Service Worker handles cache routing and queue flushing only; no business logic
- [ ] Dynamic imports via DynamicImportRegistry; preloading strategies implemented
- [ ] Telemetry via LoggerService facade only; no direct console.* or vendor SDK calls
```

---

### 4. `domain-architecture-rules.md`

#### A. Rule 3: Cross-Domain Communication (Add router coordinator)
```markdown
### Mechanism A: L0 EventBus (Decoupled)
...
### Mechanism B: Service Registry / DI (Explicit Dependencies)
...
### Mechanism C: Router Coordinator (Navigation & Domain Lifecycle)
**Required:** Route transitions managed via Router Coordinator pattern. Route guards handle auth checks and domain lifecycle (`initializeDomains`/`unmountDomains`). Navigation intents dispatched via `RouterService.navigate()` — never `window.location.href`.

> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle.
```

#### B. Rule 7: Pattern B Repository Ownership
```markdown
> **See also:** [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Repository Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.
```

#### C. Rule 9b: Domain Facade Event Dictionaries (Add ESLint boundaries update)
```markdown
### ESLint Boundaries (Updated for Error Module)

```javascript
settings: {
  'boundaries/elements': [
    { type: 'tier1', pattern: 'src/modules/utils/**' },
    { type: 'tier2', pattern: 'src/modules/{network,websocket,cache,store,persistence,pwa}' },
    { type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },
    { type: 'domain', pattern: 'src/domains/**' },
    { type: 'core', pattern: 'src/core/**' },
  },
};
```

#### D. Rule 11: Router Guard for Domain Lifecycle
```markdown
> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle.
```

#### E. ESLint Boundaries Section (Add error module)
```markdown
### Enforcement Rules
| Rule | Requirement |
|------|-------------|
| **Tier 1 Isolation** | `src/modules/utils/*` must not import from Tier 2/3 modules or domain code |
| **Tier 2 Encapsulation** | `network`, `websocket`, `cache`, `persistence` only importable by Repositories (L2) |
| **Tier 3 Facade Access** | `validation`, `router`, `notification`, `logging`, `auth`, `config`, `connectivity`, **`error`** accessible by L2 Services and L3 Presenters |
| **Cross-Domain Block** | `src/domains/{A}/**` cannot import `src/domains/{B}/**` for A ≠ B |
| **Facade-Only Imports** | Cross-domain access only via `@/domains/{domain}` barrel (facade) |
```

---

### 5. `service-layer-architecture-rules.md`

#### A. Rule 5: Normalized Return Types & DomainErrorCode (Update error facade reference)
```markdown
### Error Classification Consolidation

The codebase provides a unified error classification facade at `src/modules/error/classifiers.js` which re-exports core classifiers:

- `classifyError(error)` — categorizes error as `'network' | 'auth' | 'validation' | 'timeout' | 'server' | 'client' | 'unknown'`
- `getUserMessage(error)` — returns user-friendly message for the error category
- `getSeverity(error)` — returns `'low' | 'medium' | 'high' | 'critical'` for alerting
- `isRetryableError(error)`, `isClientError(error)`, `isServerError(error)`, `isNetworkError(error)` — predicate helpers for control flow
- `getErrorStatus(error)` — extracts HTTP status code

**Consumption:** L2 Services and L3 Presenters MUST consume via the Tier 3 Error facade:
```javascript
import { classifyError, getUserMessage, isRetryableError } from '@/modules/error';
```

> **See also:** [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging.
```

#### B. Rule 11: Cache & Pagination Discipline
```markdown
> **See also:** [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Repository Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.
```

#### C. Related Documentation Table
```markdown
## Related Documentation

| Document | Purpose |
|----------|---------|
| ... |
| `docs/patterns/data/repositories.md` | Complete Repository Pattern B documentation (outbox, conflict resolution, DLQ) |
| `docs/patterns/infrastructure/telemetry-logger-facade.md` | LoggerService facade for crash reporting and structured logging |
| `docs/patterns/infrastructure/service-worker-caching.md` | SW caching strategies, background sync, push notifications |
```

---

### 6. `modules-architecture-rules.md`

#### A. Rule 1: Module Facade Contract (Add error module to Tier 3)
```markdown
| `error` | `ErrorService` | Capture, handle, classify, boundary | `src/modules/error/classifiers.js`, `src/modules/error/index.js` |
```

#### B. Rule 2: Design Principles (Add dynamic import registry)
```markdown
### Design Principles & Implementation

...
4. **Dynamic Import Registry:** Route-based code splitting via `DynamicImportRegistry`. Preloading strategies (hover, intent, viewport). Bundle budgets enforced in CI.

> **See also:** [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md)
```

#### C. Rule 3: State and Domain Boundaries (Update Tier 3 modules)
```markdown
### Module Tier Compliance

| Module | Tier | Description |
|--------|------|-------------|
| `validation` | 3 | Schema validation, async rules, adapter pattern |
| `router` | 3 | Navigation, guards, history |
| `notification` | 3 | Management, display, permissions |
| `logging` | 3 | Structured logging, levels, transports |
| `auth` | 3 | Token management, session, permissions |
| `config` | 3 | Env vars, feature flags, defaults |
| `connectivity` | 3 | Online/offline status, heartbeat |
| **`error`** | **3** | **Error classification, boundary, crash reporting** |
| `pwa` | 3 | SW registration, background sync, push |
| `router` | 3 | Navigation, guards, history |
```

#### D. Rule 5: Tier 1 UI Module (Add service worker & dynamic import references)
```markdown
> **See also:** 
> - [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md) — SW caching strategies, background sync, push notifications
> - [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md) — Route-based code splitting, preloading strategies
```

#### E. Enforcement Checklist (Update module count)
```markdown
### Manual Verification Checklist

- [ ] All **17** modules have: facade object, register function, default export, mock.js, types.js  (was 16)
- [ ] No module `index.js` imports from `@/services/`, `@/api/`, `@/constants/`, or sibling modules
- [ ] No `src/modules/*/index.js` imports from `src/modules/store/stores.js` (L1)
- [ ] No `src/modules/*/index.js` imports from `src/services/**` (L2)
- [ ] No `src/modules/*/index.js` imports from `src/components/**` (L3)
- [ ] No `src/modules/*/index.js` imports from `src/bootstrap.js` (L5)
- [ ] No legacy/dead code remains (no `services/hook/`, `services/data/`, `services/socket/`, `services/store/zustand.js`, etc.)
- [ ] All consumers import from module facades, not internal implementation files
- [ ] Store facade exports only primitives (no domain stores)
- [ ] WebSocket/infrastructure modules contain zero domain logic
```

#### F. ESLint Boundaries (Update Tier 3 glob)
```javascript
// .eslintrc.cjs — boundaries plugin config
settings: {
  'boundaries/elements': [
    { type: 'tier1', pattern: 'src/modules/utils/**' },
    { type: 'tier2', pattern: 'src/modules/{network,websocket,cache,store,persistence,pwa}' },
    { type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },  // Added 'error'
    { type: 'domain', pattern: 'src/domains/**' },
    { type: 'core', pattern: 'src/core/**' },
  },
};
```

---

## Summary of Alignment Fixes Addressed

| Issue | Fix Location |
|-------|--------------|
| **1. Tier 1 Isolation / Facade Bypass** | `service-layer-architecture-rules.md` — Remove `errorUtils.js` middleman; instruct direct consumption via `@/modules/error` facade |
| **2. Missing Module in ESLint Boundaries** | `layered-architecture-rules.md` & `domain-architecture-rules.md` & `modules-architecture-rules.md` — Add `error` to Tier 3 glob |
| **3. Disconnected Presenter Error Boundaries** | `component-architecture-rules.md` Rule 7a — Require `DomainErrorCode` evaluation in Presenter error boundary |
| **4. Hardcoded Module Count** | `modules-architecture-rules.md` checklist — Change "16" to "17" modules |

---

## Verification Commands

```bash
# Verify all cross-references updated
grep -rn "docs/patterns/resilience-performance.md" docs/rules/  # Should return nothing
grep -rn "docs/patterns/" docs/rules/ | grep -v "error-boundaries\|router-coordinator-pattern\|repositories\|service-worker-caching\|dynamic-import-registry\|telemetry-logger-facade"

# Verify new patterns referenced
grep -rn "error-boundaries\|router-coordinator-pattern\|repositories\.md\|service-worker-caching\|dynamic-import-registry\|telemetry-logger-facade" docs/rules/

# Verify ESLint boundaries updated
grep -rn "validation,router,notification,logging,auth,config,connectivity,error" docs/rules/

# Verify module count updated
grep -rn "17 modules" docs/rules/

# Verify error facade consumption pattern
grep -rn "@/modules/error" docs/rules/

# Verify error-utils middleman removed
grep -rn "errorUtils\|src/utils/errorUtils" docs/rules/
```

---

## Implementation Order

1. **`layered-architecture-rules.md`** — Most comprehensive; sets foundation for other files
2. **`component-architecture-rules.md`** — Critical for Presenter error boundary integration
3. **`domain-architecture-rules.md`** — ESLint boundaries, router coordinator, repositories
4. **`service-layer-architecture-rules.md`** — Error facade, repositories, error codes
5. **`data-flow-and-state-synchronization-rules.md`** — Repository, SW caching references
6. **`modules-architecture-rules.md`** — Module count, ESLint boundaries, Tier 1 UI module

---

## Verification After Changes

```bash
# Full validation
npm run lint:boundaries  # ESLint boundary checks
npm run test:arch        # Architecture compliance tests
npm run test:memory      # Memory leak detection
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage  # Full test suite
```
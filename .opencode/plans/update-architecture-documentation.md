# Architecture Documentation Update Plan

## Overview
Update all 6 architecture documents in `/docs/architecture/` to align with:
1. New pattern files in `/docs/patterns/` (6 new + reorganized)
2. Updated rules in `/docs/rules/` (6 files)
3. 4 alignment fixes from rules update

---

## Files to Update (6 architecture docs)

| File | Priority | Est. Changes |
|------|----------|--------------|
| `layered-architecture.md` | HIGH | Pattern index, Module Tiering, Cross-cutting rules, Module Facade Contract, Pattern references |
| `domain-architecture.md` | HIGH | Cross-domain communication, Router Guard, Repository pattern, Event dictionaries, Related docs |
| `service-layer-architecture.md` | HIGH | Error facade, Repository pattern, New pattern refs, Error classification |
| `modules-architecture.md` | HIGH | Module count 16→17, Tier 3 +error, Tier 1 UI refs, ESLint boundaries |
| `component-architecture.md` | MEDIUM | Rule 7a ref, Related docs, L2/L3 boundary |
| `data-flow-and-state-synchronization.md` | MEDIUM | Create new file or update existing (if exists) |

---

## Detailed Changes by File

### 1. `layered-architecture.md` (HIGH - Most comprehensive)

#### A. Pattern Index (Lines 8-34)
**Add 6 new patterns, remove old `resilience-performance.md` reference:**

| # | Pattern | File | Key Concepts |
|---|---------|------|--------------|
| 11 | **Error Boundaries** | `docs/patterns/ui/error-boundaries.md` | Three-tier error boundaries (Factory/Presenter/Router) |
| 12 | **Router Coordinator** | `docs/patterns/ui/router-coordinator-pattern.md` | Navigation intents, route guards, domain lifecycle |
| 13 | **Repositories (Pattern B)** | `docs/patterns/data/repositories.md` | Outbox pattern, conflict resolution, DLQ, cross-repo invalidation |
| 14 | **Service Worker Caching** | `docs/patterns/infrastructure/service-worker-caching.md` | SW strategies, background sync, push notifications |
| 15 | **Dynamic Import Registry** | `docs/patterns/infrastructure/dynamic-import-registry.md` | Route-based code splitting, preloading, bundle budgets |
| 16 | **Telemetry Logger Facade** | `docs/patterns/infrastructure/telemetry-logger-facade.md` | Structured logging, crash reporting, vendor abstraction |

**Remove:** `Resilience & Performance` (pattern #11 - split into 3 patterns)

#### B. Module Tiering Table (Lines 68-73)
```markdown
| **Tier 3** | **Cross-Cutting Facades** | `router`, `validation`, `notification`, `logging`, `auth`, `config`, `connectivity`, **`error`** | L2 Services, **L3 Components** | **Context-Dependent** (UI flow = L3; Domain rules = L2) |
```

#### C. Cross-Cutting UI/Performance Rules (After line 147)
Add 4 new rules:
```markdown
9. **Service Worker Caching:** SW handles cache routing (Stale-While-Revalidate, Network-First, Cache-First) and background sync (`sync-queue`) only. No business logic in SW. See [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md).

10. **Dynamic Import Registry:** Route-based code splitting via `DynamicImportRegistry`. Preloading via hover/intent/viewport. Bundle budgets enforced in CI. See [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md).

11. **Telemetry Logger Facade:** All logging via `LoggerService` facade (structured logging, crash reporting, vendor abstraction). No direct `console.*` or vendor SDK calls in feature code. See [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md).

12. **Router Coordinator:** Navigation intents via `RouterService.navigate()`; route guards for auth/domain lifecycle; deep linking support. See [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md).
```

#### D. Module Tier Compliance (Update Tier 3)
```markdown
- Tier 3 (`router`, `validation`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error`) facades may be conditionally used by L3 Presenters for UI state checks only
```

#### E. Module Facade Contract Section
Add reference to new patterns:
- Service Worker Caching → `service-worker-caching.md`
- Dynamic Import Registry → `dynamic-import-registry.md`
- Telemetry Logger → `telemetry-logger-facade.md`

#### E. Repository Pattern Section
Add reference:
```markdown
> **See also:** [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.
```

#### F. Module Tier Compliance Checklist
```markdown
### Module Tier Compliance
- [ ] Service Worker handles cache routing and queue flushing only; no business logic
- [ ] Dynamic imports via DynamicImportRegistry; preloading strategies implemented
- [ ] Telemetry via LoggerService facade only; no direct `console.*` or vendor SDK calls
- [ ] Router Coordinator for navigation intents; route guards for auth/domain lifecycle
```

#### G. ESLint Boundaries Configuration
```javascript
{ type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },
```

#### H. Enforcement Rules Table
```markdown
| **Tier 3 Facade Access** | `validation`, `router`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error` accessible by L2 Services and L3 Presenters |
```

---

### 2. `domain-architecture.md` (HIGH)

#### A. Cross-Domain Communication (Add Mechanism C)
```markdown
### Mechanism C: Router Coordinator (Navigation & Domain Lifecycle)

**Required:** Route transitions managed via Router Coordinator pattern. Route guards handle auth checks and domain lifecycle (`initializeDomains`/`unmountDomains`). Navigation intents dispatched via `RouterService.navigate()` — never `window.location.href`.

> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle.
```

#### B. Rule 7: Pattern B Repository Ownership
```markdown
> **See also:** [`docs/patterns/data/repositories.md`](../patterns/data/repositories.md) — Complete Repository Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.
```

#### C. Rule 11: Router Guard for Domain Lifecycle
```markdown
> **See also:** [`docs/patterns/ui/router-coordinator-pattern.md`](../patterns/ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle.
```

#### D. Rule 9b: ESLint Boundaries (Add `error` to Tier 3)
```javascript
{ type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },
```

#### E. Enforcement Rules Table
```markdown
| **Tier 3 Facade Access** | `validation`, `router`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error` accessible by L2 Services and L3 Presenters |
```

#### F. Related Documentation Table
```markdown
| `docs/patterns/data/repositories.md` | Complete Repository Pattern B documentation (outbox, conflict resolution, DLQ) |
| `docs/patterns/ui/router-coordinator-pattern.md` | Router Coordinator pattern for navigation and domain lifecycle |
| `docs/patterns/ui/error-boundaries.md` | Three-tier error boundary implementation |
| `docs/patterns/infrastructure/service-worker-caching.md` | SW caching strategies, background sync, push notifications |
| `docs/patterns/infrastructure/dynamic-import-registry.md` | Route-based code splitting, preloading strategies |
| `docs/patterns/infrastructure/telemetry-logger-facade.md` | LoggerService facade for crash reporting and structured logging |
```

---

### 3. `service-layer-architecture.md` (HIGH)

#### A. Rule 5: Error Classification (Remove errorUtils.js middleman)
```markdown
**Error Classification Consolidation**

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
| Document | Purpose |
|----------|---------|
| `docs/patterns/data/repositories.md` | Complete Repository Pattern B documentation (outbox, conflict resolution, DLQ) |
| `docs/patterns/infrastructure/telemetry-logger-facade.md` | LoggerService facade for crash reporting and structured logging |
| `docs/patterns/infrastructure/service-worker-caching.md` | SW caching strategies, background sync, push notifications |
```

---

### 4. `modules-architecture.md` (HIGH)

#### A. Layer Reference Table (Add `error` to Tier 3)
```markdown
| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `error` | `ErrorService` | Capture, handle, classify, boundary | `src/services/errorService.js`, `src/core/ErrorBoundary.js` |
```

#### B. Tier 3 Module List (Add `error`)
```markdown
| Module | Tier | Description |
|--------|------|-------------|
| `error` | 3 | Error classification, boundary, crash reporting |
```

#### C. Tier 3 ESLint Boundaries (Add `error`)
```javascript
{ type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },
```

#### C. Tier 1 UI Module Section (Add new pattern refs)
```markdown
> **See also:** 
> - [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md) — SW caching strategies, background sync, push notifications
> - [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md) — Route-based code splitting, preloading strategies
> - [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging
```

#### D. Manual Verification Checklist (Update module count)
```markdown
- [ ] All **17** modules have: facade object, register function, default export, mock.js, types.js
```

#### E. ESLint Boundaries Config (Add `error`)
```javascript
{ type: 'tier3', pattern: 'src/modules/{validation,router,notification,logging,auth,config,connectivity,error}' },
```

#### F. Related Documentation
```markdown
## Related Documentation

- [`docs/architecture/layered-architecture.md`](./layered-architecture.md) — **Canonical source** for layer definitions (L0–L5), responsibilities, and dependency directions. This rules document references those layers.
- [`docs/architecture/modules-architecture.md`](./modules-architecture.md) — Module architecture specification
- [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md) — SW caching strategies, background sync, push notifications
- [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md) — Route-based code splitting, preloading strategies
- [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging
```

---

### 5. `component-architecture.md` (MEDIUM)

#### A. Rule 7a: Three-Tier Error Boundary Enforcement
```markdown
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

#### B. Related Documentation
```markdown
- [`docs/patterns/ui/error-boundaries.md`](../patterns/ui/error-boundaries.md) — Three-tier error boundary implementation.
- [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging.
```

---

### 6. `data-flow-and-state-synchronization.md` (NEW or UPDATE)

If this file exists, update Related Documentation. If not, create it based on the rules file.

```markdown
## Related Documentation

| Document | Purpose |
|----------|---------|
| `docs/patterns/data/repositories.md` | Complete Repository Pattern B documentation (outbox, conflict resolution, DLQ) |
| `docs/patterns/infrastructure/service-worker-caching.md` | SW caching strategies, background sync, push notifications |
```

---

## Alignment Fixes Addressed

| Fix | Files Updated |
|-----|---------------|
| **1. Tier 1 Isolation / Facade Bypass** | `service-layer-architecture.md` — Remove `errorUtils.js` middleman; direct `@/modules/error` consumption |
| **2. Missing Module in ESLint** | `layered-architecture.md`, `domain-architecture.md`, `modules-architecture.md` — Add `error` to Tier 3 glob |
| **3. Disconnected Presenter Error Boundaries** | `component-architecture.md` Rule 7a — Require `DomainErrorCode` evaluation |
| **4. Module Count** | `modules-architecture.md` checklist — 16→17 modules |

---

## Verification Commands

```bash
# Verify all cross-references updated
grep -rn "docs/patterns/resilience-performance.md" docs/architecture/  # Should return nothing

# Verify new patterns referenced
grep -rn "error-boundaries\|router-coordinator-pattern\|repositories\.md\|service-worker-caching\|dynamic-import-registry\|telemetry-logger-facade" docs/architecture/

# Verify ESLint boundaries updated
grep -rn "validation,router,notification,logging,auth,config,connectivity,error" docs/architecture/

# Verify module count updated
grep -rn "17 modules" docs/architecture/

# Verify error facade consumption
grep -rn "@/modules/error" docs/architecture/

# Verify error-utils middleman removed
grep -rn "errorUtils\|src/utils/errorUtils" docs/architecture/
```

---

## Implementation Order

1. **`layered-architecture.md`** — Most comprehensive; sets foundation
2. **`domain-architecture.md`** — ESLint boundaries, router coordinator, repositories
3. **`service-layer-architecture.md`** — Error facade, repositories, error codes
4. **`modules-architecture.md`** — Module count, ESLint boundaries, Tier 1 UI module
5. **`component-architecture.md`** — Error boundaries, L2/L3 boundary
6. **`data-flow-and-state-synchronization.md`** — Update/create

---

## Post-Implementation Verification

```bash
# Full validation
npm run lint:boundaries  # ESLint boundary checks
npm run test:arch        # Architecture compliance tests
npm run test:memory      # Memory leak detection
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage  # Full test suite
```
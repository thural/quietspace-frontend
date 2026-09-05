# Architecture Improvement Plan: State Management, Validation & Offline Sync

## Status: PLANNED

## Project: quietspace-frontend (mvp-refactoring branch)

## Overview

This plan addresses three critical architectural friction points identified in the codebase analysis. These improvements build upon the existing MVP decoupling refactoring and aim to harden the system at scale.

## Recommendations

### 1. Resolving State Management Ambiguity

**Problem:** Presenters hold isolated, divergent copies of domain data. EventBus is used for heavy data payloads, creating invisible dependencies and race conditions that bypass L1 store.

**Solution:**

- **Unidirectional flow:** Define rigid boundaries between L1 (Global State) and L3b (Presenter Local State). If a post is liked, the Presenter must immediately dispatch the mutation to L1, and all relevant Presenters should derive their state from L1. Never maintain isolated, divergent copies of domain data.

- **EventBus scope:** Limit the L0 `EventBus` to transient, app-wide signals (e.g., `APP_OFFLINE`, `WS_RECONNECTING`). Do not pass heavy data payloads through the EventBus; this creates invisible dependencies and race conditions that bypass L1 entirely.

- **State derivation rule:** Presenters must read domain data from L1 Stores, not from sibling Views or local `this.state` caches that can drift out of sync.

**Affected files (likely):**
- Presenter files in `src/components/*/`
- Store files in `src/services/store/`
- EventBus usage across the codebase

### 2. Dedicated Validation & Error Isolation

**Problem:** Complex input validation is embedded in L3b Presenters, making them less focused on flow coordination and harder to test. Unhandled exceptions during data parsing can halt the entire UI thread.

**Solution:**

- **Dedicated validation service:** Extract complex input validation from Presenters into a dedicated L2 Validation Service. This keeps Presenters purely focused on flow coordination and keeps validation logic easily testable.

- **Orchestrator error boundaries:** Wrap Presenter `onInit` and data parsing in L5 View Orchestrators with `try/catch` to catch localized failures. Destroy the broken component pair and mount a fallback UI without crashing the entire routing layer.

- **State derivation rule:** Presenters must read domain data from L1 Global State, never maintain isolated copies that can drift out of sync.

**Affected files (likely):**
- Presenter files that handle form validation
- L5 View Orchestrator components (App.js, page components)
- Validation utility files

### 3. Offline Sync Conflict Resolution

**Problem:** No formal conflict resolution strategy within the L2 `OfflineQueue`. If a user mutates a post offline but a real-time STOMP event updates the exact same post upon reconnection, the system needs a strict rule before flushing the queue.

**Solution:**

- **Deterministic merging strategy:** Establish a formal conflict resolution strategy within the L2 `OfflineQueue`. If a user mutates a post offline, but a real-time STOMP event updates the exact same post upon reconnection, the system needs a strict rule (e.g., server-timestamp wins or client-override) before flushing the queue.

- **Conflict precedence rules:** Define explicit precedence (e.g., `serverTimestamp > clientTimestamp`) so that `OfflineQueue.flush()` always applies mutations in a deterministic order, preventing silent data corruption or conflicting UI state.

- **Idempotent mutation markers:** Tag enqueued mutations with unique IDs and timestamps so that duplicate or out-of-order replays can be safely dropped without violating application invariants.

**Affected files (likely):**
- `src/services/socket/OfflineQueue.js`
- `src/services/socket/StompService.js`
- Presenter files that enqueue offline mutations
- L5 components that trigger offline mutations

## Implementation Order

| Phase | Target | Key Deliverables | Est. Effort |
|-------|--------|------------------|-------------|
| 1 | State Management Audit | - Map all Presenter -> L1 State flows<br>- Identify EventBus payloads > 1KB<br>- Document current state derivation patterns | 1 week |
| 2 | Unidirectional Flow Enforcement | - Add state derivation rule to Presenter base class<br>- Restrict EventBus usage in new code<br>- Update 2-3 major Presenters as prototypes | 2 weeks |
| 3 | Validation Service | - Create L2 Validation Service skeleton<br>- Extract validation from 2-3 Presenters<br>- Add unit tests for validation logic | 2 weeks |
| 4 | Error Boundaries | - Add try/catch wrappers in L5 Orchestrators<br>- Create fallback UI components<br>- Test error boundary scenarios | 1 week |
| 5 | Offline Queue Strategy | - Define conflict precedence rules (server vs client timestamp)<br>- Add idempotent mutation markers to OfflineQueue<br>- Update StompService enqueue logic | 2 weeks |
| 6 | Integration & Testing | - Test unidirectional flow across component batches<br>- Test error boundary scenarios<br>- Test offline sync conflict resolution | 2 weeks |

## Dependency Graph

```
Phase 1 (State Audit)
    ↓
Phase 2 (Unidirectional Flow) → Phase 3 (Validation Service) ← parallel
    ↓
Phase 4 (Error Boundaries) → Phase 5 (Offline Queue Strategy)
    ↓
Phase 6 (Integration & Testing)
```

## Files by Layer

### L0 — Core Foundations
- `src/core/EventBus.js` — Add payload size limit enforcement
- Add state derivation rule documentation

### L1 — Global State / Data Access
- `src/services/store/` — Document state derivation rule
- Add state consistency checks

### L2 — Services
- `src/services/socket/OfflineQueue.js` — Add conflict resolution strategy
- `src/services/socket/StompService.js` — Limit EventBus payloads
- Create `src/services/validation/ValidationService.js` — New service skeleton

### L3 — MVP Components
- Presenters — Add state derivation `setState()` override
- Presenters — Add error boundary try/catch in `onInit()`
- Presenters — Reduce direct validation logic (delegate to L2)

### L5 — App Composition
- `src/App.js` — Add error boundary wrapping for route navigation
- `src/pages/` — Add fallback UI mounting on error

## Success Criteria

- [ ] Presenters derive state from L1 Global State (not isolated copies)
- [ ] EventBus is used only for app-wide signals (< 1KB payloads)
- [ ] L2 Validation Service exists and is used by Presenters
- [ ] Orchestrator error boundaries catch and recover from Presenter failures
- [ ] OfflineQueue has deterministic merging with conflict precedence rules
- [ ] Idempotent mutation markers prevent duplicate replay issues
- [ ] 1098/1098 tests still pass
- [ ] No View contains business logic (API calls, STOMP subscriptions, state management)

## Migration Path

1. **Phase 1:** Audit current state flows and EventBus usage patterns
2. **Phase 2:** Establish state derivation rule in Presenter base class
3. **Phase 3:** Create L2 Validation Service and extract validation from 2 Presenters
4. **Phase 4:** Add error boundaries to L5 Orchestrators for 2 major routes
5. **Phase 5:** Implement conflict resolution in OfflineQueue and define precedence rules
6. **Phase 6:** Full integration test suite to verify all improvements

## Verification

```bash
# Verify state derivation rule is enforced
grep -rn "this\.services\." src/components/ --include="*Presenter.js" | wc -l

# Verify EventBus payload limits
grep -rn "EventBus" src/ --include="*.js" | grep -v test | grep -v "APP_OFFLINE\|WS_RECONNECTING" | wc -l

# Verify Validation Service exists
ls src/services/validation/

# Verify error boundaries in L5
grep -rn "try.*catch.*onInit" src/pages/ --include="*.js" | wc -l

# Verify OfflineQueue conflict resolution
grep -rn "conflict\|precedence\|idempotent" src/services/socket/ --include="*.js" | wc -l
```

## Notes

- These improvements build upon the existing MVP decoupling refactoring (phases 1-9)
- Designed to work with the current kebab-case component directory structure
- All changes should maintain 1098/1098 test suite pass rate
- Consider implementing prototypes first, then rolling out to all Presenters

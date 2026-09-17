# Architectural Improvements Implementation Plan

## Overview
This plan implements the architectural improvements documented in `/docs/architecture` and `/docs/rules` to the actual codebase.

---

## Phase 1: AbortSignal Lifecycle Automation (L0 → L3) — Foundation

| Task | Files |
|------|-------|
| 1.1 `BaseView.js` | `AbortController` + `signal`; all `addEventListener`/`delegate()` use `this.signal`; `destroy()` aborts |
| 1.2 `BasePresenter.js` | `AbortController` + `signal` (via `options.signal`); `autoDispose()` binds to signal; `onTyped()`; `destroy()` aborts |
| 1.3 `ViewPresenterFactory.js` | Creates `AbortController`, passes `{ signal }` to View + Presenter |
| 1.4 Domain factories | All `create*Factory.js` use updated signature |

---

## Phase 2: ESLint Boundaries Enhancements (Static Guardrails)

| Task | Files |
|------|-------|
| 2.1 Add Tier 3 Facade elements | `eslint.config.js` — `Modules_Tier3` in `boundaries/elements` |
| 2.2 Add Tier 1 → Tier 2/3 restriction | `no-restricted-imports` for `src/modules/utils/**` |
| 2.3 Add conditional L3 access to Tier 3 | Policy: `L3_MVP` may import `Modules_Tier3` |

---

## Phase 3: L2 Service AbortSignal Integration (Coupled with Phase 1)

| Task | Files |
|------|-------|
| 3.1 Service base pattern | `abortController`, `signal`; async methods accept `{ signal }`; `abort()` |
| 3.2 Chat services | `ChatService.js`, `ChatMessagingService.js`, `ChatQueryService.js` |
| 3.3 Feed services | `FeedService.js`, `PostService.js`, `ReactionService.js`, etc. |
| 3.4 `StompService.js` | `abort()`; domain-scoped `unsubscribeAll(domainName)` |
| 3.5 All ~15 L2 services | Manual refactor |

---

## Phase 4: Cascading Domain Unmount on Route Transitions

| Task | Files |
|------|-------|
| 4.1 `lazy-bootstrap.js` | `unmountDomain()` calls `service.abort()` after `module.unmount()` |
| 4.2 `domains/chat/index.js` | `unmount()` aborts `chat`, `chatMessaging`, `chatQuery` |
| 4.3 `domains/feed/index.js` | `unmount()` aborts feed services |
| 4.4 All domain facades | Implement service abort in `unmount()` |

---

## Phase 5 & 6: Parallel (Domain Event Dictionaries + DLQ)

| Phase 5: Event Dictionaries | Phase 6: DLQ |
|-----------------------------|--------------|
| 5.1 `chat/index.js` → `CHAT_EVENTS`, `CHAT_EVENT_PAYLOADS`, `emitChat()`, `onChat()` | 6.1 `persistence/index.js` → `dead-letter:{domain}` store |
| 5.2 `feed/index.js` → `FEED_EVENTS`, etc. | 6.2 `OfflineQueue.js` → on 4xx move to DLQ; emit `EVENT.system.DLQ_ENTRY_ADDED` |
| 5.3 All domain facades | 6.3 Repositories → ensure DLQ emission |
| 5.4 `DomainEvents.js` → aggregator importing domain facades | |

---

## Phase 7: EventBus Dev-Mode Schema Validation

| Task | Files |
|------|-------|
| 7.1 `EventBus.js` | `DEV_VALIDATION` guard; intercept `emit()`; validate against domain facade schemas |
| 7.2 `DomainEvents.js` | Export combined schema registry |

---

## Phase 8: Three-Tier Error Boundaries (Contract-First)

| Task | Files |
|------|-------|
| 8.1 `BasePresenter.js` | Contract: `view.renderError({ message, retryFn })` |
| 8.2 `ViewPresenterFactory.js` | Tier 1: wrap `onInit()` try/catch → destroy + rethrow |
| 8.2 `BasePresenter.js` | Tier 2: `createPresenterErrorBoundary()` calls `view.renderError()` |
| 8.3 `App.js` | Tier 3: router middleware fallback with retry button |
| 8.4 `ErrorComponentFactory.js` | `createInlineError({ message, onRetry })` |

---

## Phase 9: CI Memory Leak Detection

| Task | Files |
|------|-------|
| 9.1 `test/architecture/memory-leak.test.js` | `FinalizationRegistry` tests |
| 9.2 `package.json` | `test:memory` script with `--expose-gc` |

---

## Workflow Rules
1. Complete each step fully before moving to the next
2. Ensure all changes are covered by existing unit tests
3. If tests don't exist, write necessary unit tests
4. Run tests and ensure they pass
5. Commit changes to git
6. Move to next step
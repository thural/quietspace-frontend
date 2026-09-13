# DDD Architecture Implementation Plan

## Overview

Implement the Domain-Driven Design vertical slice architecture as documented in:
- `docs/architecture/domain-architecture.md`
- `docs/rules/domain-architecture-rules.md`

This plan addresses the gaps identified between the current codebase and the target architecture.

---

## Phase 0: Shared Domain Cleanup (Week 1)

**Goal**: Remove the fake `shared` domain before building lifecycle for real domains.

### Tasks

- [ ] **0.1** Create `src/modules/ui/` with Tier 1 module structure
- [ ] **0.2** Move all 30+ components from `src/domains/shared/components/` → `src/modules/ui/components/`
- [ ] **0.3** Move `useSharedStore`, `useStompStore` → appropriate destinations
- [ ] **0.4** Delete `src/domains/shared/` entirely
- [ ] **0.5** Update all imports across codebase (`@/domains/shared/...` → `@/modules/ui/...`)
- [ ] **0.6** Run `npx depcruise` — verify no violations
- [ ] **0.7** Run existing tests — ensure all pass
- [ ] **0.8** Commit changes

---

## Phase 1: Event Catalog + DomainModule Contracts (Week 1-2)

**Goal**: Establish the two foundational contracts all domains must satisfy.

### Tasks

- [ ] **1.1** Create `src/core/events/DomainEvents.js` with frozen `EVENT` constants (`<domain>:<entity>:<action>`), JSDoc `@typedef` payloads, `emitTyped`/`onTyped` helpers
- [ ] **1.2** Refactor `src/core/EventBus.js` to re-export from `DomainEvents.js`, deprecate inline `_builtinEvents`
- [ ] **1.3** Add `reset()` action to ALL domain stores (`useChatStore`, `useFeedStore`, `useNotificationStore`, `useProfileStore`, `useSearchStore`, `useAuthStore`, `useSettingsStore`, `useThemeStore`)
- [ ] **1.4** Implement `DomainModule` default export in all 7 domain facades (`auth`, `chat`, `feed`, `notification`, `profile`, `search`, `settings`): `init`, `mount`, `unmount`, `reset`
- [ ] **1.5** Add Jest structural test: `test/architecture/domain-module-contract.test.js` verifying every `domains/*/index.js` exports default with 4 required methods
- [ ] **1.6** Run existing tests — ensure all pass
- [ ] **1.7** Commit changes

---

## Phase 2: Lazy Domain Bootstrapping + Router Integration (Week 2)

**Goal**: Enable PWA FCP optimization via route-driven domain loading.

### Tasks

- [ ] **2.1** Create `src/bootstrap/lazy-bootstrap.js` with `initializeDomain`, `unmountDomain`, `resetAllDomains`, `domainRegistrations` Map (dynamic imports)
- [ ] **2.2** Refactor `bootstrap.js` — register core modules only; remove eager domain registration
- [ ] **2.3** Add route-to-domain mapping in `App.js` / router middleware
- [ ] **2.4** Add router `beforeEach` guard: call `initializeDomains(route.domains)` + optional `unmountDomain` for departed routes
- [ ] **2.5** Wire `EVENT.USER_SIGNED_OUT` → `resetAllDomains(ServiceRegistry)`
- [ ] **2.6** Add architecture test: lazy loading works, no domain auto-mounts at startup
- [ ] **2.7** Run existing tests — ensure all pass
- [ ] **2.8** Commit changes

---

## Phase 3: Pattern B Offline Outbox (Week 3-4)

**Goal**: PWA resilience via IndexedDB mutation queue with auto-flush.

### Tasks

- [ ] **3.1** Add `idb` dependency (lightweight IndexedDB wrapper)
- [ ] **3.2** Rewrite `src/modules/persistence/index.js` — async IndexedDB implementation (`init`, `put`, `getAll`, `delete`, `clear`) with DB versioning
- [ ] **3.3** Create `src/services/OfflineQueue.js` — enqueue/drain/requeue with `idempotentKey`, `mutationId`, `clientTimestamp`, `retryCount`
- [ ] **3.4** Add `CONFLICT_STRATEGY` enum (`SERVER_TIMESTAMP`, `CLIENT_OVERRIDE`, `LAST_WRITE`)
- [ ] **3.5** Update ALL repositories (`chatRepository`, `postRepository`, `reactionRepository`, `commentRepository`, `notificationRepository`, `userRepository`) to implement outbox pattern
- [ ] **3.6** Add architecture test: offline enqueue → online flush verifies conflict resolution
- [ ] **3.7** Run existing tests — ensure all pass
- [ ] **3.8** Commit changes

---

## Decision Points (Resolved)

| Question | Resolution |
|----------|------------|
| `useStompStore` destination | Move to `chat` domain (STOMP is chat-centric) |
| `useSharedStore` destination | Split relevant state to owning domains; remove unused |
| `idb` version | `idb@^8` (current stable) |
| Router middleware location | Route-to-domain mapping in `App.js` routes array |
| Test timing | Run `npm test` after each phase; also after each major task |

---

## Success Criteria (Per Phase)

| Phase | Verification |
|-------|--------------|
| 0 | `src/domains/shared/` deleted; `depcruise` clean; all imports resolve; tests pass |
| 1 | All 7 `index.js` pass DomainModule contract test; `DomainEvents.js` covers all current EventBus usage; tests pass |
| 2 | App starts with only core services; `/chat` loads `chat` domain on-demand; sign-out calls `resetAllDomains`; tests pass |
| 3 | Network disconnect → mutation queued; reconnect → auto-flush with `SERVER_TIMESTAMP` conflict resolution; tests pass |

---

## Compliance Rules

1. **Every step** must have test coverage (existing or new)
2. **All tests must pass** before committing
3. **Commit after each task** with descriptive message
4. **Run `npx depcruise` and `npx eslint .`** before each commit
5. **Architecture tests** must pass: `npm run test:arch`
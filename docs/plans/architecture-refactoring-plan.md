# Hybrid Clean Architecture Migration Plan

## Vision
Transform the current horizontally-layered codebase into a **Hybrid Clean Architecture** that separates:
- **Agnostic Core Engine** (`/core`) - reusable framework for any Vanilla JS PWA
- **Infrastructure Modules** (`/modules`) - pure infrastructure (cache, network, websocket, etc.)
- **Vertical Domain Slices** (`/domains`) - self-contained feature modules (DDD bounded contexts)

This enables the codebase to serve as a reusable "Vanilla JS Framework" for future apps (e-commerce, messaging, etc.) with minimal refactoring.

---

## Current Structure Analysis

```
src/
├── core/                    # L0: BaseView, BasePresenter, ServiceRegistry, EventBus, etc.
├── modules/                 # 13 infrastructure modules (network, websocket, cache, store, etc.)
├── services/                # 25+ domain services (flat, mixed domains)
│   ├── auth/               # AuthService, LoginFormService, etc.
│   ├── chat/               # ChatService, ChatMessagingService, etc.
│   ├── feed/               # FeedService, CreatePostFormService, etc.
│   ├── post/               # PostService
│   ├── profile/            # ProfileService
│   ├── reaction/           # ReactionService
│   ├── repost/             # RepostService
│   ├── search/             # SearchService
│   ├── user/               # UserService
│   ├── profile/            # ProfileService
│   ├── search/             # SearchService
│   ├── notification/       # NotificationService
│   ├── chat/               # ChatService, ChatMessagingService, etc.
│   ├── repositories/       # 6 repositories (Pattern B)
│   ├── workers/            # payloadParserService
│   └── workers/            # payloadParser.worker.js
├── components/             # L3 MVP components (3-layer: View/Presenter/Factory)
│   ├── auth/               # auth forms
│   ├── chat/               # chat components
│   ├── feed/               # feed components
│   ├── profile/            # profile components
│   ├── chat/               # chat components
│   └── ...
├── services/repositories/  # 6 repositories (Pattern B)
├── workers/                # payloadParserService, payloadParser.worker.js
├── modules/                # 13 infrastructure modules (Tier 2)
├── api/                    # API request functions & schemas
├── pages/                  # L5 pages
├── bootstrap.js            # L5: DI registration & service initialization
├── App.js                  # L5: App entry
└── main.js                 # L5: entry point
```

---

## Target Structure (Hybrid Clean Architecture)

```
src/
├── core/                           # L0: Agnostic Engine (reusable framework)
│   ├── BaseView.js
│   ├── BasePresenter.js
│   ├── ViewPresenterFactory.js
│   ├── ServiceRegistry.js
│   ├── EventBus.js
│   ├── delegation.js
│   ├── dom.js
│   ├── escapeHtml.js
│   ├── mergeDeep.js
│   ├── Router.js                   # Routing primitive only
│   ├── AbortManager.js
│   ├── Signal.js
│   ├── createStore.js
│   └── index.js                    # Barrel export
│
├── modules/                        # Tier 2: Pure Infrastructure (no domain logic)
│   ├── network/                    # NetworkService (HTTP client)
│   ├── websocket/                  # WebSocketService (raw STOMP primitives)
│   ├── cache/                      # CacheService
│   ├── store/                      # StoreService (primitives only)
│   ├── validation/                 # ValidationService
│   ├── error/                      # ErrorService
│   ├── auth/                       # AuthService (token utils only)
│   ├── logging/                    # LoggerService
│   ├── connectivity/               # ConnectivityService
│   ├── persistence/                # PersistenceService
│   ├── config/                     # ConfigService
│   ├── pwa/                        # OfflineService
│   ├── router/                     # RouterService (primitive)
│   ├── notification/               # NotificationService (primitives)
│   ├── stomp/                      # STOMP client utils
│   └── ...
│
├── domains/                        # Vertical Domain Slices (DDD Bounded Contexts)
│   ├── auth/                       # Authentication Domain
│   │   ├── services/               # L2: AuthService, LoginFormService, etc.
│   │   ├── components/             # L3: AuthContainer, LoginForm, SignupForm, etc.
│   │   ├── stores/                 # L1: useAuthStore, auth state
│   │   └── index.js                # Domain facade (registers services, exports stores)
│   ├── chat/                       # Chat/Messaging Domain
│   │   ├── services/               # ChatService, ChatMessagingService, ChatQueryService, MessageService, etc.
│   │   ├── components/             # ChatContainer, ChatPanel, MessageBox, ChatSidebar, etc.
│   │   ├── stores/                 # L1: chatStore, messageStore
│   │   └── index.js
│   ├── feed/                       # Feed/Posts Domain
│   │   ├── services/               # FeedService, PostService, ReactionService, etc.
│   │   ├── components/             # FeedContainer, PostCard, PostCardBase, etc.
│   │   ├── stores/                 # L1: feedStore, postStore
│   │   └── index.js
│   ├── profile/                    # Profile Domain
│   │   ├── services/               # ProfileService
│   │   ├── components/             # ProfileContainer, ProfileTabs, etc.
│   │   ├── stores/                 # L1: profileStore
│   │   └── index.js
│   ├── notification/               # Notification Domain
│   │   ├── services/               # NotificationService
│   │   ├── components/             # NotificationContainer, NotificationList, NotificationBadge
│   │   ├── stores/                 # L1: notificationStore
│   │   └── index.js
│   ├── search/                     # Search Domain
│   │   ├── services/               # SearchService
│   │   ├── components/             # SearchContainer, SearchBar, etc.
│   │   ├── stores/                 # L1: searchStore
│   │   └── index.js
│   └── index.js                    # Optional: root domain registry
│
├── modules/                        # Tier 2: Pure Infrastructure (no domain logic)
│   ├── network/                    # NetworkService (HTTP client)
│   ├── websocket/                  # WebSocketService (raw STOMP primitives)
│   ├── cache/                      # CacheService
│   ├── store/                      # StoreService (primitives only)
│   ├── validation/                 # ValidationService
│   ├── error/                      # ErrorService
│   ├── auth/                       # AuthService (token utils only)
│   ├── logging/                    # LoggerService
│   ├── connectivity/               # ConnectivityService
│   ├── persistence/                # PersistenceService
│   ├── config/                     # ConfigService
│   ├── pwa/                        # OfflineService
│   ├── router/                     # RouterService (primitive)
│   ├── notification/               # NotificationService (primitives)
│   ├── stomp/                      # STOMP client utils
│   └── ...
│
├── core/                           # L0: Agnostic Engine (reusable framework)
│   ├── BaseView.js
│   ├── BasePresenter.js
│   ├── ViewPresenterFactory.js
│   ├── ServiceRegistry.js
│   ├── EventBus.js
│   ├── delegation.js
│   ├── dom.js
│   ├── escapeHtml.js
│   ├── mergeDeep.js
│   ├── Router.js                   # Routing primitive only
│   ├── AbortManager.js
│   ├── Signal.js
│   ├── createStore.js
│   └── index.js                    # Barrel export
│
├── pages/                          # L5: Page-level composition (thin)
│   ├── feed/
│   ├── chat/
│   ├── profile/
│   ├── auth/
│   └── App.js
│
├── bootstrap.js                    # L5: DI registration & service initialization
├── App.js                          # L5: App entry (routes → factories)
├── main.js                         # L5: entry point
├── styles/                         # Global styles
├── constants/                      # Shared constants
└── main.js                         # Entry point
```

---

## Migration Phases

### Phase 0: Boundary Tooling & Structural Guardrails
**Goal:** Establish architectural guardrails before any code moves

**Tasks:**
1. Configure `.dependency-cruiser.js` to enforce:
   - Vertical feature boundaries (`src/domains/*`)
   - Strict cross-domain import bans (`no-cross-domain-imports`)
   - Pattern B repository encapsulation
   - DOM isolation (L3 components only)
   - Liskov Substitution Principle (LSP) contracts
2. Configure `eslint.config.js` for:
   - Vertical feature boundaries (`src/domains/*`)
   - Strict cross-domain import bans (`no-cross-domain-imports`)
   - Pattern B repository encapsulation
   - DOM isolation
   - Liskov Substitution Principle (LSP) contracts
3. Configure `eslint.config.js` layer definitions:
   - `L1_State`: `'src/domains/*/store.js'`
   - `L2_Services`: `'src/domains/*/services/**'`
   - `L3_MVP`: `'src/domains/*/components/**'`
4. Update file scopes for rule overrides:
   - Change `files: ['src/components/**/*.js'...]` to `files: ['src/domains/*/components/**/*.js', 'src/pages/**/*.js']`
   - Change `files: ['**/*Presenter.js', 'src/services/**/*.js']` to `files: ['**/*Presenter.js', 'src/domains/*/services/**/*.js']`
   - Change `group: ['**/services/**']` to `group: ['**/domains/*/services/**']`
   - Update Pattern B files scope: `files: ['src/domains/*/services/**/*.js']`, `ignores: ['src/domains/*/services/repositories/**/*.js']`

**Validation:**
- `npx depcruise src --config .dependency-cruiser.js` → 0 violations
- `npx eslint .` → 0 new errors (baseline 55 pre-existing)

---

### Phase 1: Immediate Safety & Runtime Crash Fixes
**Goal:** Resolve active runtime risks and delete dead code before structural changes

**Tasks:**
1. **Bind service callables injected via factories:** Ensure all service methods passed as callbacks are properly bound (e.g., `search.fetchUserQuery.bind(search)`)
2. **Fix latent typos:** Fix `transformInfinitePages` typo in `src/modules/utils/data/page-transform.js` (currently `transformInfinetePages`)
3. **Delete unreferenced dead code:** Remove `src/pages/auth/signout/hooks/useSignout.js` (zero importers, broken imports)
4. **Fix SignoutPage contract:** Fix destructuring of `signoutService.execute()` result (expects `{success, error}` not `{isLoading, isError, error}`)
5. Fix hardcoded `'UNAUTHORIZED'` string in `ChatMessagingService.js` → use `DomainErrorCode.UNAUTHORIZED`
5. Fix `ChatQueryService.searchUsers` setter injection anti-pattern (remove `setQueryResult`/`setIsSubmitting` callbacks, return normalized result)

**Validation:**
- `npm test` → 1188 tests pass
- Zero runtime crashes on affected paths

---

### Phase 2: Agnostic Core Extraction (`src/core` & `src/modules`)
**Goal:** Isolate domain-blind framework primitives

**Tasks:**
1. Move `src/core/` → `/core/` (L0 Core: BaseView, BasePresenter, ServiceRegistry, EventBus, BaseView, BasePresenter, ViewPresenterFactory, ServiceRegistry, EventBus, delegation, dom, escapeHtml, mergeDeep, createStore, Signal, Router, AbortManager)
2. Move L4 platform modules from `src/modules/` to `/core/` (L4 Platform: router, PWA, etc.)
3. Keep `/modules/` as pure Tier 2 infrastructure (network, websocket, cache, store, validation, error, auth, logging, connectivity, persistence, config, pwa, router, notification, stomp)
4. Update all imports: `@/core/*` → `/core/*` (adjust path aliases)
5. Verify `/core/` has zero imports from `src/services/`, `src/components/`, `src/api/`, `src/pages/`
6. Restore Tier 1 purity: Move state selectors (`getSignedUser`, `getSignedUserElseThrow`) from `src/modules/utils/user.js` to `/core/selectors.js` or `src/modules/store/selectors.js`, exposed via StoreService facade

**Files to move:**
```
src/core/ → /core/
├── BaseView.js
├── BasePresenter.js
├── ViewPresenterFactory.js
├── ServiceRegistry.js
├── EventBus.js
├── delegation.js
├── dom.js
├── escapeHtml.js
├── mergeDeep.js
├── Router.js
│   ├── AbortManager.js
│   ├── Signal.js
│   ├── createStore.js
│   └── index.js
```

**Validation:**
- `npm test` → 1188 tests pass
- `npx depcruise src --config .dependency-cruiser.js` → no violations
- `npx eslint .` → 0 new errors (baseline 55 pre-existing)

---

### Phase 3: Domain Normalization & L2 Service Standardization
**Goal:** Standardize all L2 Domain Service contracts and eliminate dynamic imports

**Tasks:**
1. **Normalize all L2 Service methods** to return `{success: true, data}` or `{success: false, error, code}` (using `DomainErrorCode` enum)
2. **Implement L2–L2 Constructor Injection** to eliminate:
   - Dynamic `await import()` calls (e.g., `chatMessagingService` importing `chatService`)
   - Static cross-service imports (e.g., `ChatMessagingService` importing `userService`)
   - Replace with constructor injection with defaults: `constructor(repo, userSvc = userService, chatSvc = null)`
3. **Eliminate raw string error codes:** Replace all hardcoded `'UNAUTHORIZED'`, `'SERVER_ERROR'` strings with `DomainErrorCode.UNAUTHORIZED`, `DomainErrorCode.SERVER_ERROR`
4. **Standardize lifecycle methods:** All services implement `destroy()` returning `{success: true, data: undefined}`
5. **Update mock factories** to match new normalized signatures

**Services to standardize:**
- `ChatMessagingService` - normalize all methods, inject `userService`, `chatService`
- `ChatQueryService` - inject `userService`, normalize `searchUsers` to return `{success, data}`
- `NotificationService` - normalize `createSocketService`, `createBadgeService`, `getBadgeData`
- `SearchService` - inject `userService`, `postService`; `updateUserQuery`/`updatePostQuery` return `{success: true, data: undefined}`
- `AuthService` - lifecycle methods (`setRefreshInterval`, `startTokenAutoRefresh`, `stopTokenAutoRefresh`) return normalized
- `StompService` - normalize all methods, inject `getSignedUser` via constructor
- `MessageService` - forward `deleteChatMessage` result
- `ActivationFormService` - normalize timer methods
- `EditCommentFormService` - complete stub implementation

---

### Phase 4: Pattern B Repository Migration
**Goal:** Move all cache/persistence logic into dedicated Repositories (Pattern B)

**Tasks:**
1. **Move cache key definitions, persistence logic, infinite-query page transformations** out of Domain Services into dedicated Repositories
2. **Repositories own cache key definitions** as private `#keys` members
3. **Domain Services delegate state mutations** to injected Repositories (`this.#repo.insertComment(data)`)
3. **Cross-repo invalidation uses shared key builders** (e.g., `postCacheKeys.byUser(userId)` from `PostRepository`)
3. **Direct `invalidateQueries` / `getQueryData` / `setQueryData` calls in Domain Services are forbidden** — must delegate via Repository
3. **Shared key builders** (e.g., `postCacheKeys`) exported from `PostRepository` for cross-repo invalidation

**Repository Updates:**
- `UserRepository`: Add `invalidateFollowersCache`, `invalidateFollowingsCache`, `invalidateCurrentUser` using its own key shapes
- `UserService`: Delegate to `userRepository.invalidateFollowersCache(userId)` etc.
- `ProfileService`: Use `userRepository.invalidateCurrentUser()`
- `ReactionRepository`: Use shared `postCacheKeys` from `PostRepository`
- `PostRepository`: Export `postCacheKeys` builders

---

### Phase 5: Vertical Feature Slice Restructuring (`src/domains/*`)
**Goal:** Group L2 Services, Repositories, Stores, and L3 MVP components into self-contained bounded contexts

**Domain Mapping:**

| Current Location | Target Domain |
|------------------|---------------|
| `services/auth/*.js` | `domains/auth/services/` |
| `services/chat/*.js` | `domains/chat/services/` |
| `services/feed/*.js` | `domains/feed/services/` |
| `services/post/*` | `domains/feed/services/` |
| `services/reaction/*` | `domains/feed/services/` |
| `services/repost/*` | `domains/feed/services/` |
| `services/comment/*` | `domains/feed/services/` |
| `services/notification/*` | `domains/notification/services/` |
| `services/search/*` | `domains/search/services/` |
| `services/profile/*` | `domains/profile/services/` |
| `services/user/*` | `domains/profile/services/` |
| `services/search/*` | `domains/search/services/` |
| `services/poll/*` | `domains/feed/services/` |
| `services/repost/*` | `domains/feed/services/` |
| `services/reaction/*` | `domains/feed/services/` |
| `services/comment/*` | `domains/feed/services/` |
| `services/chat/*` | `domains/chat/services/` |
| `services/socket/StompService.js` | `domains/chat/services/` (as StompService) |
| `services/notification/*` | `domains/notification/services/` |

**Tasks per domain:**
1. Create domain directory structure: `domains/{domain}/{services,components,stores}/`
2. Move service files
3. Update imports in service files (relative paths)
3. Create domain `index.js` facade:
   ```javascript
   // domains/auth/index.js
   export { authService } from './services/AuthService.js';
   export { loginFormService } from './services/LoginFormService.js';
   export { signupFormService } from './services/SignupFormService.js';
   export { activationFormService } from './services/ActivationFormService.js';
   export { signoutService } from './services/SignoutService.js';
   export { useAuthStore } from './stores/useAuthStore.js';
   export function registerAuthServices(registry) { ... }
   ```
4. Update service imports to use relative paths within domain
5. Update bootstrap.js to use domain facades

**Component Mapping:**

| Current Location | Target Location |
|------------------|-----------------|
| `components/auth/*` | `domains/auth/components/` |
| `components/chat/*` | `domains/chat/components/` |
| `components/feed/*` | `domains/feed/components/` |
| `components/profile/*` | `domains/profile/components/` |
| `components/search/*` | `domains/search/components/` |
| `components/notification/*` | `domains/notification/components/` |

**Component Structure per Domain:**
```
domains/{domain}/components/
├── {ComponentName}/
│   ├── {ComponentName}View.js (L3a)
│   ├── {ComponentName}Presenter.js (L3b)
│   ├── {ComponentName}Factory.js (L3c)
│   └── index.js (exports Factory, View, Presenter)
```

**Validation per domain:**
- `npm test` → all tests pass
- `npx depcruise` → no cross-domain violations

---

### Phase 6: Bootstrap & Pluggable Adapter Wiring (L5)
**Goal:** Refactor `bootstrap.js` as application wiring board

**Tasks:**
1. Refactor `bootstrap.js` as application wiring board:
   ```javascript
   // bootstrap.js
   import { registerAuthServices } from '@/domains/auth';
   import { registerChatServices } from '@/domains/chat';
   import { registerFeedServices } from '@/domains/feed';
   // ...
   
   // In initializeServices():
   registerAuthServices(ServiceRegistry);
   registerChatServices(ServiceRegistry);
   // ...
   ```
2. Register core services via module registration functions
3. Plug in domain adapters (notification socket, badge service, etc.)
4. Manage router navigation lifecycle cleanups (`mount`/`destroy`)
4. Wire cross-domain L2-L2 dependencies via ServiceRegistry
5. Initialize StompService with StoreService selector

---

### Phase 7: Verification & Architecture Finalization
**Goal:** Validate complete architecture compliance

**Validation Steps:**
1. **All Tests:** `npm test` → 1188+ tests pass
2. **Dependency Cruiser:** `npx depcruise src --config .dependency-cruiser.js` → 0 violations
3. **ESLint:** `npx eslint .` → 0 new errors (baseline 55 pre-existing)
4. **Architecture Tests:** `npm run test:arch` → 58 tests pass
5. **Depcruise Rules** - verify no violations:
   - L0 imports nothing from L1-L5
   - L1 imports nothing from L2-L5
   - L2 imports nothing from L3-L5
   - L3 imports nothing from L4-L5
   - Module facades import only L0
   - No L3 imports L2 directly (via DI only)
   - No cross-domain imports (chat ↔ feed, etc.)
   - **New:** No cross-domain imports (`no-cross-domain-imports` rule)
   - **New:** L2-L2 injection via constructors only (no dynamic imports)
   - **New:** Pattern B repositories only consume Tier 2 cache/persistence

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Breaking imports during moves | Use codemod scripts, run tests after each domain |
| Circular dependencies | Enforce via depcruise rules, fix immediately |
| Breaking DI wiring | Test after each domain migration, fix bootstrap incrementally |
| Test failures | Run affected test suite after each domain move |
| Build config issues | Update path aliases incrementally, verify build after each phase |

---

## Rollback Strategy
- Each phase committed to git
- Tag before each phase: `git tag pre-phase-{n}`
- Rollback: `git checkout pre-phase-{n}`

---

## Success Criteria

| Metric | Target |
|--------|--------|
| Test Suite | 111 suites / 1188+ tests pass |
| Dependency Cruiser | 0 violations |
| ESLint | 0 new errors (baseline 55 pre-existing) |
| Architecture Tests | 58/58 pass |
| Cross-domain imports | 0 violations |
| L0 imports from L1-L5 | 0 |
| L1 imports from L2-L5 | 0 |
| L2 imports from L3-L5 | 0 |
| Cross-domain imports | 0 (chat ↔ feed, etc.) |

---

## Deliverables

1. **Migration Plan Document** → `docs/plans/architecture-refactoring-plan.md`
2. **Updated Architecture Docs** (4 files):
   - `docs/architecture/service-layer-architecture.md`
   - `docs/architecture/component-architecture.md`
   - `docs/architecture/layered-architecture.md`
   - `docs/architecture/modules-architecture.md`
5. **Updated Rules Docs** (4 files in `/docs/rules/`)
6. **Updated Architecture Diagrams** (if any in `/docs/architecture/`)

---

## Updated Architectural Guardrails

### 1. Dependency Cruiser: Enforcing Vertical Slices

Dependency Cruiser is exceptionally good at enforcing vertical isolation using regex capturing groups. We will update the paths from the old horizontal layout to the new `src/domains/*/` layout, and add a powerful rule to completely block cross-domain static imports.

Update your `.dependency-cruiser.js` to look like this:

```javascript
/**
 * Dependency Cruiser — Architecture Graph Validation (Domain-Driven)
 */
export default {
  forbidden: [
    {
      name: 'no-import-L0-to-upper',
      severity: 'error',
      from: { path: '^src/core' },
      to: { pathNot: ['^src/core', '^node_modules'] },
    },
    {
      name: 'no-import-L2-to-L3',
      severity: 'error',
      from: { path: '^src/domains/([^/]+)/services' },
      to: { path: ['^src/domains/([^/]+)/components', '^src/pages'] },
    },
    {
      name: 'no-import-L3-to-Tier2',
      severity: 'error',
      from: { path: '^src/domains/([^/]+)/components' },
      to: { path: ['^src/modules/(websocket|network|cache|store)'] },
    },
    {
      name: 'pattern-b-repositories-only',
      severity: 'error',
      from: { path: '^src/domains/([^/]+)/services', pathNot: 'repositories' },
      to: { path: ['^src/modules/cache', '^src/modules/persistence'] },
    },
    // NEW: Strict Vertical Isolation
    {
      name: 'no-cross-domain-imports',
      severity: 'error',
      from: { path: '^src/domains/([^/]+)/' },
      // $1 references the captured domain name from the 'from' path
      to: { path: '^src/domains/([^/]+)/', pathNot: '^src/domains/$1/' },
    },
  ],
};
```

### 2. ESLint: Updating Boundaries and Targets

In your `eslint.config.js` file, we only need to update the file path targets (globs) to point to the new domain structures. The logical rules we established previously remain identical.

Make the following path adjustments in `eslint.config.js`:

**Update Layer Definitions:** In the `boundaries/elements` settings, change the patterns:
- `L1_State`: `'src/domains/*/store.js'`
- `L2_Services`: `'src/domains/*/services/**'`
- `L3_MVP`: `'src/domains/*/components/**'`

**Update File Scopes for Rule Overrides:**
- Change `files: ['src/components/**/*.js'...]` to `files: ['src/domains/*/components/**/*.js', 'src/pages/**/*.js']`
- Change `files: ['**/*Presenter.js', 'src/services/**/*.js']` to `files: ['**/*Presenter.js', 'src/domains/*/services/**/*.js']`
- Change `group: ['**/services/**']` to `group: ['**/domains/*/services/**']`
- Update the Pattern B files scope to: `files: ['src/domains/*/services/**/*.js']` and `ignores: ['src/domains/*/services/repositories/**/*.js']`

### How This Protects Your Vision

* **Zero Tangles:** The `no-cross-domain-imports` rule acts as a concrete wall. A developer working in `src/domains/auth` cannot accidentally import a helper from `src/domains/chat`.
* **The Agnostic Engine:** Because `/core` and `/modules` are globally excluded from the domain restrictions, they remain completely agnostic. You can lift those two folders out of this project today and drop them into a completely different application.

---

## Post-Migration Benefits

1. **Reusable Core:** `/core` + `/modules` = portable framework
2. **Domain Isolation:** Add new domains (e.g., `ecommerce/`, `payments/`) without touching core
3. **Team Autonomy:** Teams can own domains independently
4. **Testing:** Domain-level test isolation
5. **Deployability:** Deploy domains independently (micro-frontend ready)
6. **Onboarding:** New developers understand domain boundaries immediately

---

## Migration Phases Summary

| Week | Phase | Focus |
|------|-------|-------|
| 1 | Phase 0-1 | Foundation + Core Extraction |
| 2 | Phase 2 | Modules Restructure |
| 2-3 | Phase 3 | Services Normalization |
| 3 | Phase 4 | Repository Migration |
| 3-4 | Phase 5 | Services/Components → Domains |
| 4 | Phase 6 | Bootstrap & DI Rewiring |
| 5 | Phase 7 | Verification & Finalization |

**Total Estimated: 5-6 weeks**

---

## Post-Migration Benefits

1. **Reusable Core:** `/core` + `/modules` = portable framework
2. **Domain Isolation:** Add new domains (e.g., `ecommerce/`, `payments/`) without touching core
3. **Team Autonomy:** Teams can own domains independently
4. **Testing:** Domain-level test isolation
5. **Deployability:** Deploy domains independently (micro-frontend ready)
6. **Onboarding:** New developers understand domain boundaries immediately

---

## Migration Phases Summary

| Phase | Focus | Key Deliverable |
|-------|-------|-----------------|
| Phase 0 | Boundary Tooling & Guardrails | `.dependency-cruiser.js`, `eslint.config.js` |
| Phase 1 | Safety & Crash Fixes | Zero runtime crashes, dead code removed |
| Phase 2 | Agnostic Core Extraction | `/core` + `/modules` isolated |
| Phase 3 | Domain Normalization | Normalized returns, L2-L2 injection |
| Phase 4 | Pattern B Repository Migration | Cache/persistence in Repositories |
| Phase 5 | Vertical Feature Slices | `/domains/*` with L2/L3 separation |
| Phase 6 | Bootstrap & Adapter Wiring | Pluggable wiring board |
| Phase 7 | Verification & Finalization | Zero violations, green suite |

---

## Automated Verification

| Check | Command |
|-------|---------|
| Dependency Cruiser | `npx depcruise src --config .dependency-cruiser.js` |
| ESLint | `npx eslint .` |
| Tests | `NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage` |
| Architecture Tests | `NODE_OPTIONS=--experimental-vm-modules npx jest test/modules/architecture.test.js --no-coverage` |

---

## Next Steps

1. Review and approve this plan
2. Begin Phase 0: Configure `.dependency-cruiser.js` and `eslint.config.js`
3. Tag current state: `git tag pre-refactor`
4. Begin Phase 1: Immediate Safety & Runtime Crash Fixes

---

*Plan version: 3.0 — Incorporating all Phase 0-7 details from architectural vision*
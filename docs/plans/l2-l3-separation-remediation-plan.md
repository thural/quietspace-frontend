# L2/L3 Separation Remediation Plan

## Status: NOT STARTED (0% complete)

## 0. Objective

Fix all separation-of-concerns violations found during the L2-Services vs L3b-Presenters
adherence audits, so that every checklist section passes, including the three automated
verifiers (`depcruise`, `eslint`, `jest`).

### Approved scope decisions (user-confirmed)

1. **Normalized-return coverage: EVERYTHING incl. lifecycle** — data methods, messaging/socket
   sends, debounce triggers, getters documented as exempt, timer/lifecycle methods.
2. **L2–L2 constructor injection: YES** — `userService`/`postService`/`chatService` static imports
   inside `SearchService`, `ChatMessagingService`, `ChatQueryService` become constructor params.
3. **`navigatePath` DI: YES, fix all 3** — `NavMenuPresenter`, `UserQueryItemPresenter`,
   `ChatCardPresenter` switch to `this.services.navigatePath` (as `UserCardPresenter` does).
4. **Tier-1 purity: L1 selectors + StoreService** — signed-user helpers relocate to L1
   (`src/modules/store/selectors.js`) exposed via `StoreService` facade; factories inject from registry.
   **No `modules/auth` exception** — relocation restores the tier rule instead of bending it.
5. **Barrel-export compliance** — `@/modules/utils` barrel exports all Tier-1 helpers
   (`debounce`, `user`, etc.); sub-path importers migrate to barrels. `@/modules/auth`
   barrel similarly updated if new exports land there.

### Baseline evidence (verified, not assumed)

- `npx depcruise src --config .dependency-cruiser.js` → **clean** (1285 modules, 2674 deps).
  NOTE: checklist names `.dependency-cruiser.cjs` — that file does not exist; the real config
  is `.dependency-cruiser.js`. Use the real name in all verification commands.
- `NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage` → **111 suites / 1176 green**.
- `npx eslint .` → **451 errors, ~90% false positives** from over-broad rule scoping (see Phase 0).
- Prior audit reports: `.docs/plans/` may be absent (removed by `aab04ac8`); the two source
  audits live in this session history: "L2/L3b separation" (5 criteria) and "full checklist"
  (cleanliness, tiers, Pattern B, MVP/DI, LSP).

---

## Phase 0 — ESLint config scoping (do FIRST: makes the signal trustworthy)

**Why first:** the current `eslint.config.js` flags ~430 non-violations, hiding the ~20 real ones.
Fix scoping, re-run, and the remaining error list becomes the exact work list for Phases 1–7.

**File:** `eslint.config.js`

1. `no-restricted-globals` (lines 77–87, global block): DELETE the global `document`/`window`
   entries. The scoped block (lines 93–117, `**/*Presenter.js` + `src/services/**/*.js`)
   already covers Presenters/Services. Views (`src/components/**/*.js` views, `src/pages/**`),
   L0/L1 infra (`src/core/dom.js`, `EventBus.js`, `BaseView.js`) and modules
   (`router`, `websocket`, `pwa`, `network`, `error`, `connectivity`) legitimately touch DOM —
   they must not be flagged. ADD `src/pages/**/*.js` exclusion awareness: pages contain Views,
   so they stay OUT of the DOM ban (only `*Presenter.js` + `src/services/**` are banned).
2. `no-restricted-imports` (lines 54–74, global patterns): scope to a new block with
   `files: ['src/components/**/*.js', 'src/pages/**/*.js']`, keeping both pattern groups:
   - Tier2 group (`modules/websocket|network|cache|store`) → fires only in L3 (real hits:
     `NavMenuFactory.js:4`, `OverlayWithStoreFactory.js:4`, `useSignout.js:3-4`).
   - `**/services/**` group → fires only in L3 (real hits: `SignoutPage.js:1`,
     `useSignout.js:1-2`, `ChatQueryFactory.js:5`, `NavbarFactory` if it imported the class —
     it imports the facade, verify). L2 services importing repos/types/siblings and
     `bootstrap.js` importing everything will no longer be flagged (correct: Pattern B
     requires those imports; bootstrap is L5 wiring).
3. `boundaries/dependencies`: keep as-is (depcruise already passes; the `bootstrap.js`
   partial-match warning is benign — optionally switch element pattern to file descriptor later,
   NOT in this plan).
4. Re-run `npx eslint .` → expect **~20–25 real errors** (the list in §Baseline plus unused-vars).
   Save the list; each Phase below burns part of it down.

**Acceptance:** `npx eslint .` output contains zero `document`/`window` hits outside
`*Presenter.js`+`src/services/**`, zero `**/services/**`-import hits inside `src/services/**`.
**Commit:** `chore(eslint): scope layer rules to presenters/services/L3 (kill false positives)`

---

## Phase 1 — Runtime crash fixes (broken wiring that fails silently today)

These are ordered first because each is a live bug (mostly swallowed by try/catch), small, and
independent. One commit per step.

### 1.1 `ChatQueryFactory` undefined + uncallable injections → bound methods

- **Files:** `src/components/chat/chat-query/ChatQueryFactory.js`,
  `src/components/chat/chat-query/ChatQueryPresenter.js`
- **Bugs:** `:5` imports `createSearch` (does not exist in `SearchService.js` → `undefined`);
  `:16` injects raw `services.chatQuery` instance, but presenter `:20` calls
  `this.services.chatQuery()` (instances aren't callable); presenter `:19` calls
  `this.services.createSearch()` (also uncallable/undefined) → `onInit` always lands in error state.
- **Fix:** factory injects bound methods —
  `{ createNewChat: chatQuery.createNewChat.bind(chatQuery), searchUsers: <see 3.2>, fetchUserQuery: search.fetchUserQuery.bind(search), fetchPostQuery: search.fetchPostQuery.bind(search) }`
  sourced from `ServiceRegistry.getAll()` (`chatQuery`, `search`); DELETE the `createSearch` import.
  Presenter `:19-21` calls the bound methods and handles normalized `{success}` results
  (`view.setError` on failure, `view.setFormData` on success — pattern already present).
- **Tests:** update/extend presenter-level coverage if present; service tests in Phase 3.
  Verify `BatchSendFormPresenter.js:18` + `SearchContainerPresenter.js:15` which use the same
  `createSearch()`-as-function pattern — apply the identical bound-method fix there
  (read both files first; inject `fetchUserQuery`/`fetchPostQuery` bound methods).

### 1.2 Navbar badge unbound-method wiring → bound providers

- **Files:** `src/bootstrap.js`, `src/components/navbar/navbar-layout/NavbarFactory.js`,
  `src/components/navbar/navbar-layout/NavbarPresenter.js`
- **Bugs:** bootstrap `:47-48` passes UNBOUND `notificationService.createSocketService /
  createBadgeService` into `registerNotificationProviders` → any later invocation throws on
  `this.#seenListenerRegistered` / `this.#repo`. `NavbarFactory:17` injects the facade getter
  value; `NavbarPresenter:17` invokes it in try/catch → badge silently in error state.
- **Fix:** bootstrap providers become bound closures:
  `socketService: () => notificationService.createSocketService(),`
  `badgeService: () => notificationService.createBadgeService()`; SERVICE_REGISTRY
  `notificationSocket.init` becomes `() => notificationService.createSocketService()` (instance,
  invoked ONCE — the method self-guards re-registration). `NavbarFactory:17` switches to
  `ServiceRegistry.getAll()` + bound `createBadgeService` (no facade import).
  Read `NotificationBadgePresenter.js` during implementation: if `this._data`/`getBadgeData()`
  is never consumed downstream, remove the dead `_data` plumbing (keep event-subscription path).
- **Tests:** `test/components/Navbar.test.js`, `test/components/NotificationBadge.test.js` must stay
  green; extend `NotificationService.test.js` for bound-provider behavior in Phase 3.

### 1.3 Delete dead `useSignout.js` (broken import, zero importers)

- **Files:** DELETE `src/pages/auth/signout/hooks/useSignout.js` (+ `hooks/` dir if empty).
- **Why delete, not fix:** zero importers in `src/` (SignoutPage uses `signoutService.execute()`);
  imports non-existent `signout` export from `AuthService.js` (would throw at link time if ever
  imported); accounts for 4 eslint errors + the `use*` naming flag.
- **Verify first:** `grep -r useSignout test/ src/` → expect zero hits outside the file itself.
  Also resolves the `useSignout` vs `createSignout` naming mismatch by removal.
- **Commit:** `fix(signout): remove dead useSignout hook (broken import, unreferenced)`

### 1.4 `SignoutPage` contract mismatch → normalized result handling

- **Files:** `src/pages/auth/signout/SignoutPage.js`, `src/services/auth/SignoutService.js`
- **Bug:** page `:17` destructures `{isLoading, isError, error}` from `signoutService.execute()`,
  which returns `{success, ...}` → all `undefined` → renders empty div on both paths.
- **Fix:** page handles `{success, error}`: success → show success/redirect via injected router
  (no new static imports — page already View-layer, `document` use is legal there);
  failure → render `Typography` error (existing branch, fixed condition). `SignoutService.execute`
  returns `{success: true, data: undefined}` on success (Phase 3 normalization), passthrough otherwise.
- **Tests:** add `test/pages/SignoutPage.test.js` if absent (check first), keep
  `SignoutService.test.js` green with updated shape.

**Acceptance (Phase 1):** eslint real-error count drops by the fixed files; targeted jest runs for
`test/components/Navbar*`, `test/components/NotificationBadge*`, `test/services/auth/*` green.
**Commits:** one conventional commit per step 1.1–1.4.

---

## Phase 2 — Tier-1 purity: L1 selectors + StoreService exposure + barrel migration

- **Move:** `src/modules/utils/user.js` → `src/modules/store/selectors.js` (L1 owns store shapes;
  selectors expose `getSignedUser`, `getSignedUserElseThrow` which read from the auth store).
- **Expose via StoreService:** `src/modules/store/index.js` (`StoreService` facade) re-exports the
  selector helpers. Factories consume them via DI (`this.services.store.selectors.getSignedUser`).
- **Update importers (7 factories):** `UserQueryItemFactory.js:4`, `UserCardFactory.js:5`,
  `ProfilePhotoModifierFactory.js:5`, `UserProfileContainerFactory.js:5`,
  `ProfileContainerFactory.js:5`, `ChatContainerFactory.js:5`, `ChatCardFactory.js:5`
  → inject from `StoreService` via DI (remove direct `modules/utils/user.js` imports).
- **Unify `StompService.js:10-14`:** DELETE its local misnamed `getSignedUserElseThrow`
  (returns `null`, never throws) → inject `getSignedUser` (nullable) via `StoreService` DI;
  replace `:58,:85,:113,:124,:134` usages. Behavior-preserving: all call sites already null-check.
- **Barrel migration:** Add `debounce` (`createDebounce`) to `src/modules/utils/index.js`;
  add selector helpers to `src/modules/store/index.js`; migrate all sub-path importers
  (`@/modules/utils/debounce.js`, `@/modules/utils/user.js`, etc.) to barrel imports.
  **Grep all importers first** — include tests — then batch-replace.
- **Move tests:** `test/modules/utils/user.test.js` → `test/modules/store/selectors.test.js`
  (update import path; coverage stays intact).
- **Docs:** relocation restores the tier rule — no exception required.

**Acceptance:** zero `modules/store` imports reachable from `modules/utils`; eslint Tier2-group clean
for all 7 factories; `StompService.test.js` + moved `selectors.test.js` green; barrel exports
resolve for all consumers; zero direct sub-path imports remaining.
**Commit:** `refactor(store): L1 selectors + StoreService exposure + barrel migration (tier purity)`

---

## Phase 3 — Normalization wave + L2–L2 constructor injection (the bulk)

Rule for every method below: success → `{success: true, data}` (`data: undefined` where there is
no payload — explicit, never bare `return;`); failure → `{success: false, error, code}` with a
`DomainErrorCode` member (never string literals). Update the corresponding
`createMock*Service()` shape + unit tests + all callers found by grep. Keep
`destroy()` void (lifecycle exemption) and document raw getters as intentional selectors.

### 3.1 `ChatMessagingService.js` + inject `userService`, `chatService`

- Constructor: `constructor(repository = chatRepository, userSvc = userService, chatSvc = null)`
  (`chatSvc` lazy-defaults to avoid the current `await import()` at `:55`; bootstrap passes the
  registered `chatService`). Replace ALL `userService.` refs with `this.#userService`, `:55`
  dynamic import with `this.#chatService`.
- `findOrCreateChat` → `{success: true, data: {chatId, createChatRequestBody}}`;
  unauthenticated → `{success: false, error, code: UNAUTHORIZED}`.
- `sendMessage`/`setOnlineStatus`/`joinChat`/`leaveChat`/`setupSubscriptions` → normalized;
  `fetchOnlineUsers`/`deleteChatMessage`/`setMessageSeen` → `{success: true, data: undefined}`;
  `sendChatMessage` → add `data` (`{success: true, data: undefined}`).
- Internal `:41` destructures `data` from normalized `findOrCreateChat`.
- Update `createMockChatMessagingService` + `ChatMessagingService.test.js` (assert shapes +
  injected-failure paths: unauthenticated short-circuits).

### 3.2 `ChatQueryService.js` + inject `userService`

- `createNewChat:15`: `"UNAUTHORIZED"` → `DomainErrorCode.UNAUTHORIZED`.
- `searchUsers`: verify zero callers (`grep -rn searchUsers src/ test/` — expected: only service +
  mock + its test). **If still callerless → DELETE the method + mock entry + its tests**
  (dead code; `ChatQueryPresenter` uses `SearchService` instead). If a caller exists → normalize
  to `searchUsers(value)` returning `{success, data}` and move state-setting to the caller.
- Constructor takes `userSvc`; update `createMockChatQueryService` + tests.

### 3.3 `NotificationService.js` (binding fixed in 1.2; normalize here)

- `createSocketService`/`createBadgeService` → `{success: true, data: clientMethods}`.
  Guard:unchanged (`#seenListenerRegistered`); document single-invocation contract (bootstrap owns it).
- `getBadgeData` → `{success: true, data: {hasPendingNotification, hasUnreadChat}}`.
- `NotificationService.js:111` `!!notifications` → fix `no-extra-boolean-cast`.
- Update mock + `NotificationService.test.js` + badge/socket consumers (Navbar flow from 1.2).

### 3.4 `SearchService.js` + inject `userService`, `postService`

- Constructor: `constructor(userSvc = userService, postSvc = postService)`; replace `:66`,`:99` refs.
- `updateUserQuery`/`updatePostQuery` → `{success: true, data: undefined}` (fire-and-forget
  documented). Raw getters (`userQueryList`, `*IsPending`, …) stay raw BY DESIGN — add JSDoc
  `@returns raw selector state (intentionally unnormalized; use fetch* for results)`.
- Update mock + `SearchService.test.js`. Trace consumption from `SearchContainerPresenter`
  (step 1.1) so presenter contracts match.

### 3.5 `AuthService.js` lifecycle + `window` removal

- `setRefreshInterval`/`startTokenAutoRefresh`/`stopTokenAutoRefresh` →
  `{success: true, data: undefined}`.
- `:84`/`:89` `window.setInterval/clearInterval` → bare `setInterval/clearInterval`
  (kills 2 real eslint errors; `ActivationFormService:33` precedent).
- Update `createMockAuthService` + `AuthService.test.js`. Callers: bootstrap `:71`
  (ignores return — fine), `SignoutService:14` (ignores — fine), `useSignout` (deleted in 1.3).

### 3.6 `StompService.js` (object-literal API) + add mock factory

- Public API (`setupChatSubscriptions`, `setupUserStatusSubscription`, `sendChatMessage`,
  `setOnlineStatus`, `fetchOnlineUsers`, `deleteChatMessage`, `setMessageSeen`, `joinChat`,
  `leaveChat`, `init`) → return `{success: true, data: undefined}`; keep frame-callback
  internals (`onSubscribe`, `onErrorSubscribe`, `onUserPresence`) void BY DESIGN (protocol
  callbacks — document as exempt). Add `export function createMockStompService()` mirroring the
  object shape with normalized returns. Keep `destroy()` void.
- Check `EVENT_HANDLER_REGISTRY` no-op map (`:16-23`): out of scope functionally, but add a
  `// TODO(socket): implement CONNECT/DISCONNECT/DELETE/SEEN/LEFT/EXCEPTION handlers` note
  (currently silently drops events).

### 3.7 `ActivationFormService.js` timer API + `MessageService` passthrough

- `calculateTimeLeft` → `{success: true, data: {hasTimeOut, ...}}`; `startTimer`/`resetTimer` →
  `{success: true, data: undefined}`; `tokenTimer` getter stays raw (documented selector).
- `MessageService` (`:11-15` already normalized): after 3.1, ensure it forwards
  `deleteChatMessage` result instead of dropping it.
- `EditCommentFormService.js`: fix `no-unused-private-class-members` (`#commentService`) +
  `no-unreachable` (`:32`) — read file first; complete the stub or shrink to an explicit
  `{success: true, data}` stub with TODO (no dead code either way).
- `SignoutService.execute:20` → `{success: true, data: undefined}` (pairs with 1.4).

### 3.8 `navigatePath` via DI (3 presenters)

- `NavMenuPresenter.js:3,36`, `UserQueryItemPresenter`, `ChatCardPresenter`: replace direct
  `navigatePath` import with `this.services.navigatePath` (UserCardPresenter pattern).
  Factories: source `navigatePath` from `ServiceRegistry` (`RouterService` is registered in
  bootstrap `:103` — confirm the registry key exposes `navigatePath`; if the key exposes the
  whole `RouterService`, inject `navigatePath: router.navigatePath.bind(router)`).

**Acceptance (Phase 3):** every async L2 method returns a normalized object (re-run the audit grep:
bare `return;` in `src/services/**` → zero outside documented exemptions); full jest green.
**Commits:** per service — e.g. `refactor(chat): normalize ChatMessagingService + inject deps`,
`refactor(notifications): normalize socket/badge APIs`, `refactor(search): normalize + inject deps`,
`refactor(auth): normalize lifecycle, drop window refs`, `refactor(socket): normalize StompService API + mock factory`,
`refactor(presenters): inject navigatePath via services`.

---

## Phase 4 — Repository delegation + key-shape unification (Pattern B)

- `UserRepository.js`: DELETE unused `DataUtils`/`DEFAULT_PAGE_SIZE` imports (real eslint errors);
  ADD invalidation helpers using the repo's OWN key shapes:
  `invalidateFollowersCache(userId)` → `["followers", {id: userId}]`,
  `invalidateFollowingsCache(userId)` → `["followings", {id: userId}]`,
  `invalidateCurrentUser()` → `["user"]`.
- `UserService.toggleFollow/blockUser` (`:97-98`,`:118-119`) → delegate to the new repo methods
  (fixes today's key-shape mismatch: raw `userId` string vs `{id: userId}` object).
- `ProfileService.js:10,25` `invalidateQueries(["user"])` → `userRepository.invalidateCurrentUser()`.
- `ReactionRepository.js`: stop hardcoding `["posts", …]` keys — import shared key builders from
  `PostRepository` (expose `export const postCacheKeys = { feed, byUser, byId, saved, replied }`
  as pure functions; same layer, no new tier edge) and delegate.
- `userRepository` transforms: document as intentional (pure get/set cache + invalidation;
  no infinite pages exist for user entities) — checklist disposition, not code change.
- Update `UserRepository`/`UserService`/`ProfileService`/`ReactionRepository` tests for new methods.
- `SignoutService:19` `clearQueryCache()` stays (logout global-clear is intentional — document it).

**Acceptance:** `invalidateQueries|getQueryData|setQueryData` appear in `src/services/**` ONLY inside
`repositories/` (+ the documented `SignoutService` clear); no duplicate key literals.
**Commit:** `refactor(repositories): delegate invalidation via repos, unify key shapes (Pattern B)`

---

## Phase 5 — Hygiene sweep + `transformInfinetePages` rename + N11 compliance test

- Fix remaining `no-unused-vars`/`no-undef`: `modules/cache/*` (`CacheError`, `callback`, `stopGC`),
  `modules/network/index.js` (`NetworkError`, `ApiError`, `TimeoutError` — prefix `_` or remove),
  `modules/router/guards.js`, `modules/validation/*` (`key`, `enumRule`), `modules/websocket/*`
  (`frame`, `error`, `id`, `unsub`, `WebSocketError`, `unsubscribe` undef at `subscription.js:30`),
  `core/dom.js:106` (`attachedTo`). Rule: delete dead code first; `_`-prefix only for
  intentionally-reserved params.
- **Rename `transformInfinetePages` → `transformInfinitePages`** in `data/page-transform.js:11`,
  `data/index.js:17`, `data/mock.js:14` (typo caused latent bug — mocks used correct spelling,
  real code used typo, integration tests were invisible). This is a runtime crash on every
  update/remove path if not fixed.
- **N11: Mock-boundary integration guard** — extend `test/modules/architecture.test.js`
  (existing compliance suite) with a static check: every `DataUtils.<member>` call site under
  `src/services/repositories/` must resolve to a real export of `src/modules/utils/data/index.js`
  (parse imports/exports or assert at module load; no JSDOM needed). Add as new test case in
  the existing architecture test file.
- `FullLoadingOverlay.js:40` `document.getElementById` — already legal post-Phase-0 (View-layer);
  no action.
- View `render()` without `super.render()` (LoginForm, ChatPanel, NotificationList, FeedContainer,
  SearchContainer): NO CHANGE — `BaseView.render` is a template-parse path these Views intentionally
  replace with `mountChildren/bindEvents` composition; record as approved pattern (LSP holds:
  substitutable via identical mount/destroy contract). Note this in `component-architecture-rules.md`
  Rule 3 area.
- Re-run the `src/**/use*.js` glob → expect zero true-hook violations after 1.3.

**Acceptance:** `npx eslint .` → **zero errors**; `test/modules/architecture.test.js` passes new
N11 guard; `test/components/*` + `test/hook/navigatePath.test.js` (if present) green.
**Commit:** `chore(lint): clear unused vars/undefs, fix transformInfinitePages typo, add N11 guard`

---

## Phase 6 — Documentation updates (rules + rot fixes)

Apply all rule updates to the four docs files **after code is compliant** (so doc examples match
reality line-for-line).

### 6.1 `service-layer-architecture-rules.md`

- **Rule 1 (Taxonomy):** add **Domain Repositories** row — `commentRepository`, `postRepository`,
  etc. Contract: *"Strictly manages Tier 2 Cache/Persistence interactions, centralizes cache keys,
  handles infinite-page transformations/mutations. Must not contain API orchestration, event
  emission, or multi-step workflow logic."*
- **Rule 3 (Tier-2 split):** replace row with: data-fetching/caching (`cache`, `persistence`)
  encapsulated **exclusively by L2 Repositories**; transport (`network`, `websocket`) by **L2
  Services**; L3 via DI only. Footnote: `SignoutService.clearQueryCache()` logout global-clear
  is the single documented exemption.
- **New Rule 11: Cache & Pagination Discipline (Pattern B)** — Must Do / Forbidden / Delegation
  + 4-step pipeline summary (`Factory` → `Service` → `Repository` → `Tier 2 Cache` with
  `postComment` example). Renumber Enforcement Checklist: add boxes for taxonomy fit, keys
  private in repo, service delegates via `this.#repo`, no `api/queries` cache logic, presenter
  never touches repo.
- **Rule 5 (Normalized returns):** add exemptions taxonomy — `destroy()` void; frame callbacks
  void-by-design; documented raw selectors; fire-and-forget returns `{success: true,
  data: undefined}`; bare `return;` forbidden outside exemptions.
- **Rule 9 (DI Pipeline):** add "service-to-service constructor injection" — sibling services
  arrive via constructor params with defaults; static cross-service imports and dynamic
  `await import()` banned; bootstrap wires them.
- **Rule 1 (Taxonomy):** add **Thin L2 Form Orchestration** row — `*FormService` validates via
  `ValidationService`, delegates domain ops to domain Services, returns normalized.

### 6.2 `component-architecture-rules.md`

- **Rule 4 Forbidden:** add `❌ Direct consumption or DI injection of L2 Repositories`.
- **Rule 5 Forbidden:** add `❌ Fetching *Repository instances from ServiceRegistry`.
- **Rule 10:** add chain line — `Presenters (L3b) must NOT consume Repositories → Services (L2)
  consume Repositories → Repositories consume Tier 2 Cache`.
- **Rule 3 (View):** add note — full `render()` override without `super.render()` is approved
  when View uses `mountChildren/bindEvents` composition; substitutability holds via identical
  `mount`/`destroy` contract.
- **Rule 1 (MVP Triad):** naming note — no React-style `use*` file prefixes in Vanilla JS
  (store-hook exports `useAuthStore` etc. are the sole exception).
- **Checklist:** add 2 boxes (presenter services-only, factory services-only).

### 6.3 `layered-architecture-rules.md` — rot fixes

- L1: drop `usePostData`/`useCommentData` references (deleted).
- Enforcement counts: update suite/test numbers from stale "144/1233" to actuals.
- `transformInfinetePages` → `transformInfinitePages` spelling in any code examples.

### 6.4 `modules-architecture-rules.md` — rot fixes

- Rules 3.4, 4, examples: repoint `services/hook`/`services/data` → `services/<domain>/`.
- Enforcement status: update "141 suites / 1206 tests" → actuals.

**Acceptance:** every new rule/fix has a corresponding green check — grep verifications pass,
eslint/depcruise/jest green, each doc code-span (`#keys`, `this.#repo.insertComment`, pipeline)
matches real files line-for-line.
**Commit:** `docs(arch): add Pattern B rules, normalized-return taxonomy, L2–L2 injection,
cross-boundary callable contract, Tier-1 purity, N11 guard + rot fixes`

---

## Phase 7 — Final verification + close-out

Run, in order (note corrected depcruise config name):

1. `npx depcruise src --config .dependency-cruiser.js` → expect `no dependency violations found`.
2. `npx eslint .` → expect zero problems.
3. `NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage` → expect 111+ suites green
   (count grows if new tests added in 1.4/3.x/5/6).
4. Re-audit greps (all must hold):
   - `services/data|api/queries|services/hook` in `src/` → zero.
   - bare `return;` in `src/services/**` → zero outside documented exemptions
     (`destroy()`, frame callbacks, raw selectors).
   - `"UNAUTHORIZED"` string literal in `src/services` → zero.
   - `await import(` in `src/services` → zero (no dynamic cross-service imports).
   - `from '@/services` in `src/**/*Presenter.js` → zero.
   - `modules/(websocket|network|cache|store)` imports in `src/components|src/pages` → zero.
   - `document\.|window\.` in `src/**/*Presenter.js` + `src/services/**` → zero
     (AuthService uses bare timers after 3.5).
5. Update this plan's Status to COMPLETE with final counts, commit the plan file.

**Commit:** `docs(plan): mark L2/L3 separation remediation complete` (+ feature commits from phases).

---

## Cross-cutting rules (apply to every phase)

- **Tests first-class:** every changed method gets/updates unit tests in the same commit
  (`ChatMessagingService.test.js`, `ChatQueryService.test.js`, `NotificationService.test.js`,
  `SearchService.test.js`, `AuthService.test.js`, `SignoutService.test.js`,
  `StompService.test.js`, moved `selectors.test.js`, `userRepository.test.js`).
  Mock factories (`createMock*Service`) updated in the SAME commit as their service.
- **Bitcoin-sized commits:** one phase-step per commit, conventional messages, jest green before commit
  (at minimum the affected suites; full suite at phase end).
- **No scope creep:** `EVENT_HANDLER_REGISTRY` no-ops, `StompService` console logging, PWA/router
  internals, `test/hook/*` legacy tests — untouched unless they break.
- **No remote writes:** commit locally on `mvp-refactoring`; push only on explicit command.

## Risks & mitigations

- Chat/search/navbar components may currently render error/empty states at runtime due to §1.1/1.2/1.4
  bugs — fixing wiring can visibly CHANGE UI behavior (from broken-empty to working). Mitigate by
  keeping presenter `try/catch → view.setError` paths intact.
- `StompService` helper swap (3.x): local fn returns `null`, shared `getSignedUser()` returns `null`,
  `getSignedUserElseThrow()` throws — use the NULLABLE one in socket code paths only.
- `ChatQueryFactory`/`SearchContainer`/`BatchSend` presenter rewrites are the highest-blast-radius
  edits — keep method names the presenters already call where possible; prefer adapting factories
  to presenters over the reverse when the presenter logic is already correct.
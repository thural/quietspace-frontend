# H2 — Legacy Refactor Plan (direct, no shims)

## Goal
Delete every legacy file listed in Phase 4 **only after** its consumers use the
module facade directly. No adapters, no re-export shims, no behavior change.

## Binding rules (from `docs/architecture/`)
- Facade Pattern: one stable export per module (`ModuleNameService`).
- Dependency Inversion: L1/L2/L3 consume facades, never legacy paths.
- Modules depend **only on L0** (`ServiceRegistry`, `EventBus`, …).
  Accepted deviation (pre-existing, out of scope): `modules/notification/manager.js`
  and `modules/websocket/stomp.js` consume L1 stores/queries exactly as the
  legacy services did — behavior must not change.
- Zero Legacy: delete old code after migration.
- JSDoc types, `createMock*` per module, `register*Service(registry)` per module.
- Workflow per step: TODO → implement → unit tests cover touched code →
  full suite green (139 suites / 1171 tests) → commit → next step.

## Pre-flight findings (verified by grep, 2026-09-05)
- `NetworkService.request` is a **stub** (returns fake `{success,data}`).
  Migrating requests to it now would destroy functionality.
- Core `Signal` (`read/write/subscribe`) is **incompatible** with the
  class-based `Signal` in `modules/store/types.js`. `StoreService.signal /
  .computed` have **zero consumers**.
- `utils/string/escape.js` has a **broken entity map** (returns bare chars,
  XSS hole) while `core/escapeHtml.js` is correct.
- `Store.setState` (module class) lacks function-updater support that
  `viewStore.setViewData` relies on.
- `src/api/requests/*.js` import `../client.js` (relative — easy to miss).
- `src/api/schemas/` (zod) is **not** slated for deletion; only
  `src/api/client.js` + `src/api/errors.js` are.

---

## H1 — Safe deletions (zero `src` consumers) [PREREQUISITE, do first]
Migrate the affected tests to module import paths, delete files, suite green.
- `src/services/errorService.js` → test imports `@/modules/error`
- `src/services/pwaService.js` → no importers; delete (+ its test retargets module)
- `src/services/validation/ValidationService.js` → no importers; delete
- `src/services/hook/notification/notificationSocketService.js` → no src importers; delete
- `src/services/hook/navbar/notificationService.js` → no src importers; delete
- `src/services/hook/shared/navigationService.js` → retarget
  `test/hook/navigatePath.test.js`, `test/core/RouterNavigateBridge.test.js`
  to `@/modules/router`
- `src/core/Router.js` → retarget `test/core/Router.test.js`,
  `RouterNavigateBridge.test.js` to `@/modules/router/router.js`
- `src/core/ErrorBoundary.js` → retarget `test/core/ErrorBoundary.test.js`
  to `@/modules/error/boundary.js`
- `src/core/mergeDeep.js` → retarget `test/core/mergeDeep.test.js` to
  `@/modules/utils/data/merge.js`

## H2.1 — Real network transport (no consumer changes yet)
Why first: `NetworkService` is a stub; everything else depends on it being real.
1. Rewrite `src/modules/network/client.js` as the axios transport moved from
   `src/api/client.js`: `axios.create`, baseURL via
   `ConfigService.get('VITE_API_URL', '/api')`, auth request interceptor
   (localStorage token), response unwrap, 401 handling (clear token +
   redirect to `/login`, as today), `ApiError` from `network/types.js`
   (ctor-identical to `api/errors.js`).
2. Wire `NetworkService.request` through it (get/post/put/patch/delete pass
   through; keep signatures).
3. Move `test/api/client.test.js` assertions to `test/modules/network.test.js`
   against the module (token attach/detach, unwrap, 401, 500, fallback).
4. Suite green → commit.

## H2.2 — Migrate `src/api/requests/*` to `NetworkService`, delete `api/client` + `api/errors`
Consumers: 8 files (`auth, chat, comment, message, notification, post,
reaction, user` requests) using `apiClient.get/post/put/patch/delete`.
1. Per file: swap import to `NetworkService` from `@/modules/network`;
   `apiClient.<m>(…)` → `NetworkService.<m>(…)` (signatures match 1:1).
2. Per test file (8× `test/api/requests/*.test.js`): mock `@/modules/network`
   (`NetworkService: { get/post/put/patch/delete: jest.fn() }`) instead of
   `@/api/client`; keep all assertions unchanged.
3. Delete `src/api/client.js`, `src/api/errors.js`, `test/api/client.test.js`,
   `test/api/errors.test.js` (coverage moved to network tests in H2.1).
4. Suite green → commit.

## H2.3 — Absorb queryCache into the cache module, migrate 12 callers
Consumers: `api/queries/{chat,comment,notification,post,user}QueryCache`,
`services/data/{comment,notification,post,reaction,user,chat}Data`,
`pages/auth/signout/hooks/useSignout.js`, `services/hook/chat/chatService.js`.
1. Move `src/core/queryCache.js` implementation verbatim into
   `src/modules/cache/query-cache.js` (stableStringify, LRU, GC, prefix
   invalidation, configure); expose the **same names** on `CacheService`
   (`getQueryData`, `setQueryData`, `removeQueryData`, `invalidateQueries`,
   `clearQueryCache`, `configureQueryCache`, `getQueryCacheConfig`,
   `getCacheSize`, `createQueryClient`).
2. Update the 12 consumer imports (path only, `@/core/queryCache` →
   `@/modules/cache`); no call-site logic changes.
3. Move `test/core/queryCache.test.js` → `test/modules/cache.test.js`
   (import from module).
4. Delete `src/core/queryCache.js`. Suite green → commit.

## H2.4 — Move domain stores into the store module, delete `services/store` + `core/createStore` + `core/mergeDeep`
Consumers of `services/store/zustand.js`: 15 src files needing
`useAuthStore useChatStore useNotificationStore useThemeStore viewStore
useStompStore` (incl. new `websocket/stomp.js`, `notification/manager.js`);
`profileSettingsService.js` uses `createStore` directly.
1. Move `src/core/mergeDeep.js` → `src/modules/store/merge-deep.js`
   (verbatim; retarget its test).
2. Move `src/core/createStore.js` → `src/modules/store/create-store.js`
   (import merge from `./merge-deep.js`, verbatim — keeps function-updater
   + merge semantics `viewStore` relies on).
3. Move `src/services/store/zustand.js` → `src/modules/store/stores.js`
   (import `createStore` from `./create-store.js`, `EventBus` from L0;
   verbatim otherwise); re-export the six stores from `StoreService`
   **and** as named exports.
4. Update the 15 consumer imports (path only) + `profileSettingsService.js`
   (`createStore` from `@/modules/store`).
5. Replace class-based `StoreService.createStore` with the moved
   function-based `createStore`; update `mock.js`, `types.js` typedef.
6. Delete `src/services/store/`, `src/core/createStore.js`,
   `src/core/mergeDeep.js`. Suite green → commit.

## H2.5 — Move function-based signals into the store module
Consumers of `@/core/Signal.js`: 3 search services using
`createSignal` + `.read()/.write()/.subscribe()`; `test/core/Signal.test.js`.
(`StoreService.signal/.computed` class API has zero consumers.)
1. Move `src/core/Signal.js` verbatim into
   `src/modules/store/signals/signal.js` (replacing the class wrappers).
2. Replace `StoreService.signal/.computed` with the moved functions; update
   `types.js` typedef + `mock.js`.
3. Update the 3 search-service imports (path only).
4. Move `test/core/Signal.test.js` → `test/modules/store-signal.test.js`
   (import from module).
5. Delete `src/core/Signal.js`. Suite green → commit.

## H2.6 — Fix string escape, migrate `escapeHtml`, delete `core/escapeHtml.js`
Consumers: `ChatPanel.js`, `modules/error/reporter.js`.
1. Fix `src/modules/utils/string/escape.js` entity map to
   `&amp; &lt; &gt; &quot; &#39;` (match core behavior); extend
   `test/utils/stringUtils.test.js` with entity assertions.
2. Swap the 2 consumer imports to `@/modules/utils/string`.
3. Move `test/core/escapeHtml.test.js` assertions into the string-utils test;
   delete `src/core/escapeHtml.js` + old test. Suite green → commit.

## H2.7 — Inline `useChatSocket` into L2 chat service, delete `services/socket/`
Consumers of `useChatSocket.js`: `bootstrap.js` (chatSocket init) +
`test/socket/useChatSocket.test.js` (+ bootstrap test mock).
`StompService.js` consumers after H2: only legacy `useChatSocket.js`;
`useSocket.js` consumers: only its own test.
1. Add `isConnected()` passthrough to `WebSocketService` facade
   (delegates to internal `StompService`; facade extension, not a shim).
2. Create `src/services/hook/chat/chatSocketService.js` (L2): same exported
   shape as `useChatSocket` (`sendChatMessage deleteChatMessage setMessageSeen
   joinChat leaveChat setOnlineStatus fetchOnlineUsers setup`), using
   `WebSocketService` (`send/subscribe/onConnectionChange/isConnected`)
   instead of `StompService` directly; keep stores/queries/schemas/handler
   wiring verbatim.
3. Update `bootstrap.js` import + init; update `test/socket/useChatSocket.test.js`
   → `test/services/hook/chatSocketService.test.js` (import new path);
   update `bootstrap.test.js` mock/expectations.
4. Delete `src/services/socket/` (`StompService.js`, `OfflineQueue.js`,
   `useSocket.js`, `useChatSocket.js`) + `test/services/useSocket.test.js`
   (helpers superseded by module; websocket behavior covered by
   notification/chat tests). Suite green → commit.

## H2.8 — Final verification (Phase H close-out)
1. Confirm zero remaining imports of deleted paths
   (grep `core/Router core/ErrorBoundary core/createStore core/Signal
   core/queryCache core/mergeDeep core/escapeHtml services/errorService
   services/pwaService services/validation services/socket services/store
   hook/shared/navigationService hook/notification navbar/notificationService
   api/client api/errors`).
2. `npm run lint` clean (fix only violations in touched files).
3. Full suite green → commit → mark Phase 4 complete in plan docs.

## Non-goals (explicitly out of scope)
- `src/api/schemas/` (zod, widely used) — not slated for deletion.
- `src/modules/{auth,fetch,result,stomp}` — permanent utilities, keep.
- Replacing `console.*` with `LoggerService` (separate concern).
- Changing `notification/manager.js` + `websocket/stomp.js` L1 imports
  (accepted deviation; behavior must not change).

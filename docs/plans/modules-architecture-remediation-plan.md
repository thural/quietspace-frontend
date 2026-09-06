# Modules Architecture Remediation Plan

## Ordering Principle

Phases are ordered from **least cascading** (adding new files nobody imports yet) to **most cascading** (deleting shared files, updating many consumers). Each phase is independently committable and testable.

---

## Phase 1: Add Missing `mock.js` to Validation Module

**Risk: Zero** — Adding a file nothing imports yet.

### Files to create

- `src/modules/validation/mock.js`

### Changes

Create `mock.js` with `createMockValidationService` returning `vi.fn()` for all facade methods (`validate`, `validateField`, `validateAsync`, `registerRule`, `createSchema`, `validateSchema`, `getSchemas`).

Update `src/modules/validation/index.js`:
- Import `createMockValidationService` from `./mock.js`
- Add `createMock: createMockValidationService` to the `ValidationService` facade object

---

## Phase 2: Add Facade Contract to Legacy Modules

**Risk: Low** — Adding new named exports (`XxxService`, `registerXxxService`, `default export`) alongside existing bare-function exports. Existing consumers (`buildPageParams`, `toResult`, etc.) continue to work unchanged.

### 2a: `src/modules/fetch/`

**Files to modify:** `src/modules/fetch/index.js`
**Files to create:** `src/modules/fetch/mock.js`, `src/modules/fetch/types.js`

Changes:
- Wrap existing exports (`buildPageParams`, `getNextPageParam`, `getPreviousPageParam`, `pageReducer`) into a `FetchUtils` facade object
- Add `registerFetchUtils(registry)` function
- Add `createMockFetchUtils` in `mock.js` with `vi.fn()` per method
- Add `export default FetchUtils`
- Add `types.js` with `@typedef FetchUtils`
- Keep bare named exports for backward compatibility

### 2b: `src/modules/result/`

**Files to modify:** `src/modules/result/index.js`
**Files to create:** `src/modules/result/mock.js`, `src/modules/result/types.js`

Changes:
- Wrap existing exports (`toResult`, `toSuccessResult`, `toErrorResult`, `isSuccess`, `isError`, `getData`, `getError`) into a `ResultUtils` facade object
- Add `registerResultUtils(registry)` function
- Add `createMockResultUtils` in `mock.js` with `vi.fn()` per method
- Add `export default ResultUtils`
- Add `types.js` with `@typedef ResultUtils`
- Keep bare named exports for backward compatibility

### 2c: `src/modules/stomp/`

**Files to modify:** `src/modules/stomp/index.js`
**Files to create:** `src/modules/stomp/mock.js`, `src/modules/stomp/types.js`

Changes:
- Wrap existing exports into a `StompUtils` facade object
- Add `registerStompUtils(registry)` function
- Add `createMockStompUtils` in `mock.js` with `vi.fn()` per method
- Add `export default StompUtils`
- Add `types.js` with `@typedef StompUtils`
- Keep bare named exports for backward compatibility

---

## Phase 3: Remove Domain Store Re-exports from Store Module Facade

**Risk: Low** — Only 1 file imports domain stores from `@/modules/store`: `src/modules/websocket/useChatSocket.js:5`.

### Files to modify

- `src/modules/store/index.js` — Remove lines 71-78 (the `export { useAuthStore, useChatStore, ... } from './stores.js'` block)
- `src/modules/websocket/useChatSocket.js:5` — Change `import { useChatStore } from "@/modules/store"` → `import { useChatStore } from "@/modules/store/stores.js"`

### Verification

Run tests to confirm no other file imports domain stores via `@/modules/store` (grep confirmed only these 2 hits).

---

## Phase 4: Consolidate Domain Stores — Delete `services/store/zustand.js`

**Risk: Medium-High** — 14 files import from `@/services/store/zustand`. All must be updated to import from `@/modules/store/stores.js`.

### Consumer migration map

| File | Current Import | New Import |
|------|---------------|------------|
| `services/socket/useChatSocket.js:5` | `@/services/store/zustand.js` → `useChatStore` | `@/modules/store/stores.js` |
| `services/socket/StompService.js:4` | `@/services/store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `modules/notification/manager.js:4` | `@/services/store/zustand.js` → `useNotificationStore` | `@/modules/store/stores.js` |
| `modules/websocket/stomp.js:4` | `@/services/store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/hook/auth/tokenRefreshService.js:4` | `@/services/store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/hook/auth/loginFormService.js:2` | `@/services/store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `pages/auth/signout/SignoutPage.js:1` | `@/services/store/zustand.js` → `useAuthStore` | `@/modules/store/stores.js` |
| `pages/auth/signout/hooks/useSignout.js:3` | `@/services/store/zustand.js` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/hook/chat/userStatusSocketService.js:3` | `@/services/store/zustand` → `useStompStore` | `@/modules/store/stores.js` |
| `services/hook/chat/messageService.js:2` | `@/services/store/zustand` → `useChatStore` | `@/modules/store/stores.js` |
| `services/hook/chat/chatService.js:1` | `@/services/store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/hook/chat/chatMessagingService.js:2` | `@/services/store/zustand` → `useAuthStore, useChatStore` | `@/modules/store/stores.js` |
| `components/shared/overlay-with-store/OverlayWithStoreFactory.js:4` | `@/services/store/zustand.js` → `viewStore` | `@/modules/store/stores.js` |
| `components/navbar/nav-menu/NavMenuFactory.js:4` | `@/services/store/zustand.js` → `useThemeStore` | `@/modules/store/stores.js` |
| `bootstrap.js:49` | `./services/store/zustand.js` → `useThemeStore, viewStore` | `@/modules/store/stores.js` |
| `App.js:1` | `./services/store/zustand.js` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/data/useUserData.js:14` | `../store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/data/usePostData.js:23` | `../store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/data/useNotificationData.js:3` | `../store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/data/useCommentData.js:9` | `../store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |
| `services/data/useChatData.js:3` | `../store/zustand` → `useAuthStore` | `@/modules/store/stores.js` |

### File to delete

- `src/services/store/zustand.js`

### Note on `stores.js` imports

`src/modules/store/stores.js` imports `createStore` from `@/core/createStore` (L0) and `emit, EVENT` from `@/core/EventBus` (L0). Both are L0 Core Foundations — this is compliant.

---

## Phase 5: Extract Domain Logic from Websocket Module

**Risk: Medium** — Moving `useChatSocket.js` out of the websocket module and updating 2 consumers.

### 5a: Move `websocket/useChatSocket.js` → `services/hook/chat/chatSocketService.js`

The file `src/services/socket/useChatSocket.js` already exists and appears to be a duplicate. Verify they are identical. If so, delete `src/modules/websocket/useChatSocket.js` and keep only the `services/socket/` copy. If not identical, merge them.

**Files to modify:**
- `src/modules/websocket/index.js` — Remove line 74: `export { default as useChatSocket } from './useChatSocket.js'`
- `src/bootstrap.js:10` — Change `import { useChatSocket } from './modules/websocket/useChatSocket.js'` → `import { useChatSocket } from './services/socket/useChatSocket.js'`

**File to delete:**
- `src/modules/websocket/useChatSocket.js` (after confirming `services/socket/useChatSocket.js` is the canonical copy)

### 5b: Remove `useAuthStore` dependency from `websocket/stomp.js`

`websocket/stomp.js:4` imports `useAuthStore` from `@/services/store/zustand` to read `isAuthenticated` and `data.accessToken` for STOMP connection headers.

**Refactor:** Change `stomp.js` `connect()` method to accept an `authToken` parameter instead of reading from the store directly. The caller (which is the infrastructure bootstrap or `WebSocketService` facade) passes the token.

- `src/modules/websocket/stomp.js` — Remove `useAuthStore` import. Change `connect({ headers })` to `connect({ headers, authToken })`. Use `authToken` to build the `Authorization` header if no explicit headers provided.
- `src/modules/websocket/index.js` — Update `connect()` to accept and forward `authToken`.
- `src/bootstrap.js` — Update `WebSocketService.connect()` call to pass the auth token (read from `useAuthStore` at the L5 layer where it belongs).

---

## Phase 6: Clean Notification Module Domain Dependencies

**Risk: Medium** — 2 files with domain imports.

### 6a: `src/modules/notification/manager.js`

Current domain imports:
- `@/services/store/zustand.js` → `useNotificationStore` (handled in Phase 4)
- `@/api/queries/useNotificationQueryCache` → `handleReceivedNotifcation, handleSeenNotification`
- `@/api/queries/useUserQueryCache` → `getSignedUser`
- `@/api/schemas/notification` → `NotificationEventSchema`
- `@/constants/stompPaths` → `STOMP_DESTINATIONS`

**Refactor:** The notification manager is a domain service (L2), not a pure infrastructure primitive. The architecture doc says L2 services can depend on module facades + L1 + L0. Since `manager.js` lives inside the `notification` module, it should be extracted to `src/services/hook/notification/` (L2) to keep the module pure.

- Move `src/modules/notification/manager.js` → `src/services/hook/notification/notificationManager.js`
- Update `src/modules/notification/index.js` to import from the new location
- Update `src/bootstrap.js` if it references the old path

### 6b: `src/modules/notification/display.js`

Current domain imports:
- `@/api/queries/useChatQueryCache` → `getChatsCache`
- `@/api/queries/useUserQueryCache` → `getSignedUserElseThrow`
- `@/services/data/useNotificationData` → `getNotifications`

**Refactor:** Same as 6a — this is L2 domain logic. Move to `src/services/hook/notification/notificationDisplay.js`.

- Move `src/modules/notification/display.js` → `src/services/hook/notification/notificationDisplay.js`
- Update `src/modules/notification/index.js` to import from the new location

---

## Phase 7: Clean `utils/notification/filter.js` Domain Dependencies

**Risk: Low** — Single file with 2 domain imports.

### File to modify

`src/modules/utils/notification/filter.js`

Current imports:
- `@/api/schemas/notification` → `NotificationType`
- `@/constants/domainTypes` → `NotificationCategory`

**Refactor:** Move the filter logic to L2 or inject the schema/constants as parameters. Since this is a utility, the simplest fix is to accept the notification type/category as parameters instead of importing them directly.

---

## Phase 8: Delete Legacy Code (Phase 4 of Migration Checklist)

**Risk: Medium** — Deleting files that may still have test imports.

### Files to delete (after verifying no remaining imports)

- `src/services/store/` (entire directory — after Phase 4 migration)
- `src/services/socket/useChatSocket.js` (after Phase 5a — if confirmed duplicate)
- `src/services/socket/StompService.js` (legacy STOMP service — replaced by `modules/websocket/stomp.js`)
- `src/services/socket/OfflineQueue.js` (legacy — replaced by `modules/websocket/offline-queue.js`)
- `src/services/socket/useSocket.js` (legacy — replaced by websocket module)

### Pre-deletion grep checks

Before each deletion, grep for remaining imports:
```
grep -r "from.*services/store/zustand" src/
grep -r "from.*services/socket/StompService" src/
grep -r "from.*services/socket/OfflineQueue" src/
grep -r "from.*services/socket/useSocket" src/
```

---

## Phase 9: Verify and Test

1. Run `npm run lint` — confirm zero errors
2. Run full test suite — confirm all tests pass
3. Run `grep -r "from.*services/store/zustand" src/` — confirm zero hits
4. Run `grep -r "from.*modules/websocket/useChatSocket" src/` — confirm zero hits
5. Verify each module's `index.js` has: facade object, register function, createMock, default export, types.js, mock.js
6. Verify no `src/modules/*/index.js` imports from `@/services/`, `@/api/`, `@/views/`, `@/app/`, or `@/modules/store/stores.js`

---

## Execution Summary

| Phase | Scope | Files Changed | Files Created | Files Deleted | Risk |
|-------|-------|---------------|---------------|---------------|------|
| 1 | validation mock | 1 | 1 | 0 | Zero |
| 2 | Legacy facades | 3 | 6 | 0 | Low |
| 3 | Store re-exports | 2 | 0 | 0 | Low |
| 4 | Consolidate stores | 21 | 0 | 1 | Medium-High |
| 5 | Websocket extraction | 3 | 0 | 1 | Medium |
| 6 | Notification refactor | 4 | 0 | 0 | Medium |
| 7 | Utils filter cleanup | 1 | 0 | 0 | Low |
| 8 | Delete legacy | 0 | 0 | 4-5 | Medium |
| 9 | Verification | 0 | 0 | 0 | Zero |

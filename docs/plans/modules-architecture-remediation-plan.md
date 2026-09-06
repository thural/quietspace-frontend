# Modules Architecture Remediation Plan (Round 2)

## Context

Previous remediation (Phases 1-9) fixed foundational violations. This plan addresses remaining violations found in a comprehensive audit of all 4 architecture rules.

## Violation Summary

| Rule | Violations | Files Affected |
|------|-----------|----------------|
| Rule 1: Facade Contract | 3 modules with incomplete mock/types | error, router, validation |
| Rule 2: Design Principles | Dead code (7 files), store facade bypass (19+13 files) | ~40 files |
| Rule 3: State/Domain | **0 violations** | — |
| Rule 4: Dependency Flow | 3 modules with forbidden imports | notification, fetch, result |

## Ordering Principle

Phases are ordered from **least cascading** (deleting dead code) to **most cascading** (migrating 19+ store consumers). Each phase is independently committable and testable.

---

## Phase 1: Delete Dead/Legacy Module Code

**Risk: Zero** — All files have zero production consumers.

### Files to delete

| File | Reason |
|------|--------|
| `src/modules/stomp/index.js` | Superseded by `modules/websocket/stomp.js`; no consumers |
| `src/modules/stomp/mock.js` | Goes with stomp module |
| `src/modules/stomp/types.js` | Goes with stomp module |
| `src/modules/store/zustand/store.js` | Orphaned zustand wrapper; no consumers |
| `src/modules/store/computed.js` | Duplicate of `store/index.js` computed; no consumers |
| `src/modules/store/signals/signal.js` | Duplicate of `@/core/Signal.js`; no consumers |
| `src/modules/websocket/connection.js` | Superseded by `websocket/stomp.js`; no consumers |

### Test files to delete

| File | Reason |
|------|--------|
| `test/modules/stomp.test.js` | Tests deleted legacy module |
| `test/utils/stompUtils.test.js` | Tests deleted legacy module |

### Directories to remove (if empty after deletion)

- `src/modules/stomp/`
- `src/modules/store/zustand/`
- `src/modules/store/signals/`
- `src/modules/store/persistence/` (if empty)
- `src/modules/websocket/connection/` (if empty)

### Verification

```
grep -r "modules/stomp" src/ test/
grep -r "modules/store/zustand" src/ test/
grep -r "modules/store/computed" src/ test/
grep -r "modules/store/signals/signal" src/ test/
grep -r "websocket/connection" src/ test/
```

All should return zero hits (excluding this plan and docs).

---

## Phase 2: Fix Rule 1 — Error Module Mock & Types

**Risk: Zero** — Adding missing entries to existing files.

### 2a: `src/modules/error/mock.js`

Add `vi.fn()` mocks for 8 missing methods to `createMockErrorService`:

| Method | Source |
|--------|--------|
| `errorReporter` | `reporter.js` |
| `registerErrorHandler` | `handlers.js` |
| `getErrorHandler` | `handlers.js` |
| `removeErrorHandler` | `handlers.js` |
| `handleError` | `handlers.js` |
| `classifyError` | `classifiers.js` |
| `getUserMessage` | `classifiers.js` |
| `getSeverity` | `classifiers.js` |

### 2b: `src/modules/error/types.js`

Add `@property` entries to the `ErrorService` `@typedef` for the same 8 methods.

---

## Phase 3: Fix Rule 1 — Router Module Mock & Types

**Risk: Zero** — Adding missing entries to existing files.

### 3a: `src/modules/router/mock.js`

Add `vi.fn()` mocks for 5 missing methods to `createMockRouterService`:

| Method | Source |
|--------|--------|
| `goBack` | `history.js` |
| `goForward` | `history.js` |
| `go` | `history.js` |
| `replacePath` | `history.js` |
| `createMock` | self-referential |

### 3b: `src/modules/router/types.js`

Add `@property` entries to the `RouterService` `@typedef` for `goBack`, `goForward`, `go`, `replacePath`.

---

## Phase 4: Fix Rule 1 — Validation Module Types

**Risk: Low** — Removing executable code from types.js and fixing typedefs.

### File to modify: `src/modules/validation/types.js`

Changes:

1. **Remove 5 executable functions** (lines 24-57): `validateRequired`, `validateMinLength`, `validateMaxLength`, `validatePattern`, `validateEnum`. These are stale duplicates of the canonical implementations in `index.js` and should not exist in a types file.

2. **Replace `ValidationService` @typedef** (lines 1-9) with the actual 18 facade methods:
   - `registerValidator`, `getValidator`, `validateRequired`, `validateNotNullish`, `validateString`, `validateNumber`, `validateObject`, `validateArray`, `validateMinLength`, `validateMaxLength`, `validatePattern`, `validateEnum`, `validateAll`, `validateFields`, `createSchemaValidator`, `validateSchema`, `getSchemas`, `createMock`

3. **Fix `Rule` @typedef** (lines 18-23): Change `@param` to `@property`.

4. **Fix `Schema` @typedef** (line 15): Remove the `validate` property to match the actual `index.js` declaration (only `name` and `rules`).

---

## Phase 5: Fix Rule 4 — Fetch Module Constants Import

**Risk: Zero** — Inlining a single constant.

### File to modify: `src/modules/fetch/index.js`

Change line 1:
```js
// Before
import { DEFAULT_PAGE_SIZE } from '@/constants/params';

// After (remove import entirely)
```

Change line 10:
```js
// Before
export const buildPageParams = (pageNumber, pageSize = DEFAULT_PAGE_SIZE) => (

// After
export const buildPageParams = (pageNumber, pageSize = 9) => (
```

---

## Phase 6: Fix Rule 4 — Result Module Cross-Module Import

**Risk: Low** — Moving a 3-line utility to L0.

### 6a: Create `src/core/normalizeError.js`

```js
/**
 * Ensures a value is a proper Error instance.
 * @param {*} error - The value to normalize
 * @returns {Error} A proper Error instance
 */
export function normalizeError(error) {
  return error instanceof Error ? error : new Error(String(error));
}
```

### 6b: Update `src/modules/auth/index.js`

Change the `normalizeError` definition to import from L0:
```js
// Before
export const normalizeError = (error) => {
    return error instanceof Error ? error : new Error(String(error));
};

// After
import { normalizeError } from '@/core/normalizeError';
export { normalizeError };
```

### 6c: Update `src/modules/result/index.js`

Change line 1:
```js
// Before
import { normalizeError } from '../auth';

// After
import { normalizeError } from '@/core/normalizeError';
```

---

## Phase 7: Fix Rule 4 — Notification Module L2 Imports

**Risk: Medium** — Changing the notification facade to use dependency injection.

### File to modify: `src/modules/notification/index.js`

Replace hard L2 imports with a setter-based registration pattern:

```js
// Before
import { notificationManager } from '@/services/hook/notification/notificationManager.js';
import { notificationDisplay } from '@/services/hook/notification/notificationDisplay.js';
import { createMockNotificationService } from './mock.js';

export const NotificationService = {
  createSocketService: notificationManager,
  createBadgeService: notificationDisplay,
  createMock: createMockNotificationService,
};

// After
import { createMockNotificationService } from './mock.js';

let _socketServiceFactory = () => { throw new Error('NotificationService: socketService not registered'); };
let _badgeServiceFactory = () => { throw new Error('NotificationService: badgeService not registered'); };

export const NotificationService = {
  get createSocketService() { return _socketServiceFactory; },
  get createBadgeService() { return _badgeServiceFactory; },
  createMock: createMockNotificationService,
};

export function registerNotificationProviders({ socketService, badgeService }) {
  if (socketService) _socketServiceFactory = socketService;
  if (badgeService) _badgeServiceFactory = badgeService;
}
```

### File to modify: `src/bootstrap.js`

Add registration call after importing L2 implementations:

```js
import { notificationManager } from '@/services/hook/notification/notificationManager.js';
import { notificationDisplay } from '@/services/hook/notification/notificationDisplay.js';
import { registerNotificationProviders } from '@/modules/notification';

// Wire L2 implementations into the L0 facade
registerNotificationProviders({
  socketService: notificationManager,
  badgeService: notificationDisplay,
});
```

---

## Phase 8: Fix Rule 2 — Store Facade Bypass (19 source files + 13 test files)

**Risk: Medium-High** — Largest change; 19 source files and 13 test files need import path updates.

### 8a: Add domain store re-exports to facade

Modify `src/modules/store/index.js` to re-export domain stores from `stores.js`:

```js
// Add at the end of index.js
export { useAuthStore, useChatStore, useNotificationStore, viewStore, useThemeStore, useStompStore } from './stores.js';
```

### 8b: Update 19 source files

Change all `@/modules/store/stores.js` imports to `@/modules/store`:

| File | Line | Current Import | New Import |
|------|------|---------------|------------|
| `src/App.js` | 1 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/bootstrap.js` | 49 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/pages/auth/signout/SignoutPage.js` | 1 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/pages/auth/signout/hooks/useSignout.js` | 3 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/components/navbar/nav-menu/NavMenuFactory.js` | 4 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/components/shared/overlay-with-store/OverlayWithStoreFactory.js` | 4 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/hook/notification/notificationManager.js` | 4 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/hook/chat/chatSocketService.js` | 5 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/hook/chat/chatMessagingService.js` | 2 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/hook/chat/chatService.js` | 1 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/hook/chat/messageService.js` | 2 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/hook/chat/userStatusSocketService.js` | 3 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/hook/auth/tokenRefreshService.js` | 4 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/hook/auth/loginFormService.js` | 2 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/data/useChatData.js` | 3 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/data/useCommentData.js` | 9 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/data/useNotificationData.js` | 3 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/data/usePostData.js` | 23 | `@/modules/store/stores.js` | `@/modules/store` |
| `src/services/data/useUserData.js` | 14 | `@/modules/store/stores.js` | `@/modules/store` |

### 8c: Update 13 test files

Change all `jest.unstable_mockModule('@/modules/store/stores.js', ...)` to `jest.unstable_mockModule('@/modules/store', ...)`:

- `test/bootstrap.test.js`
- `test/hook/chatServices.test.js`
- `test/hook/notificationServices.test.js`
- `test/services/StompService.test.js`
- `test/services/authServices.test.js`
- `test/services/chat.test.js`
- `test/services/comment.test.js`
- `test/services/notification.test.js`
- `test/services/post.test.js`
- `test/services/user.test.js`
- Any other test files with `stores.js` mock paths

### Verification

```
grep -r "modules/store/stores.js" src/ test/
```

Should return zero hits.

---

## Phase 9: Final Verification

1. Run full test suite — confirm all tests pass
2. Run lint — confirm zero errors
3. Verify all 17 modules have: facade, register, createMock, default export, mock.js, types.js
4. Verify no module `index.js` imports from `@/services/`, `@/api/`, `@/constants/`, or sibling modules
5. Verify no `modules/store/stores.js` direct imports remain
6. Verify no dead module directories remain (`modules/stomp/`, `modules/store/zustand/`, etc.)

---

## Execution Summary

| Phase | Scope | Files Changed | Files Created | Files Deleted | Risk |
|-------|-------|---------------|---------------|---------------|------|
| 1 | Delete dead code | 0 | 0 | 9 | Zero |
| 2 | Error mock/types | 2 | 0 | 0 | Zero |
| 3 | Router mock/types | 2 | 0 | 0 | Zero |
| 4 | Validation types | 1 | 0 | 0 | Low |
| 5 | Fetch constants | 1 | 0 | 0 | Zero |
| 6 | Result normalizeError | 2 | 1 | 0 | Low |
| 7 | Notification DI | 2 | 0 | 0 | Medium |
| 8 | Store facade bypass | 32 | 0 | 0 | Medium-High |
| 9 | Final verification | 0 | 0 | 0 | Zero |
| **Total** | | **~42** | **1** | **9** | |

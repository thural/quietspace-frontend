# Test Gap Implementation Plan

## Overview

This plan addresses the unit test coverage gaps identified in the codebase analysis of `src/` (excluding `/components`, `/pages`, and `/styles`). Current overall coverage is **58.97% statements / 54.58% branches / 54.86% functions / 59.44% lines**. The goal is to write missing unit tests to raise coverage and lock in the behaviour of all non-view source modules.

## Goals

- Add dedicated test files for every source file that currently has **0% coverage**.
- Strengthen the existing tests for files with **<80% statement coverage** to cover the remaining functions/branches.
- Match the existing test conventions (Jest + `@jest/globals` + ESM dynamic imports + `jest.unstable_mockModule`).
- Leave `app` bootstrap and entry files as low-priority smoke tests (they are import-only and offer little branchable surface area).

## Test Conventions to Follow

- Place tests under `test/` mirroring the source folder layout, e.g. `src/api/requests/postRequests.js` → `test/api/requests/postRequests.test.js`.
- Use the `*.test.js` naming convention and the `testRegex` defined in `jest.config.cjs`.
- Import the module under test via dynamic `await import(...)` after `jest.unstable_mockModule(...)` to avoid ESM hoisting issues (see `test/api/client.test.js`, `test/hook/authServices.test.js`).
- Use `import { jest, describe, it, expect, beforeEach, afterEach, beforeAll } from '@jest/globals'`.
- Cover: happy path, error path, edge cases (null/undefined, empty arrays, invalid payloads), and event emissions where relevant.

---

## Phase 1 — Zero-Coverage Source Files (no existing test)

Ordered by domain criticality. Each entry lists the file, its public surface, and the test cases to write.

### 1.1 Root Entry Files

#### `src/main.js`
- **Public surface:** Entry point that bootstraps the SPA. Performs side effects only (DOM mount + import of `App.js` / `bootstrap.js`).
- **Test strategy:** Smoke test asserting that `import('@/main')` resolves without throwing in a JSDOM environment. No behavioural assertion is meaningful; mark as best-effort.
- **Test cases:**
  - `does not throw on import` — `await import('@/main')` resolves.
  - `appends root container or mount target` — verify the document has the expected mount node if applicable.

#### `src/bootstrap.js`
- **Public surface:** Side-effectful initialisation (event bus registration, service worker registration via `pwaService`, zustand hydration).
- **Test strategy:** Mock the side-effecting services (`pwaService.registerServiceWorker`, `useAuthStore` hydration) and assert they are invoked.
- **Test cases:**
  - `calls registerServiceWorker on init`
  - `hydrates the auth store from storage on init`

#### `src/LoadingFallback.js`
- **Public surface:** Exported `LoadingFallback` (component/function returning markup).
- **Test strategy:** Render the function in JSDOM and assert the produced DOM nodes.
- **Test cases:**
  - `renders the loading container`
  - `renders the spinner/indicator element`

#### `src/App.js`
- **Public surface:** App component that wires up the router and global providers.
- **Test strategy:** Mock `@/core/Router` and global providers; assert the app renders inside the root element.
- **Test cases:**
  - `renders without crashing`
  - `mounts the router as a child`
  - `attaches the global root on invocation`

### 1.2 Utils (zero coverage)

#### `src/utils/dataTemplates.js`
- **Public surface:** Functions that build default data shapes (post/comment/user/notification templates).
- **Test cases:**
  - each exported builder returns an object matching the expected shape
  - builders accept overrides and merge them with defaults
  - builders are pure (same input → same output)

#### `src/utils/localStorageUtils.js`
- **Public surface:** get/set/remove wrappers around `localStorage` with JSON serialisation.
- **Test cases:**
  - `getItem` returns `null` for missing keys
  - `setItem` then `getItem` round-trips objects, arrays, strings, numbers
  - `setItem` swallows `QuotaExceededError` gracefully
  - `removeItem` deletes the key
  - corrupted JSON in storage returns the supplied default and does not throw

#### `src/utils/mockData.js`
- **Public surface:** Factories that produce mock users, posts, comments, notifications, chats, etc.
- **Test cases:**
  - each factory returns a new object on every call (no shared references)
  - shape stability for at least the first two levels of the object
  - count/size parameters (e.g. `buildMockPosts(n)`) return the requested length

### 1.3 API Layer (zero coverage)

#### `src/api/client.js`
- **Public surface:** Default-exported Axios instance with request/response interceptors.
- **Test cases:**
  - `create` is called with the expected base config (baseURL, headers, timeout)
  - the request interceptor injects the auth header when a token is present in the store
  - the request interceptor skips injection when no token is present
  - the response interceptor redirects/handles 401 globally
  - the response interceptor surfaces non-401 errors unchanged
  - re-exported `apiClient` is the same instance

#### `src/api/errors.js`
- **Public surface:** Custom error class(es) with status/code mapping.
- **Test cases:**
  - constructor captures message, status, code, original error
  - `toJSON()` serialises to the expected shape
  - `instanceof Error` and `instanceof ApiError` both hold
  - stack trace is preserved

#### `src/api/schemas/index.js`
- **Public surface:** Re-exports of all schemas (barrel).
- **Test cases:**
  - all schemas referenced in other schema files are exported from `index.js`
  - each export is a Zod schema (has `parse`/`safeParse`)

### 1.4 API Query Caches (zero coverage, all four files)

These are thin wrappers around `core/queryCache` that key by entity. For each file, test that the helper:
- composes the right key
- calls the underlying `getQueryData`/`setQueryData`/`removeQueryData`/`invalidateQueries` from `core/queryCache`
- returns the cached value untouched

#### `src/api/queries/useUserQueryCache.js` (partial coverage already at 53.84%)
- Existing test: `test/api/queries/userQueries.test.js`
- **Add coverage for:** `getSignedUserElseThrow`, `getFollowingsByUserId`, `getFollowersByUserId`, `getFollowingsByUser`, `getFollowersByUser`, `getUserById`, `setUserCache`, `removeUserCache`, any namespace invalidation helper.

#### `src/api/queries/usePostQueryCache.js`
- **Test cases:** `getPostById`, `setPostCache`, `removePostCache`, `getPagedPostsCache`, `invalidatePostsNamespace`.

#### `src/api/queries/useCommentQueryCache.js`
- **Test cases:** `insertCommentCache` (inserts at correct position), `deleteCommentCache` (removes by id), `getCommentsByPostId`, `invalidateCommentsNamespace`.

#### `src/api/queries/useChatQueryCache.js`
- **Test cases:** `insertMessageCache`, `deleteMessageCache`, `setMessageSeenCache`, `updateChatCache`, `removeChatCache`, `getChatsCache`, `insertInitChatCache`, `updateInitChatCache`.

#### `src/api/queries/useNotificationQueryCache.js`
- **Test cases:** `handleReceivedNotification` (insert + emit event), `handleSeenNotification` (mutate seen flag), `setNotificationCache`, `removeNotificationCache`, `invalidateNotificationsNamespace`.

### 1.5 API Requests (zero coverage, all seven files)

Each request module is a thin wrapper around `apiClient.{get,post,put,delete}`. Test each function:
- calls the correct HTTP verb on `apiClient`
- passes the correct URL (from `constants/apiPath.js`)
- passes the body / params as expected
- resolves with the response data (or response itself, depending on module convention)

#### `src/api/requests/authRequests.js` (partial — 58.33%)
- Existing test: `test/api/requests/authRequests.test.js`
- **Add coverage for:** `fetchSignup`, `fetchActivation`, `fetchLogout`, `fetchAccessToken`, `fetchResendCode`.

#### `src/api/requests/userRequests.js`
- **Functions:** `fetchUser`, `fetchUserById`, `fetchUsersByQuery`, `fetchFollowers`, `fetchFollowings`, `fetchToggleFollow`, `fetchBlockUserById`, `fetchUploadPhoto`, `fetchSaveSettings`.
- **Test cases:** per function: method, URL, body/params.

#### `src/api/requests/postRequests.js`
- **Functions:** `fetchPosts`, `fetchPostsByUserId`, `fetchRepliedPostsByUserId`, `fetchSavedPostsByUser`, `fetchPostById`, `fetchPostQuery`, `fetchCreatePost`, `fetchEditPost`, `fetchDeletePost`, `fetchCreateRepost`, `fetchSavePost`, `fetchVotePoll`.
- **Test cases:** per function, including multipart vs JSON bodies where applicable.

#### `src/api/requests/commentRequests.js`
- **Functions:** `fetchCommentsByPostId`, `fetchCreateComment`, `fetchDeleteComment`, `fetchLatestComment`.

#### `src/api/requests/reactionRequests.js`
- **Functions:** `fetchToggleReaction`, `fetchReactionsByPostId`, `fetchReactionsByCommentId`.

#### `src/api/requests/notificationRequests.js`
- **Functions:** `fetchNotifications`, `fetchMarkSeen`, `fetchDeleteNotification`, `fetchNotificationCount`.

#### `src/api/requests/chatRequests.js`
- **Functions:** `fetchChats`, `fetchCreateChat`, `fetchDeleteChat`, `fetchMarkSeen`, `fetchBatchShare`.

#### `src/api/requests/messageRequests.js`
- **Functions:** `fetchMessagesByChatId`, `fetchDeleteMessage`, `fetchMarkMessageSeen`.

### 1.6 Services (zero coverage)

#### `src/services/errorService.js`
- **Public surface:** global error capture / reporting (e.g. `captureError`, `setUser`, `addBreadcrumb`).
- **Test cases:**
  - `captureError` emits a `ERROR_CAPTURED` event on the bus
  - `setUser` attaches user context to subsequent reports
  - `addBreadcrumb` appends to the breadcrumb ring buffer
  - redaction removes sensitive fields (passwords, tokens)

#### `src/services/socket/useSocket.js`
- **Public surface:** Hook that opens/closes a Stomp subscription for a given topic.
- **Test cases:**
  - `useSocket(topic, handler)` subscribes on mount and unsubscribes on unmount
  - reconnects with backoff when the underlying `StompService` reports disconnect
  - emits `CONNECTION_LOST` / `CONNECTION_RESTORED` events
  - ignores messages that fail `WebSocketEventSchema.safeParse`

#### `src/services/data/useChatData.js`
- **Public surface:** `useChats`, `useCreateChat`, `useDeleteChat`, `useBatchShare`, etc.
- **Test cases:** per export: triggers the right request function, invalidates the right query key, transforms the response.

#### `src/services/data/useNotificationData.js`
- **Public surface:** `useNotifications`, `useMarkSeen`, `useDeleteNotification`.
- **Test cases:** per export: triggers the right request, updates the notification cache, emits the right event.

#### `src/services/data/useReactionData.js`
- **Public surface:** `useToggleReaction`, `useReactionsByPostId`, `useReactionsByCommentId`.
- **Test cases:** per export: triggers request, mutates the post/comment cache optimistically, rolls back on error.

### 1.7 Service Hooks (zero coverage)

#### `src/services/hook/chat/chatMessagingService.js`
- **Public surface:** Pure helpers that build message payloads and handle seen/deleted state.
- **Test cases:** payload builders, seen-state derivation, deleted-message handling.

#### `src/services/hook/chat/chatQueryService.js`
- **Public surface:** Query-key construction + cache helpers for chats.
- **Test cases:** key composition, dedup, pagination helpers.

#### `src/services/hook/feed/reactionService.js`
- **Public surface:** Reaction toggle/replace logic.
- **Test cases:** adding a reaction, removing an existing reaction, swapping reaction type, server-error rollback.

#### `src/services/hook/search/postSearchService.js`
- **Public surface:** `createPostSearch` (already tested indirectly via `test/hook/searchHooks.test.js`).
- **Test cases (new dedicated file):** initial state, debounce, empty-query no-op, error handling, result shape.

#### `src/services/hook/search/userSearchService.js`
- **Public surface:** `createUserSearch` (already tested indirectly via `test/hook/searchHooks.test.js`).
- **Test cases (new dedicated file):** initial state, debounce, empty-query no-op, error handling, result shape.

---

## Phase 2 — Strengthen Partial-Coverage Tests (< 80% statements)

Each entry lists the file, the uncovered line ranges (from the coverage report), and what to add to the existing test file.

### 2.1 `src/api/queries/useUserQueryCache.js` — 53.84%
- **Uncovered lines:** 10-11, 15, 19, 23, 27
- **Add tests for:** every helper that does not yet have a case (`getFollowingsByUserId`, `getFollowersByUserId`, etc.) — see 1.4.

### 2.2 `src/api/requests/authRequests.js` — 58.33%
- **Uncovered lines:** 11, 29, 38, 47, 56
- **Add tests for:** `fetchSignup`, `fetchActivation`, `fetchLogout`, `fetchAccessToken`, `fetchResendCode`.

### 2.3 `src/api/schemas/errors.js` — 75%
- **Uncovered line:** 20
- **Add a test for:** the branch in `CustomErrorSchema` not covered by the existing schema validation suite.

### 2.4 `src/constants/stompPaths.js` — 57.14%
- **Uncovered lines:** 17-19
- **Add tests for:** any conditional path builders (e.g. private vs. group destinations, queue vs. topic prefix).

### 2.5 `src/services/pwaService.js` — 54.83%
- **Uncovered lines:** 20-28, 37-38, 50-55, 79-89
- **Existing test:** `test/services/pwaService.test.js`
- **Add tests for:** environment detection (`isSupported`), update flow (`skipWaiting` + `clientsClaim`), the offline-fallback branch, the `controllerchange` listener.

### 2.6 `src/services/socket/StompService.js` — 54.54%
- **Uncovered lines:** 35-43, 67-76, 145, 164-165, 177-178, 190-192, 212-309
- **Existing test:** `test/services/StompService.test.js`
- **Add tests for:** exponential backoff reconnect, queued-send during disconnect, `onConnect` callback chaining, heartbeat timer, all emitted EventBus events (`STOMP_CONNECTED`, `STOMP_DISCONNECTED`, `STOMP_ERROR`).

### 2.7 `src/services/socket/OfflineQueue.js` — 13.68%
- **Uncovered lines:** 16-24, 44-110, 121-126, 137-151, 163-188, 198-203
- **Existing test:** `test/services/OfflineQueue.test.js`
- **Add tests for:** IndexedDB initialisation, enqueue/dequeue, retry-with-backoff, max-attempt cap, flush on reconnect, payload serialisation round-trip.

### 2.8 `src/services/socket/useChatSocket.js` — 38.98%
- **Uncovered lines:** 31-37, 41-59, 72-83, 87, 96, 111-117, 121-139
- **Existing test:** `test/socket/useChatSocket.test.js`
- **Add tests for:** message dispatch path, seen-ack, online/offline events, message deletion, error path.

### 2.9 `src/services/store/zustand.js` — 59.25%
- **Uncovered lines:** 14, 25, 36, 50, 60, 66-68, 77, 85
- **Existing test:** `test/services/storeBroadcasts.test.js`
- **Add tests for:** every store (auth, chat, notification, stomp, ui) — setters, getters, side-effecting broadcasts, and clear/reset actions.

### 2.10 `src/services/data/useCommentData.js` — 56.25%
- **Uncovered lines:** 14-21, 27-34, 49, 64
- **Existing test:** `test/data/useCommentData.test.js`
- **Add tests for:** edit-comment flow, error path, post-deletion cleanup.

### 2.11 `src/services/data/usePostData.js` — 28.82%
- **Uncovered lines:** 29-37, 42-50, 55-63, 68-76, 82-90, 103, 108-116, 121-133, 146, 152-158, 172, 178-185
- **Existing test:** `test/data/usePostData.test.js`
- **Add tests for:** save-post toggle, repost, poll vote, error rollback, optimistic create.

### 2.12 `src/services/data/useUserData.js` — 23.07%
- **Uncovered lines:** 20-28, 34-47, 53-58, 64-72, 78-86, 104, 109-116, 121-127, 132-138
- **Existing test:** `test/data/useUserData.test.js`
- **Add tests for:** block/unblock, save-settings, photo upload, follow/unfollow with optimistic update and rollback.

### 2.13 Feed service hooks

- **`createPostFormService.js` — 42.42%**, uncovered: 22-23, 27, 31, 35, 39-60 → add field-validation, submit, error, success paths.
- **`createRepostFormService.js` — 61.53%**, uncovered: 12-13, 18-19 → add error/validation paths.
- **`editCommentFormService.js` — 64.7%**, uncovered: 13, 26-27, 31-32 → add edit/validation paths.
- **`editPostFormService.js` — 63.15%**, uncovered: 11, 25-27, 31-32, 40 → add edit/validation paths.
- **`replyFormService.js` — 66.66%**, uncovered: 19, 23-26, 31 → add reply creation, validation.
- **`postService.js` — 83.33%**, uncovered: 19, 25, 29 → add the three remaining branches.
- **`repliedCommentService.js` — 75%**, uncovered: 15 → add the missing branch.

### 2.14 Auth service hooks

- **`activationFormService.js` — 73.52%**, uncovered: 18, 29, 47-52, 57 → add error, validation, resend-code paths.
- **`authActionsService.js` — 90.9%**, uncovered: 31-32 → add the two remaining branches.
- **`loginFormService.js` — 76%**, uncovered: 10, 34-35, 43-49 → add validation, error, success paths.
- **`signupFormService.js` — 39.28%**, uncovered: 15, 23-43, 48-49 → add the full submit + validation flow.
- **`tokenRefreshService.js` — 88%**, uncovered: 12-13, 28 → add the two remaining branches.

### 2.15 Chat service hooks

- **`chatHandler.js` — 89.65%**, uncovered: 6, 23-24 → add remaining branches.
- **`chatService.js` — 72%**, uncovered: 19-21, 25-26, 30 → add delete-chat, mark-seen, batch-share.
- **`messageService.js` — 85.71%**, uncovered: 11 → add the missing branch.
- **`userStatusSocketService.js` — 74.07%**, uncovered: 31-35 → add online/offline branches.
- **`batchShareFormService.js` — 87.5%**, uncovered: 19, 24 → add the remaining branches.

### 2.16 Search service hooks

- **`searchService.js` — 84.61%**, uncovered: 38-40 → add the missing branches.
- **`postSearchService.js` — 43.33%**, uncovered: 19-30, 36-41, 49 → add dedicated test file (see 1.7).
- **`userSearchService.js` — 46.66%**, uncovered: 19-30, 36-41 → add dedicated test file (see 1.7).
- **`debounceService.js` — 100%** ✅ (no action needed).

### 2.17 Core

- **`EventBus.js` — 93.33%**, uncovered: 78, 85 → add tests for the two remaining branches.
- **`Router.js` — 82.79%**, uncovered: 72-73, 90-91, 138-139, 145-146, 184, 193, 233 → add tests for guard fallthrough, not-found, dynamic param edge cases.
- **`queryCache.js` — 82.14%**, uncovered: 68-71, 88-90, 163-174, 189 → add TTL expiry, invalidation, namespace clear tests.
- **`Signal.js` — 95.83%**, uncovered: 71 → add test for the remaining branch.
- **`dom.js` — 93.75%**, uncovered: 95-96 → add test for the remaining branch.
- **`BaseView.js` — 100%** ✅ (no action needed).

### 2.18 Utils

- **`assertions.js` — 88.57%**, uncovered: 17-29, 59 → add the two remaining assertion branches.
- **`stomptUtils.js` — 82.6%**, uncovered: 58-62, 74, 81, 83, 124, 146 → add the remaining branch coverage.
- **`stringUtils.js` — 100%** with a single uncovered line (74) → add a one-line test.

### 2.19 Hooks / Notification / Profile

- **`notificationService.js` (navbar) — 90%**, uncovered: 14, 22 → add the two branches.
- **`notificationSocketService.js` — 96.42%**, uncovered: 42-47 → add the remaining branch.
- **`profileSettingsService.js` — 100%** ✅ (no action needed).

---

## Phase 3 — Implementation Steps

1. **Create the new test files** listed in Phase 1 under the matching `test/` subdirectories.
2. **Extend existing test files** listed in Phase 2 with the cases described.
3. **Mock all external dependencies** (`@/api/client`, `stompjs`, `sockjs-client`, `core/EventBus`, `core/queryCache`, `services/store/zustand.js`) using `jest.unstable_mockModule(...)` before the dynamic `await import(...)` of the module under test.
4. **Run the full suite** after each batch:
   ```
   NODE_OPTIONS=--experimental-vm-modules npx jest
   ```
5. **Re-run with coverage** to confirm improvements:
   ```
   NODE_OPTIONS=--experimental-vm-modules npx jest --coverage \
     --collectCoverageFrom='src/(core|utils|constants|api|services)/**/*.js' \
     --coverageReporters=text
   ```
6. **Target after Phase 1 + 2:** ≥ 85% statements, ≥ 75% branches, ≥ 85% functions.
7. **Remove obsolete or duplicated tests** if any new test makes a previous one redundant.

---

## Suggested Execution Order (small → large risk)

1. API request modules (smallest, most mechanical) — `authRequests.js` extension first to validate the pattern.
2. API query caches — share the `core/queryCache` mock.
3. API schemas barrel (`schemas/index.js`) + `api/errors.js` + `api/client.js` extension.
4. Service stores (`zustand.js`) — high leverage, every other test depends on it.
5. Services data layer (`useChatData`, `useNotificationData`, `useReactionData`).
6. Socket services (`StompService.js`, `OfflineQueue.js`, `useSocket.js`, `useChatSocket.js`).
7. Service hooks (feed, auth, chat, search extensions).
8. Core (`Router`, `queryCache`, `EventBus`).
9. Utils (`localStorageUtils`, `dataTemplates`, `mockData`).
10. Root entry files (`main.js`, `bootstrap.js`, `App.js`, `LoadingFallback.js`) — best-effort smoke tests.

---

## Out of Scope

- View-layer tests under `src/components/`, `src/pages/`, and `src/styles/`.
- New E2E or integration tests.
- Refactoring of source files purely to make them testable — defer to other refactor plans.

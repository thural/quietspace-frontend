# Unit Test Implementation Plan

> Based on: `reports/unit-test-coverage-analysis.md`
> Goal: Achieve meaningful coverage of all non-view logic (~141 files) in isolation — no application server required.
> Strategy: Start with zero-dependency pure functions and progress outward to hooks with mocking.

---

## Phase 0: Test Infrastructure Setup

**Goal:** Ensure the test runner works correctly and can collect meaningful coverage.

**Steps:**
1. Run `npm test` once to confirm the 11 existing tests pass
2. Add `collectCoverageFrom` to `jest.config.cjs` to scope coverage collection to non-view logic:
   ```
   collectCoverageFrom: [
     'src/utils/**/*.ts',
     'src/services/**/*.ts',
     'src/services/**/*.tsx',
     'src/api/requests/**/*.ts',
     'src/api/queries/**/*.ts',
     'src/constants/**/*.ts',
     '!src/components/**',
     '!src/pages/**',
     '!src/styles/**'
   ]
   ```
3. Update `package.json` `test` script to: `NODE_OPTIONS=--experimental-vm-modules jest --coverage`
4. Create shared test helpers directory: `test/__helpers__/` with:
   - `mockQueryClient.ts` — wrapper to provide a `QueryClientProvider` for hook tests
   - `mockFetch.ts` — utility to mock `global.fetch` with controlled responses

---

## Phase 1: Pure Utility Functions (Zero Dependencies)

**Why first:** Pure functions, no mocking needed, highest confidence-to-effort ratio. They are the building blocks everything else depends on.

**Files** | **Type** | **Est. tests**
---|---|---
`src/constants/params.ts` | Single constant export | 1
`src/utils/dataTemplates.ts` | 2 factory functions | 4
`src/utils/fetchUtils.ts` | 2 URL-building functions | 6
`src/utils/localStorageUtils.ts` | 2 localStorage wrappers | 4
`src/utils/randomPfp.ts` | 3 string/array functions | 6
`src/utils/socketUtils.ts` | 3 socket lifecycle wrappers | 6 (mock `socket.io-client`)
`src/utils/dataUtils.ts` | 11 data-manipulation functions | 20

**Test patterns:**
- Straight `import` + `describe`/`it` blocks
- `localStorageUtils` uses `localStorage.setItem`/`getItem` directly (jsdom provides it)
- `socketUtils` uses `jest.mock('socket.io-client')` to get a mock socket
- `dataUtils` operates on plain objects/arrays, constructs `InfiniteData<Page<T>>` inline

**Est. effort: 3 hours**

---

## Phase 2: Async Auth Utilities (Fetch Mocking)

**Why second:** No React dependency, but introduces `fetch` mocking pattern, which all API tests will reuse.

**Files** | **Type** | **Est. tests**
---|---|---
`src/utils/jwtAuthUtils.ts` | 6 async auth functions | 18

**Test patterns:**
- `jest.spyOn(global, 'fetch')` or `jest.mock('@/api/requests/authRequests')`
- Test success + error paths for: `registerUser`, `authenticateUser`, `getAccessToken`, `signoutUser`, `signupUser`, `activateUser`
- `createTokenRefreshManager` logic (interval start/stop)
- `getRefreshToken()` calls are real (uses jsdom localStorage) or mocked as needed

**Est. effort: 2 hours**

---

## Phase 3: API Request Layer (Fetch Mocking)

**Why third:** Every data hook and feature hook depends on these. Getting them tested first validates the API contract layer.

**Files** | **Est. tests**
---|---
`src/api/requests/fetchApiUtils.ts` | 6
`src/api/requests/authRequests.ts` | 6
`src/api/requests/commentRequests.ts` | 6
`src/api/requests/postRequests.ts` | 6
`src/api/requests/userRequests.ts` | 6
`src/api/requests/chatRequests.ts` | 4
`src/api/requests/messageRequests.ts` | 4
`src/api/requests/notificationRequests.ts` | 4

**Test patterns:**
- `global.fetch = jest.fn()` with `mockResolvedValueOnce` for success/error
- Verify correct URL, method, headers, body
- Verify error handling (non-ok response => Promise.reject)

**Est. effort: 4-5 hours**

---

## Phase 4: Simple Custom Hooks (React Primitives Only)

**Why fourth:** These hooks use only `useState`, `useCallback`, `useRef`, `useEffect` — no React Query, no store, no fetch. Mocking is minimal (`renderHook` from `@testing-library/react`).

**Files** | **Dependencies** | **Est. tests**
---|---|---
`src/services/hook/shared/useMultiSelect.ts` | none | 6
`src/services/hook/search/useDebounce.ts` | `useRef`, `useCallback` | 6
`src/services/hook/shared/useFormInput.ts` | `useState` | 8
`src/services/hook/shared/useHoverState.ts` | `useState` | 4
`src/services/hook/shared/useNavigation.ts` | React Router | 6
`src/services/hook/shared/usePlaceholderCount.tsx` | `useState` | 4
`src/services/hook/common/useTimer.tsx` | `useState`, `useEffect`, `useCallback` | 8
`src/services/hook/common/useWasSeen.tsx` | IntersectionObserver | 6
`src/services/hook/shared/useSearchQuery.ts` | `useState`, `useCallback` | 10
`src/services/hook/shared/useComponentHeight.tsx` | `useRef`, `useEffect` | 4
`src/services/hook/shared/useComponentInitialHeight.tsx` | `useRef`, `useEffect` | 4
`src/services/hook/search/useDebounce.ts` | timer logic | 6

**Test patterns:**
- `renderHook` + `act` for state changes
- `jest.useFakeTimers()` for debounce/timer tests
- `mockImplementation` for IntersectionObserver in `useWasSeen`

**Est. effort: 5-6 hours**

---

## Phase 5: Auth Hooks (renderHook + Mocked API)

**Why fifth:** Auth is the most security-critical path. These hooks depend on `jwtAuthUtils` (already tested in Phase 2) and `authRequests` (tested in Phase 3). Mock those, test the hook orchestration.

**Files** | **Est. tests**
---|---
`src/services/hook/auth/useJwtAuth.ts` | 10
`src/services/hook/auth/useLoginForm.ts` | 8
`src/services/hook/auth/useSignupForm.ts` | 8
`src/services/hook/auth/useActivationForm.ts` | **Expand existing test** to not mock `useJwtAuth` internally | +4

**Test patterns:**
- `jest.mock('@/utils/jwtAuthUtils')` to control async flow
- Test each returned callback (`register`, `authenticate`, `signup`, `activate`, `signout`, `loadAccessToken`)
- Verify callbacks invoke correct underlying functions with correct args
- Verify `onSuccessFn`/`onErrorFn`/`onLoadFn` are called at the right times

**Est. effort: 3 hours**

---

## Phase 6: Shared/Search Feature Hooks (renderHook + Mocked API + Query Client)

**Why sixth:** These hooks introduce React Query context. Use the `mockQueryClient` helper from Phase 0.

**Files** | **Est. tests**
---|---
`src/services/hook/shared/useTheme.tsx` | 6
`src/services/hook/shared/useFileUploader.tsx` | 6
`src/services/hook/shared/ErrorBoundary.tsx` | 4
`src/services/hook/shared/withErrorBoundary.tsx` | 4
`src/services/hook/shared/withForwardedRef.tsx` | 4
`src/services/hook/search/useSearch.ts` | 8
`src/services/hook/search/usePostSearch.ts` | 8
`src/services/hook/search/useUserSearch.ts` | 8
`src/services/hook/search/useDebounce.ts` | already in Phase 4

**Est. effort: 4 hours**

---

## Phase 7: Data Hooks (React Query Mutations + Queries)

**Why seventh:** These are thin wrappers over `useQuery`/`useMutation`. Test that they call the right request functions and transform data correctly.

**Files** | **Est. tests**
---|---
`src/services/data/useUserData.ts` | 10
`src/services/data/usePostData.ts` | 10
`src/services/data/useCommentData.ts` | 10
`src/services/data/useReactionData.ts` | 8
`src/services/data/useChatData.ts` | 8
`src/services/data/useNotificationData.ts` | 8

**Test patterns:**
- Wrap in `QueryClientProvider` (from `mockQueryClient`)
- Mock the underlying request function
- Call `mutate` or `refetch` and assert data flow
- Test loading/error states

**Est. effort: 5 hours**

---

## Phase 8: Feature Hooks (Business Logic — Feed, Chat, Profile, Notification)

**Why eighth:** These are the most complex hooks, combining React Query, zustand store, and socket events. By now, all dependencies are tested, so tests can mock at the hook's boundary.

**Files** | **Est. tests**
---|---
**Feed** | 
`useFeed.ts` | 8
`usePost.ts` | 8
`useComment.ts` | 8
`useCommentForm.ts` | 6
`useReaction.ts` | 8
`useRepost.ts` | 6
`useCreatePostForm.ts` | 6
`useEditPostForm.ts` | 6
`useCreateCommentForm.ts` | 4
`useEditCommentForm.ts` | 4
`useCreateRepostForm.ts` | 4
`useReplyForm.ts` | 4
`useRepliedComment.ts` | 4
`usePoll.ts` | 6
**Chat** | 
`useChat.ts` | 8
`useChatMessaging.ts` | 8
`useMessage.ts` | 6
`useChatQuery.ts` | 6
`useBatchShareForm.ts` | 6
`chatHandler.tsx` | 6
**Profile** | 
`useUserProfile.ts` | 8
`useUserConnection.ts` | 6
`useProfileSettings.ts` | 6
**Notification** | 
`useNotificationSocket.tsx` | 6
**Navbar** | 
`useNavMenu.ts` | 4
`useNotification.ts` | 6
**Signout** | 
`useSignout.ts` | 6

**Test patterns:**
- Mock at the hook boundary (mock `usePostData` result instead of mocking individual requests)
- Use `renderHook` + `QueryClientProvider` wrapper
- Inject store state via `useStore` mock or direct store manipulation

**Est. effort: 15-20 hours**

---

## Phase 9: Socket + Store (Integration Boundaries)

**Why last:** These have the most environmental dependencies (socket.io server, global store). Test them after everything else is solid.

**Files** | **Est. tests**
---|---
`src/services/socket/useSocketIOClient.tsx` | 6
`src/services/socket/useChatSocket.tsx` | 8
`src/services/store/zustand.ts` | 10

**Test patterns:**
- `jest.mock('socket.io-client')` for socket tests
- Test connection/disconnection lifecycle
- Test store actions directly (zustand stores are just functions)
- For `useChatSocket`, mock socket events and verify state changes

**Est. effort: 4 hours**

---

## Total Effort Summary

| Phase | Focus | Hours |
|---|---|---|
| 0 | Infrastructure setup | 1 |
| 1 | Pure utility functions | 3 |
| 2 | Async auth utilities | 2 |
| 3 | API request layer | 5 |
| 4 | Simple custom hooks | 6 |
| 5 | Auth hooks | 3 |
| 6 | Shared/search hooks | 4 |
| 7 | Data hooks (React Query) | 5 |
| 8 | Feature hooks (feed, chat, etc.) | 20 |
| 9 | Socket + store | 4 |
| **Total** | | **~53 hours** |

---

## Dependency Graph (Do Not Reorder These)

```
Phase 1 (pure utils)
    └─> Phase 2 (auth utils ── depends on fetch mocking pattern from Phase 3/API)
    └─> Phase 3 (API requests ── depends on fetch pattern)
            └─> Phase 4 (simple hooks ── standalone)
            └─> Phase 5 (auth hooks ── depends on Phase 2 + Phase 3)
                    └─> Phase 6 (shared/search hooks ── depends on Phase 3)
                            └─> Phase 7 (data hooks ── depends on Phase 3)
                                    └─> Phase 8 (feature hooks ── depends on Phase 5-7)
                                            └─> Phase 9 (socket/store ── standalone)
```

Phases 2 and 3 are parallelizable. Within each phase, files can be done in any order.

---

## File Manifest

Test files should mirror source structure under `test/`:

```
test/
├── __helpers__/
│   ├── mockQueryClient.tsx
│   └── mockFetch.ts
├── constants/
│   └── params.test.ts
├── utils/
│   ├── dataTemplates.test.ts      (NEW)
│   ├── fetchUtils.test.ts         (NEW)
│   ├── localStorageUtils.test.ts  (NEW)
│   ├── randomPfp.test.ts          (NEW)
│   ├── socketUtils.test.ts        (NEW)
│   ├── dataUtils.test.ts          (NEW)
│   ├── jwtAuthUtils.test.ts       (NEW)
│   └── ... (existing 8 test files)
├── api/
│   └── requests/
│       ├── fetchApiUtils.test.ts  (NEW)
│       ├── authRequests.test.ts   (NEW)
│       ├── postRequests.test.ts   (NEW)
│       ├── commentRequests.test.ts(NEW)
│       ├── userRequests.test.ts   (NEW)
│       ├── chatRequests.test.ts   (NEW)
│       ├── messageRequests.test.ts(NEW)
│       └── notificationRequests.test.ts (NEW)
└── service/
    └── hook/
        ├── shared/
        │   ├── useMultiSelect.test.ts  (NEW)
        │   ├── useDebounce.test.ts     (NEW)
        │   ├── useFormInput.test.ts    (NEW)
        │   ├── useHoverState.test.ts   (NEW)
        │   ├── useNavigation.test.ts   (NEW)
        │   ├── usePlaceholderCount.test.ts (NEW)
        │   ├── useSearchQuery.test.ts  (NEW)
        │   ├── useTheme.test.ts        (NEW)
        │   ├── useFileUploader.test.ts (NEW)
        │   ├── ErrorBoundary.test.ts   (NEW)
        │   ├── withErrorBoundary.test.ts (NEW)
        │   └── withForwardedRef.test.ts (NEW)
        ├── common/
        │   ├── useTimer.test.ts        (NEW)
        │   └── useWasSeen.test.ts      (NEW)
        ├── auth/
        │   ├── useJwtAuth.test.ts      (NEW)
        │   ├── useLoginForm.test.ts    (NEW)
        │   ├── useSignupForm.test.ts   (NEW)
        │   └── useActivationForm.test.ts (EXISTING, expand)
        ├── search/
        │   ├── useSearch.test.ts       (NEW)
        │   ├── usePostSearch.test.ts   (NEW)
        │   └── useUserSearch.test.ts   (NEW)
        ├── data/
        │   ├── useUserData.test.ts     (NEW)
        │   ├── usePostData.test.ts     (NEW)
        │   ├── useCommentData.test.ts  (NEW)
        │   ├── useReactionData.test.ts (NEW)
        │   ├── useChatData.test.ts     (NEW)
        │   └── useNotificationData.test.ts (NEW)
        ├── feed/
        │   ├── useFeed.test.ts         (NEW)
        │   ├── usePost.test.ts         (NEW)
        │   ├── useComment.test.ts      (NEW)
        │   ├── ... (14 feed hook tests)
        ├── chat/
        │   ├── useChat.test.ts         (NEW)
        │   ├── ... (6 chat hook tests)
        ├── profile/
        │   ├── useUserProfile.test.ts  (NEW)
        │   └── ... (3 profile hook tests)
        ├── notification/
        │   └── useNotificationSocket.test.ts (NEW)
        └── navbar/
            ├── useNavMenu.test.ts      (NEW)
            └── useNotification.test.ts (NEW)
```

---

## Patterns & Conventions

### Mocking strategy (least to most coupling)

1. **Pure functions** — no mocking, just import and test
2. **`localStorage`** — use jsdom's built-in `localStorage` (setItem/getItem in beforeEach)
3. **`fetch`** — `jest.spyOn(global, 'fetch').mockResolvedValue(...)`
4. **`socket.io-client`** — `jest.mock('socket.io-client', () => ({ io: jest.fn() }))`
5. **React hooks** — `renderHook` from `@testing-library/react`
6. **React Query** — `wrapper` option in `renderHook` with `QueryClientProvider`
7. **Zustand store** — import store directly and call `useStore.setState(...)` or mock the entire module

### Test structure template

```typescript
import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { renderHook, act } from '@testing-library/react';

describe('moduleName', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('functionName', () => {
    it('should handle success case', () => { ... });
    it('should handle error case', () => { ... });
    it('should handle edge case', () => { ... });
  });
});
```

---

## Notes

- **Schema files** (32 files in `src/api/schemas/`) are type-only — excluded from this plan. They provide no runtime logic to test.
- **Constants** (`params.ts` with 1 export) is borderline. Included for completeness but skip if time is tight.
- The **Phase 8 estimate** (20h) is intentionally conservative — many feed/chat hooks follow similar patterns, so writing the first 1-2 will establish a template that makes the rest faster.

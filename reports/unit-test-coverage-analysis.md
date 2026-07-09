# Unit Test Coverage Analysis — QuietSpace Frontend

> **Date:** 2026-07-09
> **Scope:** Non-view / non-component logic only (utils, services, hooks, API layer, state, constants, types)
> **Test framework:** Jest 29.7 with ts-jest, jsdom, @testing-library/react 16.1

---

## 1. Executive Summary

| Metric | Value |
|---|---|
| Total non-view source files | ~141 `.ts`/`.tsx` files |
| Existing test files | 11 files |
| **Aggregate coverage (estimated)** | **~8% of non-view logic** |
| Files with **any** test coverage | 10 of ~141 |
| Files with **full** coverage | 8 (all in `src/utils/`) |
| Files with **partial** coverage | 1 (`useActivationForm`) |
| Files with **zero** coverage | ~130 |

The project has solid but **very narrow** test coverage. It covers a handful of pure utility functions well but leaves nearly every hook, service, API request, and complex utility file untested.

---

## 2. Current Test Coverage — What Exists

### 2.1 Fully Covered (8 files, all in `src/utils/`)

| Source File | Test File | Tests | Quality |
|---|---|---|---|
| `assertions.ts` | `test/utils/assertions.test.ts` | 14 | Good — covers all 15 exportable assertions, both success + error paths |
| `authStoreUtils.ts` | `test/utils/authStoreUtils.test.ts` | 7 | Good — covers all 5 functions, uses `beforeEach` to clear state |
| `dateUtils.ts` | `test/utils/dateUtils.test.ts` | 5 | Good — past/future/now, positive/negative offsets |
| `enumUtils.ts` | `test/utils/enumUtils.test.ts` | 3 | Adequate — valid key, invalid key, empty string |
| `notificationUtils.ts` | `test/utils/notificationUtils.test.ts` | 9 | Good — covers all notification types + each filter category |
| `stringUtils.ts` | `test/utils/stringUtils.test.ts` | 16 | Good — covers all 7 exportable functions, edge cases |
| `typeUtils.ts` | `test/utils/typeUtils.test.ts` | 6 | Good — true/false cases for all 3 type guards |
| `validations.ts` | `test/utils/validations.test.ts` | 20 | Good — success/error for all 11 validators |

### 2.2 Partially Covered (1 file)

| Source File | Test File | Tests | Notes |
|---|---|---|---|
| `services/hook/auth/useActivationForm.ts` | `test/service/hook/auth/useActivationForm.test.ts` | 5 | Tests hook state + form logic but **mocks out `useJwtAuth` entirely**, so the actual auth flow is not tested |

### 2.3 Nuissance

| File | Tests | Notes |
|---|---|---|
| `test/probe.test.ts` | 1 | `expect(true).toBe(true)` — sanity check, no coverage |

### 2.4 Quality Assessment of Existing Tests

- **Strengths:** Consistent naming conventions (2-3 `describe` levels), good separation of success/error paths, proper use of `beforeEach` / `act` / `renderHook`, meaningful assertions.
- **Weaknesses:** No integration-style tests that exercise hooks + API together. The `useActivationForm` test mocks `useJwtAuth`, which is the very layer that needs testing. No coverage reports are run in CI (no `--coverage` flag in default `test` script).

---

## 3. Coverage Gaps — Uncovered Logic Files

### 3.1 Tier 1: Pure Utility Functions (8 files — highest ROI, easiest to test)

These have no React dependencies, no side effects, and are simple to unit test.

| File | Exports | Complexity | Priority |
|---|---|---|---|
| `src/utils/dataUtils.ts` | 11 functions (entity matching, page filtering, infinite data transforms) | Medium | **High** |
| `src/utils/dataTemplates.ts` | 2 functions (page objects, infinite pages defaults) | Low | **High** |
| `src/utils/fetchUtils.ts` | 2 functions + types (buildPageParams, getNextPageParam) | Low | **High** |
| `src/utils/jwtAuthUtils.ts` | 6 async functions (register, authenticate, signout, activate, getAccessToken, token refresh manager) | High | **High** |
| `src/utils/localStorageUtils.ts` | 2 functions (get/set theme mode) | Low | **Medium** |
| `src/utils/mockData.ts` | Mock data factory | Low | **Medium** |
| `src/utils/randomPfp.ts` | 3 functions (pfp generation) | Low | **Low** |
| `src/utils/socketUtils.ts` | 3 functions (create, connect, disconnect socket) | Low | **Medium** |

### 3.2 Tier 2: API Request Layer (8 files — medium complexity, mocking fetch)

| File | Exports |
|---|---|
| `src/api/requests/authRequests.ts` | Login, signup, logout, activation, access token, resend code |
| `src/api/requests/chatRequests.ts` | Chat CRUD |
| `src/api/requests/commentRequests.ts` | Comment CRUD |
| `src/api/requests/postRequests.ts` | Post CRUD |
| `src/api/requests/messageRequests.ts` | Message operations |
| `src/api/requests/notificationRequests.ts` | Notification operations |
| `src/api/requests/userRequests.ts` | User CRUD |
| `src/api/requests/fetchApiUtils.ts` | Generic fetch wrapper, error handling |

**Note:** Schema files (inferred, native, zod — 32 files) are type-only and are not meaningful to unit test. Accept as-is.

### 3.3 Tier 3: Service Data Hooks (6 files — React Query wrappers)

| File | Purpose |
|---|---|
| `src/services/data/useChatData.ts` | Chat query/mutation hooks |
| `src/services/data/useCommentData.ts` | Comment query/mutation hooks |
| `src/services/data/useNotificationData.ts` | Notification query/mutation hooks |
| `src/services/data/usePostData.ts` | Post query/mutation hooks |
| `src/services/data/useReactionData.ts` | Reaction query/mutation hooks |
| `src/services/data/useUserData.ts` | User query/mutation hooks |

### 3.4 Tier 4: Service Feature Hooks (39 files — business logic hooks)

These are the most **impactful** to test but also the most complex, many depending on React Query mutations, zustand store, and socket events.

| Domain | Files | Count |
|---|---|---|
| Auth | `useJwtAuth`, `useActivationForm` (partial), `useLoginForm`, `useSignupForm` | 4 |
| Chat | `chatHandler`, `useBatchShareForm`, `useChat`, `useChatMessaging`, `useChatQuery`, `useMessage` | 6 |
| Feed | `useComment`, `useCommentForm`, `useCreateCommentForm`, `useCreatePostForm`, `useCreateRepostForm`, `useEditCommentForm`, `useEditPostForm`, `useFeed`, `usePoll`, `usePost`, `useReaction`, `useRepliedComment`, `useReplyForm`, `useRepost` | 14 |
| Navbar | `useNavMenu`, `useNotification` | 2 |
| Notification | `useNotificationSocket` | 1 |
| Profile | `useProfileSettings`, `useUserConnection`, `useUserProfile` | 3 |
| Search | `useDebounce`, `usePostSearch`, `useSearch`, `useUserSearch` | 4 |
| Shared | `ErrorBoundary`, `useComponentHeight`, `useComponentInitialHeight`, `useFileUploader`, `useFormInput`, `useHoverState`, `useMultiSelect`, `useNavigation`, `usePlaceholderCount`, `useSearchQuery`, `useTheme`, `withErrorBoundary`, `withForwardedRef` | 13 |
| Sidebar | `useSignout` (in `pages/auth/signout/hooks/`) | 1 |

### 3.5 Tier 5: Socket + Store (3 files — stateful)

| File | Purpose |
|---|---|
| `src/services/socket/useChatSocket.tsx` | Real-time chat socket management |
| `src/services/socket/useSocketIOClient.tsx` | Socket.IO client lifecycle |
| `src/services/store/zustand.ts` | Global zustand store (likely auth + UI state) |

### 3.6 Tier 6: Constants + Types (13 files — low value)

| Domain | Files | Notes |
|---|---|---|
| Constants | `apiPath.ts`, `params.ts` | Simple string/number exports — trivial to test if desired |
| Types | 11 files (auth, store, generic, etc.) | TypeScript type definitions only — **not testable** |

---

## 4. Summary of Coverage Gaps

### By File Count

```
Non-view logic files:         141
  └─ Fully tested:              8  (5.7%)
  └─ Partially tested:          1  (0.7%)
  └─ Untested:                132  (93.6%)
```

### By Domain

| Domain | Total Files | Tested | Coverage |
|---|---|---|---|
| `src/utils/` | 16 | 8 | **50%** |
| `src/services/hook/` | 49 | 1 | **2%** |
| `src/api/requests/` | 8 | 0 | **0%** |
| `src/api/queries/` | 5 | 0 | **0%** |
| `src/api/schemas/` | 32 | 0 | **0%** (types only) |
| `src/services/data/` | 6 | 0 | **0%** |
| `src/services/socket/` | 2 | 0 | **0%** |
| `src/services/store/` | 1 | 0 | **0%** |
| `src/constants/` | 2 | 0 | 0% |
| `src/types/` | 11 | 0 | N/A (types) |
| `src/pages/*/hooks/` | 1 | 0 | **0%** |

---

## 5. Recommendations

### 5.1 Highest ROI (pure utilities with zero dependencies)

1. **`fetchUtils.ts`** (2 functions) — trivial, no deps
2. **`localStorageUtils.ts`** (2 functions) — trivial, no deps
3. **`dataTemplates.ts`** (2 functions) — trivial, no deps
4. **`socketUtils.ts`** (3 functions) — needs socket.io mock
5. **`dataUtils.ts`** (11 functions) — medium, no React deps but uses `InfiniteData` types
6. **`randomPfp.ts`** (3 functions) — trivial

### 5.2 High Business Value (auth flow)

7. **`jwtAuthUtils.ts`** (6 async functions) — core auth logic, needs `fetch` mock
8. **`useJwtAuth.ts`** — the hook that wraps `jwtAuthUtils`, needs React Query context mock

### 5.3 API Request Layer

9. **`fetchApiUtils.ts`** — the generic fetch wrapper
10. **`authRequests.ts`** — all auth endpoints
11. Remaining request files (chat, comment, post, message, notification, user)

### 5.4 Service Hooks (most impactful)

12. **`useMultiSelect.ts`** — simple state hook, no deps
13. **`useDebounce.ts`** — simple timer hook, no deps
14. **`useFormInput.ts`** — form state management hook
15. **`useHoverState.ts`** — simple state hook
16. Remaining hooks grouped by dependency complexity

### 5.5 Data Hooks (React Query)

17. Start with `useUserData.ts` or `usePostData.ts` as a pattern, then extend to others

### 5.6 Infrastructure Improvements

18. **Enable `--coverage` in CI** (`package.json` test script)
19. **Add `collectCoverageFrom`** to `jest.config.cjs` to scope collection to `src/` (excluding view components)
20. **Add `@testing-library/jest-dom`** for better DOM assertions in any future component tests

---

## 6. Effort Estimate

| Phase | Files | Estimated Effort |
|---|---|---|
| Tier 1 (pure utils) | 6 files | **2-3 hours** |
| Tier 2 (auth utils + fetch) | 2-3 files | **2-3 hours** |
| Tier 3 (API requests) | 8 files | **4-6 hours** |
| Tier 4 (simple hooks) | 5-6 hooks | **3-4 hours** |
| Tier 5 (complex hooks) | ~30 hooks | **20-30 hours** |
| Tier 6 (data hooks + mock setup) | 6 files | **4-6 hours** |
| **Total** | ~55-60 files | **35-50 hours** |

---

## 7. Conclusion

The project has a **solid foundation** for testing: Jest is configured, ts-jest works, module aliases (`@/`) are mapped, and the 8 utility test files demonstrate good patterns. However, **93% of non-view logic is uncovered**, with critical gaps in:

- **Authentication flow** (`jwtAuthUtils.ts`, `useJwtAuth.ts`)
- **All API request functions** (8 files)
- **All business logic hooks** (39 files)
- **All data-fetching hooks** (6 files)
- **Socket and store** (3 files)

Starting with the pure utility files (Tier 1) would give quick wins, followed by the auth flow (Tier 2) which is the most security-critical code in the application.

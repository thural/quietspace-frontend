# Group 1 — Issues That Remain To Be Solved

> **Source of truth:** Backend docs
> - REST: `http://localhost:8080/v3/api-docs` (OpenAPI 3.1.0)
> - WebSocket: `http://localhost:8080/springwolf/docs` (AsyncAPI 3.1.0)
>
> **Scope:** Backend was recently updated (REST + WebSocket). This report lists the
> issues found in the frontend that are *not* fixed by the breaking-bug correction
> already applied (the `blockedUserids` → `blockedUserIds` typo in
> `src/api/schemas/zod/userZod.ts`).
>
> **Date of audit:** 2026-07-15

---

## Summary

| # | Issue | Location | Severity | Action needed |
|---|-------|----------|----------|---------------|
| 1 | Notification WS push destinations unverified | `src/services/hook/notification/useNotificationSocket.tsx` | ⚠️ Verify | Confirm against backend WS controller |
| 2 | Presence feature stubbed / not functional | `src/services/hook/chat/useUserStatusSocket.tsx`, `src/services/hook/chat/chatHandler.tsx` | 🟡 Incomplete | Wire handlers to a presence store |
| 3 | Hardcoded `http://localhost:8080` | `src/constants/apiPath.ts`, `src/utils/stomptUtils.ts`, `src/services/socket/useSocket.ts` | 🟡 Config | Add env-based backend URL |
| 4 | Dead uploader uses wrong field name (`file` vs `image`) | `src/services/hook/shared/useFileUploader.tsx` | 🟢 Latent | Remove or fix field name |
| 5 | Pre-existing TypeScript build errors (unrelated to API sync) | multiple component files | 🟢 Cleanup | Fix separately |

---

## 1. Notification WebSocket push destinations unverified

**File:** `src/services/hook/notification/useNotificationSocket.tsx` (lines 58-63)

The hook subscribes to:

```
/user/${user.id}/private/notifications
/user/${user.id}/private/notifications/event
```

Neither of these destinations appears in the SpringWolf AsyncAPI channel list. The
backend only documents `/private/notifications/seen/{notificationId}` as a *send*
channel. SpringWolf frequently does **not** document `@SendToUser` push destinations,
so this may be correct — but it cannot be confirmed from the docs alone.

**Risk:** If the backend renamed/removed these push destinations, real-time
notifications silently stop. The REST polling path (`fetchNotifications`) still
works as a fallback, so this is a graceful-degradation risk, not a hard break.

**Action:** Verify against the backend WebSocket controller that the server actually
publishes to `/user/{userId}/private/notifications` (and `/.../event`).

---

## 2. Presence feature is stubbed, not functional

**Files:**
- `src/services/hook/chat/useUserStatusSocket.tsx` (`onSubscribe`, lines 60-69)
- `src/services/hook/chat/chatHandler.tsx` (`handleOnlineUser`, lines 12-26)

The presence wiring already exists (subscribe to `/user/{id}/public`, send
`/app/user/setOnlineStatus`, `/app/user/onlineUsers`), and the `UserRepresentation`
schema is present. However:

- `useUserStatusSocket.onSubscribe` only `console.log`s the `UserRepresentation`
  and contains a `TODO: Dispatch to presence store` comment.
- `chatHandler.handleOnlineUser` only logs `CONNECT`/`DISCONNECT` events and also
  contains a `TODO: Update presence store` comment.

**Risk:** Online/offline badges and the online-users list will not actually update,
even though the socket traffic is flowing.

**Action:** Implement a presence store (e.g. `useChatStore` or a dedicated
`usePresenceStore`) and dispatch the parsed `UserRepresentation` events into it.

---

## 3. Hardcoded backend URL (`http://localhost:8080`)

**Files:**
- `src/constants/apiPath.ts` (line 5): `const BACKEND_URL = \`http://localhost:8080\`;`
- `src/utils/stomptUtils.ts` (line 25): default `'http://localhost:8080/ws'`
- `src/services/socket/useSocket.ts` (line 63): default `'http://localhost:8080/ws'`

The env vars `VITE_BACKEND_HOST` / `VITE_BACKEND_PORT` are read at the top of
`apiPath.ts` but the lines that use them are **commented out**, so the URL is
hardcoded.



---

## 4. Dead file-uploader uses wrong field name

**File:** `src/services/hook/shared/useFileUploader.tsx` (line 54)

```ts
formData.append("file", file);
```

The backend photo-upload endpoints (`POST /api/v1/photos`,
`POST /api/v1/photos/profile`) require the field name **`image`** (confirmed from
OpenAPI). The two active upload flows already use the correct names:
- `ProfilePhotoModifier.tsx` → `formData.append('image', ...)`
- `useCreatePostForm.ts` → `formData.append('photoData', ...)`

The generic `useFileUploader` / `FileUploader` component is **never consumed**
(no `<FileUploader` usage in the codebase), so it is currently harmless — but it is
a landmine if reused.

**Action:** Either delete the unused `FileUploader`/`useFileUploader`, or change the
field name to `image`.

---

## 5. Pre-existing TypeScript build errors (unrelated to API sync)

Running `npx tsc -b` surfaces multiple errors that are **not** caused by the backend
changes and are out of scope for this audit, e.g.:

- `src/api/requests/fetchApiUtils.ts` — `body` type mismatch against `fetch` `RequestInit`
- `src/components/chat/form/BatchSendForm.tsx` — infinite-query result type mismatch
- `src/components/chat/message/ChatPanel.tsx`, `MessageBox.tsx`, `sidebar/ChatCard.tsx`, `sidebar/ChatQuery.tsx` — `ResId`/`RefObject` type errors
- `src/components/feed/form/EditCommentForm.tsx` — `Cannot find module '@/components/shared/buttons/DarkButton'`
- `src/components/feed/form/PollForm.tsx`, `CreateCommentForm.tsx`, `CommentForm.tsx` — prop/ref type mismatches

**Action:** Track and fix separately; they do not affect the API-compatibility of the
frontend.

---

## Verification notes

- The breaking typo fix (`blockedUserids` → `blockedUserIds`) was applied and
  validated: `test/utils/typeUtils.test.ts` passes (6/6) and no new type errors were
  introduced.
- All REST endpoint paths and the other REST/WebSocket schemas and destinations
  already match the updated backend. See `02-unimplemented-backend-endpoints.md`
  for the gaps that are *missing* rather than *broken*.

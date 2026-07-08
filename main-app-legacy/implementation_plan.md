# Implementation Plan: API Alignment for main-app-legacy

Based on `api_comparison_detailed.md` findings.

---

## Phase 1 — Configuration & Foundation

**Goal:** Fix the base URL configuration and set up the new Socket.IO dependency.

| Step | Files | Changes |
|---|---|---|
| 1.1 | `package.json` | Replace `sockjs-client` + `stompjs` with `socket.io-client` |
| 1.2 | `src/constants/apiPath.ts` | Uncomment the dynamic `BACKEND_URL` construction so env vars are actually used; remove the 6 dead constants (`CHAT_PATH_BY_OWNER`, `COMMENT_LIKE`, `COMMENT_LIKE_TOGGLE`, `POST_LIKE`, `POST_LIKE_TOGGLE`, `FOLLOW_PATH`) |
| 1.3 | `docker/Dockerfile` | Ensure `VITE_BACKEND_HOST` / `VITE_BACKEND_PORT` are set to real defaults (e.g., `backend-service`, `8080`) instead of `undefined` |

**Risk:** Low.

---

## Phase 2 — REST Endpoint Path Corrections

**Goal:** Align all REST request files with the backend OpenAPI spec.

### Sub-phase 2a — Auth

| Step | File | Change |
|---|---|---|
| 2a.1 | `apiPath.ts` | `LOGIN_URL`: `/authenticate` → `/login` |
| 2a.2 | `apiPath.ts` | `LOGOUT_URL`: `/signout` → `/logout` |
| 2a.3 | `apiPath.ts` | `REFRESH_TOKEN`: `/refresh-token` → `/refresh` |

### Sub-phase 2b — Users

| Step | File | Change |
|---|---|---|
| 2b.1 | `userRequests.ts` | `fetchUser`: `USER_PROFILE_URL` → `USER_PATH + "/me"` |
| 2b.2 | `userRequests.ts` | `fetchToggleFollow`: `/follow/{id}/toggle-follow` → split into `POST /users/{id}/follow` and `DELETE /users/{id}/follow` (two separate functions) |
| 2b.3 | `userRequests.ts` | `fetchFollowings`: `followings` → `following` (fix typo) |
| 2b.4 | `userRequests.ts` | `fetchSaveSettings`: `USER_PROFILE_URL + "/settings"` → `USER_PATH + "/me/settings"`; method `PATCH` → `PUT` |
| 2b.5 | `userRequests.ts` | `fetchRemoveFollower`: fix missing `/` → `USER_PATH + "/" + userId + "/followers/" + ...`; method `POST` → `DELETE` |
| 2b.6 | `userRequests.ts` | `fetchBlockUserById`: update to `USER_PATH + "/me/block/" + userId` |

### Sub-phase 2c — Posts

| Step | File | Change |
|---|---|---|
| 2c.1 | `postRequests.ts` | `fetchRepliedPostsByUserId`: `/user/{id}/commented` → `/commented/{id}` |
| 2c.2 | `postRequests.ts` | `fetchEditPost`: `PUT` → `PATCH` |
| 2c.3 | `postRequests.ts` | `fetchReaction`: `/reactions/toggle-reaction` → `/reactions` |
| 2c.4 | `postRequests.ts` | `fetchSavePost`: `PATCH /posts/saved/{id}` → split into `POST /posts/{id}/save` / `DELETE /posts/{id}/save`; update all callers |

### Sub-phase 2d — Chats

| Step | File | Change |
|---|---|---|
| 2d.1 | `chatRequests.ts` | `fetchChatByUserId`: delete `/members/{id}`; replace with `GET /chats` (list all) + client-side filter, or add query param |
| 2d.2 | `chatRequests.ts` | `fetchAddMemberWithId`: `PATCH /chats/{id}/members/add/{userId}` → `POST /chats/{id}/participants` |
| 2d.3 | `chatRequests.ts` | `fetchPopMemberWithId`: `PATCH /chats/{id}/members/remove/{userId}` → `DELETE /chats/{id}/participants/{userId}` |

### Sub-phase 2e — Notifications

| Step | File | Change |
|---|---|---|
| 2e.1 | `notificationRequests.ts` | `fetchNotificationsByType`: fix typo `tpye` → `type`; verify backend supports path-based type filtering (if not, switch to query param) |
| 2e.2 | `notificationRequests.ts` | `fetchCountOfPendingNotifications`: `/count-pending` → `/unread/count` |
| 2e.3 | `notificationRequests.ts` | `fetchSeenNotification`: `POST /notifications/seen/{contentId}` → `PUT /notifications/{notificationId}/read`; update signature to take `notificationId` |

### Sub-phase 2f — Update caller hooks

All REST request changes may require updates to the React Query hooks in `src/api/queries/` if the response shape changed.

| Step | Files to audit |
|---|---|
| 2f.1 | `userQueries.ts` — check follow toggle, settings response |
| 2f.2 | `usePostQueries.tsx` — check reaction, save post response |
| 2f.3 | `chatQueries.tsx` — check chat by user, member add/remove |
| 2f.4 | `notificationQueries.ts` — check seen notification |

**Risk:** Medium. Each path change is mechanical, but callers may rely on response shapes.

---

## Phase 3 — WebSocket Rewrite

**Goal:** Replace STOMP/SockJS with Socket.IO client.

### Sub-phase 3a — Core Socket.IO client

| Step | Files | Action |
|---|---|---|
| 3a.1 | `src/__mocks__/sockjs-client.ts` | Delete or replace with socket.io-client mock |
| 3a.2 | `src/__mocks__/stompjs.ts` | Delete or replace with socket.io-client mock |
| 3a.3 | `src/utils/stomptUtils.ts` | **Rewrite as `socketUtils.ts`** — export factory for creating/connecting a Socket.IO client with JWT auth during handshake |
| 3a.4 | `src/services/socket/useStompClient_V2.tsx` | **Rewrite as `useSocketIOClient.tsx`** — React hook that initializes the Socket.IO client, manages connection lifecycle, exposes `on()`, `emit()`, `connected` |

### Sub-phase 3b — Chat socket layer

| Step | Files | Action |
|---|---|---|
| 3b.1 | `src/services/socket/useChatSocket.tsx` | Rewrite to use `socket.on('new_message', cb)`, `socket.on('message_in_chat', cb)`, `socket.on('chat_event', cb)`, `socket.emit('send_message', data)`, `socket.emit('delete_message', data)`, `socket.emit('seen_message', data)` |
| 3b.2 | Update event type enum / schemas | Replace `SocketEventType` with backend's event types (`JOIN_CHAT`, `LEAVE_CHAT`, `DELETE_MESSAGE`, `SEEN_MESSAGE`, `CHAT_CREATED`) |

### Sub-phase 3c — Notification socket layer

| Step | Files | Action |
|---|---|---|
| 3c.1 | `src/services/hook/notification/useNotificationSocket.tsx` | Rewrite to use `socket.on('notification', cb)`, `socket.on('unread_count', cb)` |
| 3c.2 | `src/services/socket/useSocket.ts` | Remove or refactor (uses same STOMP pattern; may no longer be needed if `useSocketIOClient` replaces it) |

### Sub-phase 3d — Zustand store updates

| Step | File | Action |
|---|---|---|
| 3d.1 | `src/services/store/zustand.ts` | Update `stompStore` → `socketStore` shape to reflect Socket.IO client context (`on`, `emit`, `connected`, etc.) |
| 3d.2 | `src/types/stompStoreTypes.ts` | Rename/update type definitions |

**Risk:** High. This is a ground-up rewrite of the real-time layer.

---

## Phase 4 — Schema & Type Alignment

**Goal:** Ensure all TypeScript types match backend response payloads.

| Step | Files | Action |
|---|---|---|
| 4.1 | `src/api/schemas/inferred/` | Review auth, user, post, chat, notification schemas against OpenAPI response schemas |
| 4.2 | `src/api/schemas/zod/` | Update Zod validators to match new response shapes |
| 4.3 | `src/api/schemas/inferred/websocket.ts` | Replace STOMP message types with Socket.IO event payload types |

**Risk:** Medium. Schema drift may cause runtime validation errors downstream.

---

## Phase 5 — Test Updates

| Step | Files | Action |
|---|---|---|
| 5.1 | `test/service/hook/useStompClient.test.ts` | Rewrite for `useSocketIOClient` |
| 5.2 | `test/service/hook/useSocket.test.ts` | Rewrite or remove |
| 5.3 | `test/utils/stomptUtils.test.ts` | Rewrite for `socketUtils` |
| 5.4 | `jest.setup.js` | Update mocks for socket.io-client |

---

## Phase 6 — Cleanup

| Step | Action |
|---|---|
| 6.1 | Uninstall `sockjs-client`, `stompjs`, `@types/sockjs-client`, `@types/stompjs` |
| 6.2 | Remove any remaining STOMP-related types, utilities, and mocks |
| 6.3 | Verify `npm run build` and `npm run test` pass |

---

## Effort estimate

| Phase | Files touched | Estimated effort |
|---|---|---|
| P1 — Config | 3 | 15 min |
| P2 — REST paths | ~10 request + query files | 2–3 hours |
| P3 — WebSocket | ~6 core files + hooks | 4–6 hours |
| P4 — Schemas | ~5 files | 1 hour |
| P5 — Tests | ~4 files | 1–2 hours |
| P6 — Cleanup | 2–3 files | 30 min |
| **Total** | **~25 files** | **~9–13 hours** |

# WebSocket Refactoring Plan

> **Date:** 2026-07-12
> **Goal:** Sync the frontend real-time (WebSocket/STOMP) layer with the updated backend WebSocket API
> **Source:** `http://localhost:8080/springwolf/docs` (SpringWolf / AsyncAPI 3.1.0)
> **Broker / Protocol:** STOMP over SockJS. Connect URL: `http://localhost:8080/ws` (`/ws`)

---

## Backend WebSocket API Summary (from SpringWolf)

### Connection
- Transport: SockJS + STOMP. Client connects to `/ws`. Auth via `Authorization: Bearer <token>` connect header.
- Spring destination prefixes (implicit): sends use the `/app` application prefix; personal (user-scoped) replies/broadcasts use the `/user/{userId}` prefix. These are added by the broker, **not** in the SpringWolf logical channel addresses.

### Channels (STOMP destinations)

| Logical Channel | Direction | Payload | Notes |
|---|---|---|---|
| `/error` | subscribe | `String` | Broker ERROR frames / application errors |
| `/private/chat` | send | `MessageRequest` | reply `MessageResponse` on `/public/chat` |
| `/private/chat/delete/{messageId}` | send | `UUID` | delete a message |
| `/private/chat/event` | subscribe | `ChatEvent` | chat lifecycle events (seen/delete/join/leave/exception) |
| `/private/chat/join` | send | `ChatEvent` | join a chat |
| `/private/chat/leave` | send | `ChatEvent` | leave a chat |
| `/private/chat/seen/{messageId}` | send | `UUID` | reply `ChatEvent` on `/private/chat/event` |
| `/private/notifications/seen/{notificationId}` | send | `UUID` | mark notification seen |
| `/public/chat` | subscribe/send | `MessageRequest` / `MessageResponse` / `ChatEvent` | broadcast channel |
| `/user/onlineUsers` | send | `PayloadNotUsed` (`{}`) | request current online-users list |
| `/user/public` | subscribe | `UserRepresentation` | online-status broadcasts to the user |
| `/user/setOnlineStatus` | send | `UserRepresentation` | set own status; reply `UserRepresentation` on `/user/public` |

### Message Payload Schemas

- **MessageRequest** (`required`): `chatId` (uuid), `recipientId` (uuid), `senderId` (uuid), `text` (string 1–1000)
- **MessageResponse**: `chatId`, `createDate`, `id`, `isSeen` (bool), `photo` (PhotoResponse?), `recipientId`, `senderId`, `senderName` (string), `text`, `updateDate`, `version`
- **ChatEvent** (`required: type`): `actorId` (uuid), `chatId` (uuid), `eventBody` (object), `message` (string), `messageId` (uuid), `recipientId` (uuid), `type` (`CONNECT | DISCONNECT | DELETE_MESSAGE | SEEN_MESSAGE | SEEN_NOTIFICATION | JOINED_CHAT | LEFT_CHAT | EXCEPTION`)
- **UserRepresentation** (`required: email`): `email` (email), `firstname`, `lastname`, `statusType` (`ONLINE | OFFLINE`), `username`
- **UUID**: string(uuid). **String**: string. **PayloadNotUsed**: `{}`.

---

## Frontend Current State (verified consistent — DO NOT change)

The following already match the backend and must be preserved:

- **Schemas:** `MessageRequestSchema` (`chatId, senderId, recipientId, text`) ✅, `MessageResponseSchema` (incl. `senderName`, `isSeen`, `photo`) ✅, `ChatEventSchema` (extends `BaseEventSchema` with `message`, `eventBody`, `type`, `+ chatId, actorId?, messageId?, recipientId?`) ✅, `SocketEventType` enum (superset of backend values — extra `ERROR`/`RECONNECT` are harmless) ✅.
- **Send destinations** (use `/app` prefix): `/app/private/chat` ✅, `/app/private/chat/delete/${id}` ✅, `/app/private/chat/seen/${id}` ✅, `/app/private/notifications/seen/${id}` ✅.
- **Subscribe destinations** (use `/user/{id}` prefix): `/user/${id}/private/chat/event` ✅, `/user/${id}/private/chat` ✅, `/user/${id}/private/notifications` ✅, `/user/${id}/private/notifications/event` ✅.
- `StompMessage`/`BaseEventSchema` already carry `message` and `eventBody`.

---

## 🔴 CRITICAL (Functional Gaps)

### 1. Online / Presence endpoints are completely unwired
- Backend added presence via `UserRepresentation`:
  - `SEND /user/setOnlineStatus` (payload `UserRepresentation`) on connect/disconnect.
  - `SEND /user/onlineUsers` (`{}`) to fetch the current online-users list.
  - `SUBSCRIBE /user/public` (`UserRepresentation`) to receive status broadcasts.
- Frontend currently implements **none** of these. `handleOnlineUser(event)` in `src/services/hook/chat/chatHandler.tsx` is a `// TODO: implement online badge` stub.
- **Impact:** Online/offline badges and the online-users list will not work.

### 2. `UserRepresentation` type/schema missing
- No `UserRepresentation` type or Zod schema exists on the frontend. Must be added under `src/api/schemas/`.

### 3. `/error` channel never subscribed
- Frontend never subscribes to broker error frames. `useStompClient`'s `onError` only handles the *connection* error callback, not `ERROR` frames delivered on the `/error` (or `/user/{id}/error`) destination.
- **Impact:** Runtime messaging errors from the server are silently lost.

---

## 🟡 MODERATE (Endpoint / Wiring Gaps)

### 4. Chat `join` / `leave` never sent
- Backend exposes `SEND /private/chat/join` and `SEND /private/chat/leave` (payload `ChatEvent`). `SocketEventType` already has `JOINED_CHAT`/`LEFT_CHAT`, and `chatHandler.handleLeftChat` exists (TODO stub), but the frontend never publishes join/leave events.
- **Impact:** Server presence/roster is not updated on join/leave.

### 5. Verify `seen`/`delete` payload shape (path vs body)
- SpringWolf documents `UUID` as the **message payload** for `/private/chat/seen/{messageId}`, `/private/chat/delete/{messageId}`, `/private/notifications/seen/{notificationId}`.
- Frontend currently passes the id **only in the destination path** and sends **no body** (e.g. `sendMessage(\`/app/private/chat/seen/${messageId}\`)`).
- **Action:** Confirm with backend whether the id is taken from the `@DestinationVariable` path or expected as a `@Payload` UUID body. If the backend requires the body, wrap the UUID in `sendMessage(destination, messageId)` so `sendStompMessage` serializes it (`JSON.stringify(uuid)`).

### 6. `/public/chat` subscription (verify)
- Backend lists `/public/chat` as a subscriber channel for `MessageResponse`/`ChatEvent` broadcasts.
- Frontend relies solely on the personal `/user/{id}/private/chat` subscription. If the backend uses `@SendTo("/public/chat")` (broadcast) instead of `@SendToUser`, replies will not arrive on the personal destination.
- **Action:** Confirm delivery mode; if broadcast, add a `/public/chat` subscription in `useChatSocket`.


---

## 🟢 LOW (Cleanup / Typing)

### 7. `eventBody` typing
- Backend: `eventBody: object`. Frontend: `z.record(z.any())`. Works for parsing; consider tightening to `z.record(z.unknown())` or `z.object({}).passthrough()` for clarity.

### 8. `chatHandler` TODO stubs
- `handleOnlineUser`, `handleChatDelete`, `handleLeftChat` are empty stubs. At minimum implement `handleOnlineUser` (presence store update) when wiring Section 1.

---

## Implementation Phases

### Phase 1: Add `UserRepresentation` schema
1. Create `UserRepresentationSchema` in `src/api/schemas/zod/userZod.ts` (`email`, `firstname`, `lastname`, `statusType` enum `ONLINE|OFFLINE`, `username`).
2. Export `UserRepresentation` type in `src/api/schemas/inferred/user.ts`.
3. Add a `StatusType` native enum (if not present) for `ONLINE | OFFLINE`.

### Phase 2: Presence / Online-status socket
1. Create `src/services/hook/chat/useUserStatusSocket.tsx` (mirror `useNotificationSocket`) that:
   - on connect sends `SEND /user/setOnlineStatus` with the current user's `UserRepresentation` (`statusType: ONLINE`).
   - on disconnect sends `statusType: OFFLINE`.
   - `SEND /user/onlineUsers` (`{}`) once connected to fetch the list.
   - `SUBSCRIBE /user/${user.id}/public` and routes `UserRepresentation` messages to a presence store/handler.
2. Implement `handleOnlineUser(event)` in `chatHandler.tsx` to update an online-users store (e.g. zustand `useChatStore` or a new `usePresenceStore`).
3. Add a `setOnlineStatus`/`fetchOnlineUsers` method to the `clientMethods` returned by `useChatSocket` (sending to `/app/user/setOnlineStatus` and `/app/user/onlineUsers`).

### Phase 3: Error-channel subscription
1. In `useChatSocket` (and/or `useNotificationSocket`), `SUBSCRIBE /user/${user.id}/error` and log/handle `String` error frames via a small handler (toast/log).

### Phase 4: Join / Leave send methods
1. Add `joinChat(chatId)` and `leaveChat(chatId)` to `useChatSocket` client methods, sending a `ChatEvent` (`type: JOINED_CHAT | LEFT_CHAT`, with `chatId`, `actorId`) to `/app/private/chat/join` and `/app/private/chat/leave`.
2. Implement `handleLeftChat` (and `handleChatDelete`) stubs in `chatHandler.tsx` as needed.

### Phase 5: Wire into `App.tsx`
1. Call the new presence hook (e.g. `useUserStatusSocket()`) alongside `useChatSocket()` / `useNotificationSocket()` in `src/App.tsx`.
2. Resolve Phase 2 §5 / §6 verification items (path vs body; `/public/chat` subscription) and adjust `useChatSocket`/send calls accordingly.

---

## Files Likely Touched
- `src/api/schemas/zod/userZod.ts` (new `UserRepresentationSchema`)
- `src/api/schemas/inferred/user.ts` (new `UserRepresentation` type)
- `src/api/schemas/native/user.ts` (new `StatusType` enum, if needed)
- `src/services/hook/chat/chatHandler.tsx` (implement `handleOnlineUser`; join/leave stubs)
- `src/services/socket/useChatSocket.tsx` (add status/join/leave methods, error sub, `/public/chat` verify)
- `src/services/hook/notification/useNotificationSocket.tsx` (error sub pattern reference)
- `src/services/hook/chat/useUserStatusSocket.tsx` (NEW presence hook)
- `src/services/store/zustand.ts` (presence store, if needed)
- `src/App.tsx` (wire new hook)
- `src/utils/stomptUtils.ts` (no change required; `sendStompMessage` already `JSON.stringify`s body)


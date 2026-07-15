# Group 2 — Backend Endpoints / Features Not Yet Implemented On Frontend

> **Source of truth:** Backend docs
> - REST: `http://localhost:8080/v3/api-docs` (OpenAPI 3.1.0)
> - WebSocket: `http://localhost:8080/springwolf/docs` (AsyncAPI 3.1.0)
>
> **Scope:** Backend endpoints, channels, and features that exist in the updated
> backend but have **no corresponding frontend request function, component, or
> subscription**. These are gaps (missing implementations), not breaking bugs —
> the frontend continues to work using the subset it already consumes.
>
> **Date of audit:** 2026-07-15

---

## A. REST endpoints present in backend, absent on frontend

### Users
| Backend endpoint | Notes |
|---|---|
| `GET /api/v1/users/me` | Frontend still uses `GET /users/profile` |
| `PATCH /api/v1/users/me` | Self-update variant; frontend uses `PATCH /users/profile/settings` |
| `PATCH /api/v1/users` (`patchUser`, `UserRequest` body) | General user update not wired |
| `GET /api/v1/users/online` | REST online-users list (presence) |
| `GET /api/v1/users/profile/blocked` | List blocked users |
| `GET /api/v1/users/query` | Multi-field search (firstname/lastname); frontend only uses `/users/search` (username) |
| `DELETE /api/v1/users/profile/block/{userId}` | **Unblock** — frontend only implements block (POST) |
| `POST /api/v1/users/{userId}/follow` | Frontend uses `toggle-follow` instead |
| `DELETE /api/v1/users/{userId}/follow` | (same) |
| `DELETE /api/v1/users/{userId}/followers/{followerId}` | Frontend uses `followers/remove/{userId}` variant |

### Messages
| Backend endpoint | Notes |
|---|---|
| `GET /api/v1/messages/unread` | Unread message count not fetched via REST |
| `PUT /api/v1/messages/{messageId}/read` | REST mark-read; frontend currently relies on WebSocket `seen` send only |

### Notifications
| Backend endpoint | Notes |
|---|---|
| `PUT /api/v1/notifications/{notificationId}/read` | REST mark-read variant (frontend uses `POST /notifications/seen/{contentId}`) |

### Reactions
| Backend endpoint | Notes |
|---|---|
| `POST /api/v1/reactions` (`addReaction`) | Frontend only uses `POST /reactions/toggle-reaction` |
| `DELETE /api/v1/reactions/{reactionId}` | Direct remove not wired |

### Photos
| Backend endpoint | Notes |
|---|---|
| `POST /api/v1/photos` | Generic photo upload (frontend only uses `/photos/profile`) |
| `GET /api/v1/photos/{name}` | Fetch photo by name |
| `GET /api/v1/photos/post/{postId}` | Fetch photos attached to a post |
| `DELETE /api/v1/photos/{photoId}` | Delete photo by id |

### Admin (likely intentionally out of scope for a client)
| Backend endpoint | Notes |
|---|---|
| `GET /api/v1/admin`, `GET /api/v1/admin/users` | Admin dashboards |
| `POST /api/v1/admin/{userId}` | Delete user (admin) |
| `DELETE /api/v1/admin/users/{userId}` | Delete user (admin) |
| `PUT /api/v1/admin/users/{userId}/disable` | Disable user (admin) |

### Infrastructure (N/A for a browser client)
`/health`, `/hello`, `/hello/get-remote-host`, `/springwolf/docs`,
`/springwolf/docs/{group}`, `/springwolf/ui-config`

---

## B. WebSocket channels exposed by backend, unused on frontend

| Backend channel (logical) | Payload | Frontend status |
|---|---|---|
| `/private/chat/typing` | `TypingStatus` (send) | **Not implemented** — typing indicators absent |
| `/system/event` | `SystemEvent` (subscribe) | **Not handled** — system/broadcast events ignored |
| `/public/chat` | `MessageResponse`/`ChatEvent` (broadcast) | Frontend relies solely on the personal `/user/{id}/private/chat` reply channel. Works **only if** the backend uses `@SendToUser`; if it broadcasts via `@SendTo("/public/chat")`, replies will be missed |

---

## C. Partially-implemented WebSocket features

| Feature | Status |
|---|---|
| Presence / online-status | Subscriptions + send exist, but handlers are `TODO` stubs and never update a store (see Group 1, issue #2) |
| Error frames | `/user/{id}/error` is subscribed and routed to `handleChatException` ✅ |
| Chat join/leave | `JOINED_CHAT`/`LEFT_CHAT` events are sent and handled, but `handleLeftChat` only removes from cache (presence store not updated) |
| `/error` channel | Already subscribed (flagged missing in older plans, now fixed) ✅ |

---

## Priority suggestion (for implementation planning)

1. **Typing indicators** (`/private/chat/typing`) — high UX value, low effort.
2. **`/system/event` handler** — needed if the backend pushes system broadcasts.
3. **Presence wiring** (finish Group 1 #2) — online/offline badges.
4. **Missing REST read/unread endpoints** (`messages/unread`, `messages/{id}/read`,
   `notifications/{id}/read`) — improves consistency with REST fallback.
5. **User management gaps** (`/users/me`, `/users/online`, `/users/profile/blocked`,
   unblock, `/users/query`) — depends on product scope.
6. **Photo endpoints** (`/photos`, `/photos/{name}`, `/photos/post/{postId}`,
   `/photos/{photoId}`) — needed for full photo handling.

> Admin and infrastructure endpoints are excluded from the above as they are not
> expected to be consumed by this frontend client.

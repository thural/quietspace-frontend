# API Refactoring Plan

> **Date:** 2026-07-12
> **Goal:** Update frontend to match backend OpenAPI specification changes
> **Source:** `http://localhost:8080/v3/api-docs`

---

## 🔴 CRITICAL (Breaking Changes)

### 1. Pagination Response Model Changed (`PagedModel` → flattened `page` object)
- **Backend:** Returns `{ content: [...], page: { number, size, totalElements, totalPages } }` (Spring `PagedModel`)
- **Frontend expects:** `{ content: [...], pageable: { pageNumber, pageSize, ... }, totalPages, totalElements, last, first, size, number, sort, numberOfElements, empty }` (Spring `Page` — old format)
- **Impact:** EVERY page schema, `getNextPageParam`, `getPreviousPageParam`, `dataTemplates`, and mock data utilities must be updated.

### 2. Post Request — `viewAccess` Removed
- Backend `PostRequest` no longer has `viewAccess` field
- Frontend `PostRequestSchema` includes `viewAccess: z.enum(['friends', 'anyone'])` which must be removed

### 3. Post Creation — Now `multipart/form-data`
- Backend POST `/api/v1/posts` now accepts `multipart/form-data` with `post` (JSON) + `photoData` (binary) fields
- Frontend currently sends JSON body directly — must change to FormData

### 4. Photo Upload — Field Changed to `image`
- Backend `POST /api/v1/photos/profile` now expects field named `image` (binary)
- Frontend sends FormData — verify the field name matches

### 5. Notification Response — New `username` Field
- Backend now returns `username` on NotificationResponse
- Frontend schema is missing this field

### 6. User Response — Now Includes `settings`
- Backend `UserResponse` includes `settings: ProfileSettingsResponse`
- Frontend `UserResponseSchema` does not have `settings` field

### 7. CommentResponse / PostResponse — `userReaction` Type Mismatch
- Backend: `userReaction` is `ReactionResponse` (has NO `contentType`)
- Frontend: uses `ReactionRequestSchema` (has `contentType`) — will cause Zod parse errors

### 8. ReactionResponse — No `contentType` Field
- Backend `ReactionResponse` lacks `contentType` property

### 9. FetchSavePost — Bug: Token Passed as Request Body
- `fetchSavePost(postId, token)` passes `token` as 3rd arg (requestBody) instead of 4th arg (token param)

---

## 🟡 MODERATE (Endpoint Changes)

### 10. Notification by Type — Typo in Path
- Frontend: `'/tpye/' + type` → should be `'/type/'`
- Also, `pageNumber` and `pageSize` are now **required** query params for this endpoint

### 11. fetchRemoveFollower — Missing Slash in Path
- Frontend: `USER_PATH + 'followers/remove/${userId}'` → missing `/` between path and `followers`

### 12. New Comment Endpoints (Not Implemented)
- `GET /api/v1/comments/{commentId}` — get comment by ID
- `GET /api/v1/comments/{commentId}/replies` — get comment replies
- `GET /api/v1/comments/user/{userId}` — get comments by user
- `PUT/PATCH /api/v1/comments/{commentId}` — update comment

### 13. New Notification Endpoints (Not Implemented)
- `POST /api/v1/notifications/process` — process notification
- `POST /api/v1/notifications/process-reaction` — process reaction notification

### 14. New User Endpoint (Not Implemented)
- `PATCH /api/v1/users` — update user (with `UserRequest` body)

### 15. New Reaction Endpoints (Not Implemented)
- `GET /api/v1/reactions/count` — count reactions
- `GET /api/v1/reactions/content` — get reactions by content
- `GET /api/v1/reactions/user` — get reactions by user

---

## 🟢 LOW (Cleanup / Dead Code)

### 16. Dead Constants — Remove Unused Paths
- `COMMENT_LIKE`, `COMMENT_LIKE_TOGGLE`, `POST_LIKE`, `POST_LIKE_TOGGLE`, `FOLLOW_PATH` — no corresponding backend endpoints

### 17. `CHAT_PATH_BY_OWNER` — Unused (backend doesn't have this endpoint either)

### 18. PostRequestSchema — `photoData` Field
- Should be removed (photo data is handled separately via multipart form)
- Also `viewAccess` must be removed

### 19. MessageRequestSchema — `photoData` Field
- Backend `MessageRequest` has no `photoData` — should be removed from schema

### 20. RepostResponseSchema — `text` Type Bug
- Frontend has `text: ResIdSchema` (should be `z.string()`)
- Backend PostResponse has `isRepost` and `parentId` as direct fields

### 21. PostResponseSchema — Missing `parentId`, `isRepost`, `repost` as self-ref
- Backend `PostResponse` has direct `parentId`, `isRepost` boolean fields
- The `repost` field is self-referencing `PostResponse`, not a separate `RepostResponseSchema`

### 22. ContentType Enum — Missing `USER` Value
- Backend `EntityType` includes `USER`; frontend `ContentType` enum only has `POST, COMMENT, MESSAGE`

---

## Implementation Phases

### Phase 1: Schema Updates (Dependency Foundation)
1. Update pagination format (`commonZod.ts`, `dataTemplates.ts`, `fetchUtils.ts`)
2. Fix `ReactionResponseSchema` — remove `contentType`
3. Update `PostRequestSchema` — remove `viewAccess` and `photoData`
4. Update `PostResponseSchema` — add `parentId`, `isRepost`, fix `repost` type, fix `userReaction`
5. Update `UserResponseSchema` — add `settings` field
6. Update `NotificationResponseSchema` — add `username` field
7. Update `MessageRequestSchema` — remove `photoData`
8. Update `ContentType` enum — add `USER`
9. Fix `RepostResponseSchema` — fix `text` type
10. Fix `CommentResponseSchema` — fix `userReaction` type

### Phase 2: Request Utility Fixes
1. Fix `buildPageParams` — verify parameter names
2. Fix `getNextPageParam` / `getPreviousPageParam` — update to use `page.number`
3. Fix `dataTemplates.ts` — update mock page objects
4. Fix `fetchSavePost` — pass token as 4th arg
5. Fix `fetchRemoveFollower` — add missing `/`
6. Fix `fetchNotificationsByType` — fix typo `tpye` → `type`
7. Fix `fetchCreatePost` — wrap in FormData
8. Fix `fetchUploadPhoto` — ensure field name matches

### Phase 3: Constants Cleanup
1. Remove `COMMENT_LIKE`, `COMMENT_LIKE_TOGGLE`, `POST_LIKE`, `POST_LIKE_TOGGLE`
2. Remove `FOLLOW_PATH`, `CHAT_PATH_BY_OWNER`

### Phase 4: New Endpoints (Optional)
1. Add new comment request functions
2. Add new notification request functions
3. Add new user request functions
4. Add new reaction request functions

- Frontend `ReactionResponseSchema` extends `ReactionRequestSchema` which includes `contentType`

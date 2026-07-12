# Phase 1 - Schema Updates (✅ Done)

- [x] 1. Plan saved to docs/plans/api-refactoring-plan.md
- [x] 1a. Update `commonZod.ts` — change PageSchema/PagePropsSchema for PagedModel format
- [x] 1b. Update `fetchUtils.ts` — change getNextPageParam/getPreviousPageParam
- [x] 1c. Update `dataTemplates.ts` — update mock page objects
- [x] 2. Fix `ReactionResponseSchema` — remove contentType
- [x] 3. Update `PostRequestSchema` — remove viewAccess and photoData
- [x] 4. Update `PostResponseSchema` — add parentId, isRepost, fix repost type, fix userReaction
- [x] 5. Update `UserResponseSchema` — add settings field
- [x] 6. Update `NotificationResponseSchema` — add username field
- [x] 7. Update `MessageRequestSchema` — remove photoData
- [x] 8. Update `ContentType` enum — add USER
- [x] 9. Fix `RepostResponseSchema` — fix text type
- [x] 10. Fix `CommentResponseSchema` — fix userReaction type

# Phase 2: Request Utility Fixes (✅ Done)

- [x] 1. Fix `fetchSavePost` — pass token as 4th arg
- [x] 2. Fix `fetchRemoveFollower` — add missing `/`
- [x] 3. Fix `fetchNotificationsByType` — fix typo `tpye` → `type`
- [x] 4. Fix `fetchCreatePost` — wrap in FormData
- [x] 5. Fix `fetchUploadPhoto` — ensure field name matches
- [x] 6. Update `useCreatePostForm` — remove viewAccess/photoData from PostRequest state
- [x] 7. Update `useEditCommentForm`/`useEditPostForm` — remove viewAccess
- [x] 8. Fix remaining pagination refs (totalElements -> page.totalElements)

# Phase 3: Constants Cleanup (✅ Done)

- [x] 1. Remove `COMMENT_LIKE`, `COMMENT_LIKE_TOGGLE`, `POST_LIKE`, `POST_LIKE_TOGGLE`
- [x] 2. Remove `FOLLOW_PATH`, `CHAT_PATH_BY_OWNER`

# Phase 4: New Endpoints (✅ Done)

- [x] 1. Added new comment endpoints (getById, replies, byUserId, update)
- [x] 2. Added new notification endpoints (process, process-reaction)
- [x] 3. Added new user endpoints (getPhoto, deletePhoto)
- [x] 4. Created reactionRequests.ts (getByContent, count, getByUser)
- [x] 5. Added message endpoint (getById)
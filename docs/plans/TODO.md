# Phase 1 - Step 1: Update Pagination Format (✅ Done)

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

# Phase 2: Request Utility Fixes

- [ ] 1. Fix `fetchSavePost` — pass token as 4th arg
- [ ] 2. Fix `fetchRemoveFollower` — add missing `/`
- [ ] 3. Fix `fetchNotificationsByType` — fix typo `tpye` → `type`
- [ ] 4. Fix `fetchCreatePost` — wrap in FormData
- [ ] 5. Fix `fetchUploadPhoto` — ensure field name matches

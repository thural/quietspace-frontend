# Phase 1 - Step 1: Update Pagination Format

- [x] 1. Plan saved to docs/plans/api-refactoring-plan.md
- [ ] 1a. Update `commonZod.ts` — change PageSchema/PagePropsSchema for PagedModel format
- [ ] 1b. Update `fetchUtils.ts` — change getNextPageParam/getPreviousPageParam
- [ ] 1c. Update `dataTemplates.ts` — update mock page objects
- [ ] 2. Fix `ReactionResponseSchema` — remove contentType
- [ ] 3. Update `PostRequestSchema` — remove viewAccess and photoData
- [ ] 4. Update `PostResponseSchema` — add parentId, isRepost, fix repost type, fix userReaction
- [ ] 5. Update `UserResponseSchema` — add settings field
- [ ] 6. Update `NotificationResponseSchema` — add username field
- [ ] 7. Update `MessageRequestSchema` — remove photoData
- [ ] 8. Update `ContentType` enum — add USER
- [ ] 9. Fix `RepostResponseSchema` — fix text type
- [ ] 10. Fix `CommentResponseSchema` — fix userReaction type

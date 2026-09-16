# Architectural Improvements Plan

Based on the review feedback, this plan addresses three critical issues identified in the codebase.

## Issue 1: Layer Boundary Leak - StompService → ChatRepository
**Status**: ✅ **VERIFIED - No Direct Call Exists**
- StompService does NOT directly call ChatRepository
- StompService emits events via EventBus
- ChatPanelPresenter listens to EventBus and calls ChatService → ChatRepository
- **Action**: Add architectural test to prevent future regressions

---

## Issue 2: Missing Rollback for 4xx Errors (CRITICAL)

### Problem
Current code treats ALL errors the same - enqueues to OfflineQueue for retry. But 4xx errors (400, 403, 404, 422) are client errors that won't succeed on retry. Optimistic updates remain in cache indefinitely.

### Affected Methods:
- `chatRepository.js`: `deleteMessageAsync`, `setMessageSeenAsync`, `sendMessage`
- `postRepository.js`: `createPost`, `deletePost`, `addReaction`, `createComment`
- `notificationRepository.js`: `setNotificationSeenAsync`, `clearAll`
- `reactionRepository.js`, `commentRepository.js` (if they have mutations)

### Required Changes:
1. **NetworkService**: Differentiate 4xx (client errors) vs 5xx/network errors
2. **Repositories**: Rollback optimistic updates on 4xx errors
3. **Only retry** on network errors (no response) or 5xx errors
4. **Dead-Letter Queue for 4xx Errors**: Non-retryable 4xx mutations are moved to a dead-letter queue for manual resolution instead of infinite retries

---

## Additional Enhancements (Based on Review Feedback)

### Dead-Letter Queue for Non-Retryable 4xx Errors
To prevent the OfflineQueue from stalling on non-retryable 4xx errors, a **Dead-Letter Queue (DLQ)** will be implemented:

- **4xx errors** (400, 403, 404, 422) are moved to a separate DLQ store in IndexedDB
- DLQ mutations are **not retried automatically** - they require manual resolution
- UI notification displayed to user for manual resolution (e.g., "Message failed to send: permission denied")
- DLQ can be inspected/cleared via developer tools or settings panel

### Cross-Repository Cache Invalidation via EventBus
To eliminate direct cross-repository cache key imports (e.g., `postCacheKeys` in `ReactionRepository`):

- **Event-based invalidation**: Domains emit cache invalidation events via `EventBus`
- Repositories subscribe to relevant invalidation events instead of importing foreign cache keys
- Example: `feed:post:deleted` event triggers `ReactionRepository` to invalidate related reaction caches

### Optimistic Rollback Snapshot Mechanism
To ensure reliable rollback on 4xx errors:

- **Pre-mutation snapshot**: Repositories capture cache state snapshot before optimistic update
- **Rollback on 4xx**: On 4xx error, repository restores cache from snapshot
- **Snapshot cleanup**: Snapshots cleared after successful server confirmation or permanent failure
- **Snapshot storage**: Lightweight in-memory map keyed by `mutationId`

### Cross-Repository Cache Invalidation via EventBus
Repositories subscribe to cross-domain invalidation events instead of importing cache keys:

```javascript
// ReactionRepository subscribes to feed events
EventBus.on(EVENT.feed.POST_DELETED, ({ postId }) => {
  this.#repo.invalidateReactionsForPost(postId);
});

// FeedRepository emits invalidation
EventBus.emit(EVENT.feed.POST_DELETED, { postId });
```

Current implementation handles tempId → real ID but needs hardening:
1. Validate server response contains `id`
2. Handle race condition (message deleted between send/response)
3. Verify optimistic message was actually replaced

---

## Implementation Plan

### Phase 1: Core Infrastructure (Week 1)
- [x] **P0** Update `src/modules/network/types.js` - Enhanced `ApiError` with `isClientError()`, `isServerError()`, `isNetworkError()`
- [x] **P0** Update `src/modules/network/client.js` - Throw `ApiError` with status
- [x] **P0** Add utility `src/utils/errorUtils.js` - `isRetryableError(error)` helper

### Phase 2: Repository Rollback Logic (Week 1-2)
- [x] `chatRepository.js` - `deleteMessageAsync`, `setMessageSeenAsync`, `sendMessage`
- [x] `postRepository.js` - `createPost`, `deletePost`, `addReaction`, `createComment`
- [x] `notificationRepository.js` - `setNotificationSeenAsync`, `clearAll`
- [x] `reactionRepository.js`, `commentRepository.js` (if they have mutations)

### Phase 3: tempId Reconciliation (Week 2)
- [x] Add validation in `sendMessage` for server response
- [x] Handle edge cases: message deleted, ID mismatch, duplicate

### Phase 4: Testing & Documentation (Week 2-3)
- [x] Unit tests for 4xx rollback behavior
- [x] Integration tests for offline/online transitions
- [x] Update architecture docs

---

## Implementation Priority

| Priority | Task | Effort | Risk |
|----------|------|--------|------|
| **P0** | ApiError with status classification | 2h | Low |
| **P0** | Rollback in chatRepository | 4h | Medium |
| **P0** | Rollback in postRepository | 4h | Medium |
| **P0** | Rollback in notificationRepository | 2h | Medium |
| **P1** | tempId reconciliation hardening | 2h | Low |
| **P1** | Integration tests | 4h | Medium |

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Rollback fails silently | Add try/catch around rollback, log errors |
| Race condition during rollback | Use `queryCache` transactions if available |
| Memory leak from snapshots | Clear snapshots after successful commit |
| Test flakiness | Mock network layer, use fake timers |

---

## Testing Strategy

```javascript
// Test case example
describe('deleteMessageAsync rollback on 4xx', () => {
  it('rolls back optimistic delete on 403', async () => {
    const mockError = new ApiError('Forbidden', 403);
    mockNetwork.delete.mockRejectedValue(mockError);
    
    const result = await chatRepository.deleteMessageAsync('chat1', 'msg1');
    
    expect(result.success).toBe(false);
    expect(result.error.status).toBe(403);
    // Verify cache was restored
    expect(getQueryData(['chats', 'chat1', 'messages'])).toContainEqual(
      expect.objectContaining({ id: 'msg1' })
    );
  });
});
```

---

## Success Criteria

| Phase | Verification |
|-------|--------------|
| Phase 1 | All tests pass, `ApiError.isClientError()` works |
| Phase 2 | 4xx errors trigger rollback, 5xx enqueued |
| Phase 3 | tempId → real ID reconciliation works |
| Phase 4 | All 112 test suites pass, 0 dependency violations |

---

## Success Criteria

| Phase | Verification |
|-------|--------------|
| Phase 1 | All tests pass, `ApiError.isClientError()` works |
| Phase 2 | 4xx errors trigger rollback, 5xx enqueued |
| Phase 3 | tempId → real ID reconciliation works |
| Phase 4 | All 112 test suites pass, 0 dependency violations |

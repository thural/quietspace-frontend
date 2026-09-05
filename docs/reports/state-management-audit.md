# State Management Audit Report

## Date: 2026-09-05
## Branch: mvp-refactoring
## Status: Phase 1 Complete

## Executive Summary

This audit analyzes the current state management patterns in the quietspace-frontend codebase to identify issues with state derivation, EventBus usage, and L1/L3b boundary violations. The findings inform the implementation of the Architecture Improvement Plan.

---

## 1. EventBus Usage Analysis

### Total Emit Calls: 61

### Payload Size Distribution

| Category | Count | Avg Payload Size | Notes |
|----------|-------|------------------|-------|
| Route Navigation | 18 | ~50 bytes | String paths only |
| Small Metadata | 35 | ~100 bytes | IDs, timestamps, form types |
| **Large Payloads** | **8** | **~500+ bytes** | **Problematic - see below** |

### Large Payload Emit Calls (Problematic)

These emit calls pass full domain objects through EventBus, violating the principle of transient signals only:

| File | Event | Payload | Size Est. |
|------|-------|---------|-----------|
| `usePostData.js:100` | `POST_CREATED` | `{ post: data, source: 'self' }` | ~500-1000 bytes |
| `usePostData.js:112` | `POST_CREATED` | `{ post: data, source: 'self' }` | ~500-1000 bytes |
| `usePostData.js:143` | `POST_UPDATED` | `{ postId, post: data }` | ~500-1000 bytes |
| `useCommentData.js:46` | `COMMENT_CREATED` | `{ comment: data, postId }` | ~300-500 bytes |
| `useCommentData.js:61` | `COMMENT_DELETED` | `{ commentId }` | ~50 bytes (OK) |
| `chatHandler.js:45` | `CHAT_MESSAGE_RECEIVED` | `{ message: messageBody, receivedAt }` | ~200-500 bytes |
| `notificationSocketService.js:22` | `NOTIFICATION_RECEIVED` | `{ notification: {...} }` | ~200-400 bytes |
| `useUserData.js:98` | `USER_FOLLOWED` | `{ userId, followedAt }` | ~50 bytes (OK) |

**Risk:** Passing large payloads through EventBus creates invisible dependencies and race conditions that bypass L1 store entirely.

---

## 2. Presenter -> L1 State Flow Analysis

### Current Pattern

Most Presenters follow this pattern:
```javascript
// Presenter.onInit()
const data = this.services.feed();  // Calls L2 service
this.setState({ data });           // Stores in L3b local state
```

### Issues Identified

| Issue | Severity | Presenters Affected | Example |
|-------|----------|---------------------|---------|
| **Local state copies domain data** | HIGH | 12+ | FeedContainer, PostCard, CommentPanel |
| **No L1 derivation rule** | HIGH | ALL | No mechanism to enforce derivation from L1 |
| **EventBus bypasses L1** | MEDIUM | 6+ | POST_CREATED, COMMENT_CREATED events |
| **Mixed state sources** | MEDIUM | 8+ | Some data from L1, some from local state |

### Presenters with Local State Copies

These Presenters store domain data in local state instead of deriving from L1:

| Presenter | Local State Keys | Should Derive From |
|-----------|------------------|-------------------|
| FeedContainerPresenter | `this.state.data` (posts) | L1 PostStore |
| PostCardPresenter | `this.state.postData` | L1 PostStore |
| CommentPanelPresenter | `this.state.comments` | L1 CommentStore |
| ChatPanelPresenter | `this.state.data` (chat) | L1 ChatStore |
| ChatContainerPresenter | `this.state.chats` | L1 ChatStore |
| NotificationContainerPresenter | `this.state.notifications` | L1 NotificationStore |

---

## 3. L1 Global State Analysis

### Current Zustand Stores

| Store | State Keys | Usage |
|-------|------------|-------|
| `useAuthStore` | `isAuthenticated, data, isLoading, isError` | Auth state |
| `useNotificationStore` | `clientMethods, isLoading, isError` | Notification state |
| `viewStore` | `data.overlay, data.createPost, ...` | View state |

### Issues

1. **No PostStore** - Post data is not centralized in L1
2. **No CommentStore** - Comment data is not centralized in L1
3. **No ChatStore** - Chat data is not centralized in L1
4. **EventBus emits bypass stores** - Events carry full data payloads

---

## 4. Recommendations

### Immediate Actions (Phase 2)

1. **Add state derivation rule to BasePresenter** - Require Presenters to derive state from L1
2. **Restrict EventBus payload sizes** - Add size limit enforcement
3. **Prototype with 2-3 Presenters** - FeedContainer, PostCard, CommentPanel

### Medium-term Actions (Phase 3-4)

1. **Create L1 stores for Post, Comment, Chat** - Centralize domain data
2. **Update Presenters to derive from L1** - Remove local state copies
3. **Add error boundaries** - Catch and recover from state derivation failures

### Long-term Actions (Phase 5-6)

1. **Implement OfflineQueue conflict resolution** - Deterministic merging
2. **Full integration testing** - Verify all improvements

---

## 5. Files to Modify

### Phase 2 (Unidirectional Flow)

| File | Change |
|------|--------|
| `src/core/BasePresenter.js` | Add state derivation rule |
| `src/core/EventBus.js` | Add payload size limit |
| `src/components/feed/feed-container/FeedContainerPresenter.js` | Prototype unidirectional flow |
| `src/components/feed/post-card/PostCardPresenter.js` | Prototype unidirectional flow |
| `src/components/feed/comment-panel/CommentPanelPresenter.js` | Prototype unidirectional flow |

### Phase 3 (Validation Service)

| File | Change |
|------|--------|
| `src/services/validation/ValidationService.js` | New file - L2 Validation Service |
| `src/components/feed/create-post-form/CreatePostFormPresenter.js` | Extract validation |
| `src/components/auth/login-form/LoginFormPresenter.js` | Extract validation |
| `src/components/auth/signup-form/SignupFormPresenter.js` | Extract validation |

### Phase 4 (Error Boundaries)

| File | Change |
|------|--------|
| `src/components/shared/ErrorBoundary.js` | New file - Error boundary component |
| `src/App.js` | Add error boundary wrapping |
| `src/pages/feed/FeedPage.js` | Add error boundary |

### Phase 5 (Offline Queue)

| File | Change |
|------|--------|
| `src/services/socket/OfflineQueue.js` | Add conflict resolution |
| `src/services/socket/StompService.js` | Update enqueue logic |

---

## 6. Verification Commands

```bash
# Verify state derivation rule is enforced
grep -rn "this\.services\." src/components/ --include="*Presenter.js" | wc -l

# Verify EventBus payload limits
grep -rn "emit(EVENT\." src/ --include="*.js" | grep -v test | wc -l

# Verify Validation Service exists
ls src/services/validation/

# Verify error boundaries in L5
grep -rn "try.*catch" src/pages/ --include="*.js" | wc -l

# Verify OfflineQueue conflict resolution
grep -rn "conflict\|precedence\|idempotent" src/services/socket/ --include="*.js" | wc -l
```

---

## 7. Next Steps

1. ✅ Phase 1.1: Audit EventBus usage patterns - COMPLETE
2. ✅ Phase 1.2: Document Presenter -> L1 State flows - COMPLETE
3. ⏳ Phase 1.3: Create audit report - THIS FILE
4. 📋 Phase 2: Begin Unidirectional Flow Enforcement

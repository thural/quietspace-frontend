# Service Layer Refactoring Plan

## Overview
Refactor anti-patterns in `src/services/hook/`, `src/services/data/`, and `src/api/queries/` into proper Layer 2 Services following Pattern B (Repository + Service).

---

## Phase 1: Create Repository Layer (`src/services/repositories/`)

### Step 1.1: Create CommentRepository
- File: `src/services/repositories/commentRepository.js`
- Encapsulates cache keys and page mutations for comments
- Uses `@/modules/cache` (Tier 2) internally
- Exports singleton instance + class for DI

### Step 1.2: Create PostRepository
- File: `src/services/repositories/postRepository.js`
- Cache keys: feed, byId, byUser, saved, replied
- Page mutations for posts

### Step 1.3: Create ChatRepository
- File: `src/services/repositories/chatRepository.js`
- Cache keys: chats, byId, messages
- Page mutations for chats/messages

### Step 1.4: Create UserRepository
- File: `src/services/repositories/userRepository.js`
- Cache keys: byId, followers, followings, posts, repliedPosts, savedPosts

### Step 1.5: Create NotificationRepository
- File: `src/services/repositories/notificationRepository.js`
- Cache keys: list, unreadCount

### Step 1.6: Create ReactionRepository
- File: `src/services/repositories/reactionRepository.js`
- Cache keys (if any)

---

## Phase 2: Create Domain Services (Incremental per Domain)

### Domain A: Comments (First - Foundation)

#### Step 2.A.1: Create CommentService
- File: `src/services/comment/CommentService.js`
- Class-based, injects `CommentRepository`
- Normalized returns: `{success, data}` | `{success, error, code}`
- Implements `destroy()`, exports `createMockCommentService()`
- Methods: `getCommentsByPostId`, `postComment`, `deleteComment`, `getLatestComment`

#### Step 2.A.2: Update bootstrap.js for CommentService
- Register `CommentService` instance in `ServiceRegistry`
- Remove `getComments` from `useCommentData` registration

#### Step 2.A.3: Update CommentPanelFactory
- Pull `comments` service from `ServiceRegistry.getAll()`
- Pass service instance to Presenter via DI

#### Step 2.A.4: Update CommentPanelPresenter
- Handle normalized returns from `this.services.comments.getCommentsByPostId()`
- Remove direct imports of `useCommentData`

#### Step 2.A.5: Delete useCommentData & useCommentQueryCache
- Remove `src/services/data/useCommentData.js`
- Remove `src/api/queries/useCommentQueryCache.js`

#### Step 2.A.6: Run tests & commit

### Domain B: Posts

#### Step 2.B.1: Create PostService
- File: `src/services/feed/PostService.js`
- Injects `PostRepository`
- Move UI navigation (`RouterService.navigatePath`) to Presenters
- Normalized returns, `destroy()`, `createMockPostService()`

#### Step 2.B.2: Create FeedService (if separate)
- File: `src/services/feed/FeedService.js`
- Thin wrapper for feed loading

#### Step 2.B.3: Create ReactionService
- File: `src/services/feed/ReactionService.js`
- Class-based with mock

#### Step 2.B.4: Create PollService, RepostService
- Files: `src/services/feed/PollService.js`, `src/services/feed/RepostService.js`

#### Step 2.B.5: Handle Form Services (Option B - Thin L2 Form Orchestration)
- `createPostFormService` → `src/services/feed/CreatePostFormService.js`
- `editPostFormService` → `src/services/feed/EditPostFormService.js`
- `createCommentFormService` → `src/services/feed/CreateCommentFormService.js`
- `editCommentFormService` → `src/services/feed/EditCommentFormService.js`
- `createRepostFormService` → `src/services/feed/CreateRepostFormService.js`
- `replyFormService` → `src/services/feed/ReplyFormService.js`
- `commentFormService` → `src/services/feed/CommentFormService.js`
- Delegate validation to `ValidationService`, domain ops to domain Services

#### Step 2.B.6: Update bootstrap.js for Post/Feed/Reaction/Poll/Repost/Form Services
- Register all new service instances

#### Step 2.B.7: Update Factories & Presenters for Post/Feed
- Pull from `ServiceRegistry`, handle normalized returns

#### Step 2.B.8: Delete usePostData & usePostQueryCache
- Remove `src/services/data/usePostData.js`
- Remove `src/api/queries/usePostQueryCache.js`

#### Step 2.B.9: Run tests & commit

### Domain C: Chat

#### Step 2.C.1: Create ChatService
- File: `src/services/chat/ChatService.js`
- Injects `ChatRepository`
- Normalized returns

#### Step 2.C.2: Create ChatMessagingService
- File: `src/services/chat/ChatMessagingService.js`
- Injects `ChatRepository`
- Handles message sending/receiving

#### Step 2.C.3: Create ChatQueryService (domain logic only)
- File: `src/services/chat/ChatQueryService.js`
- **Remove `RouterService.navigatePath`** → return domain result
- Presenter handles navigation

#### Step 2.C.4: Migrate chatSocketService & userStatusSocketService into StompService
- Move STOMP subscriptions to `StompService`
- Delete `src/services/hook/chat/chatSocketService.js`
- Delete `src/services/hook/chat/userStatusSocketService.js`

#### Step 2.C.5: Update bootstrap.js for Chat Services
- Register new service instances

#### Step 2.C.6: Update Chat Factories & Presenters
- Pull from `ServiceRegistry`, handle normalized returns

#### Step 2.C.7: Delete useChatData & useChatQueryCache
- Remove `src/services/data/useChatData.js`
- Remove `src/api/queries/useChatQueryCache.js`

#### Step 2.C.8: Run tests & commit

### Domain D: Auth

#### Step 2.D.1: Create AuthService
- File: `src/services/auth/AuthService.js`
- Consolidate: `tokenRefreshService`, `jwtAuthService`, `authActionsService`, `signoutService`
- Form validation → `ValidationService`
- `init()` for token refresh on startup

#### Step 2.D.2: Handle Auth Form Services (Option B)
- `loginFormService` → `src/services/auth/LoginFormService.js`
- `signupFormService` → `src/services/auth/SignupFormService.js`
- `activationFormService` → `src/services/auth/ActivationFormService.js`
- Delegate validation to `ValidationService`

#### Step 2.D.3: Update bootstrap.js for Auth Services

#### Step 2.D.4: Update Auth Factories & Presenters

#### Step 2.D.5: Delete auth hook services
- Remove `src/services/hook/auth/*.js`

#### Step 2.D.6: Run tests & commit

### Domain E: User

#### Step 2.E.1: Create UserService
- File: `src/services/user/UserService.js`
- Injects `UserRepository`

#### Step 2.E.2: Create ProfileService
- File: `src/services/profile/ProfileService.js`

#### Step 2.E.3: Create SearchService
- File: `src/services/search/SearchService.js`
- Consolidate `searchService`, `postSearchService`, `userSearchService`
- `debounceService` → Tier 1 util (`@/modules/utils/`)

#### Step 2.E.4: Update bootstrap.js

#### Step 2.E.5: Update Factories & Presenters

#### Step 2.E.6: Delete useUserData & useUserQueryCache
- Remove `src/services/data/useUserData.js`
- Remove `src/api/queries/useUserQueryCache.js`

#### Step 2.E.7: Run tests & commit

### Domain F: Notification

#### Step 2.F.1: Create NotificationService
- File: `src/services/notification/NotificationService.js`
- Injects `NotificationRepository`
- Consolidate with `@/modules/notification` facade

#### Step 2.F.2: Update bootstrap.js

#### Step 2.F.3: Update Factories & Presenters

#### Step 2.F.4: Delete useNotificationData & useNotificationQueryCache
- Remove `src/services/data/useNotificationData.js`
- Remove `src/api/queries/useNotificationQueryCache.js`

#### Step 2.F.5: Run tests & commit

---

## Phase 3: Cleanup

### Step 3.1: Delete `src/api/queries/` directory
- All `use*QueryCache.js` files removed in domain steps

### Step 3.2: Delete `src/services/data/` directory
- All `use*Data.js` files removed in domain steps

### Step 3.3: Delete `src/services/hook/` directory
- All hook services migrated or deleted

### Step 3.4: Final verification
- Run full test suite (144 suites / 1233 tests)
- Run lint (`npx eslint .`)
- Verify no forbidden imports remain

---

## Testing Strategy Per Step

1. **Unit Tests for New Repository**: Test cache key generation, page mutations
2. **Unit Tests for New Service**: Test domain logic with mocked Repository + Tier 2 facades
3. **Integration Tests**: Verify DI pipeline (bootstrap → ServiceRegistry → Factory → Presenter)
4. **Presenter Tests**: Inject mock services via `createMock...Service()`
5. **Existing Tests**: Must continue to pass (no regression)

---

## Git Commit Strategy

Each step → `git add -A` → `git commit -m "refactor: <domain> - <description>"`
- Conventional commits
- One logical change per commit
- Tests passing before commit
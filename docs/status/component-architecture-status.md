# Component Architecture Status

> For the full MVP architecture documentation, see [`component-architecture.md`](../architecture/component-architecture.md).

## Component Status

### UI Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **FeedContainer** | `FeedContainer.js` | `FeedContainerPresenter.js` ✅ | `FeedContainerFactory.js` ✅ | Complete |
| **PostCard** | `PostCard.js` ✅ | `PostCardPresenter.js` ✅ | `PostCardFactory.js` ✅ | Complete |
| **CommentPanel** | `CommentPanel.js` | `CommentPanelPresenter.js` ✅ | `CommentPanelFactory.js` ✅ | Complete |
| **PostLoader** | `PostLoader.js` ✅ | `PostLoaderPresenter.js` ✅ | `PostLoaderFactory.js` ✅ | Complete |
| **PostMessageCard** | `PostMessageCard.js` ✅ | `PostMessageCardPresenter.js` ✅ | `PostMessageCardFactory.js` ✅ | Complete |
| **PostReplyCard** | `PostReplyCard.js` ✅ | `PostReplyCardPresenter.js` ✅ | `PostReplyCardFactory.js` ✅ | Complete |
| **FollowNotification** | `FollowNotification.js` ✅ | `FollowNotificationPresenter.js` ✅ | `FollowNotificationFactory.js` ✅ | Complete |
| **Comment** | `Comment.js` | `CommentPresenter.js` ✅ | `CommentFactory.js` ✅ | Complete |
| **CommentReply** | `CommentReply.js` | `CommentReplyPresenter.js` ✅ | `CommentReplyFactory.js` ✅ | Complete |
| **CommentForm** | `CommentForm.js` | `CommentFormPresenter.js` ✅ | `CommentFormFactory.js` ✅ | Complete |
| **CommentReplyForm** | `CommentReplyForm.js` | `CommentReplyFormPresenter.js` ✅ | `CommentReplyFormFactory.js` ✅ | Complete |
| **CreatePostForm** | `CreatePostForm.js` | `CreatePostFormPresenter.js` ✅ | `CreatePostFormFactory.js` ✅ | Complete |
| **EditPostForm** | `EditPostForm.js` | `EditPostFormPresenter.js` ✅ | `EditPostFormFactory.js` ✅ | Complete |
| **CreateCommentForm** | `CreateCommentForm.js` | `CreateCommentFormPresenter.js` ✅ | `CreateCommentFormFactory.js` ✅ | Complete |
| **EditCommentForm** | `EditCommentForm.js` | `EditCommentFormPresenter.js` ✅ | `EditCommentFormFactory.js` ✅ | Complete |
| **CreateRepostForm** | `CreateRepostForm.js` | `CreateRepostFormPresenter.js` ✅ | `CreateRepostFormFactory.js` ✅ | Complete |
| **PostMenu** | `PostMenu.js` | `PostMenuPresenter.js` ✅ | `PostMenuFactory.js` ✅ | Complete |
| **Poll** | `Poll.js` | `PollPresenter.js` ✅ | `PollFactory.js` ✅ | Complete |
| **RepostCard** | `RepostCard.js` | `RepostCardPresenter.js` ✅ | `RepostCardFactory.js` ✅ | Complete |

### Chat Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **ChatPanel** | `ChatPanel.js` ✅ | `ChatPanelPresenter.js` ✅ | `ChatPanelFactory.js` ✅ | Complete |
| **ChatContainer** | `ChatContainer.js` ✅ | `ChatContainerPresenter.js` ✅ | `ChatContainerFactory.js` ✅ | Complete |
| **MessageBox** | `MessageBox.js` | `MessageBoxPresenter.js` ✅ | `MessageBoxFactory.js` ✅ | Complete |
| **BatchSendForm** | `BatchSendForm.js` | `BatchSendFormPresenter.js` ✅ | `BatchSendFormFactory.js` ✅ | Complete |
| **ChatQuery** | `ChatQuery.js` | `ChatQueryPresenter.js` ✅ | `ChatQueryFactory.js` ✅ | Complete |
| **ChatCard** | `ChatCard.js` | `ChatCardPresenter.js` ✅ | `ChatCardFactory.js` ✅ | Complete |

### Notification Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **NotificationContainer** | `NotificationContainer.js` ✅ | `NotificationContainerPresenter.js` ✅ | `NotificationContainerFactory.js` ✅ | Complete |
| **NotificationList** | `NotificationList.js` | `NotificationListPresenter.js` ✅ | `NotificationListFactory.js` ✅ | Complete |
| **FollowNotification** (fragments) | `FollowNotification.js` ✅ | `FollowNotificationPresenter.js` ✅ | `FollowNotificationFactory.js` ✅ | Complete |

### Auth Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **ActivationForm** | `ActivationForm.js` | `ActivationFormPresenter.js` ✅ | `ActivationFormFactory.js` ✅ | Complete |
| **LoginForm** | `LoginForm.js` | `LoginFormPresenter.js` ✅ | `LoginFormFactory.js` ✅ | Complete |
| **SignupForm** | `SignupForm.js` | `SignupFormPresenter.js` ✅ | `SignupFormFactory.js` ✅ | Complete |

### Profile Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **ProfileContainer** | `ProfileContainer.js` | `ProfileContainerPresenter.js` ✅ | `ProfileContainerFactory.js` ✅ | Complete |
| **UserProfileContainer** | `UserProfileContainer.js` | `UserProfileContainerPresenter.js` ✅ | `UserProfileContainerFactory.js` ✅ | Complete |
| **UserPostList** | `UserPostList.js` | `UserPostListPresenter.js` ✅ | `UserPostListFactory.js` ✅ | Complete |

### Settings Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **SettingContainer** | `SettingContainer.js` | `SettingContainerPresenter.js` ✅ | `SettingContainerFactory.js` ✅ | Complete |
| **ProfilePhotoModifier** | `ProfilePhotoModifier.js` | `ProfilePhotoModifierPresenter.js` ✅ | `ProfilePhotoModifierFactory.js` ✅ | Complete |

### Search Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **SearchContainer** | `SearchContainer.js` | `SearchContainerPresenter.js` ✅ | `SearchContainerFactory.js` ✅ | Complete |

### Shared Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **FollowToggle** | `FollowToggle.js` | `FollowTogglePresenter.js` ✅ | `FollowToggleFactory.js` ✅ | Complete |
| **UserCard** | `UserCard.js` | `UserCardPresenter.js` ✅ | `UserCardFactory.js` ✅ | Complete |
| **UserAvatarPhoto** | `UserAvatarPhoto.js` | `UserAvatarPhotoFactory.js` ✅ | Complete |
| **UserQueryItem** | `UserQueryItem.js` | `UserQueryItemPresenter.js` ✅ | `UserQueryItemFactory.js` ✅ | Complete |
| **Overlay** | `Overlay.js` | `OverlayPresenter.js` ✅ | `OverlayFactory.js` ✅ | Complete |
| **OverlayWithStore** | `OverlayWithStore.js` | `OverlayWithStorePresenter.js` ✅ | `OverlayWithStoreFactory.js` ✅ | Complete |
| **NotificationBadge** | `NotificationBadge.js` | `NotificationBadgePresenter.js` ✅ | `NotificationBadgeFactory.js` ✅ | Complete |
| **ConnectionBanner** | `ConnectionBanner.js` | `ConnectionBannerPresenter.js` ✅ | `ConnectionBannerFactory.js` ✅ | Complete |

### Navbar Components

| Component | View | Presenter | Factory | Status |
|-----------|------|-----------|---------|--------|
| **Navbar** | `Navbar.js` | `NavbarPresenter.js` ✅ | `NavbarFactory.js` ✅ | Complete |
| **NavMenu** | `NavMenu.js` | `NavMenuPresenter.js` ✅ | `NavMenuFactory.js` ✅ | Complete |

## Known Component Deviations (Design Choices)

| Component | Deviation | Why | Priority |
|-----------|-----------|-----|----------|
| **FeedContainer.js** | View overrides `render()` without `super.render()` | Complex conditional rendering (error/loading/data states) doesn't fit template/mountChildren pattern | Low |
| **ChatPanel.js** | View overrides `render()` without `super.render()` | Same — state-dependent rendering | Low |
| **ChatContainer.js** | View overrides `render()` without `super.render()` | Same — state-dependent rendering | Low |
| **NotificationContainer.js** | View overrides `render()` without `super.render()` | Same — state-dependent rendering | Low |
| **Some Views** | `patchProps()` not implemented | Full `render()` re-cycles used instead of incremental DOM updates | Low |

## Compliance Summary (as of latest refactor)

| Metric | Before | After |
|--------|--------|-------|
| Presenters using DI (`this.services.*`) | 9 of 45 | **45 of 45** (100%) |
| Factories using `createViewPresenterFactory` | 20 of 45 | **45 of 45** (100%) |
| Views with service imports | 1 | **0** (0%) |
| Views with EventBus subscriptions | 0 | **0** (0%) |
| Test suites passing | 137/137 | **137/137** |
| Tests passing | 1098/1098 | **1098/1098** |

## Verification

```bash
# Verify all Presenters use this.services.* (not direct imports)
grep -rn "this\.services\." src/components/ --include="*Presenter.js" | wc -l

# Verify Views have no service imports
grep -rn "import.*[Ss]ervice" src/components/ --include="*.js" | grep -v Presenter | grep -v Factory | wc -l

# Verify factory pattern usage
grep -rn "createViewPresenterFactory" src/components/ --include="*.js" | wc -l

# Run full test suite
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage

# Verify component lifecycle patterns
grep -rn "onInit\|autoDispose\|destroy" src/components/ --include="*.js" | head -40
```

## Success Criteria

All UI components following the MVP pattern must satisfy:

- ✅ **No View contains business logic** (API calls, STOMP subscriptions, state management)
- ✅ **All Views are "dumb"** — only render HTML and delegate events
- ✅ **All Presenters are pure JS** — no DOM access
- ✅ **Services are injected via DI** — all Presenters use `this.services.*` (no direct imports)
- ✅ **Factory pattern used** — all Factories use `createViewPresenterFactory()` with services
- ✅ **All existing functionality preserved**
- ✅ **Unit tests for Presenters** written and passing
- ✅ **Lint passes** without errors
- ✅ **1098 tests pass** across 137 test suites

## Mapping to Refactoring Plan Phases

| Phase | Components Affected | Deliverable |
|-------|--------------------|-------------|
| **Phase 1** | L0 Foundations | BasePresenter, ViewPresenterFactory, ServiceRegistry |
| **Phase 2** | Feed: Container, PostCard, CommentPanel; Chat: Panel, Container | Presenters + Factories with DI |
| **Phase 3** | PostLoader, PostMessageCard, PostReplyCard, FollowNotification | Factories + Presenters wired + async fixes |
| **Phase 4** | All Presenters | ServiceRegistry integration + DI |
| **Phase 5** | App.js routes | Factory-based routing only |
| **Phase 6** | All components | Test coverage + lint + full suite green |

## Files by Layer

### L3a — View Files (`src/components/{domain}/{component-name}/{ComponentName}.js`)
- auth/activation-form/ActivationForm.js, auth/login-form/LoginForm.js, auth/signup-form/SignupForm.js
- chat/chat-container/ChatContainer.js, chat/chat-panel/ChatPanel.js, chat/message-box/MessageBox.js
- feed/feed-container/FeedContainer.js, feed/post-card/PostCard.js, feed/comment-panel/CommentPanel.js
- feed/post-loader/PostLoader.js, feed/post-message-card/PostMessageCard.js, feed/post-reply-card/PostReplyCard.js
- notification/notification-container/NotificationContainer.js, notification/follow-notification/FollowNotification.js
- profile/profile-container/ProfileContainer.js, profile/user-profile-container/UserProfileContainer.js
- search/search-container/SearchContainer.js, settings/setting-container/SettingContainer.js
- shared/connection-banner/ConnectionBanner.js, shared/follow-toggle/FollowToggle.js, shared/overlay/Overlay.js
- PostSkeletonView.js, PostMessageSkeletonView.js, NotificationSkeletonView.js
- PostStats.js, CountdownTimer.js, UserAvatar.js
- feed/create-post-form/CreatePostForm.js, feed/edit-post-form/EditPostForm.js
- feed/create-comment-form/CreateCommentForm.js, feed/create-repost-form/CreateRepostForm.js
- feed/fragments/ToggleFormSection.js, etc.

### L3b — Presenter Files (`src/components/{domain}/{component-name}/{ComponentName}Presenter.js`)
- feed/feed-container/FeedContainerPresenter.js, feed/post-card/PostCardPresenter.js, feed/comment-panel/CommentPanelPresenter.js
- feed/post-loader/PostLoaderPresenter.js, feed/post-message-card/PostMessageCardPresenter.js, feed/post-reply-card/PostReplyCardPresenter.js
- notification/follow-notification/FollowNotificationPresenter.js, chat/chat-panel/ChatPanelPresenter.js, chat/chat-container/ChatContainerPresenter.js

### L3c — Factory Files (`src/components/{domain}/{component-name}/{ComponentName}Factory.js`)
- feed/feed-container/FeedContainerFactory.js, feed/post-card/PostCardFactory.js, feed/comment-panel/CommentPanelFactory.js
- feed/post-loader/PostLoaderFactory.js, feed/post-message-card/PostMessageCardFactory.js, feed/post-reply-card/PostReplyCardFactory.js
- notification/follow-notification/FollowNotificationFactory.js, chat/chat-panel/ChatPanelFactory.js, chat/chat-container/ChatContainerFactory.js

### L0 — Core Foundation Files (`src/core/`)
- BaseView.js, BasePresenter.js, ViewPresenterFactory.js, ServiceRegistry.js
- EventBus.js, delegation.js, dom.js, queryCache.js, createStore.js, Signal.js

### L1 — Global State / Data Access (`src/services/`)
- zustand store, use*Data.js hooks, api/* queries, constants

### L2 — Services (`src/services/`)
- StompService singleton, feed/reaction/chat hooks, pwaService, OfflineQueue, errorService

### L5 — App Composition (`src/App.js`, `src/bootstrap.js`, `src/pages/`)
- Route definitions using factory functions
- Service registration in bootstrap.js
- Page-level mount/destroy chains

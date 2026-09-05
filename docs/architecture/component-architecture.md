# UI Components Architecture (MVP Pattern)

## Overview
This document describes the UI component architecture following the Model-View-Presenter (MVP) pattern as outlined in the `mvp-decoupling-refactoring-plan.md`. The architecture achieves strict decoupling between component View and component logic, where Views are "dumb" render engines and Presenters handle all business logic, state management, and network subscriptions.

The architecture is organized into three sub-layers within L3 (MVP Components):

```
L3a — View (dumb render engine)
L3b — Presenter (business logic + state management)
L3c — Factory (View + Presenter lifecycle wiring)
```

## Component Pattern

### The MVP Triad

Every component follows this structure:

```text
┌─────────────────────────────────────────────────────────┐
│                    Factory/Orchestrator                  │
│              (creates View + Presenter pair)              │
└─────────────────────┬───────────────────────────────────┘
                       │
               ┌───────┴───────┐
               │               │
               ▼               ▼
┌─────────────────┐   ┌─────────────────┐
│      View       │   │    Presenter    │
│  (Dumb UI)      │   │  (Business)     │
│                 │   │                 │
│ - template()    │   │ - State mgmt    │
│ - render()      │   │ - API calls     │
│ - bindEvents()  │   │ - STOMP subs    │
│ - patchProps()  │   │ - Validation    │
│ - setProps()    │   │ - Transform     │
└─────────────────┘   └────────┬────────┘
                          │
                        ┌─┴─┐
                        │ Services │
                        │ (injected)│
                        └──────────┘
```

### Component Lifecycle (Enforced by Factory)

1. **Factory creates View instance**: `new ViewClass(props)`
2. **Factory creates Presenter instance**: `new PresenterClass(view, { props })`
3. **Presenter injects services**: `presenter.injectServices(services)`
4. **Presenter initializes**: `presenter.onInit(props)`
5. **Factory returns mount/destroy**:
   - `mount(container)`: `container.appendChild(view.render())`
   - `destroy()`: `presenter.destroy(); view.destroy()`

### State Management Discipline (L3b)

- **Unidirectional flow:** If a post is liked, the Presenter must immediately dispatch the mutation to L1 Global State. All relevant Presenters should derive their state from L1 — never maintain isolated, divergent copies of domain data.
- **EventBus scope:** Limit the L0 `EventBus` to transient, app-wide signals (e.g., `APP_OFFLINE`, `WS_RECONNECTING`). Do not pass heavy data payloads through the EventBus; this creates invisible dependencies and race conditions that bypass L1 entirely.
- **State derivation rule:** Presenters must read domain data from L1 Stores, not from sibling Views or local `this.state` caches that can drift out of sync.

### Dedicated Validation & Error Isolation

- **Dedicated validation service:** Extract complex input validation from Presenters into a dedicated L2 Validation Service. This keeps Presenters purely focused on flow coordination and keeps validation logic easily testable.
- **Orchestrator error boundaries:** Wrap Presenter `onInit` and data parsing in L5 View Orchestrators with `try/catch` to catch localized failures. Destroy the broken component pair and mount a fallback UI without crashing the entire routing layer.
- **State derivation rule:** Presenters must read domain data from L1 Global State, never maintain isolated copies that can drift out of sync.

### Offline Sync Conflict Resolution (L2)

- **Deterministic merging strategy:** Establish a formal conflict resolution strategy within the L2 `OfflineQueue`. If a user mutates a post offline, but a real-time STOMP event updates the exact same post upon reconnection, the system needs a strict rule (e.g., server-timestamp wins or client-override) before flushing the queue.
- **Conflict precedence rules:** Define explicit precedence (e.g., `serverTimestamp > clientTimestamp`) so that `OfflineQueue.flush()` always applies mutations in a deterministic order, preventing silent data corruption or conflicting UI state.
- **Idempotent mutation markers:** Tag enqueued mutations with unique IDs and timestamps so that duplicate or out-of-order replays can be safely dropped without violating application invariants.

### View Responsibilities (L3a)

Views are **dumb render engines** that:

- ✅ **Only render HTML** based on props/state
- ✅ **Only capture events** via `this.delegate()` or `props.onXxx?.()`
- ✅ **Expose update methods** for Presenter to call (e.g., `updatePosts()`, `updateLikeCount()`, `showEditForm()`)
- ✅ **No service imports** — no direct API calls, no EventBus subscriptions
- ✅ **No business logic** — no state management, no data fetching
- ✅ **Scoped DOM only**: `this.element.querySelector` / `this.$()`

**Forbidden in Views:**
- ❌ Service imports (`import { feedService }`)
- ❌ Store imports
- ❌ `fetch()` calls
- ❌ EventBus `on(EVENT.*)` subscriptions for business logic
- ❌ `document.querySelector` (use `this.$()` scoped methods)
- ❌ Business state management

**Required in Views:**
- ✅ `template()` — returns HTML string
- ✅ `render()` — creates DOM elements (calls `this.mountChildren()` and `this.bindEvents()` via BaseView)
- ✅ `mountChildren()` — creates and mounts child views
- ✅ `bindEvents()` — captures raw events, forwards via delegation or props callbacks
- ✅ Update methods: `updatePosts()`, `updateLoading()`, `updateError()`, `updateLikeCount()`, `showEditForm()`, `hideEditForm()`, etc.
- ✅ `setProps()` — for incremental prop updates via `patchProps()`
- ✅ `setError()`, `setData()`, `setLoaded()`, etc. — state setters

### Presenter Responsibilities (L3b)

Presenters are **pure JS objects with no DOM access** that:

- ✅ **Own component state**: `this.state = { ... }`
- ✅ **Call L2 Services + L1 Stores**: API calls, payload transforms, validation
- ✅ **Subscribe to EventBus**: `on(EVENT.EVENT_NAME, handler)` with `autoDispose()` cleanup
- ✅ **Drive View via update API**: `onStateChange(prev, next)` calls `view.updateXxx()`
- ✅ **No DOM access**: No `document`, no `this.element`, no `querySelector`
- ✅ **No View imports**: Presenters don't import Views or other Components

**Forbidden in Presenters:**
- ❌ `document` access
- ❌ `this.element` manipulation
- ❌ `querySelector` calls
- ❌ View imports (`import { XxxView }`)
- ❌ Factory imports (`import { createXxxFactory }`)
- ❌ Direct service imports (must use `this.services.*` via DI)

**Required in Presenters:**
- ✅ `constructor(view, options)` — stores view reference, initializes `this.services = {}`
- ✅ `injectServices(services)` — receives injected services map
- ✅ `onInit(props)` — business logic, API calls, EventBus subscriptions
- ✅ `onStateChange(prev, next)` — updates View when state changes
- ✅ `setState(partialState)` — merges state and triggers `onStateChange`
- ✅ `autoDispose(cleanupFn)` — registers cleanup callbacks (unsubscribes, timers)
- ✅ `destroy()` — runs all disposers, cleans up subscriptions

**Required Service Injection Pattern:**
```javascript
// Presenter constructor
constructor(view, { props }) {
  super(view, { props });
  this.services = {};          // Abstraction — will be filled by injectServices
  this.state = {};
  this.disposers = [];
}

// Factory injects services
function createFeedContainerFactory() {
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    { feed: feedService }     // Service names/keys — not concrete imports
  );
}

// Presenter uses abstraction
_loadData() {
  const data = this.services.feed();   // ✅ Via this.services, not direct import
  this.setState({ data });
}
```

### Factory Responsibilities (L3c)

Factories are **thin wrappers** that:

- ✅ **Sole constructor** of View+Presenter pairs
- ✅ Pull services from `ServiceRegistry.getAll()` (Phase 4 pattern), or receive as third argument
- ✅ Call `presenter.injectServices(services)`
- ✅ Call `presenter.onInit(props)`
- ✅ Return `{ mount(container), destroy() }` with proper ordering:
  - `presenter.destroy(); view.destroy()`
- ✅ **No business logic**, no DOM building, no service implementation
- ✅ **No View class imports** — factories are framework glue only

**Forbidden in Factories:**
- ❌ Business logic
- ❌ DOM building
- ❌ Service implementation
- ❌ View class importing other Views

**Required in Factories:**
- ✅ `createViewPresenterFactory(ViewClass, PresenterClass, services)`
- ✅ Proper mount/destroy ordering
- ✅ Service injection before `onInit()` call

## User Interface Components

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
| **UserAvatarPhoto** | `UserAvatarPhoto.js` | `UserAvatarPhotoPresenter.js` ✅ | `UserAvatarPhotoFactory.js` ✅ | Complete |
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

## Component Dependency Diagram

```text
L5 App Composition        (App.js, bootstrap.js, pages)
    ↓ (uses factories + ServiceRegistry)
L3c Factories             (FeedContainerFactory, PostCardFactory, etc.)
    ↓ (inject services + onInit)
L3b Presenters            (FeedContainerPresenter, PostCardPresenter, etc.)
    ↓ (inject services from L0 + call L1/L2)
L1 Global State / Data    (zustand stores, api/*,
                         data/*Service hooks)
    ↓ (fetchers, no DOM access)
L0 Core Foundations       (BaseView, BasePresenter,
                         ViewPresenterFactory,
                         ServiceRegistry, EventBus,
                         delegation, dom utils)
```

### Communication Patterns

#### View → Presenter
- Constructor `props`: `{ post, chatId, notification, ... }`
- `props.onXxx?.()` callbacks (e.g., `onLikeClick`, `onEditClick`)
- `setProps()` for prop-only changes

#### Presenter → View
- `view.updateXxx()` methods (e.g., `view.updateLikeCount(n)`, `view.showEditForm()`)
- `view.setXxx()` setters (e.g., `view.setData(posts)`, `view.setError(error)`)
- `onStateChange(prev, next)` — called by `presenter.setState()`

#### Presenter → Services
- `this.services.xxxFn()` — injected service calls
- Example: `this.services.feed()`, `this.services.post(postId)`, `this.services.chat(chatId)`

#### View → Presenter (Event Bus)
- Presenters subscribe: `on(EVENT.EVENT_NAME, handler)` with `autoDispose()`
- Example: `on(EVENT.POST_LIKE_CLICKED, handler)`, `on(EVENT.POST_DELETED, handler)`

#### Sibling Components
- **Never import each other** — use EventBus or props callbacks
- Example: `EVENT.POST_CREATED` published by one component, subscribed by another via EventBus

#### Component → Router/Navigation
- Factory `mount(container)` returns `view.element`
- Pages call `instance.destroy()` on navigation (recursive — children + disposers)
- Router calls `currentInstance.destroy()` on route change

## Dependency Rules (Component-Level)

```text
- Views (L3a) must NOT import:
    • Services (L2)
    • Stores (L1 beyond props)
    • Sibling Views
    • document (use this.$() instead)
    • EventBus on() for business logic

- Presenters (L3b) must NOT touch:
    • DOM (no document, no this.element, no querySelector)
    • View imports
    • Factory imports
    • Direct service imports (must use this.services.*)

- Factories (L3c) must NOT contain:
    • Business logic
    • DOM building
    • Service implementation

- Services (L2) must NOT import:
    • Views
    • Presenters
    • Factories

- L0 Core Foundations must NOT import anything from L1-L5

- Cross-component traffic: EventBus or props callbacks only
  (never direct sibling imports)

- Event listeners: prefer this.delegate(); 
  any raw addEventListener must be paired with 
  autoDispose(() => removeEventListener(...))

- Rendering: setProps/patchProps for prop-only changes;
  render() only for mount or structural change;
  virtualize with IntersectionObserver for large feeds

- Animations: transform / opacity (+ will-change), 
  never top/left/height loops;
  heavy work (large STOMP JSON, image compression, 
  search index) goes to Web Workers, never the UI thread
```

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
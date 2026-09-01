# MVP Decoupling Refactoring Plan

## Executive Summary

This plan outlines the step-by-step refactoring of the quietspace-frontend codebase to achieve strict decoupling between component view and component logic using the Model-View-Presenter (MVP) pattern. The goal is to transform the current architecture into a clean separation where Views are "dumb" render engines and Presenters handle all business logic, state management, and network subscriptions.

---

## Current Architecture Analysis

### What Already Exists (Strengths)

| Layer | Location | Status |
|-------|----------|--------|
| `BaseView` class | `/src/core/BaseView.js` | ✅ Clean foundation with lifecycle, child tracking, event delegation |
| Service layer | `/src/services/hook/` | ⚠️ Exists but tightly coupled via direct imports |
| EventBus | `/src/core/EventBus.js` | ✅ Good loose coupling mechanism |
| Query cache | `/src/core/queryCache.js` | ✅ In-memory cache with TTL |
| Stores | `/src/services/store/zustand.js` | ✅ Global state management |
| StompService | `/src/services/socket/StompService.js` | ✅ Clean singleton with state machine |

### Current Component Pattern

Every component follows this pattern:
```javascript
// View class - does DOM + business logic
export class XxxView extends BaseView {
  constructor(props) {
    super(props);
    this._data = someService();           // ❌ Service call in constructor
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.X, handler);    // ❌ EventBus subscription in constructor
  }
  render() { /* DOM rendering */ }
  bindEvents() { /* Event handling + business logic */ }
}

// Factory function - thin wrapper
export function Xxx(props) {
  const instance = new XxxView(props);
  return { mount(container) {...}, destroy() {...} };
}
```

### Coupling Violations Identified

| Violation | Severity | Files Affected |
|-----------|----------|----------------|
| **Constructor side effects** (data fetching in constructors) | 🔴 High | `FeedContainer.js`, `ChatPanel.js`, `PostCard.js`, `CommentPanel.js`, `ChatContainer.js`, `NotificationContainer.js` |
| **Direct service imports** (no DI) | 🔴 High | All component files |
| **Business logic in Views** (reaction handling, form toggles, navigation) | 🟡 Medium | `PostCard.js`, `ChatCard.js`, `Comment.js`, `MessageBox.js` |
| **EventBus subscriptions in Views** | 🟡 Medium | `PostCard.js`, `FeedContainer.js`, `ChatPanel.js`, `CommentPanel.js` |
| **Render-time data fetching** | 🔴 High | `PostLoader.js`, `PostMessageCard.js`, `PostReplyCard.js`, `FollowNotification.js` |
| **Async DOM mutation** | 🟡 Medium | `FollowNotification.js` |
| **Mixed UI + business state** | 🟡 Medium | `PostCard.js`, `ChatPanel.js` |

### Files NOT Needing MVP Refactoring

These files are already clean and should remain unchanged:

- `/src/core/BaseView.js` - Foundation class, no business logic
- `/src/core/EventBus.js` - Communication layer
- `/src/core/Router.js` - Routing infrastructure
- `/src/core/createStore.js` - Store factory
- `/src/core/queryCache.js` - Cache infrastructure
- `/src/services/socket/StompService.js` - STOMP infrastructure
- `/src/services/socket/OfflineQueue.js` - Offline queue infrastructure
- `/src/services/store/zustand.js` - Global stores
- `/src/api/` - API request functions
- `/src/constants/` - Constants and configurations

---

## Target Architecture

### MVP Pattern Layout

```
┌─────────────────────────────────────────────────────────┐
│                    Factory/Orchestrator                  │
│                  (creates View + Presenter)              │
└─────────────────────┬───────────────────────────────────┘
                      │
         ┌────────────┴────────────┐
         │                         │
         ▼                         ▼
┌─────────────────┐      ┌─────────────────┐
│      View       │      │    Presenter    │
│  (Dumb UI)      │◄────►│  (Business)     │
│                 │      │                 │
│ - template()    │      │ - State mgmt    │
│ - render()      │      │ - API calls     │
│ - bindEvents()  │      │ - STOMP subs    │
│ - patchProps()  │      │ - Validation    │
│                 │      │ - Transform     │
└─────────────────┘      └────────┬────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ▼                           ▼
           ┌──────────────┐            ┌──────────────┐
           │   Services   │            │    Stores    │
           │ (StompService│            │ (useChatStore│
           │  feedService)│            │  useAuthStore│
           └──────────────┘            └──────────────┘
```

### File Structure (Target)

```
src/components/
├── feed/
│   ├── FeedContainer.js          # View (dumb)
│   ├── FeedContainerPresenter.js # Presenter (NEW)
│   ├── FeedContainerFactory.js   # Factory (NEW)
│   ├── post/
│   │   ├── PostCard.js           # View (dumb)
│   │   ├── PostCardPresenter.js  # Presenter (NEW)
│   │   └── PostCardFactory.js    # Factory (NEW)
│   └── ...
├── chat/
│   ├── ChatPanel.js              # View (dumb)
│   ├── ChatPanelPresenter.js     # Presenter (NEW)
│   └── ...
└── ...
```

---

## Refactoring Steps

### Phase 1: Presenter Infrastructure (Foundation)

**Step 1.1: Create Presenter Base Class**

Create `/src/core/BasePresenter.js`:

```javascript
/**
 * BasePresenter - Foundation for all Presenters.
 * Pure JS object with no DOM access.
 * Manages state, business logic, and service subscriptions.
 */
export class BasePresenter {
  constructor(view, options = {}) {
    this.view = view;           // Reference to view instance
    this.services = {};         // Injected services
    this.state = {};            // Component state
    this.disposers = [];        // Cleanup callbacks
  }

  /**
   * Inject services via Dependency Injection.
   * @param {Object} services - Map of service name to service instance
   */
  injectServices(services) {
    this.services = { ...this.services, ...services };
  }

  /**
   * Update component state and trigger view update.
   * @param {Object} partialState - Partial state to merge
   */
  setState(partialState) {
    const prevState = { ...this.state };
    Object.assign(this.state, partialState);
    this.onStateChange(prevState, this.state);
  }

  /**
   * Hook for state change handling. Override in subclasses.
   * @param {Object} prevState
   * @param {Object} nextState
   */
  onStateChange(prevState, nextState) {}

  /**
   * Register cleanup callback.
   * @param {Function} cleanupFn
   */
  autoDispose(cleanupFn) {
    this.disposers.push(cleanupFn);
  }

  /**
   * Cleanup all subscriptions and resources.
   */
  destroy() {
    this.disposers.forEach(fn => fn());
    this.disposers = [];
  }
}
```

**Step 1.2: Create Factory Pattern Base**

Create `/src/core/ViewPresenterFactory.js`:

```javascript
/**
 * Factory function to create View + Presenter pairs.
 * Ensures clean lifecycle management.
 *
 * @param {Function} ViewClass - The View class
 * @param {Function} PresenterClass - The Presenter class
 * @param {Object} services - Services to inject into Presenter
 * @returns {Function} Factory function returning { mount, destroy }
 */
export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    const view = new ViewClass(props);
    const presenter = new PresenterClass(view, { props });

    // Inject services
    presenter.injectServices(services);

    // Wire up view events to presenter
    if (presenter.onInit) presenter.onInit(props);

    return {
      mount(container) {
        container.appendChild(view.render());
        return view.element;
      },
      destroy() {
        presenter.destroy();
        view.destroy();
      }
    };
  };
}
```

---

### Phase 2: Extract Business Logic from Views

**Step 2.1: Refactor FeedContainer**

Current violations:
- Constructor calls `feedService()` (line 24)
- Constructor subscribes to `EVENT.POST_CREATED` and `EVENT.POST_DELETED` (lines 31-34)
- `patchProps()` contains update logic (lines 38-83)
- `_refresh()` method re-fetches data (lines 86-100)

**New files to create:**

1. `/src/components/feed/FeedContainerPresenter.js`
2. `/src/components/feed/FeedContainerFactory.js`

**Presenter responsibilities:**
- Call `feedService()` and manage state
- Subscribe to `EVENT.POST_CREATED` and `EVENT.POST_DELETED`
- Handle refresh logic
- Call view methods to update DOM

**View responsibilities (FeedContainer.js):**
- `template()` - Return HTML string
- `render()` - Create DOM elements
- `mountChildren()` - Create child views
- `patchProps()` - Only handle DOM patching (no business logic)
- Expose update methods: `updatePosts(posts)`, `updateLoading(isLoading)`, `updateError(error)`

**Step 2.2: Refactor PostCard**

Current violations:
- Constructor calls `postService(post)` (line 32)
- Constructor creates `_handleLikeClick` handler (lines 37-41)
- `bindEvents()` subscribes to multiple events (lines 181-202)
- `_toggleCommentForm()`, `_toggleEditForm()`, `_toggleRepostForm()` manage UI state (lines 117-134)

**New files to create:**

1. `/src/components/feed/post/PostCardPresenter.js`
2. `/src/components/feed/post/PostCardFactory.js`

**Presenter responsibilities:**
- Call `postService(post)` and manage state
- Handle like/dislike reactions
- Manage form toggle state
- Subscribe to `EVENT.POST_LIKE_CLICKED`, `EVENT.POST_EDIT_REQUESTED`, `EVENT.POST_DELETE_REQUESTED`, `EVENT.FORM_CLOSED`

**View responsibilities (PostCard.js):**
- `template()` - Return HTML string
- `render()` - Create DOM elements
- `mountChildren()` - Create child views
- `bindEvents()` - Only delegate raw events to presenter callbacks
- Expose update methods: `updateLikeCount(count)`, `showEditForm()`, `hideEditForm()`

**Step 2.3: Refactor ChatPanel**

Current violations:
- Constructor calls `chatService(chatId)` (line 35)
- Constructor subscribes to `EVENT.CHAT_MESSAGE_RECEIVED` and `EVENT.CHAT_MESSAGE_DELETED` (lines 43-48)
- `_refresh()` method re-fetches data (lines 52-68)

**New files to create:**

1. `/src/components/chat/ChatPanelPresenter.js`
2. `/src/components/chat/ChatPanelFactory.js`

**Presenter responsibilities:**
- Call `chatService(chatId)` and manage state
- Subscribe to chat events
- Handle refresh logic

**View responsibilities (ChatPanel.js):**
- `template()` - Return HTML string
- `render()` - Create DOM elements
- `mountChildren()` - Create child views
- Expose update methods: `updateMessages(messages)`, `updateLoading(isLoading)`

**Step 2.4: Refactor CommentPanel**

Current violations:
- Constructor calls `useGetComments(postId)` (line 45)
- Constructor subscribes to `EVENT.COMMENT_CREATED` and `EVENT.COMMENT_DELETED`

**New files to create:**

1. `/src/components/feed/comment/CommentPanelPresenter.js`
2. `/src/components/feed/comment/CommentPanelFactory.js`

**Step 2.5: Refactor ChatContainer**

Current violations:
- Constructor calls `getSignedUserElseThrow()` and `getChats()` (lines 20-30)

**New files to create:**

1. `/src/components/chat/ChatContainerPresenter.js`
2. `/src/components/chat/ChatContainerFactory.js`

**Step 2.6: Refactor NotificationContainer**

Current violations:
- Constructor calls `_loadData()` (line 22)

**New files to create:**

1. `/src/components/notification/NotificationContainerPresenter.js`
2. `/src/components/notification/NotificationContainerFactory.js`

---

### Phase 3: Fix Render-Time Data Fetching

**Step 3.1: Refactor PostLoader**

Current violation:
- `render()` calls `useGetPostById(postId)` (line 21)

**Solution:**
- Create `PostLoaderPresenter.js` that fetches data
- `PostLoader.js` only renders based on state

**Step 3.2: Refactor PostMessageCard**

Current violation:
- `render()` calls `useGetPostById(postId)` (line 28)

**Solution:**
- Create `PostMessageCardPresenter.js` that fetches data
- `PostMessageCard.js` only renders based on state

**Step 3.3: Refactor PostReplyCard**

Current violation:
- `render()` calls `useGetUserById` and `useGetLatestComment` (lines 28-29)

**Solution:**
- Create `PostReplyCardPresenter.js` that fetches data
- `PostReplyCard.js` only renders based on state

**Step 3.4: Refactor FollowNotification**

Current violation:
- `render()` kicks off async `getUserById().then(...)` that mutates DOM (line 23)

**Solution:**
- Create `FollowNotificationPresenter.js` that fetches data
- `FollowNotification.js` only renders based on state

---

### Phase 4: Introduce Dependency Injection

**Step 4.1: Create Service Registry**

Create `/src/core/ServiceRegistry.js`:

```javascript
/**
 * Simple service registry for dependency injection.
 * Services are registered by name and can be injected into Presenters.
 */
class ServiceRegistryImpl {
  constructor() {
    this._services = new Map();
  }

  /**
   * Register a service.
   * @param {string} name
   * @param {Object} service
   */
  register(name, service) {
    this._services.set(name, service);
  }

  /**
   * Get a registered service.
   * @param {string} name
   * @returns {Object}
   */
  get(name) {
    if (!this._services.has(name)) {
      throw new Error(`Service "${name}" not registered`);
    }
    return this._services.get(name);
  }

  /**
   * Get all services as an object.
   * @returns {Object}
   */
  getAll() {
    return Object.fromEntries(this._services);
  }
}

export const ServiceRegistry = new ServiceRegistryImpl();
```

**Step 4.2: Register Services in Bootstrap**

Update `/src/bootstrap.js` to register services:

```javascript
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { StompService } from '@/services/socket/StompService';
import { feedService } from '@/services/hook/feed/feedService';
import { chatService } from '@/services/hook/chat/chatService';
import { postService } from '@/services/hook/feed/postService';
// ... other services

ServiceRegistry.register('stomp', StompService);
ServiceRegistry.register('feed', feedService);
ServiceRegistry.register('chat', chatService);
ServiceRegistry.register('post', postService);
// ... other registrations
```

**Step 4.3: Update Factories to Use Registry**

```javascript
import { ServiceRegistry } from '@/core/ServiceRegistry';

export function createFeedContainerFactory() {
  const services = {
    feed: ServiceRegistry.get('feed'),
    post: ServiceRegistry.get('post'),
  };

  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    services
  );
}
```

---

### Phase 5: Update Router and App.js

**Step 5.1: Update Router to Use Factories**

Update route definitions in `/src/App.js`:

```javascript
import { createFeedContainerFactory } from '@/components/feed/FeedContainerFactory';
import { createChatContainerFactory } from '@/components/chat/ChatContainerFactory';
import { createChatPanelFactory } from '@/components/chat/ChatPanelFactory';

const routes = [
  {
    path: '/',
    component: createFeedContainerFactory(),
    // ... other routes
  },
  // ...
];
```

**Step 5.2: Remove Direct View Imports from Routes**

Ensure routes use factory functions instead of View classes directly.

---

### Phase 6: Testing and Validation

**Step 6.1: Unit Test Presenters**

Create test files for each Presenter:
- `/test/components/feed/FeedContainerPresenter.test.js`
- `/test/components/feed/post/PostCardPresenter.test.js`
- `/test/components/chat/ChatPanelPresenter.test.js`

**Presenter tests should:**
- Mock View interface (mock update methods)
- Mock Services (inject mocks)
- Test state transitions
- Test event handling
- Test business logic

**Step 6.2: Integration Test View + Presenter Pairs**

Test that View and Presenter work together correctly.

**Step 6.3: Run Lint and Typecheck**

```bash
npm run lint
npm run typecheck  # if available
```

---

## Detailed Refactoring Order

### Batch 1: Core Infrastructure
1. Create `BasePresenter.js`
2. Create `ViewPresenterFactory.js`
3. Create `ServiceRegistry.js`
4. Update `bootstrap.js` to register services

### Batch 2: Feed Components
1. `FeedContainer` - Presenter + Factory
2. `PostCard` - Presenter + Factory
3. `CommentPanel` - Presenter + Factory
4. `PostLoader` - Presenter + Factory
5. `PostMessageCard` - Presenter + Factory
6. `PostReplyCard` - Presenter + Factory

### Batch 3: Chat Components
1. `ChatContainer` - Presenter + Factory
2. `ChatPanel` - Presenter + Factory
3. `MessageBox` - Presenter + Factory

### Batch 4: Notification Components
1. `NotificationContainer` - Presenter + Factory
2. `NotificationList` - Presenter + Factory
3. `FollowNotification` - Presenter + Factory

### Batch 5: Router and App Updates
1. Update `App.js` routes to use factories
2. Update `Router.js` if needed
3. Remove unused View imports

### Batch 6: Testing
1. Write Presenter unit tests
2. Write integration tests
3. Run full test suite

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Breaking existing functionality | 🔴 High | Refactor incrementally, test after each batch |
| Increased file count | 🉐 Low | Acceptable for better separation |
| Learning curve for team | 🉐 Low | Document patterns, provide examples |
| Performance overhead | 🟢 Negligible | No runtime overhead from pattern change |

---

## Success Criteria

- [ ] No View class contains business logic (API calls, STOMP subscriptions, state management)
- [ ] All Views are "dumb" - only render HTML and delegate events
- [ ] All Presenters are pure JS - no DOM access
- [ ] Services are injected, not imported directly in Views
- [ ] Factory pattern used for View + Presenter lifecycle
- [ ] All existing functionality preserved
- [ ] Unit tests for Presenters
- [ ] Lint passes without errors

---

## Estimated Effort

| Phase | Effort | Dependencies |
|-------|--------|--------------|
| Phase 1: Infrastructure | 2-3 hours | None |
| Phase 2: Extract Logic | 8-12 hours | Phase 1 |
| Phase 3: Fix Render Fetch | 3-4 hours | Phase 1 |
| Phase 4: Dependency Injection | 3-4 hours | Phase 1 |
| Phase 5: Router Updates | 1-2 hours | Phase 2-4 |
| Phase 6: Testing | 4-6 hours | Phase 2-5 |
| **Total** | **21-31 hours** | |

---

## Appendix: Example Refactored Component

### Before (PostCard.js - current)

```javascript
export class PostCardView extends BaseView {
  constructor({ post }) {
    super({ post });
    this._postData = postService(post);           // ❌ Business logic in constructor
    this._handleLikeClick = (event) => {          // ❌ Business logic
      const handleReaction = reactionService(post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
  }

  bindEvents() {
    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, this._handleLikeClick));  // ❌ EventBus sub
    this.autoDispose(on(EVENT.POST_EDIT_REQUESTED, (e) => {               // ❌ Business logic
      if (e?.detail?.postId === this.props.post.id) this._toggleEditForm();
    }));
    // ... more event subscriptions
  }
}
```

### After (PostCard.js - refactored)

```javascript
export class PostCardView extends BaseView {
  constructor(props) {
    super(props);
    // No business logic, no service calls, no EventBus subscriptions
  }

  template() {
    return `<div class="post-card" data-action="post-card"></div>`;
  }

  mountChildren() {
    // Only render based on props/state, no data fetching
    const { post, isMutable, commentCount, hasCommented, showEditForm, showCommentForm } = this.props;
    // ... create child views
  }

  bindEvents() {
    // Only delegate raw events to presenter callbacks
    this.delegate({
      'post-card': (e) => this.props.onPostClick?.(),
      'like-btn': (e) => this.props.onLikeClick?.(),
      'edit-btn': (e) => this.props.onEditClick?.(),
      'delete-btn': (e) => this.props.onDeleteClick?.(),
    });
  }

  // Expose update methods for Presenter to call
  updateLikeCount(count) { /* DOM-only update */ }
  showEditForm() { /* DOM-only update */ }
  hideEditForm() { /* DOM-only update */ }
}
```

### After (PostCardPresenter.js - new)

```javascript
import { BasePresenter } from '@/core/BasePresenter';

export class PostCardPresenter extends BasePresenter {
  constructor(view, { props }) {
    super(view, { props });
    this.state = {
      postData: null,
      showEditForm: false,
      showCommentForm: false,
      showRepostForm: false,
    };
  }

  onInit(props) {
    // Business logic lives here
    const { post } = props;
    this._postData = this.services.post(post);
    this.setState({ postData: this._postData });

    // Subscribe to events
    this._onLikeClick = (event) => {
      if (event?.detail?.postId !== props.post.id) return;
      const handleReaction = this.services.reaction(post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, this._onLikeClick));
    this.autoDispose(on(EVENT.POST_EDIT_REQUESTED, (e) => {
      if (e?.detail?.postId === props.post.id) {
        this.setState({ showEditForm: !this.state.showEditForm });
      }
    }));
  }

  onStateChange(prevState, nextState) {
    // Update view when state changes
    if (prevState.showEditForm !== nextState.showEditForm) {
      if (nextState.showEditForm) this.view.showEditForm();
      else this.view.hideEditForm();
    }
  }
}
```

---

*Document created: 2026-09-01*
*Last updated: 2026-09-01*

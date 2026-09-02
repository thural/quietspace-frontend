# MVP Decoupling Refactoring Plan

## Executive Summary

This plan outlines the step-by-step refactoring of the quietspace-frontend codebase to achieve strict decoupling between component view and component logic using the Model-View-Presenter (MVP) pattern. The goal is to transform the current architecture into a clean separation where Views are "dumb" render engines and Presenters handle all business logic, state management, and network subscriptions.

---

## Current Architecture Analysis

### Enterprise Patterns Overview
The following enterprise patterns complement the MVP refactoring and address additional architectural concerns:

| Pattern | Score | Focus |
|---------|-------|-------|
| Preventing Memory Leaks | 7/10 | Recursive child cleanup, consistent destroy chains |
| Avoiding Heavy Repatches | 5/10 | patchProps for incremental DOM updates |
| Cross-Component Communication | 9/10 | EventBus and prop callbacks |
| DOM Element Referencing | 10/10 | Fully compliant |
| Styling & CSS Separation | 7/10 | CSS Modules, BEM naming, inline style removal |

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

### Enterprise Pattern Details

<details><summary>Expand enterprise patterns</summary>

<details>
<summary>Pattern 1: Preventing Memory Leaks (7/10)</summary>

**Step 1.1: Fix FeedPage.destroy() to recursively clean up children**
- **Target**: `src/pages/feed/FeedPage.js`
- **Change**: Call `instance.destroy()` on the FeedContainerView instance instead of just removing root element
- **Rationale**: Ensures child views and their disposers are recursively torn down
- **Tests**: Write unit test verifying recursive destroy on navigation

**Step 1.2: Fix AuthPage.destroy() consistency**
- **Target**: `src/pages/auth/AuthPage.js`
- **Change**: Ensure `instance?.destroy()` properly chains BaseView.destroy() behavior
- **Rationale**: AuthPage already calls destroy correctly, verify consistency
- **Tests**: Verify existing tests pass

**Step 1.3: Verify Router destroy chain**
- **Target**: `src/core/Router.js:106-109`
- **Change**: Confirm currentInstance.destroy() is called on route change (already present)
- **Tests**: Run router-related tests
</details>

<details>
<summary>Pattern 2: Avoiding Heavy Repatches (5/10)</summary>

**Step 2.1: Implement incremental patchProps in FeedContainerView**
- **Target**: `src/components/feed/FeedContainer.js`
- **Change**: Override `patchProps(prevProps, nextProps)` to update only changed DOM nodes instead of calling `this.render()` in `_refresh()`
- **Rationale**: Avoid full DOM reconstruction on feed data changes
- **Tests**: Write test verifying patchProps updates specific elements without full re-render

**Step 2.2: Add patchProps override to PostCardView for like count updates**
- **Target**: `src/components/feed/post/PostCard.js`
- **Change**: Implement `patchProps()` to update only the interaction count display when props change
- **Rationale**: Targeted DOM updates instead of re-rendering entire post card
- **Tests**: Write test verifying like count updates without full re-render

**Step 2.3: Add patchProps override to NavbarView for auth state**
- **Target**: `src/components/navbar/Navbar.js`
- **Change**: Implement `patchProps()` to toggle display state based on auth changes rather than using inline styles in mountChildren
- **Rationale**: Consistent pattern for state-driven DOM updates
- **Tests**: Write test verifying navbar display updates on auth state change without re-mount
</details>

<details>
<summary>Pattern 3: Cross-Component Communication (9/10)</summary>

**Step 3.1: Verify no direct sibling view imports exist**
- **Target**: Grep for sibling view imports across `src/components/`
- **Change**: Ensure all communication goes through EventBus or props (already compliant)
- **Tests**: Run existing communication pattern tests

**Step 3.2: Add typed EventBus event patterns**
- **Target**: `src/core/EventBus.js` — Ensure all view event subscriptions use `on()` with proper cleanup via `autoDispose()`
- **Change**: Verify all event subscriptions in views follow the pattern: `this.autoDispose(on(EVENT.EVENT_NAME, handler))`
- **Tests**: Run EventBus integration tests
</details>

<details>
<summary>Pattern 4: DOM Element Referencing (10/10)</summary>

**Step 4.1: Maintain compliance — no changes needed**
- **Target**: Verify all DOM queries use `this.element.querySelector()` or `this.$()`
- **Change**: Continue using BaseView.$() and $$() scoped methods
- **Tests**: Run DOM querying tests to confirm no regressions
</details>

<details>
<summary>Pattern 5: Styling & CSS Separation (7/10)</summary>

**Step 5.1: Migrate inline styles to CSS classes**
- **Target**: `src/components/feed/post/PostCardBase.js:23` — `textEl.style.cssText` inline styles
- **Change**: Create CSS class in `src/styles/feed.css` and apply via `className`
- **Rationale**: Separate styling from component logic
- **Tests**: Run visual regression or style tests

**Step 5.2: Enforce BEM naming convention across all CSS**
- **Target**: All `src/styles/*.css` files
- **Change**: Review and standardize class names to BEM pattern
- **Rationale**: Strict naming convention enforcement
- **Tests**: Run CSS linting if available

**Step 5.3: Add CSS Modules configuration (Vite)**
- **Target**: `vite.config.js`
- **Change**: Configure CSS Modules for scoped component styling
- **Rationale**: Modern CSS encapsulation
- **Tests**: Run build to verify CSS Modules compile correctly

**Step 5.4: Remove inline style attributes from templates**
- **Target**: `src/components/navbar/Navbar.js` template inline styles, `src/components/feed/fragments/PostHeader.js` inline styles
- **Change**: Move all inline `style=` attributes to CSS classes
- **Rationale**: Full styling separation
- **Tests**: Verify styles apply correctly after removal
</details>

</details>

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

## Architecture Refactoring Patterns

### Step 1 — Defense-in-depth: autoDispose all raw `addEventListener` calls

Make every `addEventListener` registered in `bindEvents()` cleanup-safe by wrapping it in `autoDispose`, so listeners are explicitly removed even if future code changes reuse elements.

**Files needing autoDispose wrapping** (components with raw `addEventListener` in `bindEvents()`):

- `src/components/shared/Clickable.js` — click on `this.element`
- `src/components/shared/Overlay.js` — clicks on `$('.overlay__backdrop')` + `$('.overlay__close')`
- `src/components/shared/ModalStyled.js` — click on `$('.modal__backdrop')`
- `src/components/shared/OverlayWithStore.js` — click on `this.element`
- `src/components/shared/CheckBox.js` — change on inner `input`
- `src/components/shared/SwitchStyled.js` — change on inner `input`
- `src/components/shared/HiddenFileInput.js` — change on inner `fileInput`
- `src/components/shared/FormStyled.js` — submit on `this.element`
- `src/components/shared/TextInputStyled.js` — change on `this.element`
- `src/components/shared/TextAreaStyled.js` — change on `this.element`
- `src/components/shared/PassInput.js` — change on `this.element`
- `src/components/shared/InputStyled.js` — focus/blur/change/keydown on inner `input`
- `src/components/shared/CloseButtonStyled.js` — click on `this.element`
- `src/components/shared/CustomLink.js` — click on `this.element`
- `src/components/shared/buttons/*.js` (CustomButton, DarkButton, GradientButton, LightButton, OutlineButton) — click on `this.element`
- `src/components/profile/follow-section/FollowSection.js` — click on `this.element`
- `src/components/notification/NotificationContainer.js` — click on `this.element`
- `src/components/profile/tabs/ProfileTabs.js` — click on `this.element`
- `src/components/profile/tabs/UserProfileTabs.js` — click on `this.element`
- `src/components/feed/fragments/PostInteractions.js` — click on `this.element`
- `src/components/feed/fragments/ReplyInput.js` — click on `this.element`
- `src/components/feed/fragments/PostHeader.js` — click on `this.element`
- `src/components/feed/fragments/PostContent.js` — click on `this.element`
- `src/components/feed/form/*` (EditPostForm, CreateRepostForm, CreatePostForm, CreateCommentForm) — `modal.addEventListener('click', stopPropagation)`
- `src/components/feed/fragments/ToggleFormSection.js` — click on `$(`input``)
- `src/components/feed/poll/PollForm.js` — `removeBtn.addEventListener('click')`
- `src/components/chat/form/BatchSendForm.js` — click on `this.element`
- `src/components/chat/message/MessageBox.js` — mouseover/mouseout on `this.element`
- `src/components/chat/sidebar/ChatQuery.js` — focusin/focusout on `this.element`
- `src/components/chat/message/ChatMenu.js` — click on inner `el`
- `src/components/notification/base/NotificationCard.js` — click on `this.element`
- `src/components/profile/UserProfileContainer.js` — click on inner `signoutBtn`
- `src/components/profile/searchbar/SearchBar.js` — focus/input/blur on inner `input`
- `src/components/settings/SettingContainer.js` — change on inner `bioInput`, click on inner `btn`

**Implementation pattern:**

```js
// Before
bindEvents() {
  this.element.addEventListener('click', handler);
}

// After
bindEvents() {
  this.element.addEventListener('click', handler);
  this.autoDispose(() => this.element.removeEventListener('click', handler));
}
```

Where the listener is attached to a scoped inner element via `this.$(...)`, capture the reference in a variable so `removeEventListener` can use the same reference.

**Verification:**
- Write/extend a test in `test/core/BaseView.test.js` that asserts `autoDispose` is called for raw `addEventListener` in a representative subclass
- Run `npm run lint` and `NODE_OPTIONS=--experimental-vm-modules jest`. Commit.

### Step 2 — Migrate direct delegation to `this.delegate()` / `createDelegationTracker`

Replace the manual `e.target.closest('[data-action]')` click handlers in `bindEvents()` with the shared `this.delegate()` / `createDelegationTracker` helper, so all delegation is centralized and cleanup is automatic.

**Files to change:**

- `src/components/feed/fragments/PostInteractions.js` — convert manual `closest()` block to `this.delegate({ like, dislike, comment })`.
- `src/components/profile/follow-section/FollowSection.js`
- `src/components/notification/NotificationContainer.js`
- `src/components/profile/tabs/ProfileTabs.js`
- `src/components/profile/tabs/UserProfileTabs.js`
- `src/components/feed/fragments/ReplyInput.js`
- `src/components/feed/fragments/PostHeader.js`
- `src/components/feed/fragments/PostContent.js`

**Implementation pattern:**

```js
// Before
bindEvents() {
  this.element.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    // ... handler logic
  });
}

// After
bindEvents() {
  this.delegate({ like: (e, t) => ..., dislike: (e, t) => ..., comment: (e, t) => ... });
}
```

Keep `stopPropagation` behaviors intact.

**Verification:**
- `test/components/PostInteractions.test.js` — verify existing assertions still pass with the delegate-based handler
- Run lint + tests. Commit.

### Step 3 — Add `setProps` to `BaseView` for incremental prop updates

Add a `setProps(partial)` method on `BaseView` that merges new props and calls an overridable `patchProps(prevProps, nextProps)` hook, so subclasses can update only the affected DOM nodes instead of rebuilding.

**Changes to `src/core/BaseView.js`:**
- `setProps(partial)`: merges into `this.props`, calls `this.patchProps(prev, next)` if defined, returns `this`.
- `patchProps()` no-op default hook (subclasses override).
- Update class JSDoc to document the new lifecycle extension.

**Tests in `test/core/BaseView.test.js`:**
- `setProps` merges partial into props.
- `setProps` invokes `patchProps` with prev and next props.
- `patchProps` default is a no-op.

**Verification:**
Run `NODE_OPTIONS=--experimental-vm-modules jest test/core/BaseView.test.js`. Commit.

### Step 4 — Implement `patchProps` / incremental update in representative components

Demonstrate the incremental-update pattern in real components. Focus on components that are re-rendered today via full destroy+rebuild.

**Files to change:**
- `src/components/shared/PostStats.js` — implement `patchProps` to update the like/dislike/comment count text nodes in place.
- `src/components/shared/CountdownTimer.js` — `patchProps` updates `timeUpMessage` / restarts timer; already uses `autoDispose` for the interval.
- `src/components/shared/UserAvatar.js` — `patchProps` updates `src`/`chars`/`size` styles in place.

**Implementation pattern:**

```js
patchProps(prev, next) {
  if (next.commentCount !== prev.commentCount) {
    // update only the comment node
  }
}
```

**Verification:**
- Add/extend component tests asserting `setProps({ commentCount: ... })` updates the DOM without adding/removing nodes.
- Run lint + tests. Commit.

### Step 5 — Refactor `_rerender()` methods to use `setProps` where possible

Replace full destroy+rebuild re-rendering with incremental `setProps` in components that currently use the heavyweight pattern. For state that genuinely requires structural change (toggling form visibility), keep destroy+rebuild but route through `setProps` so the public API is unified.

**Files to change:**
- `src/components/feed/post/PostCard.js` — `_toggleCommentForm`, `_toggleRepostForm`, `_toggleEditForm` set internal flags and call `setProps({ _commentFormView: ... })`; `patchProps` re-mounts only the changed child slot. (Full subtree rebuild kept as fallback for error→success transitions.)
- `src/components/feed/comment/Comment.js` — same pattern for `_toggleCommentForm`.
- `src/components/feed/FeedContainer.js` and `src/components/chat/message/ChatPanel.js` — keep `_refresh()` (data re-fetch triggers full re-render) but document that `setProps` is the preferred path for prop-only changes.

**Verification:**
- Extend `test/components/PostCard.test.js` to assert toggling the edit form via the new `setProps`-based path still emits/wires `FORM_CLOSED` and closes correctly, and that `destroy()` runs disposers.
- Run full test suite. Commit.
### setProps / patchProps Pattern

## `setProps` / `patchProps`

Instead of full destroy-and-rebuild cycles, components should use incremental prop updates.

```js
view.setProps({ count: 42 });
```

`setProps(partial)` merges the partial object into `this.props`, then calls the overridable `patchProps(prevProps, nextProps)` hook.

### Implementing `patchProps`

Subclasses override `patchProps` to update only the DOM nodes affected by the changed props:

```js
patchProps(prev, next) {
  if (next.count !== prev.count) {
    this._countEl.textContent = String(next.count);
  }
}
```

### When to use

- **Use `setProps`** for prop-only changes (counters, text, toggling child visibility, style tweaks).
- **Use full `render()`** only for initial mount or structural changes (different template, different parent).

### Guidelines

- Store element references in `mountChildren()` for nodes that will be patched.
- Keep `patchProps` idempotent — it should only update what actually changed.
- The default `patchProps` is a no-op; omitting it is fine for leaf components with no incremental updates.

- [ ] No View class contains business logic (API calls, STOMP subscriptions, state management)
- [ ] All Views are "dumb" - only render HTML and delegate events
- [ ] All Presenters are pure JS - no DOM access
- [ ] Services are injected, not imported directly in Views
- [ ] Factory pattern used for View + Presenter lifecycle
- [ ] All existing functionality preserved
- [ ] Unit tests for Presenters
- [ ] Lint passes without errors
---

## Flyweight / Delegation Pattern

### Goals
- Reduce event listener count by ~67% (from ~1500 to ~500 for 500 posts)
- Consolidate per-instance event handling to container-level delegation
- Maintain all existing functionality
- Achieve measurable memory and CPU savings on low-end mobile devices

### Event Delegation Strategy

Instead of attaching individual event listeners to each component instance, use container-level delegation with `data-action` attributes and the `createDelegationTracker` helper. This consolidates N listeners into a single delegated listener.

**Pattern:**

```js
// Before: per-instance listeners
bindEvents() {
  this.element.addEventListener('click', handler1);
  this.element.addEventListener('click', handler2);
}

// After: single delegated listener
bindEvents() {
  const tracker = createDelegationTracker(this.element, {
    like: (e, target) => emit(EVENT.POST_LIKE_CLICKED, { postId: target.dataset.postId }),
    delete: (e, target) => emit(EVENT.POST_DELETE_REQUESTED, { postId: target.dataset.postId }),
  });
  tracker.attach();
  this.autoDispose(() => tracker.detach());
}
```

### BaseView `delegate()` Helper

The `delegate()` convenience method on `BaseView` simplifies event delegation:

```js
delegate(actionMap, eventType = 'click') {
  const tracker = createDelegationTracker(this.element, actionMap, eventType);
  tracker.attach();
  this.autoDispose(() => tracker.detach());
}
```

### Components Already Refactored
- CommentControls: 2-3 listeners → 1 delegated listener (~67% savings)
- Poll: N listeners for N options → 1 delegated listener (~90%+ savings)
- ShareMenu: 2 ClickableView listeners → 1 delegated listener (~50% savings)
- PostMenu: 2-4 ClickableView listeners → 1 delegated listener (~60% savings)
- MessageBox: 1 direct listener + hover → 1 delegated listener + hover (~50% savings)
- ChatCard: 1 direct listener → 1 delegated listener (cleaner pattern)
- PostCard: 1 direct click listener → 1 delegated listener (uses new helper)

### Remaining Opportunities
- ChatSidebar: delegate chat selection on sidebar container
- Any component with per-instance `addEventListener` for click/hover on child elements

### Verification
- Run `npm test` to ensure all 109 test suites pass
- Use Chrome DevTools → Performance tab to compare event listener counts before/after
- Test on low-end device or with CPU throttling (4x)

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

# Real-Time WebSocket/STOMP & Offline PWA Sync Architecture

## Overview
Address the architectural gaps identified in the codebase analysis:

1. **Service Workers for PWA & Caching** — `pwaService.js` exists but `sw.js` is missing; no shell asset caching, no push notifications, no feed snapshot storage.
2. **Background Sync API** — `OfflineQueue` provides IndexedDB-backed mutation queue, but there is no `registration.sync.register()` integration or SW `sync` event listener to flush the queue on connectivity restore.
3. **STOMP/WebSocket Service as Singleton** — The existing `StompService` at `src/services/socket/StompService.js` should be enhanced to a standalone singleton that automatically handles WebSocket reconnects, heartbeats, and topic subscriptions, preventing components from managing WebSocket lifecycle directly.

## Status: IN_PROGRESS

### Step 1: Create Service Worker with Asset Caching and Background Sync Listener

**File:** `public/sw.js` (new file)

**Changes:**
- Implement `install` event with cache-first strategy for shell assets (HTML, CSS, JS bundles)
- Implement `activate` event to clean up old caches
- Implement `fetch` event with network-first for API calls and cache-first for static assets
- Implement `sync` event listener that registers on tag `sync-queue`
- Implement `push` event listener for push notifications
- Add `SKIP_WAITING` message handler for immediate activation

**Why:** The service worker script is the foundation for PWA caching and Background Sync. Without it, `pwaService.js` registration has no effect.

**Tests:** Create `test/sw.test.js` to verify:
- SW installs and caches shell assets
- SW activates and cleans old caches
- SW fetch event serves cached assets when offline
- SW sync event triggers queue flush
- SW push event shows notification

### Step 2: Enhance pwaService.js with Background Sync Registration

**File:** `src/services/pwaService.js`

**Changes:**
- After successful SW registration, check for `sync` API support
- Register background sync tag `sync-queue` if supported
- Add `registerBackgroundSync()` exported function
- Add `requestBackgroundSync()` helper that can be called from app code when mutations are queued

**Why:** The app needs to tell the SW when there are pending mutations to sync. The Background Sync API requires the app to call `registration.sync.register('sync-queue')` to trigger the SW `sync` event.

**Tests:** Update `test/services/pwaService.test.js` to verify:
- `registerBackgroundSync()` calls `registration.sync.register('sync-queue')`
- Graceful fallback when `sync` API is not supported
- `requestBackgroundSync()` works correctly

### Step 3: Integrate OfflineQueue with Background Sync

**File:** `src/services/socket/OfflineQueue.js`

**Changes:**
- After `enqueue()`, automatically call `pwaService.requestBackgroundSync()` to trigger SW sync
- Add `enqueueAndSync()` convenience method that enqueues and requests background sync
- Import `requestBackgroundSync` from `pwaService`

**Why:** When the app queues a mutation while offline, it should immediately tell the SW to prepare for background sync. When connectivity restores, the SW flushes the queue.

**Tests:** Update `test/services/OfflineQueue.test.js` to verify:
- `enqueue()` triggers background sync registration
- `enqueueAndSync()` works correctly
- Graceful fallback when SW/sync not available

### Step 4: Enhance StompService as Singleton WebSocket Hub

**File:** `src/services/socket/StompService.js`

**Changes:**
- Convert `StompService` to a singleton pattern with lazy initialization
- Automatic WebSocket reconnection on connection loss with exponential backoff
- Heartbeat management (subscribe/acknowledge heartbeats from the broker)
- Central topic subscription management — components subscribe via `stompService.subscribe('/topic/xxx')` instead of managing their own WebSocket connections
- Public API methods: `connect()`, `disconnect()`, `subscribe(topic, callback)`, `unsubscribe(topic)`, `send(destination, payload)`

**Why:** Components should not manage WebSocket connections, reconnects, or heartbeats directly. A singleton STOMP service provides a centralized store for real-time data, ensuring consistent connection state across the app and avoiding resource leaks from orphaned connections.

**Tests:** Verify singleton behavior (only one instance exists), reconnection after network loss, heartbeat handling, and that subscribed topics receive messages correctly.

### Step 5: Integrate OfflineQueue with Background Sync

**File:** `src/services/socket/OfflineQueue.js`

**Changes:**
- After `enqueue()`, automatically call `pwaService.requestBackgroundSync()` to trigger SW sync
- Add `enqueueAndSync()` convenience method that enqueues and requests background sync
- Import `requestBackgroundSync` from `pwaService`

**Why:** When the app queues a mutation while offline, it should immediately tell the SW to prepare for background sync. When connectivity restores, the SW flushes the queue.

**Tests:** Update `test/services/OfflineQueue.test.js` to verify:
- `enqueue()` triggers background sync registration
- `enqueueAndSync()` works correctly
- Graceful fallback when SW/sync not available

### Step 6: Run Full Test Suite and Fix Any Issues

**Actions:**
- Run `npm test` to execute all tests
- Fix any failing tests
- Ensure all new functionality is covered

## Enterprise Principles Reference

The following enterprise design principles guide the MVP decoupling refactoring. Each pattern includes how to apply it in vanilla JavaScript and its architectural purpose.

| Principle / Pattern | How to Apply in Vanilla JS | Architecture,Practical Purpose |
|---------------------|----------------------------|--------------------------------|
| **Single Responsibility (SRP)** | Separate DOM rendering from data fetching and WebSocket logic. View class only renders HTML; Service handles WebSocket data and API calls. | Component only renders HTML; Service handles WebSocket data. Ensures each component has one reason to change, making the codebase more maintainable and easier to test. |
| **Open/Closed Principle (OCP)** | Use Base View Classes that extend base capabilities (e.g., auto-cleanup of listeners, setProps/patchProps). Add new functionality by extending BaseView or overriding hooks rather than modifying existing core components. | Extend functionality without modifying existing core components. New presenters or view behaviors can be added by subclassing BaseView, keeping the foundation stable. |
| **Dependency Injection (DIP)** | Pass services (STOMP client, API client, Cache store) into view constructors rather than having views import them directly. Eases unit testing, mocking, and decoupled development. | Pass services into view constructors. Eases unit testing, mocking, and decoupled development. Services are injected via `presenter.injectServices(services)` or factory pattern, keeping views completely decoupled from concrete service implementations. |
| **Observer / Pub-Sub Pattern** | Use a centralized Event Bus to broadcast global events (e.g., POST_CREATED, WS_CONNECTED). Components publish/subscribe to events rather than calling each other's inner methods directly. | Prevents components from calling each other's inner methods directly. Provides loose coupling between components through a central event bus, enabling scalable cross-component communication. |
| **Flyweight / Delegation** | Use Event Delegation on long feeds (e.g., 1 listener on the feed container instead of 500 on buttons). Consolidate per-instance event handling to container-level delegation with `data-action` attributes. | Massive CPU and memory savings on low-end mobile devices. Reduces event listener count by ~67% (from ~1500 to ~500 for 500 posts), improving performance on resource-constrained devices. |
| **Virtual Scrolling / DOM Recycling** | Use an `IntersectionObserver` to render only visible posts and buffer zones. Dynamically remove off-screen elements. For a feed of 1000+ posts, keep only ~10-20 nodes in the DOM at any time. Measure approx. 80% memory reduction and smoother 60 FPS scrolling on budget devices. | Social feeds can stretch to thousands of posts. Never keep thousands of nodes in the DOM. Use IntersectionObserver to render only visible posts and buffer zones, dynamically removing off-screen elements. Critical for maintaining 60 FPS on both desktop and mobile. |
| **UI Thread Offloading (Web Workers)** | Offload heavy tasks (JSON parsing of large STOMP payloads, image compression, search indexing) to `Worker` objects. Use `postMessage` to communicate results back to the main thread. Keep the UI main thread free for rendering and event handling, preventing stutters during data-intensive operations. | Offload heavy tasks (JSON parsing of large STOMP payloads, image compression, search indexing) to Web Workers so the UI main thread never stutters. Essential for complex data processing without blocking the UI. |
| **CSS-First Rendering** | Use hardware-accelerated CSS properties (`transform`, `opacity`) for animations rather than JS loops or layout-triggering properties (`top`, `left`, `height`). Prefers `will-change` for indicating browser which properties will be animated. Avoids expensive layout thrashing and leverages GPU acceleration for buttery-smooth 60 FPS animations. | Use hardware-accelerated CSS properties (transform, opacity) for animations rather than JS loops or layout-triggering properties (top, left, height). Leverages GPU acceleration for smooth 60 FPS animations on both desktop and mobile. |
| **Explicit Lifecycle** | Every class follows a strict pipeline: instantiate -> render -> bindEvents -> destroy. Implement `BaseView` lifecycle hooks (`onInit`, `onDestroy`, `setProps`) to ensure predictable component behavior and proper resource cleanup. | Every class follows a strict pipeline: instantiate -> render -> bindEvents -> destroy. Ensures predictable component lifecycle and prevents resource leaks from improper teardown. |
| **Event Delegation** | Instead of attaching event listeners to individual inner elements, attach a single listener to the View's root container element. Use `data-action` attributes and `createDelegationTracker` / `this.delegate()` helper to dispatch to appropriate handlers. | Instead of attaching event listeners to individual inner elements, attach a single listener to the View's root container element. Dramatically reduces event listener count and improves performance, especially on low-end devices. |
| **Automatic Cleanup (Memory Leak Prevention)** | Every View tracks its child components, subscriptions, and DOM listeners so it can completely tear them down when unmounted. Use `autoDispose()` to register cleanup callbacks, and ensure `destroy()` recursively removes children and removes all event listeners. | Every View tracks its child components, subscriptions, and DOM listeners so it can completely tear them down when unmounted. Prevents memory leaks from orphaned subscriptions and event listeners, especially critical for single-page apps with frequent navigation. |
| **Data-Driven Props & Re-rendering** | Views accept data via their constructor or setter methods, updating only the affected DOM nodes rather than replacing the entire subtree. Implement `setProps(partial)` on BaseView that merges new props and calls an overridable `patchProps(prevProps, nextProps)` hook for incremental updates. | Views accept data via their constructor or setter methods, updating only the affected DOM nodes rather than replacing the entire subtree. Enables efficient re-rendering without full DOM reconstruction, keeping the UI fast even with frequent data changes. |
| **Preventing Memory Leaks** | Always call `destroy()` on a view when navigating away. `destroy()` must recursively call `destroy()` on all items in `this.children` and execute all callbacks in `this.disposers`. | Always call `destroy()` on a view when navigating away. `destroy()` must recursively tear down all child views and execute all registered disposal callbacks, preventing memory leaks from orphaned subscriptions and DOM references. |
| **Avoid Heavy Repaints** | When a component's state changes, avoid re-running `this.render()`. Update specific targeted DOM elements directly (e.g., `element.querySelector('.count').textContent = newCount`). | When a component's state changes, avoid re-running `this.render()`. Update specific targeted DOM elements directly rather than full re-render cycles, preventing expensive layout thrashes and maintaining 60 FPS. |
| **Cross-Component Communication** | Views should never directly import or manipulate other sibling views. Use a centralized `EventBus` or pass callback handlers (`onLike`, `onReply`) through props. | Views should never directly import or manipulate other sibling views. Use a centralized EventBus or pass callback handlers through props, ensuring loose coupling and scalable cross-component communication. |
| **DOM Element Referencing** | Scope all DOM element lookups inside the class using `this.element.querySelector(...)` instead of global `document.querySelector(...)`. | Scope all DOM element lookups inside the class using `this.element.querySelector(...)` instead of global `document.querySelector(...)`. Prevents global namespace pollution and ensures DOM queries are properly scoped to the view's container. |
| **Styling & CSS Separation** | Use standard CSS files with strict class naming conventions (BEM pattern like `.feed-card__button--active`) or CSS Modules bundled via Vite/Webpack. | Use standard CSS files with strict class naming conventions (BEM pattern) or CSS Modules for scoped component styling. Separates styling from component logic and enables modern CSS encapsulation. |

---

*Document created: 2026-09-01*
*Last updated: 2026-09-01*

## React Hooks vs Vanilla JS MVP Architecture Comparison

In **React**, custom hooks achieve decoupling by isolating state and side-effect logic from JSX rendering. In a pure Vanilla JavaScript Light View Class architecture, we achieve this exact same boundary using the **Model-View-Presenter (MVP) pattern** or the **Controller Strategy pattern**.

### The Decoupling Boundary

| Concern | React (Custom Hooks) | Vanilla JS (MVP / Controller) |
|---|---|---|
| **State Management** | `useState`, `useReducer` hooks isolate state logic | `Presenter` class holds component state; View is "dumb" render engine |
| **Side Effects** | `useEffect` handles API calls, subscriptions, timers | `Presenter` handles STOMP subscriptions, API calls, data transformation |
| **JSX Rendering** | Return JSX from hook or component function | View class implements `template()`, `render()`, `patchProps()` methods |
| **Dependency Injection** | Hooks receive dependencies as arguments | Presenter receives services via `injectServices(services)` or constructor |
| **Testing** | Mock hooks and test logic in isolation | Mock View interface, inject mock services, test Presenter state transitions |

### Architectural Layout: MVP Pattern for Light Views

```text
User Interactions (Clicks/Inputs)
  │
  ▼
┌─────────────────────────────────────┐
│                                     │
▼                                     │
┌──────────────┐    Calls Methods    ┌──┴───────────┐    Updates State/Calls    ┌──────────────┐
│  Light View  │ ──────────────────► │  Presenter   │ ───────────────────────► │ Services/Bus │
│ (DOM Render) │ ◄────────────────── │ (Pure Logic) │ ◄─────────────────────── │ (STOMP/Store)│
└──────────────┘    Updates UI via   └──────────────┘    Emits Data / Events    └──────────────┘
                     Interface
```

### View (FeedCardView.js)

- Only knows how to render HTML
- Captures raw DOM events (click, input, submit)
- Exposes update methods (e.g., `setLikeCount(count)`, `showEditForm()`)
- **Zero business logic** — no API calls, no STOMP handlers, no state management

### Presenter (FeedCardPresenter.js)

- Pure JavaScript object — **no DOM access**
- Holds business rules and component state
- Handles STOMP/API payloads and data transformations
- Calls methods on the View to update DOM (e.g., `view.setLikeCount(count)`)
- Emits data/events via EventBus or callback handlers
- Auto-disposes all subscriptions via `autoDispose()`

### Services (StompService.js, EventBus.js, FeedService.js)

- Injected directly into the Presenter via **Dependency Injection (DIP)**
- STOMP service manages WebSocket connection, reconnects, heartbeats
- EventBus service handles cross-component communication
- Feed service handles API requests and response transformations

### Before (React-like pattern directly in View class ❌)

```javascript
export class FeedCardView extends BaseView {
  constructor({ post }) {
    super({ post });
    this._postData = feedService(post);          // ❌ Business logic in view
    this._handleLikeClick = (event) => {         // ❌ Side effect in view
      feedService.likePost(this.props.post.id);
      this.setLikeCount(++this._likeCount);
    };
  }

  bindEvents() {
    this.element.addEventListener('click', this._handleLikeClick);
  }
}
```

### After (MVP pattern ✅)

**View (FeedCardView.js):**
```javascript
export class FeedCardView extends BaseView {
  constructor(props) {
    super(props);
    // No business logic, no service calls, no event handlers
  }

  template() {
    return `<div class="feed-card">...</div>`;
  }

  bindEvents() {
    // Only capture raw DOM events, delegate to presenter callbacks
    this.element.addEventListener('click', (event) =>
      this.props.onLikeClick?.(event)
    );
  }

  // Expose update methods for Presenter to call
  setLikeCount(count) { this._likeCountEl.textContent = count; }
  showEditForm() { /* DOM-only toggle */ }
  hideEditForm() { /* DOM-only toggle */ }
}
```

**Presenter (FeedCardPresenter.js):**
```javascript
import { BasePresenter } from '@/core/BasePresenter';

export class FeedCardPresenter extends BasePresenter {
  constructor(view, { props, services }) {
    super(view, { props });
    this.services = services;
    this.state = { likeCount: 0 };
  }

  onInit() {
    // Business logic lives here
    this._unsubscribe = this.services.stomp.on(
      'POST_LIKE',
      (postId) => this._handleLikeServerResponse(postId)
    );
    this.autoDispose(this._unsubscribe); // Automatic cleanup
  }

  _handleLikeServerResponse(postId) {
    if (postId === this.props.post.id) {
      this.services.feed.likePost(this.props.post.id);
      this.state.likeCount += 1;
      this.view.setLikeCount(this.state.likeCount);
    }
  }

  destroy() {
    this._unsubscribe();
    super.destroy();
  }
}
```

### Key Benefits of This Approach

| Benefit | React Hooks | Vanilla JS MVP |
|---|---|---|
| **Separation of Concerns** | Hooks separate state/side-effects from JSX | Presenter separates business logic from DOM render |
| **Testability** | Test hooks in isolation | Test Presenter with mock View + mock Services |
| **Zero DOM Access in Logic** | useEffect can access DOM but shouldn't | Presenter has no DOM reference — pure JS |
| **Dependency Injection** | Custom hooks receive deps as args | Presenter.injectServices(services) or constructor |
| **Lifecycle Management** | useEffect cleanup return | BasePresenter.destroy() auto-disposes all |
| **Framework Independence** | React-specific | Vanilla JS, works with any DOM library |

This exact same decoupling boundary that React achieves with custom hooks is achieved in the Vanilla JS architecture with the MVP pattern — keeping the View "dumb" and the Presenter smart.

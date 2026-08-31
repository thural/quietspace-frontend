# OCP Remediation Plan: Open/Closed Principle Improvements

## Status: NOT STARTED

## Objective

Eliminate hardcoded type-dispatch patterns (switch/if-else) across the codebase by introducing registries, strategy maps, and configuration injection. Order implementation from least to most cascading impact (fewest dependents first).

## Dependency Graph (Implementation Order)

| Phase | Target | Dependents | Risk |
|-------|--------|-----------|------|
| 1 | Shared constants + EventBus fix | 0 new, 6 existing | Minimal — additive only |
| 2 | useChatSocket handler registry | 1 | Low — single consumer |
| 3 | NotificationList registry | 1 | Low — single consumer |
| 4 | SettingContainer registry | 1 | Low — single consumer |
| 5 | MessageList registry | 1 | Low — single consumer |
| 6 | CommentPanel registry | 1 | Low — single consumer |
| 7 | PostListBox registry | 3 | Moderate — 3 consumers |
| 8 | PostInteractions extensibility | 1 | Low — single consumer |
| 9 | PostContent extensibility | 1 | Low — single consumer |
| 10 | AuthContainer registry | 1 | Low — single consumer |
| 11 | notificationUtils refactoring | 3 | Moderate — 3 consumers |
| 12 | queryCache configurability | 13 | High — widest impact |
| 13 | Router middleware pipeline | 1 | Low — single consumer |
| 14 | PWA service configurability | 1 | Low — single consumer |
| 15 | bootstrap.js service registry | 1 | Low — single consumer |

---

## Phase 1: Shared Constants + EventBus Fix

**Dependents affected:** 0 new files, 6 existing EventBus consumers (no API change)

### Step 1.1: Add missing `STOMP_STATE_CHANGED` to EVENT constant

**File:** `src/core/EventBus.js`

The `StompService` emits `EVENT.STOMP_STATE_CHANGED` but this constant doesn't exist in the frozen `EVENT` object, causing events to dispatch to `undefined`.

**Change:** Add `STOMP_STATE_CHANGED: 'app:stomp:stateChanged'` to the `EVENT` object before the closing brace.

### Step 1.2: Create shared constants module

**New file:** `src/constants/domainTypes.js`

Extract duplicated enums into a single source of truth:
- `AuthPages` (currently duplicated in `loginFormService.js`, `signupFormService.js`, `activationFormService.js`, `AuthContainer.js`)
- `NotificationCategory` (currently inline in `NotificationContainer.js` and `notificationUtils.js`)

```js
export const AuthPages = Object.freeze({
  LOGIN: 'LOGIN',
  SIGNUP: 'SIGNUP',
  ACTIVATION: 'ACTIVATION',
});

export const NotificationCategory = Object.freeze({
  ALL: 'all',
  REQUESTS: 'requests',
  REPLIES: 'replies',
  REPOSTS: 'reposts',
  MENTIONS: 'mentions',
});
```

### Step 1.3: Update consumers to import from shared constants

**Files to update (4):**
- `src/components/auth/AuthContainer.js` — import `AuthPages` from `@/constants/domainTypes`
- `src/services/hook/auth/loginFormService.js` — import `AuthPages` from `@/constants/domainTypes`
- `src/services/hook/auth/signupFormService.js` — import `AuthPages` from `@/constants/domainTypes`
- `src/services/hook/auth/activationFormService.js` — import `AuthPages` from `@/constants/domainTypes`

Remove the local `const AuthPages = {...}` definitions from each file.

### Step 1.4: Tests + Commit

- Run `NODE_OPTIONS=--experimental-vm-modules npx jest` — all tests must pass
- `npm run build` — must pass
- Commit: `fix: add STOMP_STATE_CHANGED event constant and extract shared domain types`

---

## Phase 2: useChatSocket Handler Registry

**Dependents:** 1 (`src/bootstrap.js`)
**Current violation:** Hardcoded `switch` on `SocketEventType` (6 cases + default throw)

### Step 2.1: Create handler registry

**File:** `src/services/socket/useChatSocket.js`

Replace the `switch` statement with a `Map`-based registry:

```js
// At module level, after imports:
const eventHandlers = new Map();

// Registration function (exported for external use)
export const registerChatEventHandler = (eventType, handler) => {
  eventHandlers.set(eventType, handler);
};

// Register existing handlers
eventHandlers.set(SocketEventType.CONNECT, handleOnlineUser);
eventHandlers.set(SocketEventType.DISCONNECT, handleOnlineUser);
eventHandlers.set(SocketEventType.DELETE_MESSAGE, handleDeleteMessage);
eventHandlers.set(SocketEventType.SEEN_MESSAGE, handleSeenMessage);
eventHandlers.set(SocketEventType.LEFT_CHAT, handleLeftChat);
eventHandlers.set(SocketEventType.EXCEPTION, handleChatException);
```

### Step 2.2: Replace switch with registry lookup

In the `onSubscribe` function, replace:

```js
switch (eventType) {
  case SocketEventType.CONNECT:
  case SocketEventType.DISCONNECT:
    return handleOnlineUser(chatEvent);
  // ... etc
  default:
    throw new Error("(!) ChatEventType value is unknown");
}
```

With:

```js
const handler = eventHandlers.get(eventType);
if (handler) {
  return handler(chatEvent);
} else {
  console.warn(`No handler registered for chat event type: ${eventType}`);
}
```

### Step 2.3: Tests + Commit

- Verify `bootstrap.js` still works (it only calls `useChatSocket()` which is unchanged)
- Run full test suite
- Commit: `refactor: replace useChatSocket switch-case with handler registry`

---

## Phase 3: NotificationList Registry

**Dependents:** 1 (`src/App.js`)
**Current violation:** `getNotificationCard()` switch on `NotificationType` (7 cases + default null)

### Step 3.1: Create notification card registry

**File:** `src/components/notification/list/NotificationList.js`

Replace the `getNotificationCard` switch with a registry map:

```js
import { CommentNotificationView } from '../fragments/CommentNotification.js';
import { FollowNotificationView } from '../fragments/FollowNotification.js';
import { PostNotificationView } from '../fragments/PostNotification.js';
import { NotificationType } from '@/api/schemas/notification.js';

const NOTIFICATION_CARD_REGISTRY = {
  [NotificationType.COMMENT_REACTION]: CommentNotificationView,
  [NotificationType.COMMENT_REPLY]: CommentNotificationView,
  [NotificationType.FOLLOW_REQUEST]: FollowNotificationView,
  [NotificationType.POST_REACTION]: PostNotificationView,
  [NotificationType.COMMENT]: PostNotificationView,
  [NotificationType.REPOST]: PostNotificationView,
  [NotificationType.MENTION]: PostNotificationView,
};

function getNotificationCard(notification) {
  const ViewClass = NOTIFICATION_CARD_REGISTRY[notification.type];
  return ViewClass ? new ViewClass({ notification }) : null;
}
```

### Step 3.2: Export registry for extensibility (optional)

```js
export const registerNotificationCard = (type, ViewClass) => {
  NOTIFICATION_CARD_REGISTRY[type] = ViewClass;
};
```

### Step 3.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace NotificationList switch with card registry`

---

## Phase 4: SettingContainer Registry

**Dependents:** 1 (`src/pages/settings/SettingsPage.js`)
**Current violation:** Hardcoded tabs array + long if/else chain for content rendering

### Step 4.1: Create settings tab registry

**File:** `src/components/settings/SettingContainer.js`

Extract the tab configuration and content rendering into a registry:

```js
import { ProfilePhotoModifierView } from './ProfilePhotoModifier.js';
import { SettingsPanelView } from './SettingsPanel.js';
import { SwitchStyledView } from '../shared/SwitchStyled.js';
import { TypographyView } from '../shared/Typography.js';

const SETTINGS_TAB_REGISTRY = {
  profile: {
    label: 'Profile',
    render: (container, data, instances) => {
      const { settings, handleChange } = data;

      const photoModifier = new ProfilePhotoModifierView();
      container.appendChild(photoModifier.render());
      instances.push(photoModifier);

      const bioLabel = new TypographyView({ type: 'h4', textContent: 'Bio' });
      container.appendChild(bioLabel.render());
      instances.push(bioLabel);

      const bioInput = document.createElement('textarea');
      bioInput.name = 'bio';
      bioInput.value = settings?.bio || '';
      bioInput.style.cssText = 'width:100%;min-height:5rem;padding:0.75rem;border-radius:1rem;border:1px solid #dcdcdc;background:#fafafa;';
      bioInput.addEventListener('change', (e) => handleChange({ target: { name: 'bio', value: e.target.value } }));
      container.appendChild(bioInput);
    },
  },
  privacy: {
    label: 'Privacy',
    render: (container, data, instances) => {
      const { settings, isPending, handleSwitchChange, handleSubmit } = data;

      const privacyPanel = new SettingsPanelView({ label: 'Privacy Settings', isPending, handleSubmit });
      container.appendChild(privacyPanel.render());
      instances.push(privacyPanel);

      const toggle = new SwitchStyledView({
        checked: settings?.isPrivateAccount || false,
        handleChange: handleSwitchChange,
        label: PRIVACY_DESCRIPTION,
      });
      container.appendChild(toggle.render());
      instances.push(toggle);
    },
  },
};
```

### Step 4.2: Replace if/else chain with registry lookup

In `mountChildren()`, replace the `if/else if/else` chain with:

```js
const tabConfig = SETTINGS_TAB_REGISTRY[this._currentTab];
if (tabConfig) {
  tabConfig.render(panel, this._data, this._panelInstances);
} else {
  const placeholder = document.createElement('p');
  placeholder.textContent = `${this._currentTab} settings`;
  placeholder.style.textAlign = 'center';
  panel.appendChild(placeholder);
}
```

### Step 4.3: Derive tabs array from registry keys

```js
const tabs = Object.keys(SETTINGS_TAB_REGISTRY);
```

### Step 4.4: Export registry for extensibility

```js
export const registerSettingsTab = (key, config) => {
  SETTINGS_TAB_REGISTRY[key] = config;
};
```

### Step 4.5: Tests + Commit

- Run full test suite
- Commit: `refactor: replace SettingContainer if/else with settings tab registry`

---

## Phase 5: MessageList Registry

**Dependents:** 1 (`src/components/chat/message/ChatPanel.js`)
**Current violation:** String-prefix `##MP##` detection + inline DOM rendering

### Step 5.1: Create message renderer registry

**File:** `src/components/chat/message/MessageList.js`

```js
import { extractId } from '@/utils/stringUtils.js';

const MESSAGE_RENDERERS = [
  {
    match: (message) => message.text?.startsWith('##MP##'),
    render: (message, style) => {
      const postId = extractId(message.text);
      const el = document.createElement('div');
      el.style.cssText = 'max-width:200px;position:relative;border:#a1a1a1 solid 1px;margin:.3rem 0;display:flex;padding:0.8rem;cursor:pointer;flex-flow:column nowrap;border-radius:1rem;justify-items:center;background-color:#333333;box-shadow:0px 0px 16px -16px;';
      Object.assign(el.style, style);
      el.textContent = `Post: ${postId}`;
      return el;
    },
  },
];

export const registerMessageRenderer = (renderer) => {
  MESSAGE_RENDERERS.unshift(renderer);
};

function renderMessage(message, style) {
  for (const renderer of MESSAGE_RENDERERS) {
    if (renderer.match(message)) {
      return renderer.render(message, style);
    }
  }
  // Default: MessageBoxView
  const msg = new MessageBoxView({ message, style });
  const wrapper = document.createElement('div');
  wrapper.appendChild(msg.render());
  return { element: wrapper, child: msg };
}
```

### Step 5.2: Replace inline rendering with registry lookup

In `mountChildren()`, replace the `if/else` with:

```js
this.props.messages.forEach((message) => {
  const appliedStyle = getAppliedStyle(message.senderId, this.props.signedUserId);
  const result = renderMessage(message, appliedStyle);
  if (result.child) this.children.push(result.child);
  messageEls.push(result.element || result);
});
```

### Step 5.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace MessageList inline rendering with message renderer registry`

---

## Phase 6: CommentPanel Registry

**Dependents:** 1 (`src/components/feed/PostContainer.js`)
**Current violation:** `if/else` on `comment.parentId` to pick CommentBox vs CommentReply

### Step 6.1: Create comment renderer registry

**File:** `src/components/feed/comment/CommentPanel.js`

```js
import { CommentBoxView } from './Comment.js';
import { CommentReplyView } from './CommentReply.js';

const COMMENT_RENDERERS = [
  {
    match: (comment) => !comment.parentId,
    render: (comment, context) => new CommentBoxView({ comment }),
  },
  {
    match: (comment) => !!comment.parentId,
    render: (comment, context) => {
      const repliedComment = context.comments.find(c => c.id === comment.parentId);
      return new CommentReplyView({ comment, repliedComment });
    },
  },
];

export const registerCommentRenderer = (renderer) => {
  COMMENT_RENDERERS.unshift(renderer);
};
```

### Step 6.2: Replace if/else with registry lookup

```js
this._comments.data?.content.forEach(comment => {
  for (const renderer of COMMENT_RENDERERS) {
    if (renderer.match(comment)) {
      const child = renderer.render(comment, { comments: this._comments.data.content });
      this.element.appendChild(child.render());
      this.children.push(child);
      break;
    }
  }
});
```

### Step 6.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace CommentPanel if/else with comment renderer registry`

---

## Phase 7: PostListBox Registry

**Dependents:** 3 (`FeedContainer.js`, `ProfileTabs.js`, `UserProfileTabs.js`)
**Current violation:** `if/else` on `post.repost` to pick PostCard vs RepostCard

### Step 7.1: Create post card registry

**File:** `src/components/feed/post/PostList.js`

```js
import { PostCardView } from './PostCard';
import RepostCard from '../repost/RepostCard';

const POST_CARD_REGISTRY = {
  post: PostCardView,
  repost: RepostCard,
};

export const registerPostCard = (type, ViewClass) => {
  POST_CARD_REGISTRY[type] = ViewClass;
};
```

### Step 7.2: Replace if/else with registry lookup

```js
renderItem: (post) => {
  const cardType = post.repost ? 'repost' : 'post';
  const ViewClass = POST_CARD_REGISTRY[cardType] || PostCardView;
  const card = new ViewClass({ post });
  return {
    mount(c) { c.appendChild(card.render()); },
    destroy() { card.destroy(); }
  };
},
```

### Step 7.3: Tests + Commit

- Verify `FeedContainer`, `ProfileTabs`, `UserProfileTabs` still work (they import PostListBox, not PostListBoxView)
- Run full test suite
- Commit: `refactor: replace PostListBox if/else with post card registry`

---

## Phase 8: PostInteractions Extensibility

**Dependents:** 1 (`src/components/feed/post/PostCard.js`)
**Current violation:** Fixed 5 interaction buttons, no way to add new ones

### Step 8.1: Make interactions configurable via props

**File:** `src/components/feed/fragments/PostInteractions.js`

Accept an `interactions` array prop that defines which buttons to render:

```js
const DEFAULT_INTERACTIONS = [
  { type: 'like', ViewClass: LikeToggleView, getProps: (p) => ({ userReaction: p.post?.userReaction }) },
  { type: 'dislike', ViewClass: DislikeToggleView, getProps: (p) => ({ userReaction: p.post?.userReaction }) },
  { type: 'comment', ViewClass: CommentToggleView, getProps: (p) => ({ hasCommented: p.hasCommented }) },
  { type: 'share', ViewClass: ShareMenuView, getProps: (p) => ({ handleShareClick: p.toggleShareForm, handleRepostClick: p.toggleRepostForm }) },
  { type: 'stats', ViewClass: PostStatsView, getProps: (p) => ({ post: p.post, commentCount: p.commentCount }) },
];

export class PostInteractionsView extends BaseView {
  constructor(props = {}) {
    super({ ...props, interactions: props.interactions || DEFAULT_INTERACTIONS });
  }

  mountChildren() {
    this.props.interactions.forEach(({ ViewClass, getProps }) => {
      const child = new ViewClass(getProps(this.props));
      this.element.appendChild(child.render());
      this.children.push(child);
    });
  }
}
```

### Step 8.2: Backward compatibility

Default `interactions` to `DEFAULT_INTERACTIONS` when not provided. Existing `PostCard` code works unchanged.

### Step 8.3: Tests + Commit

- Run full test suite
- Commit: `refactor: make PostInteractions configurable via interactions array prop`

---

## Phase 9: PostContent Extensibility

**Dependents:** 1 (`src/components/feed/post/PostCard.js`)
**Current violation:** Hardcoded text + photo + poll composition

### Step 9.1: Make content blocks configurable

**File:** `src/components/feed/fragments/PostContent.js`

```js
const DEFAULT_CONTENT_BLOCKS = [
  { type: 'text', render: (post, el) => {
    const textEl = document.createElement('p');
    textEl.textContent = post?.text || '';
    textEl.className = 'mt-4 mb-4 whitespace-prewrap';
    el.appendChild(textEl);
  }},
  { type: 'photo', match: (post) => !!post?.photo, render: (post, el, children) => {
    const photo = new PhotoDisplayView({ photoResponse: post.photo });
    el.appendChild(photo.render());
    children.push(photo);
  }},
  { type: 'poll', match: (post) => !!post?.poll, render: (post, el, children) => {
    const poll = new PollBoxView({ postId: post.id, pollData: post.poll });
    el.appendChild(poll.render());
    children.push(poll);
  }},
];

export const registerContentBlock = (block) => {
  DEFAULT_CONTENT_BLOCKS.push(block);
};
```

### Step 9.2: Replace hardcoded blocks with configurable list

```js
mountChildren() {
  if (this.props.handleContentClick) {
    this.element.addEventListener('click', (e) => this.props.handleContentClick(e));
  }

  const blocks = this.props.contentBlocks || DEFAULT_CONTENT_BLOCKS;
  blocks.forEach(block => {
    if (block.match && !block.match(this.props.post)) return;
    block.render(this.props.post, this.element, this.children);
  });
}
```

### Step 9.3: Tests + Commit

- Run full test suite
- Commit: `refactor: make PostContent configurable via contentBlocks prop`

---

## Phase 10: AuthContainer Registry

**Dependents:** 1 (`src/pages/auth/AuthPage.js`)
**Current violation:** if/else chain on `AuthPages` to pick LoginForm, SignupForm, ActivationForm

### Step 10.1: Create auth form registry

**File:** `src/components/auth/AuthContainer.js`

```js
import { AuthPages } from '@/constants/domainTypes';

const AUTH_FORM_REGISTRY = {
  [AuthPages.LOGIN]: LoginFormView,
  [AuthPages.SIGNUP]: SignupFormView,
  [AuthPages.ACTIVATION]: ActivationFormView,
};

export const registerAuthForm = (page, ViewClass) => {
  AUTH_FORM_REGISTRY[page] = ViewClass;
};
```

### Step 10.2: Replace if/else with registry lookup

In `_renderForm()`:

```js
const FormClass = AUTH_FORM_REGISTRY[this._authState.page];
if (FormClass) {
  this._currentForm = new FormClass({
    setAuthState: (s) => this._setAuthState(s),
    authState: this._authState,
  });
}
```

### Step 10.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace AuthContainer if/else with auth form registry`

---

## Phase 11: notificationUtils Refactoring

**Dependents:** 3 (`NotificationList.js`, `CommentNotification.js`, `PostNotification.js`)
**Current violation:** `genNotificationText` and `pickNotificationFilter` both use switch statements

### Step 11.1: Replace genNotificationText switch with map

**File:** `src/utils/notificationUtils.js`

```js
const NOTIFICATION_TEXT_MAP = {
  [NotificationType.POST_REACTION]: 'reacted to your post',
  [NotificationType.COMMENT]: 'commented on your post',
  [NotificationType.REPOST]: 'reposted your post',
  [NotificationType.COMMENT_REPLY]: 'replied to your comment',
  [NotificationType.COMMENT_REACTION]: 'reacted to your comment',
  [NotificationType.MENTION]: 'mentioned you',
};

export const genNotificationText = (type) => {
  return NOTIFICATION_TEXT_MAP[type] || 'invalid notification type';
};

export const registerNotificationText = (type, text) => {
  NOTIFICATION_TEXT_MAP[type] = text;
};
```

### Step 11.2: Replace pickNotificationFilter switch with map

```js
const NOTIFICATION_FILTER_MAP = {
  [NotificationCategory.ALL]: noFilter,
  [NotificationCategory.REPLIES]: replyFilter,
  [NotificationCategory.REPOSTS]: repostFilter,
  [NotificationCategory.REQUESTS]: requestFilter,
  [NotificationCategory.MENTIONS]: mentionFilter,
};

export const pickNotificationFilter = (category) => {
  return NOTIFICATION_FILTER_MAP[category] || noFilter;
};

export const registerNotificationFilter = (category, filter) => {
  NOTIFICATION_FILTER_MAP[category] = filter;
};
```

### Step 11.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace notificationUtils switch statements with maps`

---

## Phase 12: queryCache Configurability

**Dependents:** 13 (highest impact — all data services and query caches)
**Current violation:** Hardcoded `DEFAULT_TTL`, `DEFAULT_MAX_SIZE`, `GC_SWEEP_INTERVAL`

### Step 12.1: Add configuration parameter to createQueryClient

**File:** `src/core/queryCache.js`

**Strategy:** Add an optional config parameter. Existing callers pass nothing and get current defaults (backward compatible).

```js
const DEFAULT_CONFIG = {
  maxSize: 500,
  defaultTTL: 5 * 60 * 1000,
  gcInterval: 60 * 1000,
};

export function createQueryClient(config = {}) {
  const { maxSize, defaultTTL, gcInterval } = { ...DEFAULT_CONFIG, ...config };
  const cache = new Map();
  let gcTimer = null;

  // ... use maxSize, defaultTTL, gcInterval instead of hardcoded constants

  return { getQueryData, setQueryData, removeQueryData, invalidateQueries, getCacheSize, clearQueryCache };
}
```

### Step 12.2: Keep module-level singleton for backward compatibility

```js
const defaultClient = createQueryClient();
export const { getQueryData, setQueryData, removeQueryData, invalidateQueries, getCacheSize, clearQueryCache } = defaultClient;
```

### Step 12.3: Tests + Commit

- All 13 existing consumers import the module-level singleton — no changes needed
- Add test for `createQueryClient` with custom config
- Run full test suite
- Commit: `feat: make queryCache configurable via createQueryClient options`

---

## Phase 13: Router Middleware Pipeline

**Dependents:** 1 (`src/App.js`)
**Current violation:** Single `onBeforeNavigate` callback, no middleware chain

### Step 13.1: Add middleware support

**File:** `src/core/Router.js`

```js
class Router {
  constructor({ routes, rootElement, onNotFound }) {
    // ... existing
    this._middlewares = [];
  }

  use(middleware) {
    this._middlewares.push(middleware);
    return this; // chainable
  }

  async _runMiddlewares(pathname) {
    for (const middleware of this._middlewares) {
      const result = await middleware(pathname, this._routes);
      if (result === false) return false; // abort navigation
    }
    return true;
  }
}
```

### Step 13.2: Integrate middleware into navigate

```js
async navigate(pathname) {
  if (!this._initialized) { /* ... */ }

  const allowed = await this._runMiddlewares(pathname);
  if (!allowed) return;

  // ... existing navigation logic
}
```

### Step 13.3: Backward compatibility

Existing `onBeforeNavigate` callback continues to work. Middlewares run before it.

### Step 13.4: Tests + Commit

- Run full test suite
- Commit: `feat: add middleware pipeline to Router`

---

## Phase 14: PWA Service Configurability

**Dependents:** 1 (`src/main.js`)
**Current violation:** Hardcoded `/sw.js` path, hardcoded scope

### Step 14.1: Accept configuration

**File:** `src/services/pwaService.js`

```js
const DEFAULT_PWA_CONFIG = {
  swPath: '/sw.js',
  scope: '/',
};

export function createPwaService(config = {}) {
  const { swPath, scope } = { ...DEFAULT_PWA_CONFIG, ...config };
  // ... use swPath and scope instead of hardcoded values
}

// Default instance for backward compatibility
const pwaService = createPwaService();
export default pwaService;
```

### Step 14.2: Tests + Commit

- Run full test suite
- Commit: `feat: make pwaService configurable via options`

---

## Phase 15: bootstrap.js Service Registry

**Dependents:** 1 (`src/App.js`)
**Current violation:** Every new global service requires modifying `initializeServices()`

### Step 15.1: Create service registration pattern

**File:** `src/bootstrap.js`

```js
const serviceInitializers = [];

export const registerService = (name, initFn) => {
  serviceInitializers.push({ name, initFn });
};

// Self-registration: each service module calls registerService at import time
// Or explicit registration here:

registerService('stomp', () => StompService.connect());
registerService('chatSocket', () => useChatSocket());
registerService('notifications', () => useNotification());
registerService('userStatus', () => userStatusSocketService());
registerService('notificationData', () => getNotifications());
registerService('chatData', () => getChats());
registerService('tokenRefresh', () => {
  const { loadAccessToken } = tokenRefreshService();
  loadAccessToken();
});

export function initializeServices() {
  serviceInitializers.forEach(({ name, initFn }) => {
    try {
      initFn();
    } catch (error) {
      console.error(`Failed to initialize service: ${name}`, error);
    }
  });
}
```

### Step 15.2: Tests + Commit

- Verify `App.js` still calls `initializeServices()` correctly
- Run full test suite
- Commit: `refactor: add service registration pattern to bootstrap.js`

---

## Verification Checklist

After each phase:
1. `npm run build` — must pass
2. `NODE_OPTIONS=--experimental-vm-modules npx jest` — all tests pass
3. No regressions in manual smoke test

After all phases:
1. Verify all 7 type-dispatch points are now registry-based
2. Verify all `AuthPages` imports come from `@/constants/domainTypes`
3. Verify `queryCache` can be instantiated with custom config
4. Verify Router middleware pipeline works
5. Run full test suite: `NODE_OPTIONS=--experimental-vm-modules npx jest --forceExit`

## Success Criteria

- ✅ Zero hardcoded `switch` statements for type dispatch in components
- ✅ Zero duplicated `AuthPages` enum definitions
- ✅ All 7 type-dispatch points use registry/map pattern
- ✅ `queryCache` supports custom TTL, maxSize, gcInterval
- ✅ Router supports middleware pipeline
- ✅ EventBus `STOMP_STATE_CHANGED` constant exists
- ✅ All existing tests pass (665+)
- ✅ `npm run build` succeeds
- ✅ Each phase committed separately with descriptive message

## Files Modified Summary

| Phase | Files Modified | Files Created |
|-------|---------------|--------------|
| 1 | `EventBus.js`, `AuthContainer.js`, 3 auth services | `constants/domainTypes.js` |
| 2 | `useChatSocket.js` | — |
| 3 | `NotificationList.js` | — |
| 4 | `SettingContainer.js` | — |
| 5 | `MessageList.js` | — |
| 6 | `CommentPanel.js` | — |
| 7 | `PostList.js` | — |
| 8 | `PostInteractions.js` | — |
| 9 | `PostContent.js` | — |
| 10 | `AuthContainer.js` | — |
| 11 | `notificationUtils.js` | — |
| 12 | `queryCache.js` | — |
| 13 | `Router.js` | — |
| 14 | `pwaService.js` | — |
| 15 | `bootstrap.js` | — |

**Total: ~20 files modified, 1 file created**

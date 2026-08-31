# OCP Remediation Plan: Open/Closed Principle Improvements

## Status: NOT STARTED

## Objective

Eliminate hardcoded type-dispatch patterns (switch/if-else) and hardcoded configuration across the codebase by introducing registries, strategy maps, and configuration injection. Order implementation from least to most cascading impact (fewest dependents first).

## Dependency Graph (Implementation Order)

| Phase | Target | Dependents | Risk |
|-------|--------|-----------|------|
| 1 | Shared constants + EventBus fix | 0 new, 6 existing | Minimal — additive only |
| 2 | STOMP destination paths config | 0 new, 3 existing | Low — extract only |
| 3 | useChatSocket handler registry | 1 | Low — single consumer |
| 4 | NotificationList registry | 1 | Low — single consumer |
| 5 | SettingContainer registry | 1 | Low — single consumer |
| 6 | MessageList registry | 1 | Low — single consumer |
| 7 | CommentPanel registry | 1 | Low — single consumer |
| 8 | PostListBox registry | 3 | Moderate — 3 consumers |
| 9 | PostInteractions extensibility | 1 | Low — single consumer |
| 10 | PostContent extensibility | 1 | Low — single consumer |
| 11 | AuthContainer registry | 1 | Low — single consumer |
| 12 | notificationUtils refactoring | 3 | Moderate — 3 consumers |
| 13 | queryCache configurability | 13 | High — widest impact |
| 14 | Router middleware pipeline | 1 | Low — single consumer |
| 15 | PWA service configurability | 1 | Low — single consumer |
| 16 | bootstrap.js service registry | 1 | Low — single consumer |
| 17 | chatMessagingService group chat | 2 | Low — 2 consumers |
| 18 | Role-based access config | 2 | Low — 2 consumers |
| 19 | StompService reconnect config | 3 | Moderate — 3 consumers |
| 20 | EventBus EVENT registry extensibility | 6 | Moderate — 6 consumers |
| 21 | createStore merge strategy injection | ~10 | High — many consumers |
| 22 | OfflineQueue configurability | 0 | Minimal — no consumers |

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

## Phase 2: STOMP Destination Paths Configuration

**Dependents affected:** 0 new files, 3 existing consumers (no API change)
**Current violation:** STOMP destination paths hardcoded as string literals in 3 files across 7 call sites

### Step 2.1: Create STOMP paths configuration

**New file:** `src/constants/stompPaths.js`

```js
export const STOMP_PATHS = Object.freeze({
  // Chat
  CHAT_SEND: '/app/private/chat',
  CHAT_DELETE: (messageId) => `/app/private/chat/delete/${messageId}`,
  CHAT_SEEN: (messageId) => `/app/private/chat/seen/${messageId}`,
  CHAT_JOIN: '/app/private/chat/join',
  CHAT_LEAVE: '/app/private/chat/leave',
  CHAT_EVENT: (userId) => `/user/${userId}/private/chat/event`,
  CHAT_MESSAGES: (userId) => `/user/${userId}/private/chat`,
  CHAT_ERROR: (userId) => `/user/${userId}/error`,

  // User status
  USER_SET_STATUS: '/app/user/setOnlineStatus',
  USER_ONLINE_USERS: '/app/user/onlineUsers',
  USER_STATUS_SUB: (userId) => `/user/${userId}/public`,

  // Notifications
  NOTIFICATION_SEEN: (notificationId) => `/app/private/notifications/seen/${notificationId}`,
  NOTIFICATION_SUB: (userId) => `/user/${userId}/private/notifications`,
  NOTIFICATION_EVENT_SUB: (userId) => `/user/${userId}/private/notifications/event`,
});
```

### Step 2.2: Update consumers to import paths

**Files to update (3):**
- `src/services/socket/useChatSocket.js` — replace 7 hardcoded path strings with `STOMP_PATHS.*`
- `src/services/hook/notification/notificationSocketService.js` — replace 3 hardcoded path strings
- `src/services/hook/chat/userStatusSocketService.js` — replace 2 hardcoded path strings

### Step 2.3: Tests + Commit

- Run full test suite
- Commit: `refactor: extract STOMP destination paths to shared configuration`

---

## Phase 3: useChatSocket Handler Registry

**Dependents:** 1 (`src/bootstrap.js`)
**Current violation:** Hardcoded `switch` on `SocketEventType` (6 cases + default throw)

### Step 3.1: Create handler registry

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

### Step 3.2: Replace switch with registry lookup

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

### Step 3.3: Tests + Commit

- Verify `bootstrap.js` still works (it only calls `useChatSocket()` which is unchanged)
- Run full test suite
- Commit: `refactor: replace useChatSocket switch-case with handler registry`

---

## Phase 4: NotificationList Registry

**Dependents:** 1 (`src/App.js`)
**Current violation:** `getNotificationCard()` switch on `NotificationType` (7 cases + default null)

### Step 4.1: Create notification card registry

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

### Step 4.2: Export registry for extensibility (optional)

```js
export const registerNotificationCard = (type, ViewClass) => {
  NOTIFICATION_CARD_REGISTRY[type] = ViewClass;
};
```

### Step 4.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace NotificationList switch with card registry`

---

## Phase 5: SettingContainer Registry

**Dependents:** 1 (`src/pages/settings/SettingsPage.js`)
**Current violation:** Hardcoded tabs array + long if/else chain for content rendering

### Step 5.1: Create settings tab registry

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

### Step 5.2: Replace if/else chain with registry lookup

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

### Step 5.3: Derive tabs array from registry keys

```js
const tabs = Object.keys(SETTINGS_TAB_REGISTRY);
```

### Step 5.4: Export registry for extensibility

```js
export const registerSettingsTab = (key, config) => {
  SETTINGS_TAB_REGISTRY[key] = config;
};
```

### Step 5.5: Tests + Commit

- Run full test suite
- Commit: `refactor: replace SettingContainer if/else with settings tab registry`

---

## Phase 6: MessageList Registry

**Dependents:** 1 (`src/components/chat/message/ChatPanel.js`)
**Current violation:** String-prefix `##MP##` detection + inline DOM rendering

### Step 6.1: Create message renderer registry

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

### Step 6.2: Replace inline rendering with registry lookup

In `mountChildren()`, replace the `if/else` with:

```js
this.props.messages.forEach((message) => {
  const appliedStyle = getAppliedStyle(message.senderId, this.props.signedUserId);
  const result = renderMessage(message, appliedStyle);
  if (result.child) this.children.push(result.child);
  messageEls.push(result.element || result);
});
```

### Step 6.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace MessageList inline rendering with message renderer registry`

---

## Phase 7: CommentPanel Registry

**Dependents:** 1 (`src/components/feed/PostContainer.js`)
**Current violation:** `if/else` on `comment.parentId` to pick CommentBox vs CommentReply

### Step 7.1: Create comment renderer registry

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

### Step 7.2: Replace if/else with registry lookup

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

### Step 7.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace CommentPanel if/else with comment renderer registry`

---

## Phase 8: PostListBox Registry

**Dependents:** 3 (`FeedContainer.js`, `ProfileTabs.js`, `UserProfileTabs.js`)
**Current violation:** `if/else` on `post.repost` to pick PostCard vs RepostCard

### Step 8.1: Create post card registry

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

### Step 8.2: Replace if/else with registry lookup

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

### Step 8.3: Tests + Commit

- Verify `FeedContainer`, `ProfileTabs`, `UserProfileTabs` still work (they import PostListBox, not PostListBoxView)
- Run full test suite
- Commit: `refactor: replace PostListBox if/else with post card registry`

---

## Phase 9: PostInteractions Extensibility

**Dependents:** 1 (`src/components/feed/post/PostCard.js`)
**Current violation:** Fixed 5 interaction buttons, no way to add new ones

### Step 9.1: Make interactions configurable via props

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

### Step 9.2: Backward compatibility

Default `interactions` to `DEFAULT_INTERACTIONS` when not provided. Existing `PostCard` code works unchanged.

### Step 9.3: Tests + Commit

- Run full test suite
- Commit: `refactor: make PostInteractions configurable via interactions array prop`

---

## Phase 10: PostContent Extensibility

**Dependents:** 1 (`src/components/feed/post/PostCard.js`)
**Current violation:** Hardcoded text + photo + poll composition

### Step 10.1: Make content blocks configurable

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

### Step 10.2: Replace hardcoded blocks with configurable list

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

### Step 10.3: Tests + Commit

- Run full test suite
- Commit: `refactor: make PostContent configurable via contentBlocks prop`

---

## Phase 11: AuthContainer Registry

**Dependents:** 1 (`src/pages/auth/AuthPage.js`)
**Current violation:** if/else chain on `AuthPages` to pick LoginForm, SignupForm, ActivationForm

### Step 11.1: Create auth form registry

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

### Step 11.2: Replace if/else with registry lookup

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

### Step 11.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace AuthContainer if/else with auth form registry`

---

## Phase 12: notificationUtils Refactoring

**Dependents:** 3 (`NotificationList.js`, `CommentNotification.js`, `PostNotification.js`)
**Current violation:** `genNotificationText` and `pickNotificationFilter` both use switch statements

### Step 12.1: Replace genNotificationText switch with map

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

### Step 12.2: Replace pickNotificationFilter switch with map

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

### Step 12.3: Tests + Commit

- Run full test suite
- Commit: `refactor: replace notificationUtils switch statements with maps`

---

## Phase 13: queryCache Configurability

**Dependents:** 13 (highest impact — all data services and query caches)
**Current violation:** Hardcoded `DEFAULT_TTL`, `DEFAULT_MAX_SIZE`, `GC_SWEEP_INTERVAL`

### Step 13.1: Add configuration parameter to createQueryClient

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

### Step 13.2: Keep module-level singleton for backward compatibility

```js
const defaultClient = createQueryClient();
export const { getQueryData, setQueryData, removeQueryData, invalidateQueries, getCacheSize, clearQueryCache } = defaultClient;
```

### Step 13.3: Tests + Commit

- All 13 existing consumers import the module-level singleton — no changes needed
- Add test for `createQueryClient` with custom config
- Run full test suite
- Commit: `feat: make queryCache configurable via createQueryClient options`

---

## Phase 14: Router Middleware Pipeline

**Dependents:** 1 (`src/App.js`)
**Current violation:** Single `onBeforeNavigate` callback, no middleware chain

### Step 14.1: Add middleware support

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

### Step 14.2: Integrate middleware into navigate

```js
async navigate(pathname) {
  if (!this._initialized) { /* ... */ }

  const allowed = await this._runMiddlewares(pathname);
  if (!allowed) return;

  // ... existing navigation logic
}
```

### Step 14.3: Backward compatibility

Existing `onBeforeNavigate` callback continues to work. Middlewares run before it.

### Step 14.4: Tests + Commit

- Run full test suite
- Commit: `feat: add middleware pipeline to Router`

---

## Phase 15: PWA Service Configurability

**Dependents:** 1 (`src/main.js`)
**Current violation:** Hardcoded `/sw.js` path, hardcoded scope

### Step 15.1: Accept configuration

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

### Step 15.2: Tests + Commit

- Run full test suite
- Commit: `feat: make pwaService configurable via options`

---

## Phase 16: bootstrap.js Service Registry

**Dependents:** 1 (`src/App.js`)
**Current violation:** Every new global service requires modifying `initializeServices()`

### Step 16.1: Create service registration pattern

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

### Step 16.2: Tests + Commit

- Verify `App.js` still calls `initializeServices()` correctly
- Run full test suite
- Commit: `refactor: add service registration pattern to bootstrap.js`

---

## Phase 17: chatMessagingService Group Chat Support

**Dependents:** 2 (`chatService.js`, `batchShareFormService.js`)
**Current violation:** `findOrCreateChat` hardcodes `isGroupChat: false`

### Step 17.1: Make group chat configurable

**File:** `src/services/hook/chat/chatMessagingService.js`

Add `isGroupChat` parameter to `findOrCreateChat`:

```js
const findOrCreateChat = (recipientId, text, options = {}) => {
  const { isGroupChat = false, userIds = [senderId, recipientId] } = options;

  const existingChat = chats?.find(chat =>
    chat.members.some(member => member.id === recipientId)
  );

  if (existingChat) return existingChat.id;

  const createChatRequestBody = {
    isGroupChat,
    recipientId,
    text: text || '',
    userIds,
  };
  createChat(createChatRequestBody, { onSuccess, onError });

  return undefined;
};
```

### Step 17.2: Update `sendMessage` to pass options

```js
const sendMessage = (params) => {
  const { recipientId, text, postId, isGroupChat, userIds } = params;
  const chatId = findOrCreateChat(recipientId, text, { isGroupChat, userIds });
  // ... rest unchanged
};
```

### Step 17.3: Backward compatibility

Default `isGroupChat` to `false` and `userIds` to `[senderId, recipientId]`. Existing callers pass nothing and get current behavior.

### Step 17.4: Tests + Commit

- Run full test suite
- Commit: `feat: make chatMessagingService.findOrCreateChat support group chat via options`

---

## Phase 18: Role-Based Access Configuration

**Dependents:** 2 (`postService.js`, `repostService.js`)
**Current violation:** Hardcoded `signedUser?.role.toUpperCase() === "ADMIN"` string comparison

### Step 18.1: Create role configuration

**New file:** `src/constants/roles.js`

```js
export const ROLES = Object.freeze({
  ADMIN: 'ADMIN',
  MODERATOR: 'MODERATOR',
  USER: 'USER',
});

export const EDITABLE_ROLES = Object.freeze([ROLES.ADMIN, ROLES.MODERATOR]);

export const isEditableRole = (role) => {
  return EDITABLE_ROLES.includes(role?.toUpperCase());
};
```

### Step 18.2: Update consumers

**Files to update (2):**
- `src/services/hook/feed/postService.js` — replace `signedUser?.role.toUpperCase() === "ADMIN"` with `isEditableRole(signedUser?.role)`
- `src/services/hook/feed/repostService.js` — same change

### Step 18.3: Tests + Commit

- Run full test suite
- Commit: `refactor: extract role-based access to configurable constants`

---

## Phase 19: StompService Reconnect Configuration

**Dependents:** 3 (`bootstrap.js`, `useChatSocket.js`, `notificationSocketService.js`)
**Current violation:** Hardcoded `INITIAL_RECONNECT_DELAY` (1000ms), `MAX_RECONNECT_DELAY` (30000ms), exponential backoff multiplier (2x)

### Step 19.1: Accept configuration

**File:** `src/services/socket/StompService.js`

```js
const DEFAULT_RECONNECT_CONFIG = {
  initialDelay: 1000,
  maxDelay: 30000,
  multiplier: 2,
};

class StompServiceImpl {
  constructor(reconnectConfig = {}) {
    this._reconnectConfig = { ...DEFAULT_RECONNECT_CONFIG, ...reconnectConfig };
    this._reconnectDelay = this._reconnectConfig.initialDelay;
    // ... rest unchanged
  }

  _scheduleReconnect() {
    this._reconnectTimer = setTimeout(() => {
      this.connect();
      this._reconnectDelay = Math.min(
        this._reconnectDelay * this._reconnectConfig.multiplier,
        this._reconnectConfig.maxDelay
      );
    }, this._reconnectDelay);
  }
}
```

### Step 19.2: Backward compatibility

Default instance created with no args — current behavior preserved. Singleton export unchanged.

### Step 19.3: Tests + Commit

- Run full test suite
- Commit: `feat: make StompService reconnect strategy configurable`

---

## Phase 20: EventBus EVENT Registry Extensibility

**Dependents:** 6 (`Router.js`, `StompService.js`, `navigationService.js`, `UserProfileContainer.js`, `NotificationContainer.js`, `FollowNotification.js`)
**Current violation:** `EVENT` constant is `Object.freeze()`'d — adding new events requires modifying `EventBus.js`

### Step 20.1: Make EVENT registry open

**File:** `src/core/EventBus.js`

Replace the frozen object with a registry that supports runtime registration:

```js
const _eventRegistry = {
  // Auth
  USER_LOGIN: 'app:user:login',
  USER_LOGOUT: 'app:user:logout',
  // ... existing constants
};

const EVENT = Object.freeze(_eventRegistry);

/**
 * Register a new event type at runtime.
 * @param {string} key - Constant name (e.g., 'CUSTOM_EVENT')
 * @param {string} value - Event string (e.g., 'app:custom:event')
 */
export const registerEvent = (key, value) => {
  if (_eventRegistry[key]) {
    console.warn(`Event key "${key}" already exists. Overwriting.`);
  }
  _eventRegistry[key] = value;
  // Note: The frozen EVENT object won't reflect this.
  // Consumers should use registerEvent BEFORE first use, or use the value directly.
};
```

### Step 20.2: Alternative approach — remove freeze, use getter

```js
const _eventRegistry = { /* ... */ };

export const EVENT = new Proxy(_eventRegistry, {
  get(target, prop) {
    return target[prop];
  },
});

export const registerEvent = (key, value) => {
  _eventRegistry[key] = value;
};
```

This allows `EVENT.NEW_KEY` to work after registration without re-freezing.

### Step 20.3: Tests + Commit

- Run full test suite
- Verify all 6 existing consumers still work
- Commit: `feat: make EventBus EVENT registry extensible via registerEvent`

---

## Phase 21: createStore Merge Strategy Injection

**Dependents:** ~10 (all stores in `zustand.js`, profile settings, etc.)
**Current violation:** Only two merge strategies (shallow vs. deep), no custom strategy injection

### Step 21.1: Add custom merge strategy option

**File:** `src/core/createStore.js`

```js
export function createStore(initialState, options = {}) {
  const { mergeStrategy } = options;
  let state = { ...initialState };

  const setState = (partial) => {
    const next = typeof partial === 'function' ? partial(state) : partial;
    if (mergeStrategy) {
      state = mergeStrategy(state, next);
    } else {
      state = options.deep ? mergeDeep(state, next) : { ...state, ...next };
    }
    // ... notify subscribers
  };

  // ...
}
```

### Step 19.2: Backward compatibility

Default behavior unchanged (shallow merge). Custom `mergeStrategy` is opt-in.

### Step 21.3: Tests + Commit

- Run full test suite
- Commit: `feat: add custom mergeStrategy option to createStore`

---

## Phase 22: OfflineQueue Configurability

**Dependents:** 0 (currently unused — no files import it)
**Current violation:** Hardcoded retry limit (3), dedup window (5s), IndexedDB schema

### Step 22.1: Accept configuration

**File:** `src/services/socket/OfflineQueue.js`

```js
const DEFAULT_QUEUE_CONFIG = {
  maxRetries: 3,
  dedupWindowMs: 5000,
  dbName: 'quietspace-offline-queue',
  storeName: 'mutations',
};

export function createOfflineQueue(config = {}) {
  const { maxRetries, dedupWindowMs, dbName, storeName } = { ...DEFAULT_QUEUE_CONFIG, ...config };
  // ... use config instead of hardcoded constants
}

// Default instance
const offlineQueue = createOfflineQueue();
export default offlineQueue;
```

### Step 22.2: Tests + Commit

- Run full test suite
- Commit: `feat: make OfflineQueue configurable via options`

---

## Verification Checklist

After each phase:
1. `npm run build` — must pass
2. `NODE_OPTIONS=--experimental-vm-modules npx jest` — all tests pass
3. No regressions in manual smoke test

After all phases:
1. Verify all 7 type-dispatch points are now registry-based
2. Verify all `AuthPages` imports come from `@/constants/domainTypes`
3. Verify STOMP paths are centralized in `@/constants/stompPaths`
4. Verify `queryCache` can be instantiated with custom config
5. Verify Router middleware pipeline works
6. Verify `EventBus` supports `registerEvent` for new events
7. Verify `createStore` accepts custom `mergeStrategy`
8. Verify `StompService` accepts custom reconnect config
9. Run full test suite: `NODE_OPTIONS=--experimental-vm-modules npx jest --forceExit`

## Success Criteria

- ✅ Zero hardcoded `switch` statements for type dispatch in components
- ✅ Zero duplicated `AuthPages` enum definitions
- ✅ All 7 type-dispatch points use registry/map pattern
- ✅ STOMP destination paths centralized in shared config
- ✅ `queryCache` supports custom TTL, maxSize, gcInterval
- ✅ Router supports middleware pipeline
- ✅ EventBus `STOMP_STATE_CHANGED` constant exists
- ✅ EventBus EVENT registry supports runtime extension
- ✅ `createStore` supports custom merge strategy
- ✅ `StompService` reconnect config is injectable
- ✅ `chatMessagingService` supports group chat via options
- ✅ Role-based access is configurable (not hardcoded string)
- ✅ All existing tests pass (665+)
- ✅ `npm run build` succeeds
- ✅ Each phase committed separately with descriptive message

## Files Modified Summary

| Phase | Files Modified | Files Created |
|-------|---------------|--------------|
| 1 | `EventBus.js`, `AuthContainer.js`, 3 auth services | `constants/domainTypes.js` |
| 2 | `useChatSocket.js`, `notificationSocketService.js`, `userStatusSocketService.js` | `constants/stompPaths.js` |
| 3 | `useChatSocket.js` | — |
| 4 | `NotificationList.js` | — |
| 5 | `SettingContainer.js` | — |
| 6 | `MessageList.js` | — |
| 7 | `CommentPanel.js` | — |
| 8 | `PostList.js` | — |
| 9 | `PostInteractions.js` | — |
| 10 | `PostContent.js` | — |
| 11 | `AuthContainer.js` | — |
| 12 | `notificationUtils.js` | — |
| 13 | `queryCache.js` | — |
| 14 | `Router.js` | — |
| 15 | `pwaService.js` | — |
| 16 | `bootstrap.js` | — |
| 17 | `chatMessagingService.js` | — |
| 18 | `postService.js`, `repostService.js` | `constants/roles.js` |
| 19 | `StompService.js` | — |
| 20 | `EventBus.js` | — |
| 21 | `createStore.js` | — |
| 22 | `OfflineQueue.js` | — |

**Total: ~25 files modified, 3 files created**

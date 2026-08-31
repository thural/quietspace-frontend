# SRP Remediation Plan: Separate DOM Rendering from Data Fetching and WebSocket Logic

## Status: COMPLETE

### Implementation Summary (Commits)

| Phase | Description | Commits |
|-------|-------------|---------|
| **1.1-1.7** | Extract UI state from hooks into components | `7c7763d7`, `509a2130`, `ab21d4ac`, `1c493c73`, `54be6554`, `9f759332`, `3a328e8f` |
| **2** | Remove event.stopPropagation/preventDefault from hooks | `5ac8c710` |
| **3** | Components receive data via constructor/props instead of render() | `31d42aa3` |
| **4** | Extract App.js bootstrap into bootstrap.js | `0a9ef662` |
| **3.5-3.11** | Complete remaining Phase 3 items (CommentPanel, Comment, CommentReply, Notifications, Forms) | `207b6256` |
| **5** | Rename use* files/functions to *Service | `57312037` |

### Remaining (Lower Priority)

- `event.preventDefault()` in form submit hooks (legitimate — prevents page reload)
- Data imports in shared leaf components (UserAvatarPhoto, UserCard, FollowToggle) — acceptable for self-contained widgets

## Problem Statement

25 component files mix DOM rendering with data fetching or WebSocket logic. Hooks called inside `render()` tightly couple the data-fetching lifecycle to DOM construction.

## Current Architecture (3 Layers)

```
Layer 1: api/requests/      — Pure HTTP fetch functions ✅ Clean
Layer 2: services/data/     — Business logic + cache ops ✅ Clean
Layer 3: services/hook/     — Component-facing hooks     ❌ Mixed (DOM + data)
```

Additionally:
- `api/queries/` — Synchronous cache read/write ✅ Clean
- `services/store/zustand.js` — Global ephemeral state ✅ Clean
- `services/socket/StompService.js` — WebSocket infra ✅ Clean
- `services/socket/useChatSocket.js` — Socket wiring (module-level, no DOM) ✅ Clean
- `services/data/chatHandler.js` — WebSocket event handlers ✅ Clean

## Root Cause

Hooks return **DOM-related concerns** alongside data:

| Hook | DOM Leakage |
|------|-------------|
| `usePost.js` | `event.stopPropagation()`, UI toggle booleans (`commentFormView`, `repostFormView`, `shareFormview`, `isOverlayOpen`) |
| `useComment.js` | `appliedStyle` (CSS values), `event.stopPropagation()`, `commentFormView` |
| `useChatQuery.js` | `appliedStyle` (CSS `display`), DOM refs (`resultListRef`, `searchInputRef`) |
| `useMessage.js` | `isHovering` (mouse state), `handleMouseOver`/`handleMouseOut`, `wasSeenRef` |
| `useCreatePostForm.js` | `previewUrl` (FileReader image preview) |
| `useFeed.js` | `isOverlayOpen` (UI toggle as plain `let`) |
| `useChat.js` | `text` (input value as plain `let`) |

Components call hooks **inside `render()`**, causing data fetching to be coupled to the DOM lifecycle.

## Target Architecture

```
Layer 1: api/requests/       — Pure HTTP fetch functions
Layer 2: services/data/      — Business logic + cache ops
Layer 3: services/hook/      — Component-facing hooks (data + handlers ONLY, no DOM)
Layer 4: components/         — DOM rendering (receives data/handlers, no fetching)
```

**Rule:** A component file contains only DOM construction and event delegation. It receives data and handlers from hooks. A hook file contains only data fetching, cache operations, and business logic. It never references `document`, `element`, `style`, `className`, or event object methods like `stopPropagation`.

---

## Phase 1: Extract DOM State from Hooks into Component Props

**Goal:** Move UI-only state (toggles, hover, preview) from hooks into components.

**Estimated effort:** Small per file, mechanical.

### Files to Modify

#### 1.1 `usePost.js` → split UI toggles into component

**Current:** Returns `commentFormView`, `repostFormView`, `shareFormview`, `isOverlayOpen`, `handleCommentForm`, `handleRepostForm`, `handleShareForm` — all UI toggle state.

**Fix:**
- Hook returns only: `comments`, `commentCount`, `hasCommented`, `isMutable`, `handleDeletePost`, `handleLike`, `handleDislike`, `handleNavigation`
- Component manages its own form visibility toggles via local `let` variables

**Files affected:**
- `src/services/hook/feed/usePost.js`
- `src/components/feed/post/PostCard.js`

#### 1.2 `useComment.js` → remove `appliedStyle` and `commentFormView`

**Current:** Returns `appliedStyle` (CSS border-radius/margin), `commentFormView`, `handleLikeToggle`, `handleDeleteComment`, `isOwner`, `isLiked`.

**Fix:**
- Hook returns only: `isOwner`, `isLiked`, `handleLikeToggle`, `handleDeleteComment`
- Component computes `appliedStyle` from props (isOwner) and manages `commentFormView` locally

**Files affected:**
- `src/services/hook/feed/useComment.js`
- `src/components/feed/comment/Comment.js`
- `src/components/feed/comment/CommentReply.js`

#### 1.3 `useMessage.js` → remove hover state and DOM refs

**Current:** Returns `isHovering`, `handleMouseOver`, `handleMouseOut`, `wasSeenRef`, `handleDeleteMessage`, `handleSeenMessage`.

**Fix:**
- Hook returns only: `handleDeleteMessage`, `handleSeenMessage`
- Component manages hover state and seen-tracking locally

**Files affected:**
- `src/services/hook/chat/useMessage.js`
- `src/components/chat/message/MessageBox.js` (or wherever Message is rendered)

#### 1.4 `useChatQuery.js` → remove `appliedStyle` and DOM refs

**Current:** Returns `appliedStyle` (CSS `display: 'flex'/'none'`), `resultListRef`, `searchInputRef`, `focused`, `queryResult`, `isSubmitting`, `handleChatCreation`.

**Fix:**
- Hook returns only: `queryResult`, `isSubmitting`, `handleChatCreation`, `focused`, `handleInputFocus`, `handleInputBlur`
- Component computes `appliedStyle` from `focused` prop and manages refs locally

**Files affected:**
- `src/services/hook/chat/useChatQuery.js`
- `src/components/chat/sidebar/ChatQuery.js`

#### 1.5 `useCreatePostForm.js` → remove `previewUrl`

**Current:** Returns `previewUrl` (FileReader result for image preview).

**Fix:**
- Hook returns only: `postData`, `handleSubmit`, `handleChange`, `handleFileChange`, `handleViewSelect`, `togglePoll`, `avatarPlaceholder`, `viewAccessOptions`, `pollView`
- Component manages `previewUrl` locally using `URL.createObjectURL` / `URL.revokeObjectURL`

**Files affected:**
- `src/services/hook/feed/useCreatePostForm.js`
- `src/components/feed/form/CreatePostForm.js`

#### 1.6 `useFeed.js` → remove `isOverlayOpen`

**Current:** Returns `isOverlayOpen` and `toggleOverlay` as plain `let` variables.

**Fix:**
- Hook returns only: `user`, `posts`
- Component manages overlay toggle locally

**Files affected:**
- `src/services/hook/feed/useFeed.js`
- `src/components/feed/FeedContainer.js`

#### 1.7 `useChat.js` → remove `text` input value

**Current:** Returns `text` (input value as plain `let`).

**Fix:**
- Hook returns only: `chats`, `recipientName`, `recipientId`, `signedUserId`, `handeSendMessage`, `handleDeleteChat`, `isInputEnabled`
- Component manages input text locally

**Files affected:**
- `src/services/hook/chat/useChat.js`
- `src/components/chat/message/ChatPanel.js`

---

## Phase 2: Remove `event.stopPropagation()` from Hooks

**Goal:** Hooks must not reference DOM event objects.

### Files to Modify

#### 2.1 `usePost.js`

**Current:** `handleNavigation` calls `event.stopPropagation()`.

**Fix:**
- Hook returns a plain navigation function (no event parameter)
- Component wraps with `e => { e.stopPropagation(); navigate(...) }` in `bindEvents()`

#### 2.2 `useComment.js`

**Current:** `handleLikeToggle` and `handleDeleteComment` receive and call `event.stopPropagation()`.

**Fix:**
- Hook returns plain async handlers (no event parameter)
- Component wraps with `e => { e.stopPropagation(); handler() }` in `bindEvents()`

#### 2.3 `useRepliedComment.js`

**Current:** Same pattern as `useComment.js`.

**Fix:** Same approach.

#### 2.4 `useRepost.js`

**Current:** `handleNavigation` calls `event.stopPropagation()`.

**Fix:** Same approach.

---

## Phase 3: Separate Data Fetching from Component Mount

**Goal:** Components receive pre-fetched data as props instead of calling hooks in `render()`.

### Pattern Change

**Before:**
```js
render() {
    const data = useFeed();  // fetches in render
    // ... build DOM using data
}
```

**After:**
```js
// Parent orchestrates:
const feedData = useFeed();  // fetch first
const view = new FeedContainerView({ posts: feedData.posts, user: feedData.user });

// Component:
class FeedContainerView extends BaseView {
    constructor(props) {
        super(props);
        this.posts = props.posts;
        this.user = props.user;
    }
    render() {
        // ... build DOM using this.posts, this.user (no fetching)
    }
}
```

### Files to Modify (by priority)

#### 3.1 `FeedContainer.js` + `useFeed.js`

**Current:** `render()` calls `useFeed()` which fetches paged posts.

**Fix:**
- Parent (App.js or Router callback) calls `useFeed()` and passes `{ posts, user }` as props
- `FeedContainerView` receives props, no fetching in `render()`

#### 3.2 `ChatContainer.js` + `useChat.js`

**Current:** `render()` calls `getSignedUserElseThrow()` and `getChats()`.

**Fix:**
- Parent calls these and passes as props
- `ChatContainerView` receives `{ chats, signedUser }`

#### 3.3 `ChatPanel.js` + `useChat(chatId)`

**Current:** `render()` calls `useChat(validatedChatId)`.

**Fix:**
- Parent or data-orchestrator calls `useChat(chatId)` and passes results as props
- `ChatPanelView` receives `{ chats, handlers }`

#### 3.4 `PostCard.js` + `usePost(post)`

**Current:** `render()` calls `usePost(this.props.post)`.

**Fix:**
- Parent (PostListBox or FeedContainer) calls `usePost(post)` for each post
- Pass `{ post, ...postData }` as props to `PostCardView`

#### 3.5 `CommentPanel.js` + `useGetComments(postId)`

**Current:** `render()` calls `useGetComments(this.props.postId)`.

**Fix:**
- Parent calls `useGetComments(postId)` and passes `{ comments }` as props

#### 3.6 `Comment.js` / `CommentReply.js` + `useComment(comment)`

**Current:** `render()` calls `useComment(this.props.comment)`.

**Fix:**
- Parent calls `useComment(comment)` and passes results as props

#### 3.7 `NotificationContainer.js` + `getNotifications()`

**Current:** `render()` calls `getNotifications()`.

**Fix:**
- Parent calls `getNotifications()` and passes `{ notifications }` as props

#### 3.8 `NotificationList.js` + `getNotifications()`

**Current:** `render()` calls `getNotifications()`.

**Fix:** Same as above.

#### 3.9 `UserProfileContainer.js` / `ProfileContainer.js`

**Current:** `render()` calls `Promise.all([getUserById, getFollowers, getFollowings, getPostsByUserId])`.

**Fix:**
- Create a `useProfile(userId)` hook that orchestrates all four fetches
- Parent calls it, passes results as props

#### 3.10 `SettingContainer.js` + `createProfileSettings()`

**Current:** `render()` calls `createProfileSettings()`.

**Fix:**
- Parent calls `createProfileSettings()` and passes `{ settings, handlers }` as props

#### 3.11 Form components (`CreatePostForm`, `EditPostForm`, `CreateCommentForm`, `EditCommentForm`, `CreateRepostForm`, `CommentReplyForm`, `BatchSendForm`)

**Current:** Each calls its hook in `render()`.

**Fix:**
- Parent creates the hook, passes data + handlers as props
- Form components are pure DOM builders

---

## Phase 4: Extract App.js Initialization

**Goal:** App.js handles only DOM mounting. WebSocket init and data pre-fetching move to a bootstrap module.

### New File: `src/bootstrap.js`

```js
// src/bootstrap.js — Application initialization (no DOM)
export async function initializeApp() {
    // 1. Token refresh
    const { loadAccessToken } = useTokenRefresh();
    await loadAccessToken();

    // 2. WebSocket
    StompService.connect();
    useChatSocket();
    useNotificationSocket();
    useUserStatusSocket();

    // 3. Pre-fetch critical data
    await Promise.all([
        getNotifications(),
        getChats()
    ]);
}
```

### Modify: `src/App.js`

```js
// App.js — DOM mounting only
import { initializeApp } from './bootstrap.js';

export function App() {
    return {
        async mount(container) {
            await initializeApp();  // data + websocket init

            // DOM only from here
            const navbar = Navbar();
            const outlet = document.createElement('div');
            // ... mount router, navbar, outlet
        },
        destroy() {
            StompService.destroy();
            router.destroy();
        }
    };
}
```

### Files affected:
- `src/App.js` — remove all data fetching and WebSocket init
- `src/bootstrap.js` — new file, orchestrates initialization

---

## Phase 5: Clean Up Hook Naming ✅ COMPLETE

**Goal:** Rename hooks to reflect they are not React hooks.

### Rename Convention

| Old Name | New Name | Reason |
|----------|----------|--------|
| `useFeed.js` | `feedService.js` | Not a hook, returns data + handlers |
| `usePost.js` | `postService.js` | Same |
| `useComment.js` | `commentService.js` | Same |
| `useChat.js` | `chatService.js` | Same |
| `useChatMessaging.js` | `chatMessagingService.js` | Same |
| `useNotification.js` | `notificationService.js` | Same |
| etc. | | |

**Note:** Keep `use` prefix temporarily if rename causes too many import changes. Can be a follow-up.

---

## Execution Order

| Phase | Dependency | Risk |
|-------|------------|------|
| **Phase 1** | None | Low — mechanical extraction of UI state |
| **Phase 2** | None | Low — move stopPropagation to bindEvents |
| **Phase 3** | Phases 1+2 | Medium — changes component API (props vs hooks) |
| **Phase 4** | Phase 3 | Low — extract App.js bootstrap |
| **Phase 5** | Phases 1-4 | Low — rename only, no logic change |

**Total files affected:** ~30 source files + ~30 test files

## Verification

After each phase:
1. `npm run build` — must pass
2. `NODE_OPTIONS=--experimental-vm-modules npx jest` — all tests pass
3. Manual smoke test: navigate feed, create post, comment, like, chat, notifications, profile, settings

## Test Coverage

| Test File | Tests | Services Covered |
|-----------|-------|------------------|
| `test/hook/feedServices.test.ts` | 28 | feedService, postService, commentService, reactionService, repostService, pollService, replyFormService, repliedCommentService, commentFormService, createPostFormService, editPostFormService, createCommentFormService, editCommentFormService, createRepostFormService |
| `test/hook/chatServices.test.ts` | 12 | chatMessagingService, chatService, messageService, chatQueryService, batchShareFormService, userStatusSocketService |
| `test/hook/authServices.test.ts` | 13 | authActionsService, tokenRefreshService, loginFormService, signupFormService, activationFormService, jwtAuthService |
| `test/hook/notificationServices.test.ts` | 8 | notificationSocketService, notificationService |

**Total: 61 new tests, 665/665 passing** (604 existing + 61 new)

## Success Criteria

- ✅ Zero `document.*`, `element.*`, `style.*`, `className` references in `src/services/hook/`
- ✅ Zero `event.stopPropagation()` in `src/services/hook/`
- ✅ Zero API calls (`fetch*`, `axios.*`) in `src/components/`
- ✅ Components receive data via props only
- ✅ `App.js` contains only DOM mounting logic
- ✅ All renamed service hooks have unit tests (61 tests across 4 files)

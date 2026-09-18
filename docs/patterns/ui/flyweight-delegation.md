# Flyweight / Delegation Pattern

## Overview
The Flyweight / Delegation Pattern reduces the number of event listeners by using **event delegation** on a container element instead of attaching individual listeners to each component instance. This is particularly important for long feeds (1000+ posts) where per-instance listeners would cause memory and performance issues on low-end mobile devices.

**Required**: AbortSignal integration for `delegate()` — all delegated listeners MUST bind `this.signal` for automatic cleanup. No manual `removeEventListener` when signal available.

## The Problem: Per-Instance Event Listeners

### Without Delegation (Anti-Pattern)
```javascript
// ❌ Without delegation — N listeners for N posts
// For 500 posts: 500 click listeners + 500 hover listeners = 1000+ listeners

posts.forEach(post => {
  post.element.addEventListener('click', (e) => handleLikeClick(e, post.id));
  post.element.addEventListener('hover', (e) => handleHover(e, post.id));
  post.element.addEventListener('mouseenter', (e) => handleMouseEnter(e, post.id));
});
// Result: ~1500 event listeners for 500 posts
```

### With Delegation (Flyweight Pattern)
```javascript
// ✅ With delegation — 1 delegated listener for N posts
containerElement.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action="like-btn"]');
  if (target) handleLikeClick(e, target.dataset.postId);
});

// Result: 1 delegated listener for 500+ posts
```

## Implementation: `this.delegate()` Helper

### BaseView `delegate()` Method (with AbortSignal)

```javascript
// ✅ BaseView provides centralized event delegation with AbortSignal
delegate(actionMap, eventType = 'click') {
  const tracker = createDelegationTracker(this.element, actionMap, eventType, this.signal);
  tracker.attach();
  // ✅ No manual cleanup needed — AbortSignal handles it automatically
}
```

### `createDelegationTracker` Helper (with AbortSignal)

```javascript
// ✅ Centralized delegation tracker with AbortSignal support
export const createDelegationTracker = (element, actionMap, eventType = 'click', signal) => {
  const handlers = {};
  
  const dispatchHandler = (e) => {
    const target = e.target.closest(element.querySelector('[data-action]'));
    // ... or use custom data-action selector logic
    
    if (target && actionMap[target.dataset.action]) {
      handlers[target.dataset.action](e, target);
    }
  };
  
  element.addEventListener(eventType, dispatchHandler, { signal });
  
  return {
    attach: () => {},  // Already attached above
    detach: () => {
      element.removeEventListener(eventType, dispatchHandler);
    }
  };
};
```

### AbortSignal Enforcement Rules for Delegation

| Rule | Requirement |
|------|-------------|
| **delegate() signal** | MUST bind `this.signal` to all delegated listeners |
| **No manual cleanup** | No manual `removeEventListener` when `this.signal` available |
| **destroy() contract** | `destroy()` calls `abortController.abort()` which auto-cleans delegated listeners |

## Usage Patterns in The Codebase

### 1. Post Interactions Delegation

```javascript
// ✅ Single delegated listener replaces per-instance listeners
// src/components/feed/fragments/PostInteractions.js

bindEvents() {
  this.delegate({
    like: (e, target) => {
      e.stopPropagation();
      emit(EVENT.POST_LIKE_CLICKED, { postId: target.dataset.postId });
    },
    dislike: (e, target) => {
      e.stopPropagation();
      emit(EVENT.POST_LIKE_CLICKED, { postId: target.dataset.postId, like: false });
    },
    comment: (e, target) => {
      e.stopPropagation();
      emit(EVENT.POST_COMMENT_CLICKED, { postId: target.dataset.postId });
    },
  });
}
```

**Before (per-instance):** ~3 listeners per post × 500 posts = 1500 listeners  
**After (delegated):** 1 listener on container ✅

### 2. Poll Option Delegation

```javascript
// ✅ Poll options use delegated listener
bindEvents() {
  this.delegate({
    vote: (e, target) => {
      const optionId = target.dataset.optionId;
      emit(EVENT.POLL_VOTE, { optionId });
    },
  });
}
```

### 3. Share Menu Delegation

```javascript
// ✅ Share menu buttons use delegation
bindEvents() {
  this.delegate({
    share: (e, target) => {
      const postId = target.dataset.postId;
      emit(EVENT.POST_SHARE_REQUESTED, { postId });
    },
  });
}
```

### 4. Chat Card Delegation

```javascript
// ✅ Chat card click delegation
bindEvents() {
  this.delegate({
    click: (e, target) => {
      const chatId = target.dataset.chatId;
      emit(EVENT.CHAT_SELECT, { chatId });
    },
  });
}
```

### 5. Message Box Delegation

```javascript
// ✅ Message box uses delegation + hover
bindEvents() {
  // Delegated click
  this.delegate({
    click: (e, target) => {
      emit(EVENT.MESSAGE_CLICK, { messageId: target.dataset.messageId });
    },
  });
  
  // Hover still uses per-instance (necessary for CSS hover states)
  this.element.addEventListener('mouseenter', () => {
    emit(EVENT.MESSAGE_HOVER_IN);
  });
  this.element.addEventListener('mouseleave', () => {
    emit(EVENT.MESSAGE_HOVER_OUT);
  });
}
```

### 6. Profile Tabs Delegation

```javascript
// ✅ Profile tabs use delegation
bindEvents() {
  this.delegate({
    tab: (e, target) => {
      const tabValue = target.dataset.tabValue;
      emit(EVENT.TAB_CHANGE, { tabValue });
    },
  });
}
```

### 7. Notification Tab Delegation

```javascript
// ✅ Notification container uses delegation
// src/components/notification/NotificationContainer.js

bindEvents() {
  this.delegate({
    'notification-tab': (e, target) => {
      const tabValue = target.dataset.tabValue;
      this.props.onTabChange?.(tabValue);
    },
  });
}
```

## Flyweight Pattern: Memory Savings Estimates

| Posts Count | Per-Instance Listeners | Delegated Listeners | Savings |
|-------------|----------------------|---------------------|---------|
| 100 | ~300 | 1 | 99.7% |
| 500 | ~1500 | 1 | 99.9% |
| 1000 | ~3000 | 1 | 99.97% |
| 5000 | ~15000 | 1 | 99.99% |

**On low-end mobile devices:** Reducing from 1500 to 1 event listener significantly reduces:
- Memory usage (each listener ~50-200 bytes = 75KB–300KB saved)
- UI thread overhead (fewer listeners to process on each interaction)
- Battery drain (fewer listeners to maintain)
- Jank during scrolling (fewer listeners affect render performance)

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Massive Memory Reduction** | ~99%+ reduction in event listener count for large feeds |
| **Performance Improvement** | Fewer listeners to process on UI thread — smoother 60 FPS scrolling |
| **Battery Life** | Fewer listeners = less power consumption on mobile devices |
| **Scalability** | Supports feeds of 1000+ posts without performance degradation |
| **Simplified Code** | Single delegation handler vs N per-instance handlers |
| **Centralized Control** | All event routing through one container element |

## In The Codebase

### Files Using `this.delegate()` (Delegation Pattern)

| File | Delegated Events | Estimated Savings |
|------|-----------------|-------------------|
| `src/components/feed/fragments/PostInteractions.js` | like, dislike, comment | ~67% reduction vs per-instance |
| `src/components/shared/PostStats.js` | like, dislike, comment count | Flyweight pattern |
| `src/components/shared/Poll.js` | vote option | Per-option → 1 delegated |
| `src/components/shared/ShareMenu.js` | share button | 1 delegated listener |
| `src/components/shared/PostMenu.js` | menu items | 1 delegated listener |
| `src/components/chat/message/MessageBox.js` | click + hover | Mixed: delegated click + per-instance hover |
| `src/components/profile/follow-section/FollowSection.js` | follow/unfollow | 1 delegated listener |
| `src/components/profile/tabs/ProfileTabs.js` | tab selection | 1 delegated listener |
| `src/components/profile/tabs/UserProfileTabs.js` | tab selection | 1 delegated listener |
| `src/components/notification/NotificationContainer.js` | tab navigation | 1 delegated listener |
| `src/components/feed/fragments/ReplyInput.js` | input events | 1 delegated listener |
| `src/components/feed/fragments/PostHeader.js` | header clicks | 1 delegated listener |
| `src/components/feed/fragments/PostContent.js` | content clicks | 1 delegated listener |
| `src/components/chat/form/BatchSendForm.js` | send message | 1 delegated listener |
| `src/components/chat/sidebar/ChatQuery.js` | focus/blur events | focus/blur typically per-instance |
| `src/components/chat/message/ChatMenu.js` | menu clicks | 1 delegated listener |
| `src/components/notification/base/NotificationCard.js` | card clicks | 1 delegated listener |
| `src/components/profile/UserProfileContainer.js` | signout button | 1 delegated listener |
| `src/components/profile/searchbar/SearchBar.js` | input/blur events | Mixed |
| `src/components/settings/SettingContainer.js` | bio input/btn clicks | Mixed |
| `src/components/feed/poll/PollForm.js` | remove button | 1 delegated listener |
| `src/components/feed/form/*` | form submit | submit typically per-form |

### Files Already Using Delegation (Pre-Fix)
These files already had the delegation pattern implemented before the MVP refactoring:
- `src/components/feed/fragments/PostInteractions.js`
- `src/components/shared/PostStats.js`
- `src/components/shared/Poll.js`
- `src/components/shared/ShareMenu.js`
- `src/components/shared/PostMenu.js`

### Files Needing Delegation (Post-Fix Opportunities)
- `src/components/chat/sidebar/ChatQuery.js` — focusin/focusout events
- `src/components/feed/fragments/PostHeader.js` — already being worked on
- `src/components/feed/fragments/PostContent.js` — already being worked on
- `src/components/profile/searchbar/SearchBar.js` — input/blur events

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **~99%+ Memory Reduction** | For 500-post feed: 1500→1 listeners (75KB–300KB saved) |
| **60 FPS Scrolling** | Fewer listeners = less UI thread overhead |
| **Battery Life Extension** | Mobile devices benefit significantly |
| **Simplified DOM Logic** | One handler vs N handlers for N children |
| **Centralized Event Routing** | All events flow through container delegation |
| **Backward Compatibility** | Existing per-instance listeners can coexist with delegation |
| **Supports Large Feeds** | 1000+ posts without performance degradation |
| **AbortSignal Automation** | Automatic cleanup via shared signal — no manual dispose needed |
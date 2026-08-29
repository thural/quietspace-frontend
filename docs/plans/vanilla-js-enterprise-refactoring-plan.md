# Vanilla JS Enterprise Refactoring Plan

## Overview

This plan addresses 15 architectural gaps identified by comparing our current codebase against enterprise vanilla JS/PWA best practices (Telegram Web, Spotify Web, LinkedIn Mobile Web patterns). The refactoring is ordered by dependency — foundational primitives first, then layers that build on them.

**Current State:** 245 JS files, 17 TS files, 0 TSX files. Factory-function components with `{ mount, destroy }` lifecycle. Manual pub/sub stores. 74 individual event listeners. No virtual scrolling, no PWA, no Web Components, no reactive signals.

**Target State:** Web Component-based architecture with reactive signals, event delegation, virtual scrolling, STOMP auto-reconnect, PWA offline support, and proper separation of concerns.

---

## Phase 1: Foundation Primitives (Core Layer)

**Goal:** Build the reactive and architectural primitives that all subsequent phases depend on.

### 1.1 — Create Reactive Signals (`src/core/Signal.js`)

**Why:** Current `createStore` is pub/sub — state changes require manual DOM updates. Signals enable fine-grained reactivity where only the DOM nodes that depend on a changed value update automatically.

**Implementation:**
```js
// ~40 lines. Proxy-based reactive signal.
export function createSignal(initialValue) {
  let value = initialValue;
  const subscribers = new Set();
  const read = () => value;
  const write = (newValue) => {
    if (value !== newValue) {
      value = newValue;
      subscribers.forEach(fn => fn(value));
    }
  };
  const subscribe = (fn) => {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  };
  return { read, write, subscribe };
}

// Derived signal (computed) — recomputes when dependencies change
export function createComputed(fn, deps) {
  const signal = createSignal(fn());
  deps.forEach(dep => dep.subscribe(() => signal.write(fn())));
  return signal;
}
```

**Files to create:** `src/core/Signal.js`
**Files to modify:** None (additive)

### 1.2 — Enhance EventBus with Domain Events (`src/core/EventBus.js`)

**Why:** EventBus exists but only 3/100+ files use it. Expand the event catalog and make it the primary cross-component communication mechanism.

**Implementation:**
- Add events: `POST_CREATED`, `POST_DELETED`, `POST_UPDATED`, `COMMENT_CREATED`, `CHAT_MESSAGE_RECEIVED`, `NOTIFICATION_RECEIVED`, `USER_FOLLOWED`, `USER_UNFOLLOWED`, `FILE_UPLOADED`, `SETTINGS_UPDATED`
- Components emit events after successful mutations
- Other components subscribe to react (e.g., feed refreshes when `POST_CREATED` fires)

**Files to modify:** `src/core/EventBus.js`
**Dependent components:** All feed, chat, notification, profile components (Phase 5)

### 1.3 — Add TTL/GC to queryCache (`src/core/queryCache.js`)

**Why:** Current cache is a simple Map with no expiry. Stale data accumulates indefinitely.

**Implementation:**
- Add `ttl` option to `setQueryData` (default: 5 minutes)
- Add `maxSize` option (default: 500 entries)
- Add LRU eviction when `maxSize` is exceeded
- Add periodic GC sweep (every 60 seconds) that removes expired entries
- Add `stale-while-revalidate` pattern: return stale data immediately, refresh in background

**Files to modify:** `src/core/queryCache.js`

### 1.4 — Create BaseComponent Class (`src/core/BaseComponent.js`)

**Why:** Every component re-implements `mount/destroy` from scratch. A base class provides DRY lifecycle management, automatic listener cleanup, and child component tracking.

**Implementation:**
```js
export class BaseComponent {
  constructor() {
    this._root = null;
    this._children = [];
    this._listeners = [];
    this._subscriptions = [];
  }

  mount(container) { /* override in subclass */ }
  destroy() {
    this._listeners.forEach(([el, event, fn]) => el.removeEventListener(event, fn));
    this._listeners = [];
    this._subscriptions.forEach(unsub => unsub());
    this._subscriptions = [];
    this._children.forEach(c => c.destroy?.());
    this._children = [];
    this._root?.remove();
    this._root = null;
  }

  // Convenience: auto-tracks listener for cleanup
  listen(el, event, fn) {
    el.addEventListener(event, fn);
    this._listeners.push([el, event, fn]);
  }

  // Convenience: auto-tracks subscription for cleanup
  track(unsubFn) {
    this._subscriptions.push(unsubFn);
  }

  // Convenience: adds child and tracks for cleanup
  addChild(instance) {
    this._children.push(instance);
    return instance;
  }
}
```

**Migration path:** Existing factory components can be incrementally migrated to extend `BaseComponent`. Factory functions remain valid — `BaseComponent` is opt-in, not required.

**Files to create:** `src/core/BaseComponent.js`

### 1.5 — Create DOM Helper Utilities (`src/core/dom.js`)

**Why:** Every component uses raw `document.createElement` + manual attribute setting. A helper reduces boilerplate.

**Implementation:**
```js
// Create element with attributes and children in one call
export function el(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (key === 'className') element.className = val;
    else if (key === 'style' && typeof val === 'object') Object.assign(element.style, val);
    else if (key.startsWith('on') && typeof val === 'function') {
      element.addEventListener(key.slice(2).toLowerCase(), val);
    } else element.setAttribute(key, val);
  }
  children.flat().forEach(child => {
    if (typeof child === 'string') element.appendChild(document.createTextNode(child));
    else if (child instanceof HTMLElement) element.appendChild(child);
  });
  return element;
}

// Create from <template> tag
export function template(templateId) {
  const tmpl = document.getElementById(templateId);
  return tmpl ? tmpl.content.cloneNode(true) : document.createDocumentFragment();
}

// Batch append children
export function appendChildren(parent, ...children) {
  const frag = document.createDocumentFragment();
  children.flat().forEach(c => {
    if (c instanceof HTMLElement) frag.appendChild(c);
  });
  parent.appendChild(frag);
}
```

**Files to create:** `src/core/dom.js`

---

## Phase 2: WebSocket/STOMP Service Hardening

**Goal:** Make the real-time layer production-ready with auto-reconnect, heartbeat management, and clean singleton pattern.

### 2.1 — Rewrite STOMP Service as Proper Singleton (`src/services/socket/StompService.js`)

**Why:** Current `useStompClient.js` has module-level mutable state, no auto-reconnect, no heartbeat, and `useStompClient_V2.js` has hardcoded `localhost`.

**Implementation:**
- Single `StompService` class with private fields
- Auto-reconnect with exponential backoff (1s → 2s → 4s → 8s → max 30s)
- Heartbeat configuration (client: 10s, server: 10s)
- Connection state machine: `DISCONNECTED → CONNECTING → CONNECTED → RECONNECTING → DISCONNECTED`
- Event emission on state changes via EventBus (`STOMP_CONNECTED`, `STOMP_DISCONNECTED`, `STOMP_RECONNECTING`)
- Remove `useStompClient_V2.js` entirely
- URL from environment variable, not hardcoded

**Files to create:** `src/services/socket/StompService.js`
**Files to delete:** `src/services/socket/useStompClient.js`, `src/services/socket/useStompClient_V2.js`
**Files to modify:** `src/services/store/zustand.js` (update stompStore), `src/App.js` (use new service)

### 2.2 — Create Offline Queue (`src/services/socket/OfflineQueue.js`)

**Why:** No offline support. Actions lost when network drops.

**Implementation:**
- Queue mutations (like, comment, post) in IndexedDB when offline
- Flush queue when connection restores
- Use `navigator.onLine` + `online`/`offline` events for detection
- Deduplication: skip duplicate actions (e.g., double-like)

**Files to create:** `src/services/socket/OfflineQueue.js`

---

## Phase 3: Router Extraction

**Goal:** Extract routing from `App.js` into a standalone, testable module.

### 3.1 — Create Router Module (`src/core/Router.js`)

**Why:** Routing is inline in `App.js` (lines 33-106). No parameter extraction during matching, no route guards, no lazy loading.

**Implementation:**
```js
export class Router {
  constructor({ routes, outlet, onBeforeNavigate, onAfterNavigate }) { ... }
  start() { /* listen to popstate, render initial route */ }
  navigate(path) { /* pushState + render */ }
  destroy() { /* remove popstate listener, destroy current view */ }
}
```

- Route matching with `:param` extraction
- Route guards (e.g., `requiresAuth`)
- `onBeforeNavigate` / `onAfterNavigate` hooks for analytics, loading states
- Lazy route loading (dynamic `import()`)
- Route change events via EventBus (`ROUTE_BEFORE_ENTER`, `ROUTE_AFTER_ENTER`)

**Files to create:** `src/core/Router.js`
**Files to modify:** `src/App.js` (use Router class)

---

## Phase 4: Virtual Scrolling & Event Delegation

**Goal:** Fix the two highest-impact performance issues: DOM node accumulation and per-element listeners.

### 4.1 — Create VirtualList Component (`src/components/shared/VirtualList.js`)

**Why:** `InfinateScrollContainer` appends all items to DOM. A feed with 1000 posts = 1000+ DOM nodes in memory.

**Implementation:**
- Use `IntersectionObserver` to detect visible items
- Render only visible items + buffer zone (e.g., 5 above/below viewport)
- Remove off-screen items from DOM (keep data in memory)
- Recycle DOM nodes (reuse node, update content) instead of create/destroy
- Configurable: `itemHeight`, `bufferSize`, `threshold`

**Files to create:** `src/components/shared/VirtualList.js`
**Files to modify:** `src/components/feed/FeedContainer.js`, `src/components/feed/post/PostList.js`, `src/components/notification/list/NotificationList.js`

### 4.2 — Implement Event Delegation Pattern

**Why:** 74 individual `addEventListener` calls across components. Each must be tracked and cleaned up.

**Implementation:**
- Add `data-action` attributes to interactive elements (buttons, links)
- Single listener per container, dispatched by `data-action` value
- Example pattern:

```js
// Before: 5 individual listeners
likeBtn.addEventListener('click', handleLike);
dislikeBtn.addEventListener('click', handleDislike);
commentBtn.addEventListener('click', toggleCommentForm);
shareBtn.addEventListener('click', toggleShareForm);
deleteBtn.addEventListener('click', handleDelete);

// After: 1 delegated listener
root.addEventListener('click', (e) => {
  const action = e.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  const handlers = { like: handleLike, dislike: handleDislike, ... };
  handlers[action]?.(e);
});
```

**Files to modify:** All feed components (PostCard, PostInteractions, CommentControls, etc.), chat components, notification components

---

## Phase 5: Component Architecture Upgrade

**Goal:** Upgrade component pattern to use `<template>` tags, BaseComponent, event delegation, and EventBus integration.

### 5.1 — Convert Shared Components to Use `<template>` Tags

**Why:** `document.createElement` is slower than `template.content.cloneNode(true)` for repeated structures.

**Implementation:**
- Create `<template>` elements in `index.html` or lazy-loaded template files
- Components clone templates and populate dynamic content
- Most impactful for: PostCard, Comment, NotificationCard, ChatCard (repeated in lists)

**Files to create:** `src/templates/` directory with template HTML files
**Files to modify:** High-frequency repeated components

### 5.2 — Migrate Components to Extend BaseComponent

**Why:** DRY lifecycle management, automatic cleanup.

**Implementation:**
- Migrate components in order: shared → feed → chat → notification → profile → auth
- Each migration: replace factory function with class extending `BaseComponent`
- Use `this.listen()` instead of manual `addEventListener` + cleanup
- Use `this.track()` for store subscriptions
- Use `this.addChild()` for child component tracking

**Migration order:**
1. Shared leaf components (Typography, UserAvatar, Loader, etc.)
2. Shared container components (Overlay, Modal, ListMenu)
3. Feed components (PostCard, PostInteractions, etc.)
4. Chat components
5. Notification components
6. Profile components
7. Auth components

### 5.3 — Integrate EventBus into Component Communication

**Why:** Components are coupled via direct function calls. EventBus enables decoupled communication.

**Implementation:**
- Components emit events after successful mutations (e.g., `emit(EVENT.POST_CREATED, { post })`)
- FeedContainer subscribes to `POST_CREATED` to prepend new posts
- NotificationContainer subscribes to `NOTIFICATION_RECEIVED` to show badge
- ChatPanel subscribes to `CHAT_MESSAGE_RECEIVED` to append messages
- Unsubscribe in `destroy()` method

**Files to modify:** All feature components that perform mutations or listen for real-time data

---

## Phase 6: CSS Architecture

**Goal:** Replace inline `style.cssText` with CSS classes and CSS Custom Properties for maintainability and performance.

### 6.1 — Create CSS Custom Properties Theme (`src/styles/theme.css`)

**Why:** Current theme is in JS (`theme.ts`). CSS variables enable instant theme switching without JS re-evaluation.

**Implementation:**
```css
:root {
  --color-bg: #fafafa;
  --color-text: #333;
  --color-primary: #ff6f61;
  --radius-sm: 0.5rem;
  --radius-md: 1rem;
  --shadow-paper: 0 4px 8px -4px rgba(72, 72, 72, 0.3);
  /* ... all theme values as CSS variables */
}

[data-theme="dark"] {
  --color-bg: #1a1a1a;
  --color-text: #f5f5f5;
  --color-primary: #bb86fc;
  /* ... dark theme overrides */
}
```

**Files to create:** `src/styles/theme.css`

### 6.2 — Create Component CSS Files

**Why:** Inline styles can't be cached by the browser, can't use pseudo-classes, can't be hardware-accelerated.

**Implementation:**
- Create CSS files per component domain: `feed.css`, `chat.css`, `shared.css`, `auth.css`
- Use BEM naming: `.post-card`, `.post-card__header`, `.post-card__content`
- Use CSS variables for all theme values
- Hardware-accelerated animations: `transform`, `opacity` only (never `top`, `left`, `height`)
- Import in `main.js`

**Files to create:** `src/styles/feed.css`, `src/styles/chat.css`, `src/styles/shared.css`, `src/styles/auth.css`, `src/styles/navbar.css`, `src/styles/profile.css`, `src/styles/notification.css`, `src/styles/settings.css`
**Files to modify:** All components (replace `style.cssText` with `className`)

---

## Phase 7: PWA Infrastructure

**Goal:** Add offline support, push notifications, and installability.

### 7.1 — Create Service Worker (`public/sw.js`)

**Implementation:**
- Cache shell assets (HTML, CSS, JS bundles) on install
- Network-first strategy for API calls
- Cache-first strategy for static assets
- Background Sync for offline mutations
- Push notification handling

**Files to create:** `public/sw.js`, `public/manifest.json`

### 7.2 — Register Service Worker (`src/services/pwaService.js`)

**Implementation:**
- Register service worker in `main.js`
- Handle `updatefound` event for new version notifications
- Prompt user to reload when new version available

**Files to create:** `src/services/pwaService.js`
**Files to modify:** `src/main.js`

---

## Phase 8: React Remnants Cleanup

**Goal:** Remove all remaining React imports and React-specific code.

### 8.1 — Migrate Remaining React Hooks

**Files still importing React (7 files):**
- `src/services/hook/shared/useSearchQuery.js`
- `src/services/hook/shared/usePlaceholderCount.js`
- `src/services/hook/shared/useComponentInitialHeight.js`
- `src/services/hook/shared/useComponentHeight.js`
- `src/services/hook/shared/withForwardedRef.js`
- `src/services/hook/shared/withErrorBoundary.js`
- `src/services/hook/shared/ErrorBoundary.js`

**Action:** Convert each to vanilla JS or delete if unused. These are shared hooks — check if any component still imports them.

### 8.2 — Delete React-Specific Files

- `src/services/hook/shared/withErrorBoundary.js` (Mantine import)
- `src/services/hook/shared/withForwardedRef.js` (React forwardRef)
- `src/services/hook/shared/ErrorBoundary.js` (React class component)

### 8.3 — Rename Utils .ts to .js

**Why:** 17 `src/utils/*.ts` files contain vanilla JS but retain `.ts` extensions.

**Action:** Rename all to `.js`, update all import paths.

---

## Phase 9: Web Workers (Optional — Performance)

**Goal:** Offload CPU-bound work from the main thread.

### 9.1 — Create Web Worker for JSON Parsing

**Why:** Large STOMP message payloads (feed updates, chat history) block the main thread during JSON.parse.

**Implementation:**
- Create `src/workers/jsonParser.worker.js`
- Post raw STOMP message bodies to worker
- Worker parses and posts structured data back
- Use `Comlink` or raw postMessage API

**Files to create:** `src/workers/jsonParser.worker.js`

### 9.2 — Create Web Worker for Image Compression

**Why:** Profile photo uploads should be compressed client-side before upload.

**Implementation:**
- Create `src/workers/imageCompressor.worker.js`
- Use OffscreenCanvas for compression
- Resize to max 800px, compress to 0.8 quality JPEG

**Files to create:** `src/workers/imageCompressor.worker.js`

---

## Phase 10: Testing & Documentation

**Goal:** Verify all changes, update documentation.

### 10.1 — Update Tests

- Add tests for new core modules (Signal, BaseComponent, Router, dom helpers)
- Update existing tests for modified modules (queryCache TTL, StompService)
- Remove tests for deleted React files

### 10.2 — Update Documentation

- Update `README.md` with new architecture overview
- Update `docs/plans/react-to-vanilla-js-conversion-plan.md` to mark completion
- Document component patterns in `docs/component-patterns.md`

---

## Implementation Order & Dependencies

```
Phase 1 (Foundation)
  ├── 1.1 Signal.js          ← No deps
  ├── 1.2 EventBus enhance   ← No deps
  ├── 1.3 queryCache TTL     ← No deps
  ├── 1.4 BaseComponent.js   ← No deps
  └── 1.5 dom.js helpers     ← No deps
      │
Phase 2 (WebSocket)          ← Depends on 1.1, 1.2
  ├── 2.1 StompService       ← Uses Signal for connection state
  └── 2.2 OfflineQueue       ← Uses EventBus for connectivity events
      │
Phase 3 (Router)             ← Depends on 1.2, 1.4
  └── 3.1 Router.js          ← Uses EventBus for navigation events
      │
Phase 4 (Performance)        ← Depends on 1.5
  ├── 4.1 VirtualList        ← Uses dom.js helpers
  └── 4.2 Event Delegation   ← Uses data-action pattern
      │
Phase 5 (Components)         ← Depends on 1.1, 1.4, 1.2
  ├── 5.1 Template tags      ← Uses dom.js template()
  ├── 5.2 BaseComponent      ← Uses BaseComponent class
  └── 5.3 EventBus integration ← Uses expanded EVENT constants
      │
Phase 6 (CSS)                ← No deps on other phases
  └── 6.1-6.2 CSS files      ← Standalone
      │
Phase 7 (PWA)                ← No deps on other phases
  └── 7.1-7.2 Service Worker ← Standalone
      │
Phase 8 (Cleanup)            ← After all other phases
  └── 8.1-8.3 React removal  ← After verification
      │
Phase 9 (Web Workers)        ← Optional, depends on Phase 2
  └── 9.1-9.2 Workers        ← Uses StompService
      │
Phase 10 (Testing)           ← After all phases
  └── 10.1-10.2 Final QA     ← Verification
```

---

## Risk Assessment

| Risk | Mitigation |
|------|-----------|
| Breaking existing functionality during refactoring | Incremental migration — each phase is independently deployable |
| Web Components browser compatibility | Target ES2020+ browsers; CustomElements is supported in all modern browsers |
| Service Worker caching stale assets | Use cache-busting via Vite's content hashing |
| Signal reactivity performance | Signals are lightweight (~40 lines); subscriptions are synchronous |
| Virtual scroll complexity | Start with simple visibility-based rendering; add recycling later |
| Two runtimes during Phase 8 | Prioritize React removal early; 7 files is small scope |

---

## File Count Summary

| Category | Current | After Refactoring | Delta |
|----------|---------|-------------------|-------|
| Core modules | 6 | 10 (+Signal, BaseComponent, Router, dom) | +4 |
| Services | ~15 | ~18 (+StompService, OfflineQueue, pwaService) | +3 |
| Components | ~134 | ~134 (migrated, not new) | 0 |
| Styles (CSS) | 2 | ~10 (component CSS files) | +8 |
| Workers | 0 | 2 | +2 |
| PWA files | 0 | 2 (sw.js, manifest.json) | +2 |
| Templates | 0 | ~5 (template HTML files) | +5 |
| Utils | 17 (.ts) | 17 (.js) | 0 (renamed) |
| Tests | ~25 | ~35 | +10 |
| **Net src/ files** | **~262** | **~288** | **+26** |

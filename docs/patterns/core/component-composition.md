# Component Composition & Factory Method

## Overview

Component composition governs how L3c Factories pair Views and Presenters, how Parent Factories inject Child Factories into Parent View props (`mountChildren`), how stateless "dumb" leaf views use `createViewFactory`, and how virtualized lists receive `renderItem` builders.

The guiding principle: **Factories are the sole constructors of component pairs. Parent Factories compose Child Factories via props, never via direct View instantiation in business logic.**

**Required**: File size limits (Factory ≤100, View ≤300, Presenter ≤300), Module tier compliance, AbortSignal integration, no 4th "UI Logic" file, 3-tier error boundaries, component lifecycle enforcement.

---

## The Factory Method Contract

### L3c Factory Responsibility

Factories are **thin wiring layers** that:
- Construct View+Presenter pairs via `createViewPresenterFactory`
- Inject services via `presenter.injectServices(services)`
- Call `presenter.onInit(props)` after injection
- Return `{ mount(container), destroy() }`

```javascript
// ✅ Factory — sole constructor of View+Presenter pair
export function createPostCardFactory() {
  return createViewPresenterFactory(
    PostCardView,
    PostCardPresenter,
    { post: postService, reaction: reactionService }
  );
}
```

### Factory AbortSignal Requirements (Required)

- **Required**: Factory MUST create `const abortController = new AbortController()` for each component instance
- **Required**: Factory MUST pass `{ signal: abortController.signal }` to both View and Presenter constructors
- **Required**: Factory MUST ensure View and Presenter share the same `AbortSignal` for cascading cleanup

### Factory Composition: Parent Injects Child via Props

Parent Factories create Child Factories and pass them as props to the Parent View:

```javascript
// src/components/feed/feed-container/FeedContainerFactory.js

import { createPostCardFactory } from '../post-card/PostCardFactory.js';
import { createRepostCardFactory } from '../repost-card/RepostCardFactory.js';

export function createFeedContainerFactory() {
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    {
      feed: feedService,
      createPostCard: createPostCardFactory(),    // Child factory injected as prop
      createRepostCard: createRepostCardFactory(), // Child factory injected as prop
    }
  );
}
```

The Parent View receives child factories via `this.props` and uses them in `mountChildren()`:

```javascript
// src/components/feed/feed-container/FeedContainerView

mountChildren() {
  if (!this.props.posts) return;

  const list = new VirtualListView({
    items: this.props.posts,
    itemHeight: POST_ITEM_HEIGHT,
    renderItem: (post) => {
      // ✅ Select child factory based on data shape
      const isRepost = !!post.repost;
      const childFactory = isRepost
        ? this.props.createRepostCard
        : this.props.createPostCard;

      if (!childFactory) throw new Error('Child factory not provided');

      const child = childFactory({ post });
      return {
        mount(c) { child.mount(c); },
        destroy() { child.destroy(); }
      };
    },
  });

  this.element.appendChild(list.render());
  this.children.push(list);
}
```

**Key rule:** Child Factories are created once in the Parent Factory and passed as props. The Parent View never imports Child Views or creates them directly.

---

## `mountChildren` — Composition Point

### The Hook

`mountChildren()` is called by `BaseView.render()` after parsing `template()`. It is the designated composition point where Parent Views instantiate and mount Child Views.

```javascript
// src/core/BaseView.js (simplified)
render() {
  const t = document.createElement('template');
  t.innerHTML = this.template().trim();
  this.element = t.content.firstElementChild;

  this.mountChildren();  // ← Composition point
  this.bindEvents();

  return this.element;
}
```

### Composition Patterns

#### Pattern 1: Direct Child Mounting

```javascript
// ✅ Parent View directly mounts known children
mountChildren() {
  this._header = new PostHeaderView({ post: this.props.post });
  this._header.render();
  this.element.appendChild(this._header.element);
  this.children.push(this._header);

  this._interactions = new PostInteractionsView({ post: this.props.post });
  this._interactions.render();
  this.element.appendChild(this._interactions.element);
  this.children.push(this._interactions);
}
```

#### Pattern 2: Factory-Injected Children

```javascript
// ✅ Child factories injected via props
mountChildren() {
  const child = this.props.createChildFactory({ data: this.props.data });
  const mounted = child.mount(this.element);
  this.children.push(mounted);
}
```

#### Pattern 3: List Composition via `renderItem`

```javascript
// ✅ Virtualized list uses renderItem builder
mountChildren() {
  const list = new VirtualListView({
    items: this.props.items,
    renderItem: (item, index) => this.props.renderItem(item, index),
  });
  this.element.appendChild(list.render());
  this.children.push(list);
}
```

---

## Leaf Factories: `createViewFactory`

### Stateless "Dumb" Leaf Views

Leaf views (no Presenter, no business logic) use `createViewFactory` to produce a `{ mount, destroy }` interface:

```javascript
// src/core/createViewFactory.js

export function createViewFactory(ViewClass) {
  return function factory(props) {
    const instance = new ViewClass(props);
    return {
      mount(container) {
        container.appendChild(instance.render());
        return instance.element;
      },
      destroy() {
        instance.destroy();
      },
    };
  };
}
```

### Leaf Factory Examples

```javascript
// src/components/shared/UserAvatarFactory.js
import { createViewFactory } from '@/core/createViewFactory.js';
import { UserAvatarView } from './UserAvatar.js';

export const createUserAvatar = createViewFactory(UserAvatarView);

// Usage in Parent View
mountChildren() {
  const avatar = createUserAvatar({ userId: this.props.userId });
  avatar.mount(this.element);
}
```

```javascript
// src/components/shared/PostSkeletonFactory.js
import { createViewFactory } from '@/core/createViewFactory.js';
import { PostSkeletonView } from './PostSkeleton.js';

export const createPostSkeleton = createViewFactory(PostSkeletonView);
```

```javascript
// src/components/shared/FollowToggleFactory.js
import { createViewFactory } from '@/core/createViewFactory.js';
import { FollowToggleView } from './FollowToggle.js';

export const createFollowToggle = createViewFactory(FollowToggleView);
```

**Leaf factory characteristics:**
- No Presenter
- No business logic
- No service injection
- Pure DOM rendering from props
- Disposable — mount and destroy with no side effects

---

## Virtualized Lists & `renderItem` Builders

### `VirtualList.js` — The `renderItem` Contract

> **See also:** [`infrastructure/resilience-performance.md`](../infrastructure/resilience-performance.md) — Complete virtualization implementation details including `IntersectionObserver` setup, infinite scroll sentinel, and performance estimates.

```javascript
// src/components/shared/VirtualList.js

export class VirtualListView extends BaseView {
  constructor({
    items = [],
    renderItem = () => ({ mount() {}, destroy() {} }), // ← Builder contract
    itemHeight = 100,
    bufferSize = 5,
    onVisibleChange = null,
    hasNextPage = false,
    isFetchingNextPage = false,
    fetchNextPage = null,
    scrollThreshold = 5,
  } = {}) {
    super({ items, renderItem, itemHeight, bufferSize, onVisibleChange, hasNextPage, isFetchingNextPage, fetchNextPage, scrollThreshold });
  }

  _renderVisibleItems() {
    const { start, end } = this._getVisibleRange();

    for (let i = start; i < end; i++) {
      if (this._renderedInstances.has(i)) continue;
      const wrapper = document.createElement('div');
      wrapper.style.height = `${this.props.itemHeight}px`;

      // ✅ renderItem returns { mount, destroy } adapter
      const instance = this.props.renderItem(this.props.items[i], i);
      instance.mount(wrapper);
      this._renderedInstances.set(i, instance);
    }
  }
}
```

**`renderItem` contract:**
- Input: `(item, index)` — the data item and its index
- Output: `{ mount(container), destroy() }` — adapter interface
- The VirtualList calls `mount()` on a wrapper div and `destroy()` when the item scrolls out of view

### `renderItem` Builder: `PostList.js`

```javascript
// src/components/feed/post/PostList.js

render() {
  const list = new VirtualListView({
    items: this.props.posts,
    itemHeight: POST_ITEM_HEIGHT,
    renderItem: (post) => {
      // ✅ Builder selects child factory based on data shape
      const isRepost = !!post.repost;
      let child;
      if (isRepost && this.props.createRepostCard) {
        child = this.props.createRepostCard({ post });
      } else if (this.props.createPostCard) {
        child = this.props.createPostCard({ post });
      } else {
        throw new Error('Post card factory not provided');
      }
      return {
        mount(c) { child.mount(c); },
        destroy() { child.destroy(); }
      };
    },
  });
}
```

### `renderItem` Builder: `MessageList.js`

```javascript
// Strategy pattern — selects renderer based on message type
const MESSAGE_RENDERERS = {
  polyglot: (msg, createMessageBox) => createMessageBox({ message: msg, media: msg.media }),
  normal: (msg, createMessageBox) => createMessageBox({ message: msg }),
};

renderItem: (message) => {
  const renderer = MESSAGE_RENDERERS[message.type] || MESSAGE_RENDERERS.normal;
  return renderer(message, this.props.createMessageBox);
}
```

### `renderItem` Builder: `NotificationList.js`

```javascript
// Presenter-driven card type selection
renderItem: (notification) => {
  const cardType = presenter.getNotificationCardType(notification);
  const factory = NOTIFICATION_CARD_FACTORIES[cardType];
  return factory({ notification });
}
```

---

## `ComponentList.js` — Arbitrary Component Lists

For non-virtualized lists of arbitrary components:

```javascript
// src/components/shared/ComponentList.js

export class ComponentListView extends BaseView {
  constructor({ list = [], Component = null, getProps = null } = {}) {
    super({ list, Component, getProps });
  }

  mountChildren() {
    this.props.list.forEach((item, index) => {
      const props = this.props.getProps ? this.props.getProps(item, index) : { item, index };
      const child = new this.props.Component(props);
      const el = child.render();
      this.element.appendChild(el);
      this.children.push(child);
    });
  }
}
```

**Usage:**
```javascript
const list = new ComponentListView({
  list: users,
  Component: UserCardView,
  getProps: (user) => ({ user, onFollow: this.props.onFollow }),
});
```

---

## Composition Rules & Anti-Patterns

### ✅ Allowed

| Pattern | Description |
|---------|-------------|
| Parent Factory → Child Factory | Parent Factory creates Child Factory, passes as prop |
| Parent View → Child via `mountChildren` | Parent View uses injected child factory in `mountChildren()` |
| Leaf View via `createViewFactory` | Stateless views wrapped in `{ mount, destroy }` |
| `renderItem` builder | VirtualList receives builder that returns `{ mount, destroy }` |
| `ComponentList` for arbitrary lists | Non-virtualized lists of arbitrary component classes |

### ❌ Forbidden

| Anti-Pattern | Description |
|--------------|-------------|
| View imports Child View | `import { PostCardView } from './PostCardView.js'` in Parent View |
| View creates Child View directly | `new PostCardView()` in Parent View `mountChildren()` |
| Parent Presenter creates Child View | Presenter must never touch DOM or instantiate Views |
| Factory imports View class directly | Factory should only use `createViewPresenterFactory` or `createViewFactory` |
| Circular factory dependencies | Factory A imports Factory B which imports Factory A |

### Factory Dependency Direction

```text
L5 Page
    ↓ calls
FeedContainerFactory
    ↓ creates
FeedContainerView + FeedContainerPresenter
    ↓ injects via props
createPostCardFactory, createRepostCardFactory
    ↓ creates
PostCardView + PostCardPresenter
```

**Rule:** Dependencies flow downward. Parent Factories depend on Child Factories, never the reverse.

---

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Decoupled Composition** | Parent never imports Child View — composition via props |
| **Testability** | Child factories can be mocked in Parent View tests |
| **Reusability** | Child factories reused across multiple Parents |
| **Encapsulation** | Child implementation hidden behind factory interface |
| **Tree Shaking** | Leaf factories enable lazy child creation |
| **AbortSignal Automation** | Shared signal ensures cascading cleanup of View + Presenter |
| **File Size Limits** | Enforced limits (Factory ≤100, View ≤300, Presenter ≤300) prevent bloated components |
| **Tier Compliance** | Module tier matrix ensures proper dependency direction |
| **3-Tier Error Boundaries** | Structured error containment at Factory, Presenter, Router levels |

---

---

## In The Codebase

### Parent-Child Factory Injection

| Parent Factory | Child Factories Injected | Parent View |
|----------------|--------------------------|-------------|
| `FeedContainerFactory.js` | `createPostCard`, `createRepostCard` | `FeedContainerView` → `mountChildren()` uses `renderItem` |
| `PostList.js` (View-level) | `createPostCard`, `createRepostCard` via props | `PostListBoxView` |
| `MessageList.js` | `createMessageBox` | `MessageListView` |
| `NotificationList.js` | `createCommentNotification`, `createFollowNotification`, `createPostNotification` | `NotificationListView` |

### Leaf Factories (`createViewFactory`)

| Leaf Factory | View Class |
|--------------|-----------|
| `VirtualListFactory.js` | `VirtualListView` |
| `PostSkeletonFactory.js` | `PostSkeletonView` |
| `UserAvatarFactory.js` | `UserAvatarView` |
| `FollowToggleFactory.js` | `FollowToggleView` |
| `OverlayFactory.js` | `OverlayView` |
| `ConnectionBannerFactory.js` | `ConnectionBannerView` |
| `NotificationBadgeFactory.js` | `NotificationBadgeView` |

### Virtualized Lists

| Component | Purpose |
|-----------|---------|
| `src/components/shared/VirtualList.js` | Core virtualization with `IntersectionObserver` + scroll-based rendering |
| `src/components/shared/InfinateScrollContainer.js` | Infinite scroll sentinel with `IntersectionObserver` |
| `src/components/feed/post/PostList.js` | Feed list using `VirtualList` with `renderItem` builder |
| `src/components/chat/message/MessageList.js` | Chat message list using `renderItem` strategy pattern |
| `src/components/notification/notification-list/NotificationList.js` | Notification list using presenter-driven card selection |

# Resilience & Performance (Performance Focus)

## Overview

This document covers performance optimization patterns: DOM virtualization via `IntersectionObserver`, CSS compositor rendering optimization, and heavy-task offloading to Web Workers.

**Related Patterns:**
- Error Boundaries → [`ui/error-boundaries.md`](../ui/error-boundaries.md)
- Service Worker Caching → [`infrastructure/service-worker-caching.md`](../infrastructure/service-worker-caching.md)
- Router Coordinator → [`ui/router-coordinator-pattern.md`](../ui/router-coordinator-pattern.md)
- Repositories → [`data/repositories.md`](../data/repositories.md)
- Dynamic Import Registry → [`infrastructure/dynamic-import-registry.md`](../infrastructure/dynamic-import-registry.md)
- Telemetry Logger → [`infrastructure/telemetry-logger-facade.md`](../infrastructure/telemetry-logger-facade.md)

---

## DOM Virtualization via `IntersectionObserver`

### The Problem

Long feeds (1000+ posts) cause memory and performance issues when all nodes are rendered simultaneously:

```javascript
// ❌ Anti-pattern — render all items
posts.forEach(post => {
  const el = document.createElement('div');
  el.innerHTML = postTemplate(post);
  container.appendChild(el);
});
// Result: 5000 DOM nodes for 5000 posts — severe jank
```

### The Solution: Visible-Range Rendering

`VirtualList.js` renders only visible items + a configurable buffer:

```javascript
// src/components/shared/VirtualList.js

export class VirtualListView extends BaseView {
  constructor({
    items = [],
    renderItem = () => ({ mount() {}, destroy() {} }),
    itemHeight = 100,
    bufferSize = 5,
    onVisibleChange = null,
    hasNextPage = false,
    isFetchingNextPage = false,
    fetchNextPage = null,
    scrollThreshold = 5,
  } = {}) {
    super({ items, renderItem, itemHeight, bufferSize, onVisibleChange, hasNextPage, isFetchingNextPage, fetchNextPage, scrollThreshold });
    this._scrollContainer = null;
    this._spacerTop = null;
    this._spacerBottom = null;
    this._itemsContainer = null;
    this._observer = null;
    this._renderedInstances = new Map();
    this._visibleStart = 0;
    this._visibleEnd = 0;
    this._fetching = false;
  }

  mountChildren() {
    this._scrollContainer = this.$('.virtual-list__scroll');
    this._spacerTop = this.$('.virtual-list__spacer-top');
    this._itemsContainer = this.$('.virtual-list__items');
    this._spacerBottom = this.$('.virtual-list__spacer-bottom');

    this._setupObserver();
    this._renderVisibleItems();
  }

  _getVisibleRange() {
    if (!this._scrollContainer) return { start: 0, end: this.props.items.length };

    const scrollTop = this._scrollContainer.scrollTop;
    const viewportHeight = this._scrollContainer.clientHeight;
    const start = Math.max(0, Math.floor(scrollTop / this.props.itemHeight) - this.props.bufferSize);
    const end = Math.min(
      this.props.items.length,
      Math.ceil((scrollTop + viewportHeight) / this.props.itemHeight) + this.props.bufferSize
    );
    return { start, end };
  }

  _renderVisibleItems() {
    if (!this._itemsContainer) return;
    const { start, end } = this._getVisibleRange();
    if (start === this._visibleStart && end === this._visibleEnd) return;

    this._visibleStart = start;
    this._visibleEnd = end;

    // Destroy items outside visible range
    for (const [idx, instance] of this._renderedInstances) {
      if (idx < start || idx >= end) {
        instance.destroy?.();
        this._renderedInstances.delete(idx);
      }
    }

    // Update spacers for scroll position
    this._spacerTop.style.height = `${start * this.props.itemHeight}px`;
    this._spacerBottom.style.height = `${Math.max(0, (this.props.items.length - end) * this.props.itemHeight)}px`;

    // Render new visible items
    const fragment = document.createDocumentFragment();
    for (let i = start; i < end; i++) {
      if (this._renderedInstances.has(i)) continue;
      const wrapper = document.createElement('div');
      wrapper.style.height = `${this.props.itemHeight}px`;
      wrapper.style.overflow = 'hidden';
      const instance = this.props.renderItem(this.props.items[i], i);
      instance.mount(wrapper);
      this._renderedInstances.set(i, instance);
      fragment.appendChild(wrapper);
    }

    this._itemsContainer.textContent = '';
    this._itemsContainer.appendChild(fragment);

    this._checkPagination(start, end);
  }

  _setupObserver() {
    this._observer = new IntersectionObserver(
      () => this._renderVisibleItems(),
      { root: this._scrollContainer, threshold: 0 }
    );
    this.autoDispose(() => this._observer.disconnect());
  }
}
```

### Infinite Scroll Sentinel

```javascript
// src/components/shared/InfinateScrollContainer.js

mountChildren() {
  // ... append children
  this._sentinel = document.createElement('div');
  this.element.appendChild(this._sentinel);

  this._observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && this.props.fetchNextPage) {
        this.props.fetchNextPage();
      }
    },
    { root: this._scrollContainer, threshold: 0 }
  );
  this._observer.observe(this._sentinel);
}
```

### Virtualization Performance Estimates

| Posts Count | DOM Nodes (No Virtualization) | DOM Nodes (Virtualized + Buffer) | Memory Saved |
|-------------|-------------------------------|----------------------------------|--------------|
| 100 | 100 | ~15 | ~85% |
| 500 | 500 | ~15 | ~97% |
| 1000 | 1000 | ~15 | ~98.5% |
| 5000 | 5000 | ~15 | ~99.7% |

**Scroll performance:** Virtualization maintains 60 FPS on low-end mobile devices by limiting DOM operations to the visible window.

---

## CSS Compositor Optimization

### The Rule

Animations and transitions must use **compositor-only properties** (`transform`, `opacity`) with `will-change` hints. Animating layout-triggering properties (`top`, `left`, `height`, `width`) forces synchronous layout recalculation and causes jank.

### Allowed Animations

```css
/* ✅ Compositor-only — no layout thrash */
.animated-element {
  transform: translateX(100px);
  opacity: 0.5;
  will-change: transform, opacity;
  transition: transform 0.3s ease, opacity 0.3s ease;
}
```

### Forbidden Animations

```css
/* ❌ Layout-triggering — causes jank */
.animated-element {
  top: 100px;        /* ❌ Triggers layout */
  left: 50px;        /* ❌ Triggers layout */
  height: 200px;     /* ❌ Triggers layout */
  width: 300px;      /* ❌ Triggers layout */
}
```

### Compositor Promotion

```css
/* Promote element to its own compositor layer */
.feed-item {
  will-change: transform;
  transform: translateZ(0); /* Force GPU layer */
}
```

**Use `will-change` sparingly** — only on elements that are actively animating. Overuse consumes excessive GPU memory.

---

## Web Worker Offloading

### The Rule

Heavy tasks must be offloaded to Web Workers to prevent UI thread blocking:

- STOMP JSON parsing and schema validation
- Image processing and compression
- Search indexing
- Large data transformations

### STOMP Payload Parser Worker

```javascript
// src/services/workers/payloadParserService.js

let _worker = null;
let _idCounter = 0;
const _pending = new Map();

function getWorker() {
  if (_worker) return _worker;

  _worker = new Worker(
    new URL('./payloadParser.worker.js', import.meta.url),
    { type: 'module' }
  );

  _worker.onmessage = ({ data: { id, parsed, results, error } }) => {
    const entry = _pending.get(id);
    if (!entry) return;

    _pending.delete(id);

    if (error) {
      entry.reject(new Error(error));
    } else {
      entry.resolve({ parsed, results });
    }
  };

  _worker.onerror = (err) => {
    console.error('Payload parser worker error:', err.message);
  };

  return _worker;
}

export const parsePayload = (body, schemas) => {
  return new Promise((resolve, reject) => {
    const id = _idCounter++;
    _pending.set(id, { resolve, reject });
    getWorker().postMessage({ id, body, schemas });
  });
};

export const terminateWorker = () => {
  if (_worker) {
    _worker.terminate();
    _worker = null;
    _pending.clear();
  }
};
```

### Worker Implementation

```javascript
// src/services/workers/payloadParser.worker.js

import { ChatEventSchema, MessageResponseSchema } from "@/api/schemas/chat";
import { NotificationEventSchema } from "@/api/schemas/notification";

const SCHEMA_MAP = {
  messageResponse: MessageResponseSchema,
  chatEvent: ChatEventSchema,
  notificationEvent: NotificationEventSchema,
};

self.onmessage = ({ data: { id, body, schemas } }) => {
  try {
    const parsed = JSON.parse(body);
    const results = {};

    for (const schemaName of schemas) {
      const schema = SCHEMA_MAP[schemaName];
      if (schema) {
        results[schemaName] = schema.safeParse(parsed);
      }
    }

    self.postMessage({ id, parsed, results });
  } catch (err) {
    self.postMessage({ id, error: err.message });
  }
};
```

### Consumption Pattern

```javascript
// Presenter or service uses worker without blocking UI
async onInit(props) {
  const stompMessage = this._rawStompMessage;
  
  // Offload parsing to worker
  const { parsed, results } = await parsePayload(stompMessage.body, [
    'messageResponse',
    'chatEvent',
  ]);

  // Process parsed result on main thread
  this.setState({ message: parsed, validation: results });
}
```

### Worker Lifecycle

```javascript
// Terminate on app shutdown
export function destroyServices() {
  terminateWorker();
  // ... other cleanup
}
```

---

## Performance Checklist

| Area | Pattern | Implementation |
|------|---------|----------------|
| Event listeners | Flyweight/Delegation | `this.delegate()` — 1 listener for N children |
| DOM nodes | Virtualization | `VirtualList.js` — visible range + buffer |
| Scroll performance | IntersectionObserver | `_setupObserver()` + sentinel pattern |
| Animations | Compositor-only | `transform` / `opacity` + `will-change` |
| JSON parsing | Web Worker | `payloadParser.worker.js` for STOMP messages |
| Memory leaks | autoDispose | All subscriptions registered for cleanup |
| Service calls | Caching | `CacheService` with TTL |

---

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **60 FPS Scrolling** | Virtualization limits DOM nodes to visible window |
| **Reduced Memory** | Only ~15 DOM nodes for 5000+ item lists |
| **Smooth Animations** | Compositor-only properties avoid layout thrash |
| **Non-Blocking UI** | Heavy parsing/indexing in Workers keeps main thread responsive |
| **Battery Life** | Fewer DOM nodes and listeners reduce power consumption on mobile |

---

## In The Codebase

### Virtualization

| File | Role |
|------|------|
| `src/components/shared/VirtualList.js` | Core virtualization — visible range + buffer + `IntersectionObserver` |
| `src/components/shared/InfinateScrollContainer.js` | Infinite scroll sentinel |
| `src/components/feed/post/PostList.js` | Feed list using `VirtualList` with `renderItem` |
| `src/components/chat/message/MessageList.js` | Chat list using `renderItem` strategy pattern |
| `src/components/notification/notification-list/NotificationList.js` | Notification list using `renderItem` |

### Web Workers

| File | Role |
|------|------|
| `src/services/workers/payloadParserService.js` | Worker manager — lazy init, message correlation, Promise wrapper |
| `src/services/workers/payloadParser.worker.js` | STOMP JSON parsing + Zod schema validation off main thread |
| `src/services/hook/chat/chatSocketService.js` | Consumes `parsePayload` for incoming STOMP messages |
| `src/services/hook/notification/notificationManager.js` | Consumes `parsePayload` for notification payloads |

---

## Verification

```bash
# Verify virtualization usage
grep -rn "VirtualList" src/components/ --include="*.js"

# Verify IntersectionObserver usage
grep -rn "IntersectionObserver" src/ --include="*.js"

# Verify Web Worker usage
grep -rn "new Worker" src/ --include="*.js"

# Verify delegation (flyweight pattern)
grep -rn "this.delegate(" src/components/ --include="*.js" | wc -l

# Verify autoDispose usage
grep -rn "autoDispose" src/components/ --include="*.js" | wc -l

# Run full test suite
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage
```
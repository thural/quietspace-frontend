# Dependency Injection & Inversion of Control (IoC)

## Overview

Dependency Injection (DI) and Inversion of Control (IoC) are foundational architectural patterns in this codebase. They enforce loose coupling between layers by ensuring that:

- **Views (L3a)** never import services directly (`import { service }` is strictly forbidden).
- **Presenters (L3b)** receive all dependencies via injection, never via direct imports.
- **Factories (L3c)** are the sole constructors of View+Presenter pairs and the only place where `injectServices()` is called.
- **The ServiceRegistry** acts as the IoC container, centralizing all service registrations.

---

## The IoC Container: `ServiceRegistry`

### Contract

`ServiceRegistry` is a singleton in-memory IoC container. It provides a stable API for registering and retrieving services by string key.

```javascript
// src/core/ServiceRegistry.js

const _registry = new Map();

export const ServiceRegistry = {
  register(name, service) {
    _registry.set(name, service);
  },

  get(name) {
    if (!_registry.has(name)) {
      throw new Error(`Service "${name}" is not registered. Did you forget to register it in bootstrap.js?`);
    }
    return _registry.get(name);
  },

  has(name) {
    return _registry.has(name);
  },

  getAll() {
    return Object.fromEntries(_registry.entries());
  },

  clear() {
    _registry.clear();
  },
};
```

### Usage in `bootstrap.js`

All L2 services and L0/L1 module facades are registered once during app initialization:

```javascript
// src/bootstrap.js

import { ServiceRegistry } from '@/core/ServiceRegistry.js';
import { feedService } from '@/services/hook/feed/feedService.js';
import { postService } from '@/services/hook/feed/postService.js';
import { NetworkService, registerNetworkService } from '@/modules/network';

// Register module facades
registerNetworkService(ServiceRegistry);

// Register domain services
ServiceRegistry.register('feed', feedService);
ServiceRegistry.register('post', postService);

// Later, in L3c factories:
const services = ServiceRegistry.getAll();
return createViewPresenterFactory(ViewClass, PresenterClass, services);
```

### Anti-Pattern: Direct Instantiation in Factories

```javascript
// ❌ Violation — Factory directly imports and instantiates a service
import { postService } from '@/services/hook/feed/postService.js';

export function createPostCardFactory() {
  const service = postService(); // ❌ Direct instantiation
  return createViewPresenterFactory(PostCardView, PostCardPresenter, { post: service });
}

// ✅ Compliant — Factory pulls from ServiceRegistry or receives services as argument
export function createPostCardFactory(services = {}) {
  const resolved = {
    post: services.post ?? ServiceRegistry.get('post'),
    reaction: services.reaction ?? ServiceRegistry.get('reaction'),
  };
  return createViewPresenterFactory(PostCardView, PostCardPresenter, resolved);
}
```

---

## Service Injection via `injectServices()`

### The `injectServices()` Contract

`BasePresenter` defines the injection point. Factories call `injectServices()` **before** `onInit()` to ensure services are available during initialization.

```javascript
// src/core/BasePresenter.js

export class BasePresenter {
  constructor(view, _options = {}) {
    this.view = view;
    this.services = {};      // Abstraction layer — populated by DI
    this.state = {};
    this.disposers = [];
  }

  injectServices(services) {
    this.services = { ...this.services, ...services };
  }
}
```

### Factory Wiring: `createViewPresenterFactory`

```javascript
// src/core/ViewPresenterFactory.js

export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    const view = new ViewClass(props);
    const presenter = new PresenterClass(view, { props });

    presenter.injectServices(services);        // 1. Inject abstractions

    if (presenter.onInit) {
      try {
        presenter.onInit(props);               // 2. Initialize with services available
      } catch (error) {
        console.error(`[ErrorBoundary] Presenter onInit failed:`, error);
        presenter.destroy();
        view.destroy();
        throw error;
      }
    }

    return {
      mount(container) {
        container.appendChild(view.render());
        return view.element;
      },
      destroy() {
        presenter.destroy();
        view.destroy();
      },
    };
  };
}
```

**Key rule:** `injectServices()` MUST be called before `onInit()`. If `onInit()` throws, both Presenter and View are destroyed to prevent partial initialization.

---

## Presenter Consumption: `this.services.*`

Presenters never import services. They access all dependencies through the injected `this.services` map:

```javascript
// src/components/feed/post/PostCardPresenter.js

export class PostCardPresenter extends BasePresenter {
  onInit(props) {
    // ✅ Via abstraction — this.services, not import
    const postData = this.services.post(props.post);
    this.setState({ postData });

    this.autoDispose(
      on(EVENT.POST_LIKE_CLICKED, (event) => {
        if (event.detail.postId !== props.post.id) return;
        const reaction = this.services.reaction(props.post.id);
        reaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
      })
    );
  }
}
```

---

## Phase 4 Pattern: `ServiceRegistry.getAll()`

For L3c factories that need many services, pulling the full registry reduces boilerplate:

```javascript
// Phase 4 — Pull all registered services at once
export function createFeedContainerFactory() {
  const services = ServiceRegistry.getAll();
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    services
  );
}
```

**Trade-offs:**
- ✅ Less boilerplate in factories
- ⚠️ Presenter receives more services than it needs — acceptable in Phase 4, but explicit maps are preferred for clarity

---

## Mocking & Testability

### Strategy 1: Mock Module Facades via `createMock`

Every module facade exports a `createMock` factory:

```javascript
// test/components/FeedContainer.test.js
import { createMockNetworkService } from '@/modules/network/mock.js';
import { createMockCacheService } from '@/modules/cache/mock.js';

const mockNetwork = createMockNetworkService({
  get: vi.fn(() => Promise.resolve({ data: [] })),
});
const mockCache = createMockCacheService({
  get: vi.fn(() => null),
});

const factory = createFeedContainerFactory({ network: mockNetwork, cache: mockCache });
const { mount, destroy } = factory({ props });
```

### Strategy 2: Inject Mocks Directly into Presenter

```javascript
// test/components/PostCard.test.js
const presenter = new PostCardPresenter(view, { props });
presenter.injectServices({
  post: vi.fn(() => ({ id: 1, content: 'mock' })),
  reaction: vi.fn(() => vi.fn()),
});
```

### Strategy 3: Override ServiceRegistry in Tests

```javascript
// test/setup.js
const originalRegistry = ServiceRegistry.getAll();
ServiceRegistry.register('post', createMockPostService());
ServiceRegistry.register('reaction', createMockReactionService());

// After tests:
Object.entries(originalRegistry).forEach(([name, svc]) => ServiceRegistry.register(name, svc));
```

---

## Service Lifecycle

### Registration Phase (`bootstrap.js`)

Services are registered in two phases:

1. **Module facades** register themselves via `registerXxxService(ServiceRegistry)`.
2. **Domain services (L2)** are registered directly via `ServiceRegistry.register(name, service)`.

### Initialization Phase

Some services have an `init()` method (e.g., WebSocket connection). These are called in `initializeServices()`:

```javascript
export function initializeServices() {
  SERVICE_REGISTRY.forEach(({ name, init }) => {
    try {
      init?.();
    } catch (e) {
      console.error(`Service init error (${name}):`, e);
    }
  });
}
```

### Destruction Phase

On app shutdown, `destroyServices()` calls each service's `destroy()`:

```javascript
export function destroyServices() {
  SERVICE_REGISTRY.forEach(({ name, destroy }) => {
    try {
      destroy?.();
    } catch (e) {
      console.error(`Service destroy error (${name}):`, e);
    }
  });
}
```

---

## Anti-Patterns

### ❌ Violation: View Imports Service Directly

```javascript
// ❌ Forbidden — View must not import services
import { postService } from '@/services/hook/feed/postService.js';

export class PostCardView extends BaseView {
  constructor(props) {
    super(props);
    this._data = postService(props.post); // ❌ Direct dependency
  }
}
```

### ❌ Violation: Presenter Imports Service Directly

```javascript
// ❌ Forbidden — Presenter must use this.services
import { reactionService } from '@/services/hook/feed/reactionService.js';

export class PostCardPresenter extends BasePresenter {
  onInit(props) {
    const reaction = reactionService(props.post.id); // ❌ Direct import
  }
}
```

### ❌ Violation: Factory Manually Instantiates Services

```javascript
// ❌ Forbidden — Factory must not create service instances
import { postService } from '@/services/hook/feed/postService.js';

export function createPostCardFactory() {
  const svc = postService(); // ❌ Factory owns instantiation
  return createViewPresenterFactory(PostCardView, PostCardPresenter, { post: svc });
}
```

---

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Loose Coupling** | Views/Presenters depend on abstractions (service keys), not concrete implementations |
| **Testability** | Mocks injected via `injectServices()` or `createMock` — no import path mocking |
| **Swappable Implementations** | Replace `postService` with `enhancedPostService` in `bootstrap.js` only |
| **Decoupled Development** | View/Presenter teams work independently; services resolved at runtime |
| **Single Registration Point** | All services registered in `bootstrap.js` — easy to audit and replace |

---

## In The Codebase

### Core DI Infrastructure

| File | Role |
|------|------|
| `src/core/ServiceRegistry.js` | IoC container — `register`, `get`, `getAll`, `has`, `clear` |
| `src/core/ViewPresenterFactory.js` | Calls `injectServices()` then `onInit()` with error boundary |
| `src/core/BasePresenter.js` | Defines `injectServices(services)` and `this.services = {}` |
| `src/bootstrap.js` | Registers all L2 services + module facades; `initializeServices()` / `destroyServices()` |

### Compliant Factories (L3c)

| Factory | Services Injected |
|---------|------------------|
| `FeedContainerFactory.js` | `{ feed: feedService }` |
| `PostCardFactory.js` | `{ post: postService, reaction: reactionService }` |
| `ChatContainerFactory.js` | `{ chat: chatService, getUser, getChats }` |
| `CommentPanelFactory.js` | `{ comments: getComments }` |
| `NotificationContainerFactory.js` | `{ notifications: getNotifications }` |

### Mock Factories

| Module | Mock File |
|--------|-----------|
| `network` | `src/modules/network/mock.js` — `createMockNetworkService` |
| `websocket` | `src/modules/websocket/mock.js` — `createMockWebSocketService` |
| `cache` | `src/modules/cache/mock.js` — `createMockCacheService` |
| `validation` | `src/modules/validation/mock.js` — `createMockValidationService` |
| `error` | `src/modules/error/mock.js` — `createMockErrorService` |

---

## Verification

```bash
# Verify no View imports services directly
grep -rn "import.*Service" src/components/ --include="*.js" | grep -v Presenter | grep -v Factory

# Verify no Presenter imports services directly (should only use this.services.*)
grep -rn "import.*Service" src/components/ --include="*Presenter.js" | grep -v "this.services"

# Verify all factories call injectServices before onInit
grep -rn "injectServices" src/components/ --include="*Factory.js"

# Verify ServiceRegistry registrations in bootstrap
grep -rn "ServiceRegistry.register" src/bootstrap.js

# Run full test suite
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage
```

# Dependency Injection & Inversion of Control (IoC)

## Overview

Dependency Injection (DI) and Inversion of Control (IoC) are foundational architectural patterns in this codebase. They enforce loose coupling between layers by ensuring that:

- **Views (L3a)** never import services directly (`import { service }` is strictly forbidden).
- **Presenters (L3b)** receive all dependencies via injection, never via direct imports.
- **Factories (L3c)** are the sole constructors of View+Presenter pairs and the only place where `injectServices()` is called.
- **The ServiceRegistry** acts as the IoC container, centralizing all service registrations.

**Required**: Service classification taxonomy (6 categories), L2/L3 boundary enforcement, normalized return types with `DomainErrorCode`, Repository Pattern B for cache/pagination, AbortSignal integration for L2 Services, L2-L2 constructor injection.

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

## L2/L3 Boundary — What Belongs Where (Rule 4)

The boundary between Layer 2 Services and Layer 3b Presenters is defined by strictly separating **UI view state and presentation decisions** from **domain business orchestration and transport I/O**.

### Code That Must NEVER Be in Service Files (L2)

- ❌ **UI Component State:** Local display flags (`isModalOpen`, `isEditing`, active tabs, dropdown toggles)
- ❌ **UI Navigation & Flow Decisions:** Page redirects, route navigation, modal toggles
- ❌ **DOM Operations & Markup:** `document`, `window`, element references, HTML markup
- ❌ **Component Layer Imports:** Views, Presenters, Factories, Router pages
- ❌ **Direct View Updates:** `view.updatePosts()`, `view.showEditForm()`, etc.

### Code That Must NEVER Be in Presenter Files (L3b) — Move to L2 Services

- ❌ **Raw Network I/O:** `fetch()`, `axios`, raw HTTP calls
- ❌ **Payload Normalization:** Transforming raw server responses into domain objects
- ❌ **Complex Domain & Multi-Entity Validation:** Cross-field rules, session auth checks, cross-entity rules
- ❌ **Realtime Protocol Handling:** WebSocket connections, STOMP subscriptions, frame parsing, heartbeats
- ❌ **Offline Queuing & Conflict Resolution:** `OfflineQueue`, `idempotentKey`, conflict strategies
- ❌ **Resilience & Retry Logic:** Retry routines, backoff algorithms, domain error mapping

---

## Normalized Return Types & DomainErrorCode (Rule 5)

Every service file must export normalized return types and use the `DomainErrorCode` enum.

### Standardized Return Types

All async operations must return standardized domain result objects — never raw API responses:

```javascript
// ✅ Success
{ success: true, data: <normalizedPayload> }

// ✅ Error
{ success: false, error: <DomainErrorSchema>, code: <DomainErrorCode> }
```

**Exemptions (documented):**
- `destroy()` → `void`
- Protocol frame callbacks (e.g., STOMP `onSubscribe`) → `void` by design
- Raw selector getters (e.g., `SearchService.userQueryList`) → raw by design, documented
- Fire-and-forget sends (e.g., `ChatMessagingService.sendChatMessage`) → `{ success: true, data: undefined }`
- Bare `return;` forbidden outside exemptions

### DomainErrorCode Enum

Every service error response must set `code` to one of:

```javascript
export const DomainErrorCode = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_FAILED: 'VALIDATION_FAILED',
  UNAUTHORIZED: 'UNAUTHORIZED',
  TIMEOUT: 'TIMEOUT',
  OFFLINE: 'OFFLINE',
  SERVER_ERROR: 'SERVER_ERROR',
};
```

### Repository Error Code Mapping

Pattern B Repositories map HTTP status codes to `DomainErrorCode` via internal `#mapErrorToCode()`:

| HTTP Status | DomainErrorCode | Retry Behavior |
|-------------|-----------------|----------------|
| 400, 404, 422 | `VALIDATION_FAILED` | No retry, rollback optimistic |
| 401, 403 | `UNAUTHORIZED` | No retry, rollback optimistic |
| 5xx | `SERVER_ERROR` | Enqueue to OfflineQueue |
| Network/Timeout | `NETWORK_ERROR` | Enqueue to OfflineQueue |
| Unknown | `SERVER_ERROR` | Enqueue to OfflineQueue |

### Error Classification Consolidation

Unified error classification facade at `src/utils/errorUtils.js`:
- `classifyError(error)` — categorizes error
- `getUserMessage(error)` — user-friendly message
- `getSeverity(error)` — `'low' | 'medium' | 'high' | 'critical'`
- `isRetryableError()`, `isClientError()`, `isServerError()`, `isNetworkError()` — predicates
- `getErrorStatus(error)` — extracts HTTP status code

---

## Repository Pattern B — Cache & Pagination Discipline (Rule 11)

### Must Do

- Cache key arrays and infinite-page mutation algorithms MUST be strictly isolated as private members inside `src/domains/<domain>/repository/*Repository.js`.
- Domain Services must delegate state persistence to injected Repositories (e.g., `this.#repo.insertComment(data)`).
- **Cross-repo invalidation (Hybrid Approach — Option C):**
  - **Intra-domain:** Use shared key builders exported from the owning Repository (e.g., `postCacheKeys.byUser(userId)` from `PostRepository` for `PostService`/`FeedService` internal use).
  - **Cross-domain:** Use EventBus-driven invalidation instead of importing foreign cache keys. The owning domain emits a domain event (e.g., `EVENT.feed.POST_DELETED`), and dependent repositories subscribe via EventBus in their `mount()` lifecycle (e.g., `ReactionRepository` subscribes to `EVENT.feed.POST_DELETED` and calls `invalidateQueries(["posts", postId])` internally).

### Forbidden

- Placing cache mutation logic in `src/api/queries/` or inside the main `*Service.js` files.
- Duplicating cache key literals across services and repositories.
- Direct `invalidateQueries` / `getQueryData` / `setQueryData` calls in Domain Services — must delegate via Repository.

### Delegation Pattern

```
L3c Factory → L3b Presenter → L2 Service → L2 Repository → Tier 2 Cache
```

Example: `PostCardPresenter` → `this.services.post.postComment()` → `CommentService.postComment()` → `commentRepository.insertComment()` → `Tier 2 Cache`

> **See also:** [`data/repositories.md`](../data/repositories.md) — Complete Repository Pattern B documentation including outbox pattern, conflict resolution, DLQ, and cross-repo invalidation.

---

## AbortSignal Integration for L2 Services (Rule 17)

L2 Services MUST implement `AbortSignal` support for automatic cancellation of in-flight operations during domain unmount.

### Required Service Contract

```javascript
// L2 Service base pattern
export class ChatService {
  constructor() {
    this.abortController = new AbortController();
    this.signal = this.abortController.signal;
  }

  // All async operations MUST accept signal
  async sendMessage(message, options = {}) {
    const signal = options.signal || this.signal;
    const response = await NetworkService.post('/chat/messages', message, { signal });
    return response;
  }

  // Abort all in-flight operations
  abort() {
    this.abortController.abort();
    this.abortController = new AbortController();
    this.signal = this.abortController.signal;
  }

  destroy() {
    this.abort();
  }
}
```

### Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Service AbortSignal** | Every L2 Service MUST have `abortController` and `signal` properties |
| **Async Operations** | All async methods MUST accept `{ signal }` option and pass to fetch/websocket |
| **abort() Method** | Every L2 Service MUST implement `abort()` to cancel in-flight operations |
| **Domain Unmount** | Domain `unmount()` MUST call `service.abort()` for all domain services |
| **destroy() Contract** | `destroy()` MUST call `abort()` for cleanup |

---

## L2–L2 Constructor Injection (Rule 9)

Sibling services arrive via constructor parameters with defaults; static cross-service imports and dynamic `await import()` for dependencies are banned; bootstrap wires the graph.

```javascript
// ✅ Constructor injection with defaults
export class ChatMessagingService {
  constructor(
    private readonly chatService = ServiceRegistry.get('chat'),
    private readonly userService = ServiceRegistry.get('user')
  ) {}
}
```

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
| **Service Taxonomy** | 6-category classification prevents mixed-responsibility helpers |
| **L2/L3 Boundary** | Strict separation of UI state from domain orchestration |
| **Normalized Returns** | Consistent `{ success, data }` / `{ success, error, code }` with `DomainErrorCode` |
| **Repository Pattern B** | Single write path via repositories — no direct cache access in services |
| **AbortSignal Integration** | Automatic cancellation of in-flight operations during unmount |
| **L2-L2 Constructor Injection** | Explicit dependency graph wired in bootstrap |

---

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

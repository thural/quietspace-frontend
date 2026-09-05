# Module Architecture (Facade Pattern)

## Overview

This document describes the module architecture for cross-cutting concerns extracted into `src/modules/`. Each module follows the **Facade Pattern** with a stable API, DI registration, JSDoc types, and test mocks. No TypeScript — JSDoc provides IDE support.

---

## Module Structure

```
src/modules/
├── utils/                    # Phase 0: Pure utilities
│   ├── date/
│   ├── string/
│   ├── storage/
│   ├── type/
│   ├── data/
│   ├── enum/
│   ├── assertion/
│   ├── notification/
│   ├── random/
│   └── index.js              # Barrel export
├── network/                  # Phase 1: Infrastructure
├── websocket/
├── cache/
├── store/
├── validation/               # Phase 2: Cross-cutting
├── error/
├── auth/
├── logging/
├── connectivity/
├── persistence/
├── config/
├── pwa/                      # Phase 3: Platform
├── router/
├── notification/
├── fetch/                    # Legacy utility modules (kept)
├── result/
├── stomp/
└── index.js                  # (optional) root barrel
```

---

## Module Facade Contract (Enforced)

Every module **MUST** provide:

```javascript
// src/modules/<name>/index.js

// 1. Main facade (stable API) — single export object
export const ModuleNameService = {
  method1,
  method2,
  ...
  createMock: createMockModuleNameService,
};

// 2. Registration function for ServiceRegistry
export function registerModuleNameService(registry) {
  registry.register('moduleName', ModuleNameService);
}

// 3. Mock factory for testing
export function createMockModuleNameService(overrides = {}) {
  return {
    method1: vi.fn(),
    method2: vi.fn(),
    ...overrides,
  };
}

// 4. Default export for convenience
export default ModuleNameService;
```

```javascript
// src/modules/<name>/types.js
/**
 * @typedef {Object} ModuleNameService
 * @property {function(...): ReturnType} method1
 * @property {function(...): ReturnType} method2
 * @property {function(Object=): ModuleNameService} createMock
 */
```

```javascript
// src/modules/<name>/mock.js
export function createMockModuleNameService(overrides = {}) {
  return { ... };
}
```

---

## Design Principles

| Principle | Implementation |
|-----------|----------------|
| **Facade Pattern** | One stable export per module (`ModuleNameService`) |
| **Dependency Inversion** | Consumers depend on facade interface, not implementation |
| **Swappable Implementation** | Hidden internals; swap `fetch` → `axios` → `ky` without consumer changes |
| **Testable** | `createMockModuleNameService()` in every module; `vi.fn()` for all methods |
| **JSDoc Types** | `@typedef` in `types.js`; no TypeScript required |
| **Zero Legacy** | Direct refactor — delete old code after migration, no shims |
| **Adapter Pattern** | Validation module: internal adapter registry for Zod swap |

---

## Module Categories

### Infrastructure (Phase 1)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `network` | `NetworkService` | HTTP client with interceptors, auth token, error handling | `src/api/client.js`, `src/utils/fetchUtils.js`, `src/api/errors.js` |
| `websocket` | `WebSocketService` | STOMP connection, subscriptions, offline queue | `src/services/socket/` |
| `cache` | `CacheService` | Query cache with TTL, invalidation, subscriptions | `src/core/queryCache.js` |
| `store` | `StoreService` | Zustand wrapper, signals, computed, persistence | `src/services/store/zustand.js`, `src/core/Signal.js`, `src/core/createStore.js` |

### Cross-Cutting (Phases 2-3)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `validation` | `ValidationService` | Rule-based + schema validation, adapter pattern | `src/services/validation/`, `src/utils/validations.js`, `src/api/schemas/` |
| `error` | `ErrorService` | Capture, handle, classify, boundary | `src/services/errorService.js`, `src/core/ErrorBoundary.js` |
| `auth` | `AuthService` | Token management, session, permissions | `src/services/hook/auth/`, `src/utils/jwtAuthUtils.js` |
| `logging` | `LoggerService` | Structured logging, levels, transports | (new) replaces `console.*` |
| `connectivity` | `ConnectivityService` | Online/offline status, heartbeat | (new) wraps `navigator.onLine` |
| `persistence` | `PersistenceService` | localStorage/sessionStorage/IndexedDB abstraction | (new) |
| `config` | `ConfigService` | Env vars, feature flags, defaults | (new) wraps `import.meta.env` |
| `notification` | `NotificationService` | Management, display, permissions | `src/services/hook/notification/`, `src/services/hook/navbar/notificationService.js` |

### Platform (Phase 3)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `pwa` | `OfflineService` | SW registration, background sync, push | `src/services/pwaService.js` |
| `router` | `RouterService` | Navigation, guards, history | `src/core/Router.js`, `src/services/hook/shared/navigationService.js` |

### Utilities (Phase 0)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `utils/date` | `DateUtils` | format, parse, relative time | `src/utils/dateUtils.js` |
| `utils/string` | `StringUtils` | truncate, slugify, escape | `src/utils/stringUtils.js` |
| `utils/storage` | `StorageUtils` | local/sessionStorage JSON wrappers | `src/utils/storageUtils.js` |
| `utils/type` | `TypeUtils` | guards, coercion, shapes | `src/utils/typeUtils.js` |
| `utils/data` | `DataUtils` | transform, compare, merge | `src/utils/dataUtils.js`, `src/core/mergeDeep.js` |
| `utils/enum` | `EnumUtils` | values, flags | `src/utils/enumUtils.js` |
| `utils/assertion` | `AssertionUtils` | assert, invariant, unreachable | `src/utils/assertions.js` |
| `utils/notification` | `NotificationUtils` | format, group | `src/utils/notificationUtils.js` |
| `utils/random` | `RandomUtils` | pfp, id generation | `src/utils/randomPfp.js` |

### Legacy Utility Modules (Kept)

| Module | Facade | Purpose | Consumers |
|--------|--------|---------|-----------|
| `fetch` | pagination helpers | `buildPageParams`, `getNextPageParam`, `pageReducer` | 4 data services |
| `result` | result wrappers | `toResult`, `isSuccess`, `getData` | auth services |
| `stomp` | STOMP client utils | `createStompClient`, `subscribeToDestination` | `StompService` |
| `auth` | auth utilities | `normalizeError`, `validateRefreshToken` | auth services, `result` |

---

## Dependency Rules

```
Module Facades (cross-cutting)
    |
    +-- Can depend on: L0 Core Foundations only
    |       (ServiceRegistry, EventBus, BaseView, BasePresenter, EventBus, delegation, dom, AbortManager)
    |
    +-- L1 (Global State) can depend on: Module Facades + L0
    |
    +-- L2 (Services) can depend on: Module Facades + L1 + L0
    |
    +-- L3 (MVP) can depend on: Module Facades (via DI) + L2 + L1 + L0
    |
    +-- L5 (App) registers: Module Facades + L2 in bootstrap.js
```

**Forbidden**: Module facades importing from L1-L5.

---

## Registration Pattern

Modules register with `ServiceRegistry` in `bootstrap.js`:

```javascript
// bootstrap.js
import { ServiceRegistry } from '@/core/ServiceRegistry.js';
import { NetworkService, registerNetworkService } from '@/modules/network';
import { WebSocketService, registerWebSocketService } from '@/modules/websocket';
// ... other modules

// Register all module facades
registerNetworkService(ServiceRegistry);
registerWebSocketService(ServiceRegistry);
// ... or direct registration for modules without register function
ServiceRegistry.register('validation', ValidationService);
```

Each module provides a registration function:
```javascript
// In module index.js
export function registerModuleNameService(registry) {
  registry.register('moduleName', ModuleNameService);
}
```

---

## Consumption Pattern (DI)

Presenters consume modules via injected services:

```javascript
// Factory injects services
function createFeedContainerFactory() {
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    { network: NetworkService, cache: CacheService, validation: ValidationService }
  );
}

// Presenter uses injected services
async onInit(props) {
  const cached = this.services.cache.get('feed:list');
  if (cached) return this.setState({ data: cached });
  
  const data = await this.services.network.get('/feed');
  this.services.cache.set('feed:list', data);
  this.setState({ data });
}
```

---

## Testing Pattern

Every module provides a mock factory:

```javascript
// test file
import { createMockNetworkService } from '@/modules/network/mock.js';

const mockNetwork = createMockNetworkService({
  get: vi.fn(() => Promise.resolve({ data: 'mock' })),
});
```

Tests import the real module or mock:
```javascript
// Integration test - uses real module
const { NetworkService } = await import('@/modules/network');

// Unit test - uses mock
const mock = createMockNetworkService({ get: vi.fn() });
```

---

## Validation Module: Adapter Pattern

The `validation` module uses an adapter pattern for Zod-ready swapping:

```javascript
// Internal adapter registry
const schemaAdapters = new Map();

export function registerSchemaAdapter(name, adapter) {
  schemaAdapters.set(name, adapter);
}

// Built-in 'custom' adapter
registerSchemaAdapter('custom', {
  createSchema: (rules) => (data) => validateFields(rules)(data),
  validate: (schema, data) => schema(data),
  validateField: (schema, field, value) => schema({ [field]: value }),
});

// Future: registerSchemaAdapter('zod', zodAdapter);
```

This allows consumers to use the same facade while swapping the underlying validation engine.

---

## Migration Checklist

### Phase 0: Utils Split
- [x] Create 9 sub-modules + barrel
- [x] Update all imports: `@/utils/*` → `@/modules/utils/*`
- [x] Delete `src/utils/`

### Phase 1: Infrastructure
- [x] `network`, `websocket`, `cache`, `store`
- [x] Update `bootstrap.js` registration
- [ ] Phase 4: Delete `src/api/client.js`, `src/utils/fetchUtils.js`, `src/api/errors.js`, `src/core/queryCache.js`, `src/core/Signal.js`, `src/core/createStore.js`, `src/services/store/`

### Phase 2: Validation
- [x] `validation` with adapter pattern
- [ ] Phase 4: Delete `src/services/validation/`, `src/utils/validations.js`, `src/api/schemas/`

### Phase 3: Platform + Cross-Cutting
- [x] `pwa`, `router`, `logging`, `connectivity`, `persistence`, `config`, `notification`
- [x] Update `bootstrap.js` registration
- [ ] Phase 4: Delete `src/services/pwaService.js`, `src/core/Router.js`, `src/core/ErrorBoundary.js`, `src/services/hook/notification/`, `src/services/hook/navbar/notificationService.js`, `src/services/hook/shared/navigationService.js`

### Phase 4: Cleanup
- [ ] Delete legacy code
- [ ] Update test mocks to use final facades
- [ ] `npm run lint` clean
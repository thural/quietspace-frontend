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

### State Boundaries: Store Module vs L1 Domain State

**Store Module (`src/modules/store/`) — Primitive Only**

The store module provides **only primitives** (the `Store` class, `createStore`, `signal`, `computed`, `persist`). It knows nothing about domain schemas.

**L1 (Global State) — Domain Schema Authority**

L1 (`src/services/store/zustand.js`, now migrated to `src/modules/store/stores.js`) owns all **domain schemas**:
- `useAuthStore` shape (auth data, auth status)
- `useChatStore` shape (active chat, message input, client methods)
- `useNotificationStore` shape (notification list, client methods)
- `useThemeStore`, `viewStore`, `useStompStore`

**Rule**: The store module exports only the `Store` class and `createStore` factory. Domain store definitions and their shapes live in L1 (`src/modules/store/stores.js`). This ensures the store module remains a pure primitive and can be swapped (e.g., Zustand → Redux) without touching domain schemas.

---

## Module Tiering & Consumer Matrix

To maximize reusability while keeping UI components decoupled from transport and state primitives, modules follow a strict consumption matrix[cite: 13]:

### Tier 1: Pure Stateless Utilities (`src/modules/utils/*`)
- **Purpose**: Pure, side-effect-free helper functions (formatting, parsing, type guards, assertions)[cite: 13].
- **Consumption**: Open to all layers (L1–L5) via direct static import[cite: 13].
- **Rule**: Never wrap Tier 1 utilities inside L2 services; passing pure functions through L2 creates anti-pattern boilerplate[cite: 13].

### Tier 2: Infrastructure & Transport (`websocket`, `network`, `pwa`, `persistence`, `cache`, `store`)
- **Purpose**: Low-level platform transport, raw networking, storage primitives, and cache engines[cite: 13].
- **Consumption**: Restricted exclusively to L1 Global State and L2 Services[cite: 13].
- **Rule**: Components MUST NOT consume Tier 2 modules directly[cite: 13]. For instance, `websocket` primitives are consumed by L2 `StompService`, which exposes domain events to L3 Presenters via Dependency Injection (`this.services.stomp`)[cite: 13].

### Tier 3: Cross-Cutting Facades (`validation`, `router`, `notification`, `logging`, `auth`, `config`)
- **Purpose**: Application-wide infrastructure abstractions with unified APIs[cite: 13].
- **Consumption**: L2 Services and L3 Components/Presenters[cite: 13].
- **Rule**: L3 views/presenters may consume simple facade methods (e.g., UI navigation via `router.navigate()`, field-level UI check via `validation.validate()`)[cite: 13]. Heavy domain validation schemas and workflows must live in L2 Validation Services[cite: 13].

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
| **Async Validation Support** | ValidationService natively supports async rules via `validateAsync` and async rule adapters for network-backed validation (e.g., unique username check) |
| **Infra vs. Service Separation** | Infrastructure modules (network, websocket, cache) expose only primitives; domain logic lives in L2 services |

---

---

## Validation Module: Adapter Pattern + Async Support

The `validation` module uses an adapter pattern for Zod-ready swapping **and native async rule support**:

```javascript
// Internal adapter registry
const schemaAdapters = new Map();
const asyncRuleAdapters = new Map();

export function registerSchemaAdapter(name, adapter) {
  schemaAdapters.set(name, adapter);
}

export function registerAsyncRuleAdapter(name, adapter) {
  asyncRuleAdapters.set(name, adapter);
}

// Built-in 'custom' adapter
registerSchemaAdapter('custom', {
  createSchema: (rules) => (data) => validateFields(rules)(data),
  validate: (schema, data) => schema(data),
  validateField: (schema, field, value) => schema({ [field]: value }),
});

// Built-in async adapter for network-backed rules
registerAsyncRuleAdapter('async', {
  createRule: (ruleFn) => async (value, options) => {
    const result = await ruleFn(value, options);
    return result; // { valid: boolean, message?: string }
  },
  validateAsync: async (schema, data) => {
    const errors = [];
    for (const [field, rules] of Object.entries(schema)) {
      for (const rule of rules) {
        if (rule.async) {
          const result = await rule.validate(data[field], { field, data });
          if (!result.valid) errors.push(result.message || `${field} is invalid`);
        }
      }
    }
    return { valid: errors.length === 0, errors };
  },
});

// Future: registerSchemaAdapter('zod', zodAdapter);
```

**Async Rule Contract**:
- Async rules are declared with `{ async: true, validate: async (value, options) => { valid: boolean, message?: string } }`
- The facade exposes `validateAsync(schema, data)` returning `Promise<{ valid: boolean, errors: string[] }>`
- Consumers use `await ValidationService.validateAsync(schema, data)` for network-backed rules (e.g., unique username check)

---

## Infrastructure vs. Service Abstraction: Websocket Module vs. L2 StompService

**Infrastructure Module (`src/modules/websocket/`) — Primitives Only**

The websocket module (`WebSocketService`) exposes **only raw primitives**:

| Primitive | Purpose |
|-----------|---------|
| `connect()` / `disconnect()` | Raw connection lifecycle |
| `subscribe(topic, callback)` | Raw STOMP subscription, returns unsubscribe fn |
| `send(destination, message)` | Raw STOMP send |
| `onConnectionChange(cb)` | Connection state notifications |
| `offlineQueue.enqueue(mutation)` | Offline mutation queuing (primitive) |

**No domain logic**: No chat-specific subscriptions, no notification routing, no STOMP destination constants for specific features.

**L2 Service (`src/services/hook/chat/chatSocketService.js`, `notification/manager.js`) — Domain Logic**

L2 services consume the websocket primitives and implement domain logic:

- **Chat Service**: Subscribes to `STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id)`, parses `ChatEventSchema`, emits `EVENT.CHAT_MESSAGE`
- **Notification Service**: Subscribes to notification destinations, dispatches `NOTIFICATION_RECEIVED` / `NOTIFICATION_READ`
- **User Status Service**: Manages user presence subscriptions

**Rule**: The websocket module knows **nothing** about `STOMP_DESTINATIONS.SUB_CHAT_EVENT`, `ChatEventSchema`, or `EVENT.CHAT_MESSAGE`. Those constants and schemas live in L2 services and API schemas.

---

## Validation Module: Adapter Pattern + Async Support

The `validation` module uses an adapter pattern for Zod-ready swapping **and native async rule support**:

```javascript
// Internal adapter registry
const schemaAdapters = new Map();
const asyncRuleAdapters = new Map();

export function registerSchemaAdapter(name, adapter) {
  schemaAdapters.set(name, adapter);
}

export function registerAsyncRuleAdapter(name, adapter) {
  asyncRuleAdapters.set(name, adapter);
}

// Built-in 'custom' adapter
registerSchemaAdapter('custom', {
  createSchema: (rules) => (data) => validateFields(rules)(data),
  validate: (schema, data) => schema(data),
  validateField: (schema, field, value) => schema({ [field]: value }),
});

// Built-in async adapter for network-backed rules
registerAsyncRuleAdapter('async', {
  createRule: (ruleFn) => async (value, options) => {
    const result = await ruleFn(value, options);
    return result; // { valid: boolean, message?: string }
  },
  validateAsync: async (schema, data) => {
    const errors = [];
    for (const [field, rules] of Object.entries(schema)) {
      for (const rule of rules) {
        if (rule.async) {
          const result = await rule.validate(data[field], { field, data });
          if (!result.valid) errors.push(result.message || `${field} is invalid`);
        }
      }
    }
    return { valid: errors.length === 0, errors };
  },
});

// Future: registerSchemaAdapter('zod', zodAdapter);
```

**Async Rule Contract**:
- Async rules are declared with `{ async: true, validate: async (value, options) => { valid: boolean, message?: string } }`
- The facade exposes `validateAsync(schema, data)` returning `Promise<{ valid: boolean, errors: string[] }>`
- Consumers use `await ValidationService.validateAsync(schema, data)` for network-backed rules (e.g., unique username check)

---

## Infrastructure vs. Service Abstraction: Websocket Module vs. L2 StompService

**Infrastructure Module (`src/modules/websocket/`) — Primitives Only**

The websocket module (`WebSocketService`) exposes **only raw primitives**:

| Primitive | Purpose |
|-----------|---------|
| `connect()` / `disconnect()` | Raw connection lifecycle |
| `subscribe(topic, callback)` | Raw STOMP subscription, returns unsubscribe fn |
| `send(destination, message)` | Raw STOMP send |
| `onConnectionChange(cb)` | Connection state notifications |
| `offlineQueue.enqueue(mutation)` | Offline mutation queuing (primitive) |

**No domain logic**: No chat-specific subscriptions, no notification routing, no STOMP destination constants for specific features.

**L2 Service (`src/services/hook/chat/chatSocketService.js`, `notification/manager.js`) — Domain Logic**

L2 services consume the websocket primitives and implement domain logic:

- **Chat Service**: Subscribes to `STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id)`, parses `ChatEventSchema`, emits `EVENT.CHAT_MESSAGE`
- **Notification Service**: Subscribes to notification destinations, dispatches `NOTIFICATION_RECEIVED` / `NOTIFICATION_READ`
- **User Status Service**: Manages user presence subscriptions

**Rule**: The websocket module knows **nothing** about `STOMP_DESTINATIONS.SUB_CHAT_EVENT`, `ChatEventSchema`, or `EVENT.CHAT_MESSAGE`. Those constants and schemas live in L2 services and API schemas.

---

## Module Categories

### Infrastructure (Phase 1)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `network` | `NetworkService` | HTTP client with interceptors, auth token, error handling | `src/api/client.js`, `src/utils/fetchUtils.js`, `src/api/errors.js` |
| `websocket` | `WebSocketService` | **Raw STOMP primitives**: connect/disconnect, subscribe/send, connection events, offline queue | `src/services/socket/` |
| `cache` | `CacheService` | Query cache with TTL, invalidation, subscriptions | `src/core/queryCache.js` |
| `store` | `StoreService` | Zustand wrapper, signals, computed, persistence | `src/services/store/zustand.js`, `src/core/Signal.js`, `src/core/createStore.js` |

### Cross-Cutting (Phases 2-3)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `validation` | `ValidationService` | Rule-based + schema validation, **sync + async** rules, adapter pattern | `src/services/validation/`, `src/utils/validations.js`, `src/api/schemas/` |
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

---

## State Boundaries Reference

| Layer | Responsibility | Example |
|-------|---------------|---------|
| **Module (L0)** | Primitives only | `Store` class, `createStore`, `signal`, `computed`, `persist` |
| **L1 (Global State)** | Domain schema & stores | `useAuthStore` shape, `useChatStore` shape, `useNotificationStore` shape |
| **L2 (Services)** | Domain logic + module consumption | `chatService` subscribes to STOMP, `notification/manager` handles display logic |
| **L3 (MVP)** | UI orchestration | Presenters use injected services |

**Rule**: Module facades never import from L1-L5. L1 defines schemas; modules provide primitives; L2 orchestrates.

---

## Verification Checklist Per Phase

| Phase | Status | Verification |
|-------|--------|--------------|
| 0 | ✅ Done (commit `0e626f14`) | 1171 tests pass; `src/utils/` deleted |
| 1 | ✅ Done (commit `da815523`) | 1171 tests pass; `src/modules/{network,websocket,cache,store}` created |
| 2 | ✅ Done (commit `4251718a` + `b8695f86`) | 1171 tests pass; `src/modules/validation/` with full API |
| 3 | ✅ Done (commits `83677985`..`7e4d8c2c`) | 1171 tests pass; 7 new modules created |
| 4 | ⬜ Not started | Delete legacy; `npm run lint` clean |
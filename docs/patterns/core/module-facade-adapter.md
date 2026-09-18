# Module Facade & Adapter Pattern

## Overview

External infrastructure modules must export a **single facade entry point**, present **domain-agnostic primitive interfaces**, encapsulate **primitive-only stores**, and utilize `validateAsync` adapters for contract boundary checks.

This pattern replaces scattered primitives in L0/L1/L2 with unified, swappable abstractions.

**Required**: Default export as mandatory (not just convenience), legacy code cleanup, Tier 1 UI Module with 30+ lazy-loaded components, mock bridge for Jest.

## The Facade Contract

Every module **MUST** provide a single stable facade object, a registration function, a mock factory, and JSDoc type definitions.

### Required Module Structure

```text
src/modules/<name>/
├── index.js      # Main facade (stable API)
├── types.js      # JSDoc @typedef definitions
└── mock.js       # createMock<ModuleName>Service(overrides)
```

### Facade Export (`index.js`)

```javascript
// 1. Main facade — single export object with stable API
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

// 3. Default export — MANDATORY (not just for convenience)
export default ModuleNameService;
```

### JSDoc Types (`types.js`)

```javascript
/**
 * @typedef {Object} ModuleNameService
 * @property {function(...): ReturnType} method1
 * @property {function(...): ReturnType} method2
 * @property {function(Object=): ModuleNameService} createMock
 */

/**
 * @typedef {Object} MethodOptions
 * @property {string} [key] - Option description
 * @property {*} [defaultValue] - Default value
 */
```

### Mock Factory (`mock.js`)

```javascript
export function createMockModuleNameService(overrides = {}) {
  return {
    method1: vi.fn(),
    method2: vi.fn(),
    ...overrides,
  };
}
```

### Mock Bridge (Required for Jest)

```javascript
// In Jest, use the bridge at the top of test files:
import { jest } from '@jest/globals';
globalThis.vi = { fn: jest.fn };
```

### Legacy Code Cleanup (Required)

- Legacy code and shims must be deleted immediately after migration.
- No deprecated files, shims, or dead code should remain in the codebase.

---

## Tier 1 UI Module (`src/modules/ui/`) — Required

The `src/modules/ui/` module is a **Tier 1 Pure Utility** module containing 30+ generic, domain-agnostic UI components. It follows the same facade contract as other modules but has special rules due to its unique role as a universal UI primitive provider.

### Module Structure (Enforced)

```
src/modules/ui/
├── components/           # 30+ generic UI components
│   ├── buttons/          # Button variants (Gradient, Dark, Light, Outline, Custom)
│   ├── connection-banner/
│   ├── errors/
│   ├── follow-toggle/
│   ├── notification-badge/
│   ├── overlay/
│   ├── overlay-with-store/
│   ├── routes/
│   ├── user-avatar-photo/
│   │   ├── user-card/
│   │   ├── user-query-item/
│   │   ├── BaseCard.js
│   │   ├── BoxStyled.js
│   │   ├── CheckBox.js
│   │   ├── Clickable.js
│   │   ├── CloseButtonStyled.js
│   │   ├── ComponentList.js
│   │   ├── Conditional.js
│   │   ├── CountDownTimer.js
│   │   ├── DefaultContainer.js
│   │   ├── DefaultContainerFactory.js
│   │   ├── EmojiInput.js
│   │   ├── EmojiText.js
│   │   ├── EmojiTextFactory.js
│   │   ├── FlexStyled.js
│   │   ├── FormStyled.js
│   │   ├── FullLoadingOverlay.js
│   │   ├── HiddenFileInput.js
│   │   ├── InfinateScrollContainer.js
│   │   ├── InfinateScrollContainerFactory.js
│   │   ├── InputBoxStyled.js
│   │   ├── InputBoxStyledWrapper.js
│   │   ├── InputStyled.js
│   │   ├── InputStyledFactory.js
│   │   ├── ListMenu.js
│   │   ├── ListMenuFactory.js
│   │   ├── LoaderStyled.js
│   │   ├── LoaderStyledFactory.js
│   │   ├── ModalStyled.js
│   │   ├── NavStyled.js
│   │   ├── NotificationSkeleton.js
│   │   ├── PostMessageSkeleton.js
│   │   ├── PostMessageSkeletonFactory.js
│   │   ├── PostSkeleton.js
│   │   ├── PostSkeletonFactory.js
│   │   ├── PassInput.js
│   │   ├── PhotoDisplay.js
│   │   ├── PhotoDisplayFactory.js
│   │   ├── PrivateBlock.js
│   │   ├── SwitchStyled.js
│   │   ├── SwitchStyledFactory.js
│   │   ├── TextAreaStyled.js
│   │   ├── TextAreaStyledFactory.js
│   │   ├── TextInputStyled.js
│   │   ├── TextInputStyledFactory.js
│   │   ├── Typography.js
│   │   ├── TypographyFactory.js
│   │   ├── UserAvatar.js
│   │   ├── UserAvatarFactory.js
│   │   ├── UserDetails.js
│   │   ├── UserDetailsFactory.js
│   │   ├── VirtualList.js
│   │   └── VirtualListFactory.js
│   └── index.js          # UiService facade with lazy component loading
```

### UiService Facade (Enforced)

The module **must** export a `UiService` facade with lazy-loaded components:

```javascript
// src/modules/ui/index.js
export const UiService = {
  components: {
    // Layout & Containers
    BaseCard: () => import('./components/BaseCard.js'),
    BoxStyled: () => import('./components/BoxStyled.js'),
    // ... all components as lazy imports
    get buttons() { return import('./components/buttons/index.js'); },
    get 'connection-banner'() { return import('./components/connection-banner/index.js'); },
    // ... other sub-components
  },
  createMock: createMockUiService,
};

export default UiService;
export function registerUiService(registry) {
  registry.register('ui', UiService);
}
```

### Tier 1 UI Module Rules (Enforced)

| Rule | Requirement |
|------|-------------|
| **Tier Classification** | `src/modules/ui/` is **Tier 1** (Pure Utilities) — same tier as `src/modules/utils/*` |
| **Zero Dependencies** | Must have **zero** dependencies on L1/L2/L3 (`@/domains/*`, `@/modules/store`, `@/services/*`) |
| **Consumption** | All layers (L1–L5) may import directly via `@/modules/ui` |
| **Lazy Loading** | All components exposed via dynamic `import()` for code-splitting |
| **Zero Domain Logic** | Components must be pure UI — no API calls, STOMP, global state, or business logic |
| **Sub-component Exports** | Sub-directories (buttons/, errors/, etc.) **must** export `index.js` barrels |
| **Lazy Loading** | All components exported as `() => import(...)` functions for code-splitting |

### Forbidden in src/modules/ui/

| ❌ Forbidden | Reason |
|--------------|--------|
| Domain-specific business logic | Tier 1 must be domain-agnostic |
| API calls / STOMP subscriptions | Infrastructure belongs in L2 Services |
| Imports from `@/domains/*` | Cross-domain coupling forbidden |
| Imports from `@/modules/store` | State management is L1/L2 responsibility |
| Imports from `@/services/*` | Transport/I/O is L2 responsibility |
| `document`/`window` outside component lifecycle | Components must be self-contained |
| Global state mutations | State management is L1/L2 responsibility |

### Consumption Rules

| Layer | Access Pattern |
|-------|----------------|
| **L1–L5** | Direct import: `import { UiService } from '@/modules/ui'` |
| **Domain Components** | Dynamic import: `const { VirtualList } = await import('@/modules/ui/components/VirtualList')` |
| **Tests** | Mock via `createMockUiService()` |

### Enforcement

- **Architecture Test**: Verify `src/modules/ui/` has zero imports from `@/domains/`, `@/modules/store/`, `@/services/`
- **Dependency Cruiser**: Enforce `src/modules/ui/` imports only from L0 (`@/core/*`) and intra-module
- **Lint**: Flag any `@/domains/` or `@/services/` imports in `src/modules/ui/**/*.js`

---

### The Rule: Store Module vs. L1 Domain State

The `store` module provides **only primitives**. It knows nothing about domain schemas.

```javascript
// src/modules/store/index.js — PRIMITIVES ONLY
export const StoreService = {
  createStore,
  signal,
  computed,
  persist,
  createMock: createMockStoreService,
};
```

**L1 (Global State)** owns all domain schemas:

```javascript
// src/modules/store/stores.js — DOMAIN SCHEMAS
export const useAuthStore = createStore('auth', {
  data: null,
  isAuthenticated: false,
});

export const useChatStore = createStore('chat', {
  activeChatId: null,
  messages: [],
  inputText: '',
});
```

**Rule:** The store module exports only the `Store` class and `createStore` factory. Domain store definitions and their shapes live in L1. This ensures the store module remains a pure primitive and can be swapped (e.g., Zustand → Redux) without touching domain schemas.

---

## Adapter Pattern

### Schema Adapter Registry

The validation module uses an adapter pattern for Zod-ready swapping:

```javascript
// src/modules/validation/index.js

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

// Future: registerSchemaAdapter('zod', zodAdapter);
```

### Async Rule Adapter

```javascript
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
```

**Adapter Contract:**
- `createSchema(rules)` — returns a schema function from rules
- `validate(schema, data)` — validates data against schema synchronously
- `validateField(schema, field, value)` — validates a single field
- `createRule(ruleFn)` — wraps a rule function (sync or async)
- `validateAsync(schema, data)` — validates with async rules support

### Swapping Implementations

```javascript
// Current: custom adapter
registerSchemaAdapter('custom', customAdapter);

// Future: Zod adapter (drop-in replacement)
registerSchemaAdapter('zod', {
  createSchema: (rules) => z.object(rules),
  validate: (schema, data) => schema.safeParse(data),
  validateField: (schema, field, value) => schema.shape[field].safeParse(value),
});
```

Consumers use the same facade API regardless of the underlying adapter.

---

## `validateAsync` — Async Validation Boundary

### Async Rule Declaration

```javascript
const usernameSchema = {
  username: [
    { required: true, message: 'Username is required' },
    {
      async: true,
      validate: async (value) => {
        const available = await checkUsernameAvailable(value);
        return { valid: available, message: available ? undefined : 'Username taken' };
      },
    },
  ],
};
```

### Consumption

```javascript
// ✅ Presenter uses validateAsync for network-backed rules
async onInit(props) {
  const result = await this.services.validation.validateAsync(usernameSchema, formData);
  if (!result.valid) {
    this.setState({ errors: result.errors });
    return;
  }
  // Proceed with valid data
}
```

**Rule:** `validateAsync` is the contract boundary for any validation that requires I/O (network, IndexedDB). Synchronous rules use `validate` or `validateSchema`.

---

## `createMock` — Testability Contract

Every module facade exposes a `createMock` property. Tests import the mock factory directly:

```javascript
// Integration test — real module
import { NetworkService } from '@/modules/network';
const result = await NetworkService.get('/feed');

// Unit test — mock module
import { createMockNetworkService } from '@/modules/network/mock.js';
const mock = createMockNetworkService({
  get: vi.fn(() => Promise.resolve({ data: [] })),
});
```

### Mock Factory Pattern

```javascript
// src/modules/network/mock.js
export function createMockNetworkService(overrides = {}) {
  return {
    get: vi.fn(() => Promise.resolve({ data: null })),
    post: vi.fn(() => Promise.resolve({ data: null })),
    put: vi.fn(() => Promise.resolve({ data: null })),
    patch: vi.fn(() => Promise.resolve({ data: null })),
    delete: vi.fn(() => Promise.resolve({ data: null })),
    setAuthToken: vi.fn(),
    ...overrides,
  };
}
```

---

## Module Categories

### Infrastructure (Phase 1)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `network` | `NetworkService` | HTTP client with interceptors, auth token, error handling | `src/api/client.js`, `src/utils/fetchUtils.js`, `src/api/errors.js` |
| `websocket` | `WebSocketService` | Raw STOMP primitives: connect/disconnect, subscribe/send, connection events, offline queue | `src/services/socket/` |
| `cache` | `CacheService` | Query cache with TTL, invalidation, subscriptions | `src/core/queryCache.js` |
| `store` | `StoreService` | Zustand wrapper, signals, computed, persistence | `src/services/store/zustand.js`, `src/core/Signal.js`, `src/core/createStore.js` |

### Cross-Cutting (Phases 2-3)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `validation` | `ValidationService` | Rule-based + schema validation, sync + async rules, adapter pattern | `src/services/validation/`, `src/utils/validations.js`, `src/api/schemas/` |
| `error` | `ErrorService` | Capture, handle, classify, boundary | `src/services/errorService.js`, `src/core/ErrorBoundary.js` |
| `auth` | `AuthUtils` | Token management, session, permissions | `src/services/hook/auth/`, `src/utils/jwtAuthUtils.js` |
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

> **See also:** 
> - [`infrastructure/service-worker-caching.md`](../infrastructure/service-worker-caching.md) — Service Worker caching strategies, background sync, push notifications
> - [`ui/router-coordinator-pattern.md`](../ui/router-coordinator-pattern.md) — Router Coordinator pattern for navigation and domain lifecycle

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

---

## Infrastructure vs. Service Abstraction

### Websocket Module (Primitives Only)

The websocket module (`WebSocketService`) exposes **only raw primitives**:

| Primitive | Purpose |
|-----------|---------|
| `connect()` / `disconnect()` | Raw connection lifecycle |
| `subscribe(topic, callback)` | Raw STOMP subscription, returns unsubscribe fn |
| `send(destination, message)` | Raw STOMP send |
| `onConnectionChange(cb)` | Connection state notifications |
| `offlineQueue.enqueue(mutation)` | Offline mutation queuing (primitive) |

**No domain logic**: No chat-specific subscriptions, no notification routing, no STOMP destination constants for specific features.

### L2 Service (Domain Logic)

L2 services consume the websocket primitives and implement domain logic:

- **Chat Service**: Subscribes to `STOMP_DESTINATIONS.SUB_CHAT_EVENT(user.id)`, parses `ChatEventSchema`, emits `EVENT.CHAT_MESSAGE`
- **Notification Service**: Subscribes to notification destinations, dispatches `NOTIFICATION_RECEIVED` / `NOTIFICATION_READ`

**Rule**: The websocket module knows **nothing** about `STOMP_DESTINATIONS.SUB_CHAT_EVENT`, `ChatEventSchema`, or `EVENT.CHAT_MESSAGE`. Those constants and schemas live in L2 services and API schemas.

---

## Registration & Consumption

### Registration in `bootstrap.js`

```javascript
// src/bootstrap.js
import { ServiceRegistry } from '@/core/ServiceRegistry.js';
import { NetworkService, registerNetworkService } from '@/modules/network';
import { ValidationService, registerValidationService } from '@/modules/validation';

// Module facades register themselves
registerNetworkService(ServiceRegistry);
registerValidationService(ServiceRegistry);

// Domain services register directly
ServiceRegistry.register('feed', feedService);
ServiceRegistry.register('post', postService);
```

### Consumption via DI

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

## Dependency Rules

```text
Module Facades (cross-cutting)
    |
    +-- Can depend on: L0 Core Foundations only (ServiceRegistry, EventBus, BaseView, etc.)
    |
    +-- L1 (Global State) can depend on: Module Facades + L0
    |
    +-- L2 (Services) can depend on: Module Facades + L1 + L0
    |
    +-- L3 (MVP) can depend on: Module Facades (via DI) + L2 + L1 + L0
    |
    +-- L5 (App) registers: Module Facades + L2 in bootstrap.js
```

**Forbidden**: Module facades importing from L1-L5. They are the foundation for upper layers.

---

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Swappable Implementations** | Swap `fetch` → `axios` → `ky` without consumer changes |
| **Testability** | `createMock` in every module; `vi.fn()` for all methods |
| **Single Facade** | One stable export per module — clear API surface |
| **Dependency Inversion** | Consumers depend on facade, not implementation |
| **JSDoc Types** | IDE support without TypeScript |
| **Adapter Pattern** | Validation module ready for Zod swap via schema adapters |
| **Async Validation** | `validateAsync` for network-backed rules at contract boundary |
| **Default Export Mandatory** | Every module must provide default export |
| **Legacy Cleanup** | No deprecated files, shims, or dead code |
| **Tier 1 UI Module** | 30+ lazy-loaded generic components with zero domain dependencies |

---

---

## In The Codebase

### Module Facades Implemented

| Module | Facade File | Mock File | Registration |
|--------|-------------|-----------|--------------|
| `network` | `src/modules/network/index.js` | `src/modules/network/mock.js` | `registerNetworkService` |
| `websocket` | `src/modules/websocket/index.js` | `src/modules/websocket/mock.js` | `registerWebSocketService` |
| `cache` | `src/modules/cache/index.js` | `src/modules/cache/mock.js` | `registerCacheService` |
| `store` | `src/modules/store/index.js` | `src/modules/store/mock.js` | `registerStoreService` |
| `validation` | `src/modules/validation/index.js` | `src/modules/validation/mock.js` | `registerValidationService` |
| `error` | `src/modules/error/index.js` | `src/modules/error/mock.js` | `registerErrorService` |
| `pwa` | `src/modules/pwa/index.js` | `src/modules/pwa/mock.js` | `registerPWAService` |
| `router` | `src/modules/router/index.js` | `src/modules/router/mock.js` | `registerRouterService` |
| `logging` | `src/modules/logging/index.js` | `src/modules/logging/mock.js` | `registerLoggerService` |
| `connectivity` | `src/modules/connectivity/index.js` | `src/modules/connectivity/mock.js` | `registerConnectivityService` |
| `persistence` | `src/modules/persistence/index.js` | `src/modules/persistence/mock.js` | `registerPersistenceService` |
| `config` | `src/modules/config/index.js` | `src/modules/config/mock.js` | `registerConfigService` |
| `notification` | `src/modules/notification/index.js` | `src/modules/notification/mock.js` | `registerNotificationService` |
| `utils/*` | `src/modules/utils/index.js` | Individual `mock.js` files | N/A (pure utilities) |

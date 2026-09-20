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
├── ui/                       # Phase 0: Generic UI components (Tier 1)
│   ├── components/           # 30+ generic UI components
│   │   ├── buttons/          # Button variants (Gradient, Dark, Light, Outline, Custom)
│   │   ├── connection-banner/
│   │   ├── errors/
│   │   ├── follow-toggle/
│   │   ├── notification-badge/
│   │   ├── overlay/
│   │   ├── overlay-with-store/
│   │   ├── routes/
│   │   ├── user-avatar-photo/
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
│   └── index.js              # UiService facade with lazy component loading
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

```

---

## Tier 1: src/modules/ui/ — Generic UI Components

The `src/modules/ui/` module provides **generic, domain-agnostic UI components** that can be reused across all domains. This is a **Tier 1** module, meaning it can be imported directly by any layer (L1–L5) without going through L2 services.

### Purpose

Extracts 30+ generic UI components from the old `src/domains/shared/components/` to enforce:
- **No domain logic** in UI components — pure presentation only
- **Reusability** across all domains (chat, feed, profile, etc.)
- **Single source of truth** for UI primitives (buttons, inputs, modals, etc.)
- **Testability** — components tested in isolation from domain logic

### UiService Facade

The module exports a `UiService` facade with lazy-loaded components:

```javascript
// src/modules/ui/index.js
import { createMockUiService } from './mock.js';

const uiComponents = {
  // Layout & Containers
  BaseCard: () => import('./components/BaseCard.js'),
  BoxStyled: () => import('./components/BoxStyled.js'),
  DefaultContainer: () => import('./components/DefaultContainer.js'),
  FlexStyled: () => import('./components/FlexStyled.js'),
  FormStyled: () => import('./components/FormStyled.js'),
  NavStyled: () => import('./components/NavStyled.js'),

  // Inputs & Forms
  CheckBox: () => import('./components/CheckBox.js'),
  Clickable: () => import('./components/Clickable.js'),
  CloseButtonStyled: () => import('./components/CloseButtonStyled.js'),
  EmojiInput: () => import('./components/EmojiInput.js'),
  HiddenFileInput: () => import('./components/HiddenFileInput.js'),
  InputBoxStyled: () => import('./components/InputBoxStyled.js'),
  InputBoxStyledWrapper: () => import('./components/InputBoxStyledWrapper.js'),
  InputStyled: () => import('./components/InputStyled.js'),
  InputStyledFactory: () => import('./components/InputStyledFactory.js'),
  PassInput: () => import('./components/PassInput.js'),
  SwitchStyled: () => import('./components/SwitchStyled.js'),
  SwitchStyledFactory: () => import('./components/SwitchStyledFactory.js'),
  TextAreaStyled: () => import('./components/TextAreaStyled.js'),
  TextAreaStyledFactory: () => import('./components/TextAreaStyledFactory.js'),
  TextInputStyled: () => import('./components/TextInputStyled.js'),
  TextInputStyledFactory: () => import('./components/TextInputStyledFactory.js'),

  // Typography & Display
  Typography: () => import('./components/Typography.js'),
  TypographyFactory: () => import('./components/TypographyFactory.js'),
  PhotoDisplay: () => import('./components/PhotoDisplay.js'),
  PhotoDisplayFactory: () => import('./components/PhotoDisplayFactory.js'),
  UserAvatar: () => import('./components/UserAvatar.js'),
  UserAvatarFactory: () => import('./components/UserAvatarFactory.js'),
  UserDetails: () => import('./components/UserDetails.js'),
  UserDetailsFactory: () => import('./components/UserDetailsFactory.js'),
  EmojiText: () => import('./components/EmojiText.js'),
  EmojiTextFactory: () => import('./components/EmojiTextFactory.js'),

  // Lists & Virtualization
  VirtualList: () => import('./components/VirtualList.js'),
  VirtualListFactory: () => import('./components/VirtualListFactory.js'),
  ListMenu: () => import('./components/ListMenu.js'),
  ListMenuFactory: () => import('./components/ListMenuFactory.js'),
  ComponentList: () => import('./components/ComponentList.js'),
  Conditional: () => import('./components/Conditional.js'),
  InfinateScrollContainer: () => import('./components/InfinateScrollContainer.js'),
  InfinateScrollContainerFactory: () => import('./components/InfinateScrollContainerFactory.js'),

  // Feedback & Status
  LoaderStyled: () => import('./components/LoaderStyled.js'),
  LoaderStyledFactory: () => import('./components/LoaderStyledFactory.js'),
  FullLoadingOverlay: () => import('./components/FullLoadingOverlay.js'),
  ModalStyled: () => import('./components/ModalStyled.js'),
  NotificationSkeleton: () => import('./components/NotificationSkeleton.js'),
  PostSkeleton: () => import('./components/PostSkeleton.js'),
  PostSkeletonFactory: () => import('./components/PostSkeletonFactory.js'),
  PostMessageSkeleton: () => import('./components/PostMessageSkeleton.js'),
  PostMessageSkeletonFactory: () => import('./components/PostMessageSkeletonFactory.js'),
  CountdownTimer: () => import('./components/CountDownTimer.js'),

  // Sub-components (lazy loaded via dynamic import)
  get buttons() { return import('./components/buttons/index.js'); },
  get 'connection-banner'() { return import('./components/connection-banner/index.js'); },
  get errors() { return import('./components/errors/index.js'); },
  get 'follow-toggle'() { return import('./components/follow-toggle/index.js'); },
  get 'notification-badge'() { return import('./components/notification-badge/index.js'); },
  get overlay() { return import('./components/overlay/index.js'); },
  get 'overlay-with-store'() { return import('./components/overlay-with-store/index.js'); },
  get routes() { return import('./components/routes/index.js'); },
  get 'user-avatar-photo'() { return import('./components/user-avatar-photo/index.js'); },
  get 'user-card'() { return import('./components/user-card/index.js'); },
  get 'user-query-item'() { return import('./components/user-query-item/index.js'); },
};

export const UiService = {
  components: uiComponents,
  createMock: createMockUiService,
};

export default UiService;

export function registerUiService(registry) {
  registry.register('ui', UiService);
}
```

### Key Characteristics

| Property | Value |
|----------|-------|
| **Tier** | 1 (Pure Utilities) |
| **Dependencies** | Zero (no L1/L2 imports) |
| **Consumers** | All layers (L1–L5) via direct import |
| **Domain Logic** | None — pure UI only |
| **State Management** | None — stateless components |
| **Lazy Loading** | All components loaded via dynamic `import()` |

### Consumption Rules

| Layer | Access Pattern |
|-------|----------------|
| **L1–L5** | Direct import: `import { UiService } from '@/modules/ui'` |
| **Domain Components** | Dynamic import: `const { VirtualList } = await import('@/modules/ui/components/VirtualList')` |
| **Tests** | Mock via `createMockUiService()` |

### Forbidden in src/modules/ui/
- ❌ Domain-specific business logic
- ❌ API calls or STOMP subscriptions
- ❌ Imports from `@/domains/*` or `@/modules/store`
- ❌ Global state mutations
- ❌ `document`/`window` access outside component lifecycle

> **See also:** 
> - [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md) — SW caching strategies, background sync, push notifications
> - [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md) — Route-based code splitting, preloading strategies
> - [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging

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

### Tier 3: Cross-Cutting Facades (`validation`, `router`, `notification`, `logging`, `auth`, `config`, `connectivity`, `error`)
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

## Domain Module Lifecycle Contract (`DomainModule`)

### Purpose

Your plan currently uses custom per-domain helper functions (e.g., `registerAuthServices`) in `bootstrap.js`. To enable lazy domain bootstrapping and deterministic cleanup, every domain facade (`domains/{domain}/index.js`) must implement a strict **`DomainModule`** lifecycle contract with uniform methods: `init(registry)`, `mount()`, `unmount()`, and `reset()`. This gives `bootstrap.js` and the `Router` a deterministic way to clean up domain socket listeners, polling timers, and cached store states whenever a user switches routes or signs out.

### Contract Interface

```javascript
/**
 * @typedef {Object} DomainModule
 * @property {function(ServiceRegistry): void} init - Register domain services in ServiceRegistry
 * @property {function(ServiceRegistry): Promise<void>} mount - Connect sockets, start timers, hydrate caches
 * @property {function(ServiceRegistry): Promise<void>} unmount - Disconnect sockets, stop timers, clear caches
 * @property {function(ServiceRegistry): Promise<void>} reset - Full cleanup for sign-out (unmount + clear stores)
 */
```

### Implementation Template

Each domain facade (`src/domains/{domain}/index.js`) must export a default object implementing this contract:

```javascript
// src/domains/chat/index.js
import { registerChatServices } from './services/index.js';
import { chatRepository } from './repository/ChatRepository.js';
import { useChatStore } from './stores/chatStore.js';

/** @type {DomainModule} */
export const chatDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerChatServices(registry);
  },

  /** Mount: connect sockets, start timers, hydrate caches */
  async mount(registry) {
    const stomp = registry.get('stomp');
    const connectivity = registry.get('connectivity');
    
    // Lazy STOMP connection for chat domain
    if (connectivity.isOnline()) {
      await stomp.connect();
    }
    
    // Subscribe to chat-specific STOMP destinations
    stomp.subscribe('/user/queue/chat', handleChatEvent);
    stomp.subscribe('/topic/chat/presence', handlePresenceEvent);
    
    // Start chat-specific timers (e.g., typing indicators cleanup)
    this.typingCleanupInterval = setInterval(() => {
      // Clean up stale typing indicators
    }, 30000);
  },

  /** Unmount: disconnect sockets, stop timers, clear caches */
  async unmount(registry) {
    const stomp = registry.get('stomp');
    
    // Unsubscribe from chat-specific destinations only
    stomp.unsubscribe('/user/queue/chat');
    stomp.unsubscribe('/topic/chat/presence');
    
    // Clear timers
    if (this.typingCleanupInterval) {
      clearInterval(this.typingCleanupInterval);
      this.typingCleanupInterval = null;
    }
    
    // Clear chat-specific caches via Repository
    await chatRepository.clearEphemeralCache();
  },

  /** Reset: full cleanup for sign-out (unmount + clear stores) */
  async reset(registry) {
    await this.unmount(registry);
    
    // Clear chat stores (messages, active chat, unread counts)
    useChatStore.getState().reset();
  },
};

// Default export for lazy loading
export default chatDomainModule;

// Named exports for direct usage
export { chatService } from './services/ChatService.js';
export { chatMessagingService } from './services/ChatMessagingService.js';
export { chatQueryService } from './services/ChatQueryService.js';
export { useChatStore } from './stores/chatStore.js';
export { registerChatServices } from './services/index.js';
```

### Required Methods

| Method | Called By | Responsibility | Timing |
|--------|-----------|----------------|--------|
| `init(registry)` | `bootstrap.js` at app start | Register all domain services via `register<Domain>Services(registry)` | Once at app initialization |
| `mount(registry)` | Router on route enter | Connect sockets, start timers, hydrate caches from persistence | On-demand (route-driven) |
| `unmount(registry)` | Router on route leave | Disconnect sockets, stop timers, clear ephemeral caches | On route leave (optional, for memory) |
| `reset(registry)` | Auth on sign-out | Full cleanup: unmount + clear all domain stores | On user sign-out |

### Bootstrap Integration

```javascript
// src/bootstrap.js
import { ServiceRegistry } from '@/core/ServiceRegistry.js';
import { initializeCoreServices, initializeDomain, unmountDomain, resetAllDomains } from './lazy-bootstrap.js';

// 1. Initialize core services (always loaded)
await initializeCoreServices(ServiceRegistry);

// 2. Initialize domain modules for initial route
await initializeDomain('auth', ServiceRegistry);
await initializeDomain('feed', ServiceRegistry);

// 3. Domain modules are now registered and mounted
```

### Router Integration

```javascript
// src/core/Router.js (or route guard)
router.beforeEach(async (to, from, next) => {
  const requiredDomains = getRequiredDomainsForRoute(to.path); // e.g., ['chat'] for /chat
  
  // Mount new domains
  for (const domain of requiredDomains) {
    const facade = await import(`@/domains/${domain}`);
    if (facade.default?.mount) {
      await facade.default.mount(ServiceRegistry);
    }
  }
  
  // Optionally unmount domains no longer needed
  const previousDomains = getRequiredDomainsForRoute(from.path);
  for (const domain of previousDomains) {
    if (!requiredDomains.includes(domain)) {
      const facade = await import(`@/domains/${domain}`);
      if (facade.default?.unmount) {
        await facade.default.unmount(ServiceRegistry);
      }
    }
  }
  
  next();
});

// On sign-out: reset all domains
EventBus.on(EVENT.USER_SIGNED_OUT, async () => {
  await resetAllDomains(ServiceRegistry);
});
```

### Enforcement Rules

- **Required**: Every domain facade (`domains/{domain}/index.js`) exports a default object with `init`, `mount`, `unmount`, `reset`
- **Forbidden**: Domain services auto-connecting sockets or starting timers in `register<Domain>Services` — must defer to `mount()`
- **Forbidden**: Domain services accessing `ServiceRegistry` directly in module scope — must receive via `init(registry)` or `mount(registry)`
- **CI Check**: Architecture test verifies all domain facades implement the `DomainModule` contract
- **Testing**: Unit tests for each domain module's lifecycle methods using mocked `ServiceRegistry`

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
| `auth` | `AuthService` | Token management, session, permissions | `src/services/auth/`, `src/utils/jwtAuthUtils.js` |
| `logging` | `LoggerService` | Structured logging, levels, transports | (new) replaces `console.*` |
| `connectivity` | `ConnectivityService` | Online/offline status, heartbeat | (new) wraps `navigator.onLine` |
| `persistence` | `PersistenceService` | localStorage/sessionStorage/IndexedDB abstraction | (new) |
| `config` | `ConfigService` | Env vars, feature flags, defaults | (new) wraps `import.meta.env` |
| `notification` | `NotificationService` | Management, display, permissions | `src/services/notification/`, `src/services/navbar/notificationService.js` |

### Platform (Phase 3)

| Module | Facade | Purpose | Replaces |
|--------|--------|---------|----------|
| `pwa` | `OfflineService` | SW registration, background sync, push | `src/services/pwaService.js` |
| `router` | `RouterService` | Navigation, guards, history | `src/core/Router.js`, `src/services/router/` |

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
| 0 | ✅ Done (commit `0e626f14`) | 1188 tests pass; `src/utils/` deleted |
| 1 | ✅ Done (commit `da815523`) | 1188 tests pass; `src/modules/{network,websocket,cache,store}` created |
| 2 | ✅ Done (commit `4251718a` + `b8695f86`) | 1188 tests pass; `src/modules/validation/` with full API |
| 3 | ✅ Done (commits `83677985`..`7e4d8c2c`) | 1188 tests pass; 7 new modules created |
| 4 | ✅ Done | Delete legacy; `npm run lint` clean |
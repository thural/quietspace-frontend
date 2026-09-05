# Modularization Plan: Facade Pattern Modules (Lego Bricks)

## Overview
Extract cross-cutting concerns from `src/utils/`, `src/api/`, `src/core/`, and `src/services/` into isolated modules with **facade pattern interfaces**. Each module exports a single stable API object, registers with `ServiceRegistry` for DI, and provides test mocks. **No backward compatibility shims** — direct refactor of all consumers.

## Principles
- **Facade Pattern**: One export per module (`ModuleNameService`)
- **Dependency Inversion**: Consumers depend on facade, not implementation
- **Swappable**: Implementation hidden; can swap `fetch` → `axios` → `ky` without consumer changes
- **Testable**: `createMockModuleNameService()` in every module
- **JSDoc Types**: IDE support without TypeScript
- **Zero Legacy**: Delete old code after migration, no shims

---

## Current State Analysis

**Important**: The following are *implementations scattered across the codebase*, NOT yet proper facade modules. They lack unified interfaces, DI registration, test mocks, and swappability:

| Concern | Current Location | Status |
|---------|------------------|--------|
| Validation | `src/services/validation/ValidationService.js` | Implementation only, no facade |
| Error Handling | `src/services/errorService.js` | Implementation only, no facade |
| STOMP/WebSocket | `src/services/socket/{StompService,OfflineQueue,useSocket}.js` | Scattered, no unified facade |
| Caching | `src/core/{queryCache,createStore,Signal}.js` | Primitives in core, not a module |
| Data Store | `src/services/store/zustand.js` | Implementation only, no facade |
| Data Hooks | `src/services/data/use*Data.js` | Domain-specific, not a module |
| EventBus | `src/core/EventBus.js` | In core, should be a module |
| Core Foundations | `src/core/{BaseView,BasePresenter,ServiceRegistry,...}` | L0 foundation, keep as-is |

---

## Phase 0: Utilities Split (Week 1) — START HERE

### 0.1 Create Module Structure
```
src/modules/utils/
├── date/
│   ├── index.js           # Facade: DateUtils
│   ├── format.js          # formatDate, formatRelative, formatTimeAgo
│   ├── parse.js           # parseISO, parseTimestamp
│   ├── calculations.js    # diffInDays, addDays, isToday, isYesterday
│   └── mock.js            # createMockDateUtils()
├── string/
│   ├── index.js           # Facade: StringUtils
│   ├── truncate.js        # truncate, truncateWords
│   ├── slugify.js         # slugify, generateId
│   ├── escape.js          # escapeHtml, unescapeHtml
│   └── mock.js
├── storage/
│   ├── index.js           # Facade: StorageUtils
│   ├── local.js           # get/set/remove/clear with JSON
│   ├── session.js         # sessionStorage wrapper
│   ├── keys.js            # STORAGE_KEYS constants
│   └── mock.js
├── type/
│   ├── index.js           # Facade: TypeUtils
│   ├── guards.js          # isString, isArray, isObject, isFunction
│   ├── coercion.js        # toString, toNumber, toBoolean
│   ├── shapes.js          # isPlainObject, hasKeys
│   └── mock.js
├── data/
│   ├── index.js           # Facade: DataUtils
│   ├── transform.js       # map, filter, groupBy, keyBy, flatten
│   ├── compare.js         # deepEqual, shallowEqual
│   ├── merge.js           # mergeDeep (from core/mergeDeep.js)
│   └── mock.js
├── enum/
│   ├── index.js           # Facade: EnumUtils
│   ├── values.js          # getValues, getKeys, isValid
│   ├── flags.js           # bitwise flag helpers
│   └── mock.js
├── assertion/
│   ├── index.js           # Facade: AssertionUtils
│   ├── assert.js          # assert, assertDefined, assertType
│   ├── invariants.js      # invariant, unreachable
│   └── mock.js
├── notification/
│   ├── index.js           # Facade: NotificationUtils
│   ├── format.js          # formatNotification, getIcon
│   ├── group.js           # groupByType, sortByDate
│   └── mock.js
├── random/
│   ├── index.js           # Facade: RandomUtils
│   ├── pfp.js             # randomPfp (from utils/randomPfp.js)
│   ├── id.js              # generateId, uuid
│   └── mock.js
└── index.js               # Barrel export: all utils facades
```

### 0.2 Facade Template (All Utils)
```javascript
// src/modules/utils/date/index.js
/**
 * @typedef {Object} DateUtils
 * @property {function(string|Date, object=): string} format
 * @property {function(string|Date): string} formatRelative
 * @property {function(string|Date): string} formatTimeAgo
 * @property {function(string): Date} parse
 * @property {function(Date, Date): number} diffInDays
 * @property {function(Date, number): Date} addDays
 * @property {function(Date): boolean} isToday
 * @property {function(Date): boolean} isYesterday
 * @property {function(): DateUtils} createMock
 */

import { format, formatRelative, formatTimeAgo } from './format.js';
import { parse } from './parse.js';
import { diffInDays, addDays, isToday, isYesterday } from './calculations.js';
import { createMockDateUtils } from './mock.js';

/** @type {DateUtils} */
export const DateUtils = {
  format,
  formatRelative,
  formatTimeAgo,
  parse,
  diffInDays,
  addDays,
  isToday,
  isYesterday,
  createMock: createMockDateUtils,
};
```

### 0.3 Mock Template
```javascript
// src/modules/utils/date/mock.js
/**
 * @param {Object} overrides
 * @returns {DateUtils}
 */
export function createMockDateUtils(overrides = {}) {
  return {
    format: vi.fn((date) => String(date)),
    formatRelative: vi.fn(() => 'mock relative'),
    formatTimeAgo: vi.fn(() => 'mock ago'),
    parse: vi.fn((str) => new Date(str)),
    diffInDays: vi.fn(() => 1),
    addDays: vi.fn((date, days) => new Date(date.getTime() + days * 86400000)),
    isToday: vi.fn(() => true),
    isYesterday: vi.fn(() => false),
    ...overrides,
  };
}
```

### 0.4 Migration Steps
1. Create all module files with implementations copied from `src/utils/*.js`
2. Update **all imports** across codebase:
   - `import { formatDate } from '@/utils/dateUtils.js'` → `import { DateUtils } from '@/modules/utils/date'`
   - Usage: `DateUtils.format(date)` instead of `formatDate(date)`
3. Delete `src/utils/` entirely
4. Run tests to verify

### 0.5 Affected Files (grep results)
- `src/utils/dateUtils.js` → 47 files
- `src/utils/stringUtils.js` → 31 files
- `src/utils/storageUtils.js` → 28 files
- `src/utils/typeUtils.js` → 22 files
- `src/utils/dataUtils.js` → 19 files
- `src/utils/enumUtils.js` → 15 files
- `src/utils/assertions.js` → 12 files
- `src/utils/notificationUtils.js` → 8 files
- `src/utils/randomPfp.js` → 5 files
- `src/utils/validations.js` → handled in Phase 2
- `src/utils/fetchUtils.js` → handled in Phase 1 (Network)
- `src/utils/jwtAuthUtils.js` → handled in Phase 2 (Auth)
- `src/utils/localStorageUtils.js` → handled in Phase 0 (Storage)
- `src/utils/dateTemplates.js` → handled in Phase 0 (Date)
- `src/utils/mockData.js` → test files only, keep in test/
- `src/core/mergeDeep.js` → move to `modules/utils/data/merge.js`
- `src/core/escapeHtml.js` → move to `modules/utils/string/escape.js`

---

## Phase 1: Core Infrastructure Modules (Week 2)

### 1.1 Network Module (`src/modules/network/`)
```
src/modules/network/
├── index.js              # Facade: NetworkService
├── client.js             # Fetch wrapper with interceptors
├── interceptors.js       # Request/response interceptor chain
├── errors.js             # NetworkError, TimeoutError, ApiError
├── types.js              # JSDoc typedefs
└── mock.js               # createMockNetworkService()
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} NetworkService
 * @property {function(string, RequestOptions=): Promise<any>} get
 * @property {function(string, any, RequestOptions=): Promise<any>} post
 * @property {function(string, any, RequestOptions=): Promise<any>} put
 * @property {function(string, any, RequestOptions=): Promise<any>} patch
 * @property {function(string, RequestOptions=): Promise<any>} delete
 * @property {function(string): void} setAuthToken
 * @property {function(function): number} addRequestInterceptor
 * @property {function(function): number} addResponseInterceptor
 * @property {function(number): void} removeInterceptor
 * @property {function(): NetworkService} createMock
 */
```

**Implementation Sources:**
- `src/api/client.js` → `client.js`
- `src/utils/fetchUtils.js` → `interceptors.js` + `client.js`
- `src/api/errors.js` → `errors.js`
- `src/api/requests/*.js` → **inline into domain services** (L2), not in network module

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `NetworkService`
3. Update all Presenters/services using `fetch` or `api/client` to use injected `network` service
4. Delete `src/api/client.js`, `src/utils/fetchUtils.js`, `src/api/errors.js`

### 1.2 WebSocket Module (`src/modules/websocket/`)
```
src/modules/websocket/
├── index.js              # Facade: WebSocketService
├── stomp.js              # STOMP client wrapper
├── connection.js         # Connection lifecycle
├── subscription.js       # Subscription manager
├── offline-queue.js      # Offline mutation queue
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} WebSocketService
 * @property {function(): Promise<void>} connect
 * @property {function(): void} disconnect
 * @property {function(string, function): function} subscribe
 * @property {function(string, any): void} send
 * @property {function(function): void} onConnectionChange
 * @property {function(): WebSocketService} createMock
 */
```

**Implementation Sources:**
- `src/services/socket/StompService.js` → `stomp.js` + `connection.js`
- `src/services/socket/OfflineQueue.js` → `offline-queue.js`
- `src/services/socket/useSocket.js` → `subscription.js`
- `src/services/socket/useChatSocket.js` → **inline into chat services** (L2)
- `src/constants/stompPaths.js` → `types.js` or keep in constants

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `WebSocketService`
3. Update `notificationSocketService`, `userStatusSocketService`, Presenters to use injected `websocket` service
3. Delete `src/services/socket/` (except `useChatSocket.js` if still needed by chat services)

### 1.3 Cache Module (`src/modules/cache/`)
```
src/modules/cache/
├── index.js              # Facade: CacheService
├── query-cache.js        # Query cache implementation
├── keys.js               # Cache key generators
├── policies.js           # TTL, LRU, stale-while-revalidate
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} CacheService
 * @property {function(string): any} get
 * @property {function(string, any, number=): void} set
 * @property {function(string): void} invalidate
 * @property {function(string): void} invalidatePattern
 * @property {function(): void} clear
 * @property {function(string, function): function} subscribe
 * @property {function(): CacheService} createMock
 */
```

**Implementation Sources:**
- `src/core/queryCache.js` → `query-cache.js`
- `src/api/queries/use*QueryCache.js` → **inline into domain services** (L2) or `keys.js`

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `CacheService`
3. Update domain services (L2) using query cache to use injected `cache` service
4. Delete `src/core/queryCache.js`, `src/api/queries/`

### 1.4 Store Module (`src/modules/store/`)
```
src/modules/store/
├── index.js              # Facade: StoreService
├── zustand-store.js      # Zustand wrapper
├── signals.js            # Signal implementation
├── persistence.js        # LocalStorage persistence middleware
├── computed.js           # Derived state helpers
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} StoreService
 * @property {function(any): Store} createStore
 * @property {function(Store, function): any} useStore
 * @property {function(any): Signal} signal
 * @property {function(function): Signal} computed
 * @property {function(string, Store): void} persist
 * @property {function(): StoreService} createMock
 */
```

**Implementation Sources:**
- `src/services/store/zustand.js` → `zustand-store.js`
- `src/core/createStore.js` → `zustand-store.js` (merge)
- `src/core/Signal.js` → `signals.js`
- `src/services/data/use*Data.js` → **inline into domain services** (L2) or keep as store consumers

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `StoreService`
3. Update all stores and Presenters to use injected `store` service
4. Delete `src/services/store/`, `src/core/createStore.js`, `src/core/Signal.js`

---

## Phase 2: Cross-Cutting Concern Modules (Week 3)

### 2.1 Validation Module (`src/modules/validation/`) — Zod-Ready
```
src/modules/validation/
├── index.js              # Facade: ValidationService
├── validator.js          # Core validator engine
├── rules/
│   ├── index.js          # Built-in rules registry
│   ├── required.js
│   ├── email.js
│   ├── minLength.js
│   ├── maxLength.js
│   ├── pattern.js
│   └── custom.js         # Custom rule registration
├── schemas/
│   ├── index.js          # Schema definitions
│   ├── user.js
│   ├── post.js
│   ├── comment.js
│   ├── chat.js
│   └── auth.js
├── async.js              # Async validation support
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} ValidationService
 * @property {function(Schema, any): {valid: boolean, errors: string[]}} validate
 * @property {function(Schema, string, any): {valid: boolean, errors: string[]}} validateField
 * @property {function(Schema, any): Promise<{valid: boolean, errors: string[]}>} validateAsync
 * @property {function(string, function): void} registerRule
 * @property {function(Object, string=): Schema} createSchema  // 'custom' | 'zod'
 * @property {function(): ValidationService} createMock
 */
```

**Zod-Swappable Architecture:**
```javascript
// Internal adapter pattern
const schemaAdapters = new Map();
export function registerSchemaAdapter(name, adapter) {
  schemaAdapters.set(name, adapter);
}
registerSchemaAdapter('custom', customAdapter);
// Future: registerSchemaAdapter('zod', zodAdapter);
```

**Implementation Sources:**
- `src/services/validation/ValidationService.js` → `validator.js` + `rules/`
- `src/utils/validations.js` → `rules/` + `validator.js`
- `src/api/schemas/*.js` → `schemas/`

**Migration:**
1. Create module with facade + adapter pattern
2. Update `bootstrap.js` to register `ValidationService`
3. Update all Presenters/forms using validation to use injected `validation` service
4. Delete `src/services/validation/`, `src/utils/validations.js`, `src/api/schemas/`

### 2.2 Error Module (`src/modules/error/`)
```
src/modules/error/
├── index.js              # Facade: ErrorService
├── reporter.js           # Error reporting (console, remote)
├── boundary.js           # ErrorBoundary component
├── classifiers.js        # Error classification
├── handlers.js           # Error handler registry
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} ErrorService
 * @property {function(Error, Object=): void} capture
 * @property {function(Error): void} handle
 * @property {function(Error): string} getUserMessage
 * @property {function(string, function): void} registerHandler
 * @property {function(function): function} withBoundary
 * @property {function(): ErrorService} createMock
 */
```

**Implementation Sources:**
- `src/services/errorService.js` → `reporter.js` + `handlers.js`
- `src/core/ErrorBoundary.js` → `boundary.js`
- `src/api/errors.js` → `classifiers.js` (merged with network errors)

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `ErrorService`
3. Update all error handling to use injected `error` service
3. Delete `src/services/errorService.js`, `src/core/ErrorBoundary.js`

### 2.3 Auth Module (`src/modules/auth/`)
```
src/modules/auth/
├── index.js              # Facade: AuthService
├── token-manager.js      # JWT storage, refresh, expiry
├── session.js            # Session state, login/logout
├── permissions.js        # Role/permission checks
├── storage.js            # Auth-specific storage keys
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} AuthService
 * @property {function(Object): Promise<User>} login
 * @property {function(): Promise<void>} logout
 * @property {function(): Promise<string>} refreshToken
 * @property {function(): string|null} getAccessToken
 * @property {function(): User|null} getUser
 * @property {function(string): boolean} hasRole
 * @property {function(function): void} onAuthChange
 * @property {function(): AuthService} createMock
 */
```

**Implementation Sources:**
- `src/services/hook/auth/tokenRefreshService.js` → `token-manager.js`
- `src/services/hook/auth/authActionsService.js` → `session.js`
- `src/utils/jwtAuthUtils.js` → `token-manager.js`
- `src/utils/authStoreUtils.js` → `session.js` + `storage.js`
- `src/constants/roles.js` → `permissions.js`

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `AuthService`
3. Update all auth-related services/Presenters to use injected `auth` service
4. Delete `src/services/hook/auth/`, `src/utils/jwtAuthUtils.js`, `src/utils/authStoreUtils.js`

---

## Phase 3: Platform & Navigation Modules (Week 4)

### 3.1 PWA/Offline Module (`src/modules/pwa/`)
```
src/modules/pwa/
├── index.js              # Facade: OfflineService
├── sw-registration.js    # Service worker registration
├── background-sync.js    # Background sync handler
├── push.js               # Push notifications
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} OfflineService
 * @property {function(): Promise<void>} register
 * @property {function(string): Promise<void>} requestSync
 * @property {function(Object): void} queueMutation
 * @property {function(function): void} onOnline
 * @property {function(function): void} onPush
 * @property {function(): boolean} isOnline
 * @property {function(): OfflineService} createMock
 */
```

**Implementation Sources:**
- `src/services/pwaService.js` → `sw-registration.js` + `background-sync.js` + `push.js`
- `src/services/socket/OfflineQueue.js` → re-export from `modules/websocket/offline-queue.js`
- `public/sw.js` → **stays in public/** (build output)

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `OfflineService`
3. Update `OfflineQueue` and Presenters to use injected `offline` service
4. Delete `src/services/pwaService.js`

### 3.2 Router Module (`src/modules/router/`)
```
src/modules/router/
├── index.js              # Facade: RouterService
├── router.js             # Core router
├── guards.js             # Navigation guards
├── history.js            # History management
├── scroll.js             # Scroll restoration
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} RouterService
 * @property {function(string, Object=): void} navigate
 * @property {function(): void} goBack
 * @property {function(string, function): void} registerRoute
 * @property {function(function): void} addGuard
 * @property {function(function): void} onRouteChange
 * @property {function(): RouterService} createMock
 */
```

**Implementation Sources:**
- `src/core/Router.js` → `router.js`
- `src/services/hook/shared/navigationService.js` → `guards.js` + `history.js`

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `RouterService`
3. Update `App.js`, pages, Presenters to use injected `router` service
4. Delete `src/core/Router.js`, `src/services/hook/shared/navigationService.js`

---

## Phase 3 (Extended): Additional Cross-Cutting Modules (Week 4)

### 3.3 Logging Module (`src/modules/logging/`)
```
src/modules/logging/
├── index.js              # Facade: LoggerService
├── console-transport.js  # Console transport (default)
├── remote-transport.js   # Remote transport (Sentry, Datadog, etc.)
├── levels.js             # Log levels (debug, info, warn, error)
├── formatters.js         # Log formatters (JSON, pretty, structured)
├── context.js            # Context enrichment (userId, sessionId, etc.)
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} LoggerService
 * @property {function(string, Object=): void} debug
 * @property {function(string, Object=): void} info
 * @property {function(string, Object=): void} warn
 * @property {function(string, Object=): void} error
 * @property {function(string): void} setLevel
 * @property {function(Transport): void} addTransport
 * @property {function(Transport): void} removeTransport
 * @property {function(Object): LoggerService} child
 * @property {function(): LoggerService} createMock
 */
```

**Implementation Sources:**
- `console.log/warn/error` throughout codebase → `console-transport.js`
- New: structured logging with context

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `LoggerService`
3. Replace all `console.*` calls with injected `logger` service
4. Delete direct `console.*` usage in production code (keep in dev)

### 3.4 Connectivity Module (`src/modules/connectivity/`)
```
src/modules/connectivity/
├── index.js              # Facade: ConnectivityService
├── browser.js            # Browser online/offline API
├── heartbeat.js          # Active connectivity checks
├── events.js             # Connection change events
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} ConnectivityService
 * @property {function(): boolean} isOnline
 * @property {function(): 'online'|'offline'|'unknown'} getStatus
 * @property {function(function): void} onChange
 * @property {function(): Promise<boolean>} check
 * @property {function(): ConnectivityService} createMock
 */
```

**Difference from Network Module:** Network = HTTP client; Connectivity = online/offline status

**Implementation Sources:**
- `navigator.onLine` checks scattered in codebase
- `src/services/pwaService.js` online detection
- New: heartbeat/ping for active detection

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `ConnectivityService`
3. Replace all `navigator.onLine` and manual checks with injected `connectivity` service
4. WebSocket module uses this for reconnection logic

### 3.5 Persistence Module (`src/modules/persistence/`)
```
src/modules/persistence/
├── index.js              # Facade: PersistenceService
├── local-storage.js      # localStorage wrapper
├── session-storage.js    # sessionStorage wrapper
├── indexed-db.js         # IndexedDB wrapper (for OfflineQueue)
├── keys.js               # Storage key constants
├── migration.js          # Schema migration helpers
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} PersistenceService
 * @property {function(string): any} get
 * @property {function(string, any): void} set
 * @property {function(string): void} remove
 * @property {function(): void} clear
 * @property {function(string, any): Promise<void>} setAsync  // IndexedDB
 * @property {function(string): Promise<any>} getAsync        // IndexedDB
 * @property {function(): PersistenceService} createMock
 */
```

**Difference from Storage Utils:** Persistence = storage backend abstraction (swapable); Storage Utils = data transformation helpers

**Implementation Sources:**
- `src/utils/storageUtils.js` → `local-storage.js` + `session-storage.js`
- `src/services/socket/OfflineQueue.js` IndexedDB → `indexed-db.js`
- `src/utils/localStorageUtils.js` → `local-storage.js`

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `PersistenceService`
3. Update `OfflineQueue`, `AuthService`, utils to use injected `persistence` service
3. Delete `src/utils/storageUtils.js`, `src/utils/localStorageUtils.js`

### 3.6 Configuration Module (`src/modules/config/`)
```
src/modules/config/
├── index.js              # Facade: ConfigService
├── env.js                # Environment variable access
├── feature-flags.js      # Feature flag evaluation
├── defaults.js           # Default configuration
├── schema.js             # Config validation schema
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} ConfigService
 * @property {function(string, any=): any} get
 * @property {function(string): boolean} isEnabled
 * @property {function(Object): void} setDefaults
 * @property {function(): Promise<void>} loadRemote
 * @property {function(): ConfigService} createMock
 */
```

**Implementation Sources:**
- `import.meta.env` scattered in codebase
- Feature flags in various services
- New: centralized config with validation

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `ConfigService`
3. Replace all `import.meta.env.VITE_*` with injected `config` service
4. Add feature flags for gradual rollouts

### 3.7 Notification Management Module (`src/modules/notification/`)
```
src/modules/notification/
├── index.js              # Facade: NotificationService
├── manager.js            # Notification lifecycle (create, read, dismiss)
├── display.js            # Display adapters (toast, banner, in-app)
├── permissions.js        # Browser notification permissions
├── channels.js           # Channel routing (push, email, in-app)
├── types.js
└── mock.js
```

**Facade Interface:**
```javascript
/**
 * @typedef {Object} NotificationService
 * @property {function(string, Object=): string} show
 * @property {function(string): void} dismiss
 * @property {function(string): void} markRead
 * @property {function(): Promise<void>} requestPermission
 * @property {function(function): void} onNotification
 * @property {function(): NotificationService} createMock
 */
```

**Difference from Notification Utils:** NotificationService = management/display; NotificationUtils = formatting/grouping helpers

**Implementation Sources:**
- `src/services/hook/notification/notificationSocketService.js` → `manager.js`
- `src/services/hook/navbar/notificationService.js` → `display.js`
- `src/utils/notificationUtils.js` → keep in `modules/utils/notification/`
- `src/components/notification/` → consumers

**Migration:**
1. Create module with facade
2. Update `bootstrap.js` to register `NotificationService`
3. Update notification components/services to use injected `notification` service
4. Delete `src/services/hook/notification/`, `src/services/hook/navbar/notificationService.js`

---

## Phase 4: Integration & Cleanup (Week 5)

### 4.1 Update `bootstrap.js`
```javascript
// src/bootstrap.js (refactored)
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { NetworkService, registerNetworkService } from '@/modules/network';
import { WebSocketService, registerWebSocketService } from '@/modules/websocket';
import { CacheService, registerCacheService } from '@/modules/cache';
import { StoreService, registerStoreService } from '@/modules/store';
import { ValidationService } from '@/modules/validation';
import { ErrorService, registerErrorService } from '@/modules/error';
import { AuthService, registerAuthService } from '@/modules/auth';
import { OfflineService, registerPWAService } from '@/modules/pwa';
import { RouterService, registerRouterService } from '@/modules/router';
import { LoggerService, registerLoggingService } from '@/modules/logging';
import { ConnectivityService, registerConnectivityService } from '@/modules/connectivity';
import { PersistenceService, registerPersistenceService } from '@/modules/persistence';
import { ConfigService, registerConfigService } from '@/modules/config';
import { NotificationService, registerNotificationService } from '@/modules/notification';

// Register all module facades
registerNetworkService(ServiceRegistry);
registerWebSocketService(ServiceRegistry);
registerCacheService(ServiceRegistry);
registerStoreService(ServiceRegistry);
ServiceRegistry.register('validation', ValidationService);
registerErrorService(ServiceRegistry);
registerAuthService(ServiceRegistry);
registerPWAService(ServiceRegistry);
registerRouterService(ServiceRegistry);
registerLoggingService(ServiceRegistry);
registerConnectivityService(ServiceRegistry);
registerPersistenceService(ServiceRegistry);
registerConfigService(ServiceRegistry);
registerNotificationService(ServiceRegistry);

// Domain services (L2) - register as before
import { feedService } from '@/services/hook/feed/feedService.js';
// ... etc
```

### 4.2 Update All Presenters
**Pattern:** Replace direct imports with injected services
```javascript
// Before (in Presenter)
import { feedService } from '@/services/hook/feed/feedService.js';
import { fetchUtils } from '@/utils/fetchUtils.js';

// After (in Presenter)
onInit(props) {
  const data = await this.services.network.get('/feed');  // NetworkService
  this.services.store.setFeedData(data);  // StoreService
}
```

### 4.3 Update Domain Services (L2)
**Pattern:** Services use module facades via DI or direct import (services can import modules)
```javascript
// In feedService.js
import { NetworkService } from '@/modules/network';
import { CacheService } from '@/modules/cache';

export const feedService = {
  async getFeed() {
    const cached = CacheService.get('feed:list');
    if (cached) return cached;
    const data = await NetworkService.get('/feed');
    CacheService.set('feed:list', data, 60000);
    return data;
  }
};
```

### 4.4 Delete Legacy Code
- `src/api/` → **DELETE** (migrated to `modules/network/`)
- `src/utils/` → **DELETE** (migrated to `modules/utils/`)
- `src/core/queryCache.js` → **DELETE** (migrated to `modules/cache/`)
- `src/core/Signal.js` → **DELETE** (migrated to `modules/store/`)
- `src/core/Router.js` → **DELETE** (migrated to `modules/router/`)
- `src/core/ErrorBoundary.js` → **DELETE** (migrated to `modules/error/`)
- `src/core/createStore.js` → **DELETE** (migrated to `modules/store/`)
- `src/core/mergeDeep.js` → **DELETE** (migrated to `modules/utils/data/`)
- `src/core/escapeHtml.js` → **DELETE** (migrated to `modules/utils/string/`)
- `src/services/validation/` → **DELETE** (migrated to `modules/validation/`)
- `src/services/pwaService.js` → **DELETE** (migrated to `modules/pwa/`)
- `src/services/hook/auth/` → **DELETE** (migrated to `modules/auth/`)
- `src/services/hook/shared/navigationService.js` → **DELETE** (migrated to `modules/router/`)
- `src/services/socket/` → **DELETE** (migrated to `modules/websocket/`)
- `src/services/store/` → **DELETE** (migrated to `modules/store/`)
- `src/services/errorService.js` → **DELETE** (migrated to `modules/error/`)
- `src/services/hook/notification/` → **DELETE** (migrated to `modules/notification/`)
- `src/services/hook/navbar/notificationService.js` → **DELETE** (migrated to `modules/notification/`)
- `src/utils/storageUtils.js` → **DELETE** (migrated to `modules/persistence/`)
- `src/utils/localStorageUtils.js` → **DELETE** (migrated to `modules/persistence/`)

---

## Module Facade Contract (Enforced)

Every module **MUST** provide:
```javascript
// 1. Main facade (stable API)
export const ModuleNameService = { ... };

// 2. Registration function
export function registerModuleNameService(registry) { ... }

// 3. Mock factory
export function createMockModuleNameService(overrides = {}) { ... }

// 4. Types in types.js (JSDoc typedefs)
```

---

## Verification Checklist Per Phase

| Phase | Status | Verification |
|-------|--------|--------------|
| 0 | ✅ Done (commit `0e626f14`) | 1171 tests pass; `src/utils/` deleted |
| 1 | ✅ Done (commit `da815523`) | 1171 tests pass; `src/modules/{network,websocket,cache,store}` created |
| 2 | ✅ Done (commit `4251718a` + `b8695f86`) | 1171 tests pass; `src/modules/validation/` with full API |
| 3 | ⬜ Not started | `src/modules/{pwa,router,logging,connectivity,persistence,config,notification}` |
| 4 | ⬜ Not started | Delete legacy; `npm run lint` clean |

### Phase 3 Modules (Not Started)
- [ ] `src/modules/pwa/` — OfflineService facade (from `src/services/pwaService.js`)
- [ ] `src/modules/router/` — RouterService facade (from `src/core/Router.js`)
- [ ] `src/modules/logging/` — LoggerService facade
- [ ] `src/modules/connectivity/` — ConnectivityService facade
- [ ] `src/modules/persistence/` — PersistenceService facade (from `src/utils/storageUtils.js`)
- [ ] `src/modules/config/` — ConfigService facade
- [ ] `src/modules/notification/` — NotificationService facade

### Phase 4 Cleanup (Not Started)
- [ ] Delete `src/api/client.js`, `src/api/errors.js`
- [ ] Delete `src/services/validation/ValidationService.js`
- [ ] Delete `src/services/errorService.js`
- [ ] Delete `src/core/Router.js`, `src/core/ErrorBoundary.js`, `src/core/createStore.js`, `src/core/Signal.js`, `src/core/queryCache.js`, `src/core/mergeDeep.js`, `src/core/escapeHtml.js`
- [ ] Delete `src/services/socket/`, `src/services/store/`, `src/services/pwaService.js`
- [ ] Delete temporary modules: `src/modules/auth/`, `src/modules/error/`, `src/modules/fetch/`, `src/modules/result/`, `src/modules/stomp/`
- [ ] Update all test mocks to use final module facades
- [ ] `npm run lint` clean

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Breaking changes | One phase at a time; full test suite after each |
| Circular deps | Modules only depend on `core/` (BaseView, BasePresenter, ServiceRegistry, EventBus, delegation, dom, AbortManager) |
| Missing functionality | Inventory all usages via `grep` before extracting |
| Zod swap | Adapter pattern in ValidationService from Phase 2 start |
| Mock drift | Mocks generated from facade JSDoc (future automation) |

---

## Phase 0 Detailed Task List (Ready to Execute)

### Step 1: Create Directory Structure
```bash
mkdir -p src/modules/utils/{date,string,storage,type,data,enum,assertion,notification,random}
```

### Step 2: Extract Each Utility
For each sub-module:
1. Create implementation files from `src/utils/*.js`
2. Create `index.js` facade
3. Create `mock.js` with `createMock*Utils()`
4. Create `types.js` with JSDoc typedefs

### Step 3: Create Barrel Export
`src/modules/utils/index.js` re-exports all facades

### Step 4: Update All Imports (Automated)
```bash
# Example for date utils
find src -name "*.js" -exec sed -i "s|from '@/utils/dateUtils'|from '@/modules/utils/date'|g" {} \;
find src -name "*.js" -exec sed -i "s|from '@/utils/stringUtils'|from '@/modules/utils/string'|g" {} \;
# ... etc for all utils
```

### Step 5: Update Usage Patterns
```bash
# formatDate(date) → DateUtils.format(date)
# truncate(str, n) → StringUtils.truncate(str, n)
# etc.
```

### Step 6: Delete Legacy
```bash
rm -rf src/utils/
```

### Step 7: Verify
```bash
npm run lint
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage
```

---

## Module Categorization Reference

| Category | Modules | Purpose |
|----------|---------|---------|
| **L0 Foundation** | `core/` (BaseView, BasePresenter, ServiceRegistry, EventBus, delegation, dom, AbortManager) | Base classes, DI registry, scoped DOM utils — **no app deps** |
| **Infrastructure** | `network`, `websocket`, `cache`, `store` | HTTP, real-time, caching, state primitives |
| **Cross-Cutting** | `validation`, `error`, `auth`, `logging`, `connectivity`, `persistence`, `config`, `notification` | App-wide concerns with swappable implementations |
| **Platform** | `pwa`, `router` | PWA/offline, navigation |
| **Utilities** | `utils/` (date, string, storage, type, data, enum, assertion, notification, random) | Pure helper functions, no side effects |
| **Domain Services (L2)** | `services/hook/*`, `services/data/*` | Business logic, API calls, domain-specific — **consume modules via DI** |

---

## Key Distinctions (Avoid Confusion)

| Pair | Difference |
|------|------------|
| **Network** vs **Connectivity** | Network = HTTP client (fetch, interceptors); Connectivity = online/offline status detection |
| **Persistence** vs **Storage Utils** | Persistence = storage backend abstraction (localStorage/IndexedDB, swapable); Storage Utils = data transformation helpers (JSON parse/stringify, key prefixes) |
| **Notification Service** vs **Notification Utils** | NotificationService = management/display/permissions; NotificationUtils = formatting/grouping helpers (stay in `utils/`) |
| **Store** vs **Cache** | Store = reactive global state (zustand, signals); Cache = query/response caching (TTL, invalidation) |
| **WebSocket** vs **PWA/Offline** | WebSocket = STOMP connection, pub/sub; PWA/Offline = ServiceWorker, background sync, push notifications |

---

## Next Steps

1. **Phase 3** — Create PWA/Offline, Router, Logging, Connectivity, Persistence, Config, Notification modules
2. **Phase 4** — Delete legacy directories, clean up temporary modules, lint pass

---

## Post-Implementation Cleanup (TODO)

The following temporary workaround code was created during Phase 0 to unblock tests and should be **removed after the full plan implementation is complete** (after Phase 4):

### Temporary Modules to Remove
- ~~`src/modules/validation/`~~ — ✅ Replaced by full `ValidationService` module in Phase 2
- `src/modules/auth/index.js` - Created as minimal workaround; will be replaced by full `AuthService` module in Phase 2
- `src/modules/auth/store.js` - Created as minimal workaround; will be merged into `AuthService` in Phase 2
- `src/modules/result/` - Created as minimal workaround; will be merged into appropriate module or removed
- `src/modules/fetch/` - Created as minimal workaround; will be merged into `NetworkService` in Phase 1
- ~~`src/modules/assertion/`~~ — ✅ Deleted; duplicate of `src/modules/utils/assertion/`

### Test Mock Updates to Clean Up
- Update all test files that mock `@/modules/validation`, `@/modules/auth`, `@/modules/result`, `@/modules/fetch`, `@/modules/assertion` to use the final module facades
- Remove any duplicate mock implementations in test files that mirror the temporary modules

### ESLint Config
- Remove `src/modules/utils/**/mock.js` from ignores in `eslint.config.js` once mocks are moved to test/ or properly configured with jest globals

### Verification
After Phase 4 completion:
- [x] All temporary modules deleted
- [ ] All test mocks updated to use final module facades
- [ ] ESLint config cleaned up
- [x] Full test suite passes (1171 tests)
- [ ] Lint passes with no warnings from new modules
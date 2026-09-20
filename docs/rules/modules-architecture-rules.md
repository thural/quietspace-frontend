# Modules Architecture Rules

## Overview

This document defines the architectural rules that all modules in the Quietspace frontend must adhere to. These rules enforce clean separation of concerns, dependency direction, and testability across the layered system.

---

## Rule 1: Module Facade Contract

Each module must provide a single export object acting as the main facade and stable API.

Each module must provide a registration function for the ServiceRegistry.

Each module must include a mock factory (`createMockModuleNameService`) returning `vi.fn()` for all methods to enable testing. In Jest, use the bridge:
```js
globalThis.vi = { fn: jest.fn };
```

Each module must provide a default export for convenience.

Type definitions must be provided via JSDoc `@typedef` in a `types.js` file; TypeScript is not permitted.

### Detailed Requirements

1. **Named Facade Export**: Each module must export a single named object (e.g., `NetworkService`, `WebSocketService`, `StoreService`) that serves as the stable public API.

2. **Registration Function**: Each module must provide a registration function for the ServiceRegistry (e.g., `registerNetworkService(registry)`).

3. **Mock Factory**: Each module must include a mock factory (`createMockModuleNameService`) returning `vi.fn()` for all methods to enable testing. In Jest, use the bridge:
```js
globalThis.vi = { fn: jest.fn };
```

4. **Default Export**: Each module must provide a default export for convenience.

5. **Type Definitions**: Type definitions must be provided via JSDoc `@typedef` in a `types.js` file; TypeScript is not permitted.

### Example Structure

```
src/modules/{module}/
├── index.js      # Facade, register function, default export
├── mock.js       # createMock{ModuleName}Service
└── types.js      # JSDoc @typedef definitions only
```

---

## Rule 2: Design Principles & Implementation

Consumers must depend strictly on the facade interface, never the implementation details.

Internal implementations must be hidden so dependencies (like fetch to axios) can be swapped without affecting consumers.

Legacy code and shims must be deleted immediately after migration.

The Validation module must implement an internal adapter registry to allow swapping validation engines (e.g., Zod) and natively support async network-backed rules.

### Detailed Requirements

1. **Facade-Only Consumption**: Consumers must depend strictly on the facade interface, never the implementation details. All imports should target the module barrel (`@/modules/{name}`), not internal files.

2. **Implementation Hiding**: Internal implementations must be hidden so dependencies (like fetch to axios) can be swapped without affecting consumers. No external library types or configurations should leak through the facade.

3. **Legacy Code Cleanup**: Legacy code and shims must be deleted immediately after migration. No deprecated files, shims, or dead code should remain in the codebase.

4. **Validation Module Adapter Registry**: The Validation module must implement an internal adapter registry to allow swapping validation engines (e.g., Zod) and natively support async/network-backed rules.

---

## Rule 3: State and Domain Boundaries

The Store module (`src/modules/store/`) is restricted to providing primitive classes and factories (`Store`, `createStore`) and must not contain any domain schemas.

Domain store definitions, shapes, and schemas must be exclusively owned by L1 (`src/modules/store/stores.js`).

Infrastructure modules (like websocket) must expose only raw primitives (e.g., `connect`, `disconnect`, `subscribe`, `send`) and contain zero domain logic or domain-specific constants.

**Module Tier Compliance:** Infrastructure modules must expose only raw primitives (Tier 2). Domain logic and STOMP destinations reside in L2 Services. The Store module remains Tier 1-primitives-only, with domain schemas exclusively in L1.

Domain logic, specific STOMP destinations, and schemas must reside in L2 Services (`src/services/<domain>/`).

### Detailed Requirements

1. **Store Module Primitives Only**: The Store module (`src/modules/store/`) is restricted to providing primitive classes and factories (`Store`, `createStore`) and must not contain any domain schemas.

2. **L1 Domain Store Ownership**: Domain store definitions, shapes, and schemas must be exclusively owned by L1 (`src/modules/store/stores.js`).

3. **Infrastructure Module Purity**: Infrastructure modules (like websocket) must expose only raw primitives (e.g., `connect`, `disconnect`, `subscribe`, `send`) and contain zero domain logic or domain-specific constants.

4. **L2 Domain Logic**: Domain logic, specific STOMP destinations, and schemas must reside in L2 Services (`src/services/<domain>/`).

### Layer Reference

> **Canonical layer definitions:** [`docs/architecture/layered-architecture.md`](./layered-architecture.md)

| Layer | Path | Contents |
|-------|------|----------|
| L0 Core Foundations | `src/core/`, `src/config/` | Primitive utilities, config |
| L1 Domain Stores | `src/modules/store/stores.js` | Domain store definitions |
| L2 Services | `src/services/<domain>/` | Domain logic, STOMP destinations |
| L3 UI Components | `src/components/` | Presenters, views |
| L4 Pages/Views | `src/pages/` | Page components |
| L5 Bootstrap | `src/bootstrap.js` | Application initialization |

> **Note:** Module facades (`src/modules/`) are cross-cutting and sit between L0 and L1 in the dependency graph. They may only depend on L0 Core Foundations and intra-module files.

> **Module Tier Compliance Reference:** The 3-Tier Module Categorization Model in [`docs/architecture/modules-architecture.md`](./modules-architecture.md) (Tier 1: Pure Utils, Tier 2: Infrastructure/Transport, Tier 3: Cross-Cutting Facades) provides the canonical framework for module consumption boundaries. Rule 3 (State and Domain Boundaries) operationalizes these tiers at the component level.

> **See also:** [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md) — Route-based code splitting and preloading strategies.

---

## Rule 4: Module Dependency Flow

Module facades are only allowed to depend on L0 Core Foundations.

Forbidden: Module facades importing anything from L1, L2, L3, or L5.

### Detailed Requirements

1. **L0-Only Dependencies**: Module facades are only allowed to depend on L0 Core Foundations (`src/core/`, `src/config/`).

2. **Forbidden Dependencies**: Module facades are strictly forbidden from importing anything from:
   - ❌ L1: `src/modules/store/stores.js`
   - ❌ L2: `src/services/**`
   - ❌ L3: `src/components/**`
   - ❌ L5: `src/bootstrap.js`
   - ❌ Sibling module facades (e.g., `result` importing from `auth`)

### Allowed Import Sources for Module Facades

- ✅ Intra-module files (`./types.js`, `./mock.js`, `./client.js`, etc.)
- ✅ L0 Core Foundations (`@/core/*`, `@/config/*`)
- ✅ Third-party npm packages

### Example: Compliant Facade

```js
// ✅ GOOD: src/modules/auth/index.js
import { normalizeError } from '@/core/normalizeError';  // L0
import { createMockAuthUtils } from './mock.js';          // Intra-module

export const AuthUtils = {
  getRefreshToken,
  setRefreshToken,
  clearAuthTokens,
  // ... other methods
  createMock: createMockAuthUtils,
};

export default AuthUtils;
export function registerAuthUtils(registry) {
  registry.register('auth', AuthUtils);
}
```

```js
// ❌ BAD: Module facade importing from L2
import { notificationManager } from '@/services/hook/notification/notificationManager.js';  // L2 - FORBIDDEN
```

---

## Testing Standards

1. **Mock Bridge**: All module mocks use `vi.fn()`. In Jest, add the bridge at the top of test files:
```js
import { jest } from '@jest/globals';
globalThis.vi = { fn: jest.fn };
```

2. **Architecture Compliance Tests**: Maintain dedicated tests that verify all 4 rules continuously. See `test/modules/architecture.test.js` for the compliance test suite.

3. **Module Tests**: Each module should have corresponding test coverage in `test/modules/{module}.test.js`.

---

## Compliance Verification

### Automated Checks

Run the architecture compliance test suite:
```bash
NODE_OPTIONS=--experimental-vm-modules npx jest test/modules/architecture.test.js --no-coverage
```

### Manual Verification Checklist

- [ ] All 17 modules have: facade object, register function, default export, mock.js, types.js
- [ ] No module `index.js` imports from `@/services/`, `@/api/`, `@/constants/`, or sibling modules
- [ ] No `src/modules/*/index.js` imports from `src/modules/store/stores.js` (L1)
- [ ] No `src/modules/*/index.js` imports from `src/services/**` (L2)
- [ ] No `src/modules/*/index.js` imports from `src/components/**` (L3)
- [ ] No `src/modules/*/index.js` imports from `src/bootstrap.js` (L5)
- [ ] No legacy/dead code remains (no `services/hook/`, `services/data/`, `services/socket/`, `services/store/zustand.js`, etc.)
- [ ] All consumers import from module facades, not internal implementation files
- [ ] Store facade exports only primitives (no domain stores)
- [ ] WebSocket/infrastructure modules contain zero domain logic

---

## Rule 5: Tier 1 UI Module (`src/modules/ui/`)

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

> **See also:** 
> - [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md) — SW caching strategies, background sync, push notifications
> - [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md) — Route-based code splitting, preloading strategies

---

## Current Compliance Status

- ✅ **112 test suites** passing (1240 tests)
- ✅ **57 architecture compliance tests** covering all 5 rules
- ✅ **17/17 modules** fully compliant with Rule 1
- ✅ **0 legacy/dead code** files remaining
- ✅ **0 forbidden imports** in module facades

---

## Related Documentation

- [`docs/architecture/layered-architecture.md`](./layered-architecture.md) — **Canonical source** for layer definitions (L0–L5), responsibilities, and dependency directions. This rules document references those layers.
- [`docs/architecture/modules-architecture.md`](./modules-architecture.md) — Module architecture specification
- [`docs/patterns/infrastructure/service-worker-caching.md`](../patterns/infrastructure/service-worker-caching.md) — SW caching strategies, background sync, push notifications
- [`docs/patterns/infrastructure/dynamic-import-registry.md`](../patterns/infrastructure/dynamic-import-registry.md) — Route-based code splitting, preloading strategies
- [`docs/patterns/infrastructure/telemetry-logger-facade.md`](../patterns/infrastructure/telemetry-logger-facade.md) — LoggerService facade for crash reporting and structured logging
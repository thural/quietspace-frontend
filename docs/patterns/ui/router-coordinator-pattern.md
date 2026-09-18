# Router Coordinator Pattern

## Overview

This document defines the Router Coordinator pattern for managing navigation, route guards, and domain lifecycles. The pattern encapsulates the History API and provides a clean abstraction for navigation intents, enabling Presenters to dispatch abstract navigation commands rather than manipulating `window.location` directly.

The implementation leverages the existing **RouterService** facade (registered in `bootstrap.js` per `modules-architecture-rules.md`) which provides the core routing primitives.

---

## RouterService Facade Contract

The RouterService is a Tier 3 module facade that provides:

```javascript
// src/modules/router/index.js

export const RouterService = {
  // Navigation
  navigate(path, options = {}),
  navigateBack(),
  navigateForward(),
  
  // Route guards
  addGuard(guardFn),
  removeGuard(guardFn),
  
  // Route matching
  match(path),
  getCurrentRoute(),
  
  // Domain lifecycle integration
  initializeDomains(domains, registry),
  unmountDomains(domains, registry),
  
  // History API
  getHistory(),
  
  // Factory for creating router instances
  createRouter(config),
  
  // Mock factory for testing
  createMock: createMockRouterService,
};

export default RouterService;
export function registerRouterService(registry) {
  registry.register('router', RouterService);
}
```

---

## Navigation Intent Pattern

Presenters never manipulate `window.location` directly. Instead, they dispatch navigation intents via the injected RouterService:

```javascript
// ✅ Correct — Presenter uses injected RouterService
export class ProfilePresenter extends BasePresenter {
  onInit(props) {
    this.onEditProfile = () => {
      this.services.router.navigate(ROUTE.PROFILE_EDIT, { userId: props.userId });
    };
    
    this.onBack = () => {
      this.services.router.navigateBack();
    };
  }
}

// ❌ Forbidden — Direct window.location manipulation
export class ProfilePresenter extends BasePresenter {
  onInit(props) {
    this.onEditProfile = () => {
      window.location.href = `/profile/${props.userId}/edit`; // FORBIDDEN
    };
  }
}
```

**Navigation Intent API:**

| Method | Purpose |
|--------|---------|
| `navigate(path, params?)` | Navigate to route with optional params |
| `navigateBack()` | Go back in history |
| `navigateForward()` | Go forward in history |
| `replace(path, params?)` | Replace current history entry |

---

## Route Guards

Route guards are middleware functions that run before navigation completes. They enable authentication checks, data preloading, and domain initialization.

```javascript
// src/modules/router/router.js

// Guard function signature
type RouteGuard = (ctx: RouteContext, next: () => void) => void | Promise<void>;

interface RouteContext {
  pathname: string;
  params: Record<string, string>;
  query: Record<string, string>;
  from: string | null;
  to: string;
  abort(): void;
  redirect(path: string): void;
}

// Authentication guard example
const authGuard = async (ctx, next) => {
  const authService = ServiceRegistry.get('auth');
  const isAuthenticated = await authService.checkSession();
  
  if (!isAuthenticated && !ctx.pathname.startsWith('/signin')) {
    ctx.redirect('/signin');
    return;
  }
  
  next();
};

// Domain initialization guard (required per domain-architecture-rules.md Rule 11)
const domainGuard = async (ctx, next) => {
  const requiredDomains = getDomainsForPath(ctx.pathname);
  await initializeDomains(requiredDomains, ServiceRegistry);
  next();
};

// Register guards
RouterService.addGuard(authGuard);
RouterService.addGuard(domainGuard);
```

**Guard Rules:**
- Guards run in registration order
- `ctx.abort()` cancels navigation
- `ctx.redirect(path)` redirects to another route
- Guards can be async for session checks / data preloading

---

## Domain Lifecycle Integration

The Router Coordinator manages domain lifecycles on route transitions per `domain-architecture-rules.md` Rule 11 and `layered-architecture-rules.md`:

```javascript
// src/App.js — Router with cascading domain lifecycle

router = RouterService.createRouter({
  routes,
  middleware: [
    async (ctx, next) => {
      const requiredDomains = getDomainsForPath(ctx.pathname);
      
      // 1. Unmount departed domains BEFORE mounting new ones
      const previousDomains = Array.from(currentDomains).filter(d => d !== 'core');
      const requiredDomainSet = new Set(requiredDomains);
      const toUnmount = previousDomains.filter(d => !requiredDomainSet.has(d));
      
      if (toUnmount.length > 0) {
        await unmountDomains(toUnmount, ServiceRegistry);
      }
      
      // 2. Mount new domains
      await initializeDomains(requiredDomains, ServiceRegistry);
      
      currentDomains = new Set(['core', ...requiredDomains]);
      next();
    },
  ],
  outlet,
  onNotFound: (outletEl) => { /* ... */ },
});
```

**Route-to-Domain Mapping (from `domain-architecture-rules.md`):**

```javascript
// src/App.js
const routeDomains = {
  '/': ['auth', 'feed'],
  '/feed': ['auth', 'feed'],
  '/search': ['auth', 'feed', 'search'],
  '/chat': ['auth', 'chat'],
  '/profile': ['auth', 'profile'],
  '/notification': ['auth', 'notification', 'chat'],
  '/settings': ['auth', 'settings'],
  '/signin': ['auth'],
  '/signout': ['auth'],
};
```

**Lifecycle on Navigation:**
1. **Before navigation:** Resolve required domains → `initializeDomains()` → mount new domains
2. **Unmount departed:** `unmountDomains()` clears ephemeral cache, aborts in-flight calls
3. **On sign-out:** `EVENT.USER_SIGNED_OUT` triggers `resetAllDomains(ServiceRegistry)`

---

## Deep Linking Support

The Router Coordinator handles deep links by:

1. **Initial load:** Router matches current `window.location.pathname` and runs guards
2. **Programmatic navigation:** `navigate()` updates History API and triggers guards
3. **Browser back/forward:** `popstate` event triggers router matching and guards
4. **Route params:** Available via `ctx.params` and `ctx.query` in guards

---

## Testing

### Mock RouterService

```javascript
// src/modules/router/mock.js

export function createMockRouterService(overrides = {}) {
  return {
    navigate: vi.fn(),
    navigateBack: vi.fn(),
    navigateForward: vi.fn(),
    replace: vi.fn(),
    addGuard: vi.fn(),
    removeGuard: vi.fn(),
    match: vi.fn((path) => ({ path, params: {}, query: {} })),
    getCurrentRoute: vi.fn(() => ({ path: '/', params: {}, query: {} })),
    initializeDomains: vi.fn(() => Promise.resolve()),
    unmountDomains: vi.fn(() => Promise.resolve()),
    createRouter: vi.fn(() => ({
      start: vi.fn(),
      stop: vi.fn(),
    })),
    ...overrides,
  };
}
```

### Presenter Test with Mock Router

```javascript
// test/components/ProfilePresenter.test.js

import { createMockRouterService } from '@/modules/router/mock.js';

test('navigates to edit profile on button click', async () => {
  const mockRouter = createMockRouterService();
  const presenter = new ProfilePresenter(view, { props: { userId: '123' } });
  
  presenter.injectServices({ router: mockRouter });
  presenter.onInit({ userId: '123' });
  
  // Simulate edit button click
  presenter.onEditProfile();
  
  expect(mockRouter.navigate).toHaveBeenCalledWith(
    ROUTE.PROFILE_EDIT,
    { userId: '123' }
  );
});
```

---

## Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **No Direct Navigation** | Presenters MUST use `this.services.router.navigate()` — never `window.location` |
| **Route Guards** | Authentication and domain initialization MUST be implemented as router guards |
| **Domain Lifecycle** | Router middleware MUST call `initializeDomains()` before navigation and `unmountDomains()` for departed domains |
| **Route-to-Domain Mapping** | `App.js` MUST declare `routeDomains` mapping for all routes |
| **Abort In-Flight** | Domain `unmount()` MUST abort in-flight L2 service calls via AbortSignal |
| **Deep Linking** | Router MUST handle initial load, back/forward, and programmatic navigation |

---

## In The Codebase

| File | Role |
|------|------|
| `src/modules/router/index.js` | RouterService facade with navigation, guards, domain lifecycle |
| `src/modules/router/router.js` | Router implementation with middleware support |
| `src/modules/router/mock.js` | `createMockRouterService` for testing |
| `src/App.js` | Router configuration, route-to-domain mapping, middleware |
| `src/bootstrap.js` | `initializeDomains`, `unmountDomains`, `resetAllDomains` |

---

## Verification

```bash
# Verify RouterService facade
grep -rn "RouterService" src/modules/router/index.js

# Verify no direct window.location in presenters
grep -rn "window.location" src/components/ --include="*Presenter.js"

# Verify route guards
grep -rn "addGuard\|RouteGuard" src/modules/router/

# Verify domain lifecycle integration
grep -rn "initializeDomains\|unmountDomains" src/bootstrap.js
grep -rn "routeDomains" src/App.js

# Verify mock exists
ls -la src/modules/router/mock.js

# Architecture tests
npm run test:arch
```
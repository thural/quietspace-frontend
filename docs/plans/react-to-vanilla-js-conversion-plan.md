# React to Vanilla JavaScript Conversion Plan

## Overview

This document outlines the strategy for converting the QuietSpace frontend from a React 19 + TypeScript + Mantine UI stack to a vanilla JavaScript application. The conversion follows a **bottom-up dependency order** to prevent cascading errors, and adopts architectural patterns proven at scale by companies like Netflix, Shopify, GitHub, and YouTube.

## Design Principles

1. **No framework dependencies** -- pure DOM APIs, ES Modules, and native browser features
2. **Component-based architecture** without JSX -- template functions returning DOM nodes with defined lifecycle contracts
3. **Event-driven state management** -- custom pub/sub store replacing Zustand + React Query
4. **CustomEvent for component communication** -- decoupled, zero-dependency message passing between components
5. **History API routing** -- custom client-side router replacing react-router-dom
6. **CSS Custom Properties** -- theme system via CSS variables replacing react-jss/Mantine styles
7. **Progressive enhancement** -- works without JavaScript for core navigation, enhanced with JS
8. **Memory-safe patterns** -- every subscription, listener, timer, and observer has a cleanup path
9. **CSP-compliant code** -- no inline event handlers, no `eval()`, no `javascript:` URLs

---

## Architecture Decisions

### Component Model

Replace JSX with **template functions** that return DOM elements. Each component follows a **lifecycle contract** with `mount()`, `update()`, and `destroy()` methods. Components communicate via **CustomEvent**, never by reaching into each other's DOM internals.

```js
// Pattern: Component with lifecycle contract
function UserCard({ user, onClick }) {
  let root = null;
  let handleClick = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'user-card';
      root.innerHTML = `
        <img class="user-card__avatar" src="${escapeHtml(user.photo)}" alt="${escapeHtml(user.name)}" />
        <h3 class="user-card__name">${escapeHtml(user.name)}</h3>
      `;
      handleClick = () => onClick(user.id);
      root.addEventListener('click', handleClick);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleClick) {
        root.removeEventListener('click', handleClick);
      }
      root?.remove();
      root = null;
      handleClick = null;
    }
  };
}
```

**Key rules:**
- `escapeHtml()` is mandatory for all user-provided content in `innerHTML` (XSS prevention)
- Named function references stored for `removeEventListener` (never anonymous in `addEventListener`)
- `destroy()` removes DOM elements AND cleans up all listeners/subscriptions
- No component reaches into another component's DOM -- use CustomEvent for communication

**Reference:** Shopify Polaris (Web Components), GitHub's Primer (vanilla JS patterns), Netflix's cellular UI architecture, Addy Osmani's "Learning JavaScript Design Patterns".

### CustomEvent Bus for Component Communication

Replace React's prop-drilling and context with a lightweight **EventBus** using native `CustomEvent`. Components dispatch events on `document` and subscribe via `addEventListener`.

```js
// src/core/EventBus.js
const EVENT = Object.freeze({
  USER_LOGIN: 'app:user:login',
  USER_LOGOUT: 'app:user:logout',
  CHAT_MESSAGE: 'app:chat:message',
  THEME_CHANGE: 'app:theme:change',
  ROUTE_NAVIGATE: 'app:route:navigate',
});

function emit(eventName, detail = {}) {
  document.dispatchEvent(new CustomEvent(eventName, { detail }));
}

function on(eventName, handler) {
  document.addEventListener(eventName, handler);
  return () => document.removeEventListener(eventName, handler);
}

export { EVENT, emit, on };
```

**Reference:** MDN CustomEvent docs, Addy Osmani's mediator pattern, Netflix's event-driven architecture.

### State Management

Replace Zustand (6 stores) + React Query (5 cache hooks) with a **reactive store** using the Observer pattern. Stores expose `getState()`, `setState()`, and `subscribe()`. The `setState` supports both shallow and deep merges.

```js
// src/core/createStore.js

/**
 * Creates a reactive store with shallow merge by default.
 * Pass a function to setState for deep/custom updates.
 *
 * @param {object} initialState
 * @param {{ deep?: boolean }} options
 * @returns {{ getState, setState, subscribe, destroy }}
 */
function createStore(initialState, { deep = false } = {}) {
  let state = structuredClone(initialState);
  const listeners = new Set();

  return {
    getState: () => state,

    setState(partial) {
      const next = typeof partial === 'function' ? partial(state) : partial;
      state = deep
        ? mergeDeep(state, next)
        : { ...state, ...next };
      listeners.forEach(fn => fn(state));
    },

    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    destroy() {
      listeners.clear();
    }
  };
}

function mergeDeep(target, source) {
  const output = { ...target };
  for (const key of Object.keys(source)) {
    if (
      source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])
    ) {
      output[key] = mergeDeep(output[key] || {}, source[key]);
    } else {
      output[key] = source[key];
    }
  }
  return output;
}
```

**Reference:** Zustand's source (it's already this pattern), Redux's `createStore`, Vue's reactivity system.

### Routing

Replace react-router-dom with a **History API-based router** using `pushState`/`popstate`. Route handlers return component objects with `mount()`/`destroy()`. Supports nested routes, route guards, and 404 fallback.

```js
// src/router/Router.js
import { EVENT, emit } from '../core/EventBus.js';

class Router {
  #routes;
  #outlet;
  #currentComponent = null;
  #cleanupFns = [];

  constructor(routes, { outlet }) {
    this.#routes = routes;
    this.#outlet = outlet;
    window.addEventListener('popstate', () => this.resolve());
  }

  navigate(path) {
    if (path === window.location.pathname) return;
    history.pushState(null, '', path);
    this.resolve();
    emit(EVENT.ROUTE_NAVIGATE, { path });
  }

  resolve() {
    this.#cleanup();
    const { route, params } = this.#match(window.location.pathname);

    if (!route) {
      this.#render404();
      return;
    }

    const component = route.handler({ params, outlet: this.#outlet });
    if (component && typeof component.mount === 'function') {
      this.#currentComponent = component;
      component.mount(this.#outlet);
    }
  }

  #match(pathname) {
    for (const route of this.#routes) {
      const params = matchPattern(route.path, pathname);
      if (params !== null) return { route, params };
    }
    return { route: null, params: null };
  }

  #cleanup() {
    if (this.#currentComponent?.destroy) {
      this.#currentComponent.destroy();
    }
    this.#currentComponent = null;
    this.#cleanupFns.forEach(fn => fn());
    this.#cleanupFns = [];
    this.#outlet.innerHTML = '';
  }

  #render404() {
    this.#outlet.innerHTML = `
      <div class="error-page" role="alert">
        <h1>404</h1>
        <p>Page not found</p>
        <a href="/" data-link>Go home</a>
      </div>
    `;
    this.#outlet.querySelector('[data-link]')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.navigate('/');
    });
  }

  destroy() {
    this.#cleanup();
    window.removeEventListener('popstate', this.resolve);
  }
}
```

**Reference:** Express.js routing, SvelteKit's router, YouTube's SPA navigation.

### Styling

Replace react-jss (60 style files) + Mantine CSS-in-JS with **CSS Custom Properties** for theming and **BEM methodology** for class naming. Single CSS bundle per feature module.

**Reference:** GitHub's Primer CSS, Bootstrap's approach, Radix UI's theming.

### Error Handling

Replace `react-error-boundary` with `try/catch` around component rendering + `window.onerror` + `unhandledrejection` event listeners. Components that fail render a fallback DOM node.

**Reference:** Chrome's error reporting, Sentry's browser JS SDK patterns.

### Build Tool

Keep **Vite** but swap `@vitejs/plugin-react` for vanilla JS configuration. Keep PostCSS for CSS processing. Remove Mantine PostCSS preset.

---

## Phase 1: Foundation Layer (No React Dependencies)

**Goal:** Convert framework-agnostic utilities and configuration first. These files have zero React imports.

### 1.0 -- Core Utilities (Create New)

Create foundational utilities that the rest of the application depends on.

| File | Purpose |
|---|---|
| `src/core/escapeHtml.js` | XSS prevention -- escapes `<>&"'` in user content |
| `src/core/EventBus.js` | CustomEvent pub/sub for component communication |
| `src/core/createStore.js` | Reactive store with shallow/deep merge |
| `src/core/mergeDeep.js` | Deep object merge utility |
| `src/core/AbortManager.js` | Tracks AbortControllers for cleanup on route/component destroy |

**`escapeHtml` implementation:**
```js
const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[&<>"']/g, c => map[c]);
}
```

### 1.1 -- Utility Functions (~17 files)

| File | Action | Notes |
|---|---|---|
| `src/utils/assertions.ts` | Rename `.ts` → `.js` | Pure logic, no changes needed |
| `src/utils/auth.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/dataUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/dateUtils.ts` | Rename `.ts` → `.js` | Uses date-fns/dayjs, keep as-is |
| `src/utils/enumUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/fetchUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/jwtAuthUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/authStoreUtils.ts` | Rename `.ts` → `.js` | Uses localStorage, no React |
| `src/utils/localStorageUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/mock.ts` | Rename `.ts` → `.js` | Mock data |
| `src/utils/notificationUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/randomUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/resultUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/stomptUtils.ts` | Rename `.ts` → `.js` | WebSocket utils, no React |
| `src/utils/stringUtils.ts` | Rename `.ts` → `.js` | Pure logic |
| `src/utils/typeUtils.ts` | Rename `.ts` → `.js` | Remove TS types, convert to JSDoc |
| `src/utils/validations.ts` | Rename `.ts` → `.js` | Pure logic |

**Process for each file:**
1. Remove TypeScript type annotations (convert to JSDoc `@param`/`@returns`)
2. Replace `interface`/`type` with JSDoc `@typedef`
3. Rename `.ts` → `.js`
4. Verify no React imports exist (grep for `from 'react'`)
5. Run existing tests (update imports if needed)

### 1.2 -- Constants (~2 files)

| File | Action |
|---|---|
| `src/constants/apiPath.ts` | Remove TS types → `.js` |
| `src/constants/params.ts` | Remove TS types → `.js` |

### 1.3 -- API Schemas (Zod Validation, ~12 files)

| File | Action | Notes |
|---|---|---|
| `src/api/schemas/auth.ts` | Remove TS types → `.js` | Zod is framework-agnostic |
| `src/api/schemas/chat.ts` | Remove TS types → `.js` | Keep Zod validation |
| `src/api/schemas/comment.ts` | Remove TS types → `.js` | |
| `src/api/schemas/common.ts` | Remove TS types → `.js` | |
| `src/api/schemas/errors.ts` | Remove TS types → `.js` | |
| `src/api/schemas/index.ts` | Remove TS types → `.js` | |
| `src/api/schemas/notification.ts` | Remove TS types → `.js` | |
| `src/api/schemas/photo.ts` | Remove TS types → `.js` | |
| `src/api/schemas/post.ts` | Remove TS types → `.js` | |
| `src/api/schemas/reaction.ts` | Remove TS types → `.js` | |
| `src/api/schemas/user.ts` | Remove TS types → `.js` | |
| `src/api/schemas/websocket.ts` | Remove TS types → `.js` | |

**Process:**
1. Replace `z.infer<typeof Schema>` types with JSDoc
2. Replace `interface`/`type` exports with JSDoc `@typedef`
3. Keep all Zod `.parse()`, `.safeParse()`, `.object()`, `.string()`, etc. calls
4. Keep all `export const Schema = z.object({...})` patterns

### 1.4 -- API Client & Requests (~9 files)

| File | Action | Notes |
|---|---|---|
| `src/api/client.ts` | Remove TS types → `.js` | Axios instance, keep interceptors |
| `src/api/errors.ts` | Remove TS types → `.js` | Custom error class |
| `src/api/requests/authRequests.ts` | Remove TS types → `.js` | |
| `src/api/requests/chatRequests.ts` | Remove TS types → `.js` | |
| `src/api/requests/commentRequests.ts` | Remove TS types → `.js` | |
| `src/api/requests/messageRequests.ts` | Remove TS types → `.js` | |
| `src/api/requests/notificationRequests.ts` | Remove TS types → `.js` | |
| `src/api/requests/postRequests.ts` | Remove TS types → `.js` | |
| `src/api/requests/reactionRequests.ts` | Remove TS types → `.js` | |
| `src/api/requests/userRequests.ts` | Remove TS types → `.js` | |

**Process:**
1. Remove `Promise<T>` return types, replace with JSDoc `@returns {Promise<ResponseType>}`
2. Remove `: Type` parameter annotations, replace with JSDoc `@param {Type} name`
3. Keep all Axios calls, Zod parsing, and error handling logic

### 1.5 -- TypeScript Config & Build Config

| File | Action |
|---|---|
| `tsconfig.app.json` | Delete (no longer needed) |
| `tsconfig.node.json` | Delete |
| `tsconfig.test.json` | Delete |
| `tsconfig.tsbuildinfo` | Delete |
| `vite.config.ts` | Convert to `vite.config.js`, remove `@vitejs/plugin-react`, keep PostCSS |
| `eslint.config.js` | Update: remove React plugin rules, add vanilla JS best practices |
| `index.html` | Update `<script>` to use `type="module"` pointing to `src/main.js` |

### 1.6 -- Package.json Cleanup

Remove from `dependencies`:
- `react`, `react-dom`
- `react-router-dom`
- `react-error-boundary`
- `react-icons` (replace with SVG or a vanilla icon solution)
- `react-jss`
- `react-easy-emoji`
- `@mantine/*` (all 6 packages)
- `@tanstack/react-query`, `@tanstack/react-query-devtools`
- `zustand`
- `fetch-intercept`
- `prop-types`

Remove from `devDependencies`:
- `@vitejs/plugin-react`
- `babel-plugin-react-compiler`
- `eslint-plugin-react-compiler`
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`
- `@types/react`, `@types/react-dom`
- `@testing-library/react`
- `@testing-library/user-event`
- `prop-types`
- `postcss-preset-mantine`
- `postcss-simple-vars`

Keep:
- `axios` -- HTTP client
- `zod`, `zod-validation-error` -- validation
- `date-fns`, `dayjs` -- date utilities
- `sockjs-client`, `stompjs` -- WebSocket
- `vitest` -- test runner
- `eslint` -- linting
- `postcss` -- CSS processing

---

## Phase 2: Type Definitions & Theme System

**Goal:** Convert TypeScript types to JSDoc and establish the CSS Custom Properties theme system.

### 2.1 -- Type Definitions (~12 files)

| File | Action |
|---|---|
| `src/types/authTypes.ts` | Convert to JSDoc `@typedef` in a shared `types.js` |
| `src/types/chatTypes.ts` | Convert to JSDoc |
| `src/types/genericTypes.ts` | Convert to JSDoc |
| `src/types/hookTypes.ts` | Convert to JSDoc (will be reworked for vanilla patterns) |
| `src/types/notificationTypes.ts` | Convert to JSDoc |
| `src/types/sharedComponentTypes.ts` | Convert to JSDoc (simplify -- no React refs/hocs) |
| `src/types/stompTypes.ts` | Convert to JSDoc |
| `src/types/themeTypes.ts` | Convert to JSDoc |
| `src/types/authStoreTypes.ts` | Convert to JSDoc |
| `src/types/chatStoreTypes.ts` | Convert to JSDoc |
| `src/types/notificationStoreTypes.ts` | Convert to JSDoc |
| `src/types/stompStoreTypes.ts` | Convert to JSDoc |
| `src/types/viewStoreTypes.ts` | Convert to JSDoc |
| `src/declarations.d.ts` | Delete |

**Pattern:** Group related typedefs into domain-specific files under `src/types/` as `.js` files with JSDoc exports.

### 2.2 -- Theme System (CSS Custom Properties)

**Replace:** `src/theme.ts` (react-jss Theme) + all Mantine theme integration.

**Create:** `src/styles/theme.css` with CSS Custom Properties.

```css
:root {
  /* Colors */
  --color-bg-primary: #fafafa;
  --color-bg-secondary: #e9ecef;
  --color-text-primary: #333333;
  --color-text-secondary: #5a5a5a;
  --color-accent: #ff6f61;
  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  /* Typography */
  --font-family: 'Roboto', sans-serif;
  --font-size-primary: 1rem;
  /* etc. */
}

[data-theme="dark"] {
  --color-bg-primary: #1a1a1a;
  --color-bg-secondary: #1f1f1f;
  --color-text-primary: #f5f5f5;
  --color-accent: #bb86fc;
  /* etc. */
}
```

**Keep:** `src/utils/localStorageUtils.ts` theme preference logic.

**Delete:** `src/theme.ts` (react-jss Theme type).

**Reference:** GitHub's CSS custom properties approach, GitHub Primer CSS, Radix UI's theming.

### 2.3 -- Styles Conversion (~60 CSS-in-JS files → plain CSS)

Convert all `src/styles/**/*.ts` files (react-jss `createUseStyles`) to plain CSS files using BEM naming.

| Directory | Files | Action |
|---|---|---|
| `src/styles/shared/` | ~14 files | Convert to `src/styles/shared/*.css` |
| `src/styles/auth/` | 3 files | Convert to CSS |
| `src/styles/chat/` | ~14 files | Convert to CSS |
| `src/styles/feed/` | ~14 files | Convert to CSS |
| `src/styles/navbar/` | 1 file | Convert to CSS |
| `src/styles/notification/` | 1 file | Convert to CSS |
| `src/styles/profile/` | ~8 files | Convert to CSS |
| `src/styles/search/` | 2 files | Convert to CSS |
| `src/styles/settings/` | 2 files | Convert to CSS |
| `src/styles/App.css` | 1 file | Keep, update imports |
| `src/styles/feed/commentStyles.molule.css` | 1 file | Rename to `.module.css` → merge into feature CSS |

**Process for each style file:**
1. Extract `createUseStyles` object into a CSS file
2. Replace `theme.colors.X` with `var(--color-X)`
3. Replace `theme.spacing()` with `var(--spacing-X)`
4. Replace `theme.radius.X` with `var(--radius-X)`
5. Use BEM naming: `.component-name__element--modifier`
6. Delete original `.ts` file after CSS is created

**Reference:** GitHub Primer CSS naming conventions, BEM methodology documentation.

---

## Phase 3: Reactive Store Layer

**Goal:** Replace Zustand (6 stores) + React Query (5 cache hooks) with reactive stores.

### 3.1 -- Store Infrastructure

**Create:** `src/core/createStore.js` -- the core reactive store (defined above).

**Create:** `src/core/selectors.js` -- derived state selectors (replaces `useMemo` patterns).

### 3.2 -- Store Migration

| Zustand Store | New Store File | State Shape |
|---|---|---|
| `useAuthStore` | `src/store/authStore.js` | `{ isAuthenticated, isLoading, isError, error, data, isActivationStage }` |
| `useNotificationStore` | `src/store/notificationStore.js` | `{ clientMethods, isLoading, isError, error }` |
| `viewStore` | `src/store/viewStore.js` | `{ overlay, createPost, editPost, followings, followers }` |
| `useThemeStore` | `src/store/themeStore.js` | `{ isDarkMode }` |
| `useChatStore` | `src/store/chatStore.js` | `{ activeChatId, messageInput, clientMethods, ... }` |
| `useStompStore` | `src/store/stompStore.js` | `{ clientContext }` |

**Delete:** `src/services/store/zustand.ts`

**Pattern:**
```js
// src/store/authStore.js
import { createStore } from '../core/createStore.js';

export const authStore = createStore({
  isAuthenticated: false,
  isLoading: false,
  isError: false,
  error: null,
  data: { id: "", message: "", accessToken: "", userId: "" },
  isActivationStage: false,
});

// Actions
export function setAuthData(authData) {
  authStore.setState({ data: authData });
}

export function setIsAuthenticated(value) {
  authStore.setState({ isAuthenticated: value });
}
```

### 3.3 -- Cache Layer (Replaces React Query)

**Create:** `src/store/cache.js` -- in-memory cache with TTL, size limits, and LRU eviction.

```js
// Replaces useQuery/useInfiniteQuery/useMutation from @tanstack/react-query
function createQueryCache({ maxSize = 500, defaultTTL = 5 * 60 * 1000 } = {}) {
  const cache = new Map();
  const timestamps = new Map();

  function evict() {
    if (cache.size <= maxSize) return;
    // LRU: remove oldest accessed entry
    let oldestKey = null;
    let oldestTime = Infinity;
    for (const [key, time] of timestamps) {
      if (time < oldestTime) {
        oldestTime = time;
        oldestKey = key;
      }
    }
    if (oldestKey) {
      cache.delete(oldestKey);
      timestamps.delete(oldestKey);
    }
  }

  return {
    get(key) {
      const entry = cache.get(key);
      if (!entry) return undefined;
      if (Date.now() > entry.expiresAt) {
        cache.delete(key);
        timestamps.delete(key);
        return undefined;
      }
      timestamps.set(key, Date.now());
      return entry.data;
    },

    set(key, data, ttl = defaultTTL) {
      evict();
      cache.set(key, { data, expiresAt: Date.now() + ttl });
      timestamps.set(key, Date.now());
    },

    invalidate(key) {
      cache.delete(key);
      timestamps.delete(key);
    },

    invalidatePrefix(prefix) {
      for (const key of cache.keys()) {
        if (key.startsWith(prefix)) {
          cache.delete(key);
          timestamps.delete(key);
        }
      }
    },

    clear() {
      cache.clear();
      timestamps.clear();
    }
  };
}
```

**Reference:** React Query's cache architecture simplified, SWR's stale-while-revalidate pattern.

### 3.4 -- API Query Cache Hooks → Cache Functions

| React Query Cache Hook | New Cache Function | File |
|---|---|---|
| `useUserQueryCache` | `userCache.js` | `src/store/cache/userCache.js` |
| `usePostQueryCache` | `postCache.js` | `src/store/cache/postCache.js` |
| `useCommentQueryCache` | `commentCache.js` | `src/store/cache/commentCache.js` |
| `useChatQueryCache` | `chatCache.js` | `src/store/cache/chatCache.js` |
| `useNotificationQueryCache` | `notificationCache.js` | `src/store/cache/notificationCache.js` |

**Delete:** `src/api/queries/use*QueryCache.tsx` (5 files)

### 3.5 -- Data Hooks → Data Services

Convert React Query `useQuery`/`useMutation` hooks to plain async service functions with **AbortController** support for cancellation.

| React Hook | New Service | File |
|---|---|---|
| `useGetCurrentUser` | `fetchCurrentUser` | `src/services/data/userService.js` |
| `useQueryUsers` | `searchUsers` | `src/services/data/userService.js` |
| `useGetUserById` | `getUserById` | `src/services/data/userService.js` |
| `useGetFollowers` | `getFollowers` | `src/services/data/userService.js` |
| `useGetFollowings` | `getFollowings` | `src/services/data/userService.js` |
| `useToggleFollow` | `toggleFollow` | `src/services/data/userService.js` |
| `useBlockUser` | `blockUser` | `src/services/data/userService.js` |
| `useSaveProfileSettings` | `saveProfileSettings` | `src/services/data/userService.js` |
| `useUploadProfilePhoto` | `uploadProfilePhoto` | `src/services/data/userService.js` |
| `useGetPagedPosts` | `getPagedPosts` | `src/services/data/postService.js` |
| `useCreatePost` | `createPost` | `src/services/data/postService.js` |
| `useEditPost` | `editPost` | `src/services/data/postService.js` |
| `useDeletePost` | `deletePost` | `src/services/data/postService.js` |
| All chat/comment/notification/reaction data hooks | Corresponding service functions | `src/services/data/*Service.js` |

**Delete:** `src/services/data/use*.ts` (6 files)

**Pattern (with AbortController):**
```js
// src/services/data/userService.js
import { fetchUser } from '@/api/requests/userRequests.js';
import { userCache } from '@/store/cache/userCache.js';

export async function getCurrentUser({ signal } = {}) {
  const cached = userCache.get('current');
  if (cached) return cached;

  const user = await fetchUser({ signal });
  userCache.set('current', user, Infinity);
  return user;
}
```

**Pattern (with request deduplication):**
```js
const inFlight = new Map();

export async function dedupedFetch(key, fetchFn, { signal } = {}) {
  if (inFlight.has(key)) return inFlight.get(key);

  const promise = fetchFn({ signal }).finally(() => inFlight.delete(key));
  inFlight.set(key, promise);
  return promise;
}
```

---

## Phase 4: Custom Hooks → Vanilla Service Modules

**Goal:** Convert ~55 React hooks (useState/useEffect/useCallback/useRef patterns) to vanilla JS service modules.

### 4.1 -- Shared Hooks (~16 files)

| React Hook | New Module | Pattern |
|---|---|---|
| `useTheme` | `src/services/themeService.js` | Event-driven, reads from `themeStore` |
| `useSearchQuery` | `src/services/searchService.js` | Debounced input handler |
| `useMultiSelect` | `src/services/multiSelectService.js` | State manager |
| `useHoverState` | `src/services/hoverService.js` | Event listeners |
| `useFormInput` | `src/services/formService.js` | Two-way binding helper |
| `useFileUploader` | `src/services/fileUploadService.js` | FileReader + progress |
| `useComponentHeight` | `src/services/layoutService.js` | ResizeObserver |
| `useComponentInitialHeight` | `src/services/layoutService.js` | ResizeObserver |
| `usePlaceholderCount` | `src/services/layoutService.js` | Window resize listener |
| `useNavigation` | `src/services/router/navigate.js` | History API |
| `useWasSeen` | `src/services/intersectionService.js` | IntersectionObserver |
| `useTimer` | `src/services/timerService.js` | setInterval + cleanup |
| `useDebounce` | `src/services/debounceService.js` | setTimeout/clearTimeout |
| `withForwardedRef` | Delete | Not needed in vanilla JS |
| `withErrorBoundary` | `src/services/errorService.js` | try/catch + window.onerror |
| `ErrorBoundary` | `src/services/errorService.js` | Global error handler |

### 4.2 -- Auth Hooks (~6 files)

| React Hook | New Module |
|---|---|
| `useTokenRefresh` | `src/services/auth/tokenRefreshService.js` |
| `useLoginForm` | `src/services/auth/loginService.js` |
| `useSignupForm` | `src/services/auth/signupService.js` |
| `useActivationForm` | `src/services/auth/activationService.js` |
| `useAuthActions` | `src/services/auth/authActions.js` |
| `useSignout` | `src/services/auth/signoutService.js` |

### 4.3 -- Feed Hooks (~10 files)

| React Hook | New Module |
|---|---|
| `useFeed` | `src/services/feed/feedService.js` |
| `usePost` | `src/services/feed/postService.js` |
| `useComment` | `src/services/feed/commentService.js` |
| `useCreatePostForm` | `src/services/feed/createPostFormService.js` |
| `useEditPostForm` | `src/services/feed/editPostFormService.js` |
| `useCreateCommentForm` | `src/services/feed/createCommentFormService.js` |
| `useEditCommentForm` | `src/services/feed/editCommentFormService.js` |
| `useCommentForm` | `src/services/feed/commentFormService.js` |
| `useReplyForm` | `src/services/feed/replyFormService.js` |
| `useCreateRepostForm` | `src/services/feed/repostFormService.js` |
| `useRepost` | `src/services/feed/repostService.js` |

### 4.4 -- Chat Hooks (~6 files)

| React Hook | New Module |
|---|---|
| `useChat` | `src/services/chat/chatService.js` |
| `useChatQuery` | `src/services/chat/chatQueryService.js` |
| `useChatMessaging` | `src/services/chat/chatMessagingService.js` |
| `useMessage` | `src/services/chat/messageService.js` |
| `chatHandler` | `src/services/chat/chatHandler.js` |
| `useUserStatusSocket` | `src/services/chat/userStatusService.js` |

### 4.5 -- Socket/WebSocket Hooks (~4 files)

| React Hook | New Module | Notes |
|---|---|---|
| `useStompClient` | `src/services/socket/stompClientService.js` | Remove useState/useEffect, use store |
| `useStompClient_V2` | `src/services/socket/stompClientServiceV2.js` | Same pattern |
| `useChatSocket` | `src/services/socket/chatSocketService.js` | Remove React lifecycle |
| `useSocket` | `src/services/socket/socketService.js` | Pure WebSocket wrapper |

### 4.6 -- Other Domain Hooks

| React Hook | New Module |
|---|---|
| `useNavMenu` | `src/services/navbar/navMenuService.js` |
| `useNotification` | `src/services/notification/notificationService.js` |
| `useNotificationSocket` | `src/services/notification/notificationSocketService.js` |
| `useUserProfile` | `src/services/profile/userProfileService.js` |
| `useProfileSettings` | `src/services/profile/profileSettingsService.js` |
| `useUserConnection` | `src/services/profile/userConnectionService.js` |
| `useSearch` | `src/services/search/searchService.js` |
| `useUserSearch` | `src/services/search/userSearchService.js` |
| `usePostSearch` | `src/services/search/postSearchService.js` |

### 4.7 -- Hook Conversion Pattern

Each React hook converts to a module that:
1. Exports plain functions (no `use` prefix convention needed)
2. Uses the reactive store for state instead of `useState`
3. Uses `subscribe()` for reactivity instead of `useEffect`
4. Uses `IntersectionObserver`/`ResizeObserver`/`MutationObserver` instead of refs
5. Returns cleanup functions for event listeners
6. Accepts `{ signal }` option for AbortController-based cancellation

```js
// Before (React hook)
const useTimer = (interval) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCount(c => c + 1), interval);
    return () => clearInterval(id);
  }, [interval]);
  return { count };
};

// After (vanilla service)
export function createTimer(interval) {
  const store = createStore({ count: 0 });
  const id = setInterval(() => {
    store.setState(s => ({ count: s.count + 1 }));
  }, interval);
  return {
    subscribe: store.subscribe,
    getState: store.getState,
    destroy: () => clearInterval(id),
  };
}
```

### 4.8 -- Event Delegation Pattern

For components with many similar child elements (lists, menus), use a single parent listener instead of per-child listeners:

```js
// Instead of: items.forEach(item => item.addEventListener('click', handler));
// Attach one listener to the parent:
function PostList({ posts, onPostClick }) {
  let root = null;

  function handleClick(e) {
    const postEl = e.target.closest('[data-post-id]');
    if (postEl) {
      onPostClick(postEl.dataset.postId);
    }
  }

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'post-list';
      root.innerHTML = posts.map(p => `
        <article class="post-list__item" data-post-id="${escapeHtml(p.id)}">
          <h3>${escapeHtml(p.title)}</h3>
        </article>
      `).join('');
      root.addEventListener('click', handleClick);
      container.appendChild(root);
    },
    destroy() {
      root?.removeEventListener('click', handleClick);
      root?.remove();
      root = null;
    }
  };
}
```

**Reference:** Event delegation on MDN, Addy Osmani's mediator pattern.

**Delete:** `src/services/hook/` directory (~55 files)

---

## Phase 5: Component Conversion

**Goal:** Convert ~170 React components (`.tsx`) to vanilla JS component functions.

### 5.1 -- Component Conversion Pattern

Every component follows the **lifecycle contract**: `mount(container)` and `destroy()`. All user content goes through `escapeHtml()`. Named event handler references are stored for cleanup.

```jsx
// Before (React JSX)
const UserCard = ({ user, onClick }) => (
  <div className="user-card" onClick={() => onClick(user.id)}>
    <img src={user.photo} alt={user.name} />
    <h3>{user.name}</h3>
  </div>
);

// After (vanilla JS component)
export function UserCard({ user, onClick }) {
  let root = null;
  let handleClick = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.className = 'user-card';
      root.innerHTML = `
        <img class="user-card__avatar" src="${escapeHtml(user.photo)}" alt="${escapeHtml(user.name)}" />
        <h3 class="user-card__name">${escapeHtml(user.name)}</h3>
      `;
      handleClick = () => onClick(user.id);
      root.addEventListener('click', handleClick);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleClick) {
        root.removeEventListener('click', handleClick);
      }
      root?.remove();
      root = null;
      handleClick = null;
    }
  };
}
```

**Key patterns:**
- Template literals with `innerHTML` for HTML structure
- `escapeHtml()` for ALL user-provided content (XSS prevention)
- Named function references stored for `removeEventListener`
- `data-*` attributes for event delegation and state binding
- Component returns `{ mount, destroy }` lifecycle object
- No anonymous functions in `addEventListener` (CSP + memory safety)

**Reference:** lit-html's template approach, Alpine.js's declarative patterns, Stimulus.js's controller pattern.

### 5.2 -- Shared Components (~51 files)

Convert leaf-level shared components first (fewest dependencies).

| Category | Files | Notes |
|---|---|---|
| Buttons | 5 (`CustomButton`, `DarkButton`, `GradientButton`, `LightButton`, `OutlineButton`) | Simple DOM creation |
| Inputs | 5 (`TextInputStyled`, `TextAreaStyled`, `InputStyled`, `InputBoxStyled`, `PassInput`) | Form element helpers |
| Layout | 8 (`BoxStyled`, `FlexStyled`, `DefaultContainer`, `BaseCard`, `NavStyled`, `ModalStyled`, `Overlay`, `OverlayWithStore`) | CSS-driven, minimal JS |
| Feedback | 5 (`LoaderStyled`, `PostSkeleton`, `PostMessageSkeleton`, `NotificationSkeleton`, `FullLoadingOverlay`) | CSS animations |
| Data Display | 8 (`UserAvatar`, `UserAvatarPhoto`, `UserCard`, `UserDetails`, `UserQueryItem`, `PhotoDisplay`, `EmojiText`, `Typography`) | Template functions |
| Actions | 6 (`FollowToggle`, `HiddenFileInput`, `FileUploader`, `CheckBox`, `SwitchStyled`, `CloseButtonStyled`) | Event-driven |
| Navigation | 2 (`CustomLink`, `NavStyled`) | History API integration |
| Utility | 8 (`Clickable`, `Conditional`, `ComponentList`, `CountdownTimer`, `EmojiInput`, `InfinateScrollContainer`, `ListMenu`, `PrivateBlock`) | Mix of patterns |
| Error | 3 (`ErrorComponent`, `ErrorContainer`, `ErrorMessage`) | try/catch rendering |
| Routes | 1 (`CustomLink`) | `<a>` with `pushState` |

### 5.3 -- Feature Components (~119 files)

Convert in domain groups after shared components:

| Domain | Files | Priority |
|---|---|---|
| **Auth** | 4 (`AuthContainer`, `LoginForm`, `SignupForm`, `ActivationForm`) | High -- standalone feature |
| **Feed** | 39 (`FeedContainer`, `PostContainer`, `PostCard`, comments, forms, fragments, polls) | High -- core feature |
| **Chat** | 14 (`ChatContainer`, sidebar, messages, forms) | High -- real-time feature |
| **Profile** | 11 (`ProfileContainer`, `UserProfileContainer`, tabs, connections, search) | Medium |
| **Notification** | 6 (`NotificationContainer`, list, fragments, card) | Medium |
| **Search** | 4 (`SearchContainer`, queries, search bar) | Medium |
| **Settings** | 3 (`SettingsPanel`, `SettingContainer`, `ProfilePhotoModifier`) | Low |
| **Navbar** | 3 (`Navbar`, `NavMenu`, `NavItem`) | Medium -- global layout |

### 5.4 -- Pages (~8 files)

| Page | File | Action |
|---|---|---|
| Feed | `src/pages/feed/FeedPage.tsx` | Convert to `FeedPage.js` |
| Post | `src/pages/feed/PostPage.tsx` (via PostContainer) | Convert |
| Chat | `src/pages/chat/ChatPage.tsx` | Convert |
| Profile | `src/pages/profile/ProfilePage.tsx` | Convert |
| Search | `src/pages/search/SearchPage.tsx` | Convert |
| Notification | `src/pages/notification/NotifiactionPage.tsx` | Convert |
| Settings | `src/pages/settings/SettingsPage.tsx` | Convert |
| Auth | `src/pages/auth/AuthPage.tsx` | Convert |
| Signout | `src/pages/auth/signout/SignoutPage.tsx` | Convert |

### 5.5 -- Mantine Component Replacement Map

Every Mantine import must be replaced with native HTML + CSS:

| Mantine Component | Replacement |
|---|---|
| `<Container>` | `<div>` with max-width CSS |
| `<Center>` | `<div>` with flexbox CSS |
| `<TextInput>` | `<input type="text">` |
| `<PasswordInput>` | `<input type="password">` |
| `<Textarea>` | `<textarea>` |
| `<Button>` | `<button>` |
| `<ActionIcon>` | `<button>` with icon |
| `<Modal>` | `<dialog>` element (native HTML dialog) |
| `<Overlay>` | CSS `position: fixed` overlay |
| `<Loader>` | CSS spinner animation |
| `<Skeleton>` | CSS skeleton animation |
| `<Avatar>` | `<img>` with border-radius CSS |
| `<Badge>` | `<span>` with CSS |
| `<Tooltip>` | CSS `::after` pseudo-element or `<dialog>` |
| `<Menu>` / `<MenuDropdown>` | Custom dropdown with `<ul>` |
| `<Switch>` | `<input type="checkbox">` with CSS |
| `<Checkbox>` | `<input type="checkbox">` |
| `<Tabs>` | Custom tab system with `data-*` attributes |
| `<HoverCard>` | CSS `:hover` + `position: absolute` |
| `<Transition>` | CSS transitions/animations |
| `<Group>` / `<Stack>` | Flexbox/Grid CSS |
| `<Box>` | `<div>` |
| `<Paper>` | `<div>` with shadow CSS |
| `<ScrollArea>` | `<div>` with `overflow: auto` |
| `<Anchor>` | `<a>` |
| `<Text>` | `<p>` / `<span>` |
| `<Title>` | `<h1>`-`<h6>` |
| `<Image>` | `<img>` |
| `<Space>` | CSS margin/padding |

**Reference:** Mantine's component source for CSS patterns, then recreate with plain CSS.

### 5.6 -- react-icons Replacement

Replace `react-icons` with inline SVG or a lightweight vanilla icon library.

**Option A:** Create `src/components/shared/icons.js` with SVG sprite definitions.
**Option B:** Use a vanilla icon library like `iconify` or embed SVG strings directly.

---

## Phase 6: Routing

**Goal:** Replace react-router-dom with a custom History API router.

### 6.1 -- Router Implementation

**Create:** `src/router/Router.js` (full implementation in Architecture section above).

**Create:** `src/router/matchPattern.js` -- route matching with params extraction (e.g., `/feed/:postId` → `{ postId: "123" }`).

**Create:** `src/router/navigate.js` -- programmatic navigation (replaces `useNavigate`).

**Create:** `src/router/getParams.js` -- URL param extraction (replaces `useParams`).

### 6.2 -- Route Definitions

**Create:** `src/router/routes.js` -- centralized route config replacing `RoutesConfig.tsx`.

```js
export const routes = [
  { path: '/', handler: () => import('../pages/feed/FeedPage.js') },
  { path: '/feed', handler: () => import('../pages/feed/FeedPage.js') },
  { path: '/feed/:postId', handler: ({ params }) => import('../pages/feed/PostPage.js')(params) },
  { path: '/chat', handler: () => import('../pages/chat/ChatPage.js') },
  { path: '/chat/:chatId', handler: ({ params }) => import('../pages/chat/ChatPanel.js')(params) },
  { path: '/profile', handler: () => import('../pages/profile/ProfilePage.js') },
  { path: '/profile/:userId', handler: ({ params }) => import('../pages/profile/ProfilePage.js')(params) },
  { path: '/notification/:category', handler: ({ params }) => import('../pages/notification/NotificationPage.js')(params) },
  { path: '/settings', handler: () => import('../pages/settings/SettingsPage.js') },
  { path: '/signin', handler: () => import('../pages/auth/AuthPage.js') },
  { path: '/signout', handler: () => import('../pages/auth/signout/SignoutPage.js') },
];
```

### 6.3 -- Delete React Router Files

| File | Action |
|---|---|
| `src/RoutesConfig.tsx` | Replace with `src/router/routes.js` |
| `src/RouteSwitch.tsx` | Replace with `src/router/Router.js` init |
| `src/components/shared/routes/CustomLink.tsx` | Replace with `<a>` + `navigate()` |

**Reference:** Express.js routing, SvelteKit's router, YouTube's SPA navigation.

---

## Phase 7: Entry Points & Application Shell

**Goal:** Replace `main.tsx`, `App.tsx`, `RouteSwitch.tsx` with vanilla JS entry points.

### 7.1 -- Entry Point

**Delete:** `src/main.tsx`, `src/App.tsx`, `src/RouteSwitch.tsx`, `src/LoadingFallback.tsx`

**Create:** `src/main.js`
```js
import './styles/theme.css';
import './styles/App.css';
import { Router } from './router/Router.js';
import { routes } from './router/routes.js';
import { initAuth } from './services/auth/initAuth.js';
import { initSockets } from './services/socket/initSockets.js';
import { initErrorHandling } from './services/errorService.js';

async function bootstrap() {
  initErrorHandling();

  const isAuthenticated = await initAuth();

  if (isAuthenticated) {
    initSockets();
    const outlet = document.getElementById('app');
    const router = new Router(routes, { outlet });
    router.resolve();

    // Handle data-link clicks for SPA navigation
    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-link]');
      if (link) {
        e.preventDefault();
        router.navigate(link.getAttribute('href'));
      }
    });
  } else {
    window.location.href = '/signin';
  }
}

bootstrap();
```

### 7.2 -- HTML Template

**Update:** `index.html`
```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>QuietSpace</title>
  <link rel="stylesheet" href="/src/styles/theme.css" />
  <link rel="stylesheet" href="/src/styles/App.css" />
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

---

## Phase 8: Error Handling, Security & Global Services

**Goal:** Replace `react-error-boundary`, establish CSP compliance, and set up global error handling.

### 8.1 -- Error Service

**Create:** `src/services/errorService.js`
```js
export function initErrorHandling() {
  window.onerror = (msg, src, line, col, error) => {
    showErrorFallback(error);
    logError({ msg, src, line, col, error });
  };

  window.addEventListener('unhandledrejection', (event) => {
    showErrorFallback(event.reason);
    logError({ type: 'unhandledrejection', reason: event.reason });
  });
}

function showErrorFallback(error) {
  const app = document.getElementById('app');
  const message = error?.message || 'Unknown error';
  app.innerHTML = `
    <div class="error-boundary" role="alert">
      <h2>Something went wrong</h2>
      <pre>${escapeHtml(message)}</pre>
      <button class="error-boundary__retry">Try again</button>
    </div>
  `;
  // Use addEventListener, NOT inline onclick (CSP compliance)
  app.querySelector('.error-boundary__retry')
    ?.addEventListener('click', () => location.reload());
}

function logError(errorInfo) {
  // Send to error tracking service in production
  console.error('[Error]', errorInfo);
}
```

### 8.2 -- Content Security Policy (CSP)

Add CSP headers via nginx.conf or server configuration:

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  font-src 'self';
  connect-src 'self' ws: wss:;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
```

**CSP rules enforced in code:**
1. **No inline event handlers** -- never use `onclick="..."`, `onsubmit="..."`, etc. Always use `addEventListener`.
2. **No `eval()`** -- never use `eval()`, `new Function(string)`, `setTimeout(string)`, or `setInterval(string)`.
3. **No `javascript:` URLs** -- never use `href="javascript:..."`.
4. **No `innerHTML` with user content** without `escapeHtml()`.

### 8.3 -- Delete React Error Boundary Files

| File | Action |
|---|---|
| `src/services/hook/shared/ErrorBoundary.tsx` | Delete |
| `src/services/hook/shared/withErrorBoundary.tsx` | Delete |

### 8.4 -- Delete React-Specific Files

| File | Action |
|---|---|
| `src/services/hook/shared/withForwardedRef.tsx` | Delete |
| `src/__mocks__/*.ts` | Delete or update mocks |
| `jest.config.cjs` | Update or replace with Vitest config |
| `jest.setup.cjs` | Delete or replace |
| `tsconfig.*.json` | Delete all |

---

## Phase 9: Testing

**Goal:** Update test infrastructure to work with vanilla JS modules.

### 9.1 -- Test Runner

**Keep:** Vitest (already in devDependencies)
**Update:** `vitest.config.js` -- remove React-specific config, add JS DOM environment.

### 9.2 -- Test Files (~19 files)

| Test File | Action |
|---|---|
| `test/utils/*.test.ts` (12 files) | Update imports, remove TS types, keep test logic |
| `test/api/client.test.ts` | Update imports |
| `test/api/queries/userQueries.test.tsx` | Rewrite -- no React rendering, test cache functions directly |
| `test/api/requests/authRequests.test.ts` | Update imports |
| `test/api/schemas/schemaValidation.test.ts` | Update imports |
| `test/service/hook/useStompClient.test.ts` | Rewrite as `stompClientService.test.js` |
| `test/service/hook/useSocket.test.ts` | Rewrite as `socketService.test.js` |
| `test/probe.test.ts` | Keep as-is |

### 9.3 -- New Test Files to Create

| Test | Purpose |
|---|---|
| `test/core/createStore.test.js` | Reactive store unit tests |
| `test/core/EventBus.test.js` | Event bus tests |
| `test/core/escapeHtml.test.js` | XSS prevention tests |
| `test/store/cache.test.js` | Cache layer tests (TTL, eviction, size limits) |
| `test/router/router.test.js` | Router matching/navigation tests |
| `test/services/errorService.test.js` | Error handling tests |

---

## Phase 10: Final Cleanup

### 10.1 -- Files to Delete

| Directory/File | Reason |
|---|---|
| `src/**/*.tsx` (all 170 files) | Replaced by `.js` component functions |
| `src/services/hook/` (~55 files) | Replaced by `src/services/*Service.js` |
| `src/services/store/zustand.ts` | Replaced by `src/store/*.js` |
| `src/services/data/use*.ts` (6 files) | Replaced by `src/services/data/*Service.js` |
| `src/api/queries/*.tsx` (5 files) | Replaced by `src/store/cache/*.js` |
| `src/types/*.ts` (12+ files) | Replaced by JSDoc in `.js` files |
| `src/declarations.d.ts` | Not needed |
| `src/theme.ts` | Replaced by `src/styles/theme.css` |
| `src/styles/**/*.ts` (~60 files) | Replaced by `src/styles/**/*.css` |
| `src/__mocks__/` | Update for Vitest |
| `jest.config.cjs`, `jest.setup.cjs` | Replaced by Vitest |
| `tsconfig*.json` (3 files) | No TypeScript |

### 10.2 -- Package.json Final Cleanup

**Remove:** All React, Mantine, React Router, React Query, Zustand, react-jss, react-icons, react-error-boundary, TypeScript dependencies.

**Add (if needed):**
- No additional runtime dependencies -- use native browser APIs

**Keep:**
- `axios` -- HTTP client
- `zod`, `zod-validation-error` -- validation
- `date-fns`, `dayjs` -- dates
- `sockjs-client`, `stompjs` -- WebSocket
- `vitest` -- testing
- `eslint` -- linting
- `postcss` -- CSS processing

### 10.3 -- File Count Summary

| Category | Before | After | Delta |
|---|---|---|---|
| Component files (.tsx → .js) | 170 | ~170 (vanilla JS) | 0 (converted, not removed) |
| Hook files (.ts/.tsx → .js) | ~55 | 0 (→ services) | -55 |
| Service files (new) | 0 | ~40 | +40 |
| Store files (new) | 0 | ~8 | +8 |
| Cache files (new) | 0 | ~5 | +5 |
| Core files (new) | 0 | ~5 | +5 |
| Router files (new) | 0 | ~3 | +3 |
| Style files (.ts → .css) | ~60 | ~60 (.css) | 0 (converted) |
| Type files (.ts → JSDoc) | ~12 | 0 (→ JSDoc) | -12 |
| API files (keep) | ~21 | ~21 | 0 |
| Utils (keep) | ~17 | ~17 | 0 |
| Config files | ~8 | ~4 | -4 |
| Test files | ~19 | ~25+ | ~+6 |
| **Net src/ files** | **~356** | **~330** | **~-26** |

---

## Conversion Order Summary

| Phase | Focus | Files | Risk | Dependencies |
|---|---|---|---|---|
| **1** | Core utils, Utils, Constants, Schemas, API | ~46 | Low | None |
| **2** | Types, Theme CSS, Styles | ~84 | Low | Phase 1 |
| **3** | Stores, Cache | ~16 | Medium | Phase 1-2 |
| **4** | Hooks → Services | ~55 | Medium | Phase 1-3 |
| **5** | Components | ~170 | High | Phase 1-4 |
| **6** | Routing | ~3 | Medium | Phase 3-5 |
| **7** | Entry Points | ~2 | Medium | Phase 1-6 |
| **8** | Error Handling, Security, Cleanup | ~5 | Low | Phase 1-7 |
| **9** | Testing | ~25+ | Medium | Phase 1-8 |
| **10** | Final Cleanup | ~30 deletions | Low | All phases |

---

## Verification Checklist

After each phase, verify:
- [ ] No React imports remain in converted files (`grep -r "from 'react'" src/`)
- [ ] No Mantine imports remain (`grep -r "@mantine" src/`)
- [ ] No TypeScript syntax remains in `.js` files
- [ ] No inline event handlers (`grep -r 'onclick\|onsubmit\|onchange' --include="*.js" --include="*.html" src/`)
- [ ] No `eval()` usage (`grep -r 'eval(' --include="*.js" src/`)
- [ ] All `innerHTML` with dynamic content uses `escapeHtml()`
- [ ] All event listeners use named function references
- [ ] All components have `destroy()` cleanup methods
- [ ] All tests pass (`npm test`)
- [ ] Build succeeds (`npm run build`)
- [ ] Lint passes (`npm run lint`)
- [ ] App loads in browser and core flows work (auth, feed, chat, profile)
- [ ] WebSocket connections work (chat, notifications)
- [ ] Dark/light theme toggles correctly
- [ ] Infinite scroll works on feed
- [ ] Route navigation works (back/forward, direct URL access)
- [ ] No console memory leak warnings in Chrome DevTools

---

## Best Practice References

| Company/Project | Pattern Adopted |
|---|---|
| **Shopify** (Polaris) | Web Components + CSS Custom Properties for theming |
| **GitHub** (Primer) | BEM CSS methodology, CSS custom properties, vanilla JS utilities |
| **Netflix** | Cellular UI architecture -- small independent modules, event-driven |
| **YouTube** | History API SPA routing, lazy-loaded route modules |
| **Stripe** | Event-driven architecture, clean module boundaries |
| **Tailwind CSS** | Utility-first approach, CSS custom properties |
| **SvelteKit** | File-based routing conventions (adapted for vanilla JS) |
| **Express.js** | Middleware pattern for route handlers |
| **Redux** | Single source of truth, pure functions for state updates |
| **SWR** | Stale-while-revalidate caching strategy |
| **Addy Osmani** | Scalable JS design patterns, mediator/module/facade patterns |
| **MDN** | CustomEvent API, AbortController cleanup, CSP compliance |

---

## Risk Mitigation

| Risk | Mitigation |
|---|---|
| XSS from `innerHTML` | `escapeHtml()` utility applied to ALL user content; CSP header blocks inline scripts |
| Memory leaks from event listeners | Every component has `destroy()` that removes listeners; AbortController for fetch/timers |
| Inline event handler CSP violations | Never use `onclick="..."` -- always `addEventListener` with named functions |
| `eval()` CSP violations | Never use `eval()`, `new Function(string)`, or `setTimeout(string)` |
| WebSocket reconnection on route change | Sockets initialized once at app boot, not per-component |
| Build size increase | Vite tree-shaking works with ES Modules; code-split at route level |
| Accessibility regression | Use semantic HTML (`<nav>`, `<main>`, `<article>`, `<button>`); ARIA attributes |
| Browser compatibility | Target modern browsers (ES2020+); use `@vitejs/plugin-legacy` if needed |
| Deep state update bugs | `createStore` supports `{ deep: true }` option for nested merges |
| Cache memory bloat | Cache has `maxSize` limit with LRU eviction and TTL expiration |
| Stale async requests | `AbortController` + `{ signal }` parameter on all fetch functions |
| Component coupling | CustomEvent bus for cross-component communication; no direct DOM access between components |

---

## Appendix: Key File Mappings

### React Entry → Vanilla Entry
| React File | Vanilla Replacement |
|---|---|
| `src/main.tsx` | `src/main.js` |
| `src/App.tsx` | `src/app.js` (bootstrap logic) |
| `src/RouteSwitch.tsx` | `src/router/Router.js` |
| `src/RoutesConfig.tsx` | `src/router/routes.js` |
| `src/LoadingFallback.tsx` | `src/components/shared/Loader.js` |
| `src/theme.ts` | `src/styles/theme.css` |

### Core Files (New)
| File | Purpose |
|---|---|
| `src/core/escapeHtml.js` | XSS prevention utility |
| `src/core/EventBus.js` | CustomEvent pub/sub |
| `src/core/createStore.js` | Reactive store factory |
| `src/core/mergeDeep.js` | Deep object merge |
| `src/core/AbortManager.js` | AbortController lifecycle tracking |

### Store Mappings
| Zustand Store | Vanilla Store |
|---|---|
| `useAuthStore` | `src/store/authStore.js` |
| `useChatStore` | `src/store/chatStore.js` |
| `useNotificationStore` | `src/store/notificationStore.js` |
| `useThemeStore` | `src/store/themeStore.js` |
| `useStompStore` | `src/store/stompStore.js` |
| `viewStore` | `src/store/viewStore.js` |

### Data Layer Mappings
| React Query Pattern | Vanilla Pattern |
|---|---|
| `useQuery({ queryKey, queryFn })` | `cache.get(key) ?? fetchData(key)` |
| `useMutation({ mutationFn, onSuccess })` | `async function mutate() { ... }` |
| `useInfiniteQuery` | `fetchPage(pageParam) → append to store` |
| `queryClient.invalidateQueries` | `cache.invalidate(key)` or `cache.invalidatePrefix(prefix)` |
| `queryClient.getQueryData` | `cache.get(key)` |

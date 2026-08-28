# React to Vanilla JavaScript Conversion Plan

## Overview

This document outlines the strategy for converting the QuietSpace frontend from a React 19 + TypeScript + Mantine UI stack to a vanilla JavaScript application. The conversion follows a **bottom-up dependency order** to prevent cascading errors, and adopts architectural patterns proven at scale by companies like Netflix, Shopify, GitHub, and YouTube.

## Design Principles

1. **No framework dependencies** -- pure DOM APIs, ES Modules, and native browser features
2. **Component-based architecture** without JSX -- template functions returning DOM nodes
3. **Event-driven state management** -- custom pub/sub store replacing Zustand + React Query
4. **History API routing** -- custom client-side router replacing react-router-dom
5. **CSS Custom Properties** -- theme system via CSS variables replacing react-jss/Mantine styles
6. **Progressive enhancement** -- works without JavaScript for core navigation, enhanced with JS

---

## Architecture Decisions

### Component Model
Replace JSX with **template functions** that return DOM elements. Each component is a pure function receiving props and returning `HTMLElement` or `DocumentFragment`.

```js
// Pattern: Component returns DOM node
function UserCard({ user, onClick }) {
  const el = document.createElement('div');
  el.className = 'user-card';
  el.innerHTML = `
    <img class="user-card__avatar" src="${user.photo}" alt="${user.name}" />
    <h3 class="user-card__name">${user.name}</h3>
  `;
  el.addEventListener('click', () => onClick(user.id));
  return el;
}
```

**Reference:** Shopify Polaris (Web Components), GitHub's Primer (vanilla JS patterns), Netflix's cellular UI architecture.

### State Management
Replace Zustand (6 stores) + React Query (5 cache hooks) with a **custom reactive store** using the Observer pattern. Stores expose `getState()`, `setState()`, and `subscribe()`.

```js
// Pattern: Reactive store
function createStore(initialState) {
  let state = initialState;
  const listeners = new Set();
  return {
    getState: () => state,
    setState: (partial) => {
      state = { ...state, ...(typeof partial === 'function' ? partial(state) : partial) };
      listeners.forEach(fn => fn(state));
    },
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };
}
```

**Reference:** Zustand's source (it's already this pattern), Redux's `createStore`, Vue's reactivity system.

### Routing
Replace react-router-dom with a ** History API-based router** using `pushState`/`popstate`. Route handlers return DOM nodes. Supports nested routes via outlet pattern.

```js
// Pattern: File-based route config
const routes = [
  { path: '/', handler: () => import('./pages/feed.js') },
  { path: '/feed/:postId', handler: ({ params }) => import('./pages/post.js')(params) },
  { path: '/chat', handler: () => import('./pages/chat.js') },
  { path: '/chat/:chatId', handler: ({ params }) => import('./pages/chat-panel.js')(params) },
];
```

**Reference:** Express.js routing, SvelteKit's file-based routing, YouTube's SPA navigation.

### Styling
Replace react-jss (60 style files) + Mantine CSS-in-JS with **CSS Custom Properties** for theming and **BEM methodology** for class naming. Single CSS bundle per feature module.

**Reference:** GitHub's Primer CSS, Bootstrap's approach, Tailwind's utility-first (but with custom properties for theming).

### Error Handling
Replace `react-error-boundary` with `try/catch` around component rendering + `window.onerror` + `unhandledrejection` event listeners. Components that fail render a fallback DOM node.

**Reference:** Chrome's error reporting, Sentry's browser JS SDK patterns.

### Build Tool
Keep **Vite** but swap `@vitejs/plugin-react` for vanilla JS configuration. Keep PostCSS for CSS processing. Remove Mantine PostCSS preset.

---

## Phase 1: Foundation Layer (No React Dependencies)

**Goal:** Convert framework-agnostic utilities and configuration first. These files have zero React imports.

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

**Goal:** Replace Zustand (6 stores) + React Query cache (5 hooks) with a custom reactive store.

### 3.1 -- Store Infrastructure

**Create:** `src/store/createStore.js` -- the core reactive store.

**Create:** `src/store/selectors.js` -- derived state selectors (replaces `useMemo` patterns).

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
import { createStore } from './createStore.js';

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

**Create:** `src/store/cache.js` -- simple in-memory cache with TTL and invalidation.

```js
// Replaces useQuery/useInfiniteQuery/useMutation from @tanstack/react-query
export function createQueryCache() {
  const cache = new Map();
  const listeners = new Map();

  return {
    get: (key) => cache.get(key),
    set: (key, data, ttl) => { /* ... */ },
    invalidate: (key) => { cache.delete(key); notify(key); },
    subscribe: (key, fn) => { /* ... */ },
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

Convert React Query `useQuery`/`useMutation` hooks to plain async service functions.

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

**Pattern:**
```js
// src/services/data/userService.js
import { fetchUser, fetchUserById } from '@/api/requests/userRequests.js';
import { userCache } from '@/store/cache/userCache.js';

export async function getCurrentUser() {
  const cached = userCache.get('current');
  if (cached) return cached;

  const user = await fetchUser();
  userCache.set('current', user, Infinity);
  return user;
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

**Delete:** `src/services/hook/` directory (~55 files)

---

## Phase 5: Component Conversion

**Goal:** Convert ~170 React components (`.tsx`) to vanilla JS template functions.

### 5.1 -- Component Conversion Pattern

```jsx
// Before (React JSX)
const UserCard = ({ user, onClick }) => (
  <div className="user-card" onClick={() => onClick(user.id)}>
    <img src={user.photo} alt={user.name} />
    <h3>{user.name}</h3>
  </div>
);

// After (vanilla JS)
export function UserCard({ user, onClick }) {
  const el = document.createElement('div');
  el.className = 'user-card';
  el.innerHTML = `
    <img class="user-card__avatar" src="${escapeHtml(user.photo)}" alt="${escapeHtml(user.name)}" />
    <h3 class="user-card__name">${escapeHtml(user.name)}</h3>
  `;
  el.addEventListener('click', () => onClick(user.id));
  return el;
}
```

**Key patterns:**
- Template literals with `innerHTML` for HTML structure
- `escapeHtml()` for all user-provided content (XSS prevention)
- Event listeners attached directly to DOM nodes
- `data-*` attributes for state binding where needed
- Component returns `HTMLElement`, never raw strings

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
| `<Modal>` | Custom modal with `<dialog>` element |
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
| `<Tooltip>` | CSS tooltip |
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

**Create:** `src/router/Router.js`

```js
export class Router {
  constructor(routes, { outlet }) {
    this.routes = routes;
    this.outlet = outlet;
    this.currentRoute = null;
    window.addEventListener('popstate', () => this.resolve());
  }

  navigate(path) {
    history.pushState(null, '', path);
    this.resolve();
  }

  resolve() {
    const route = matchRoute(this.routes, window.location.pathname);
    if (route) {
      this.currentRoute = route;
      route.handler(route.params, this.outlet);
    }
  }
}
```

**Create:** `src/router/matchRoute.js` -- route matching with params extraction.

**Create:** `src/router/navigate.js` -- programmatic navigation (replaces `useNavigate`).

**Create:** `src/router/useParams.js` → `src/router/getParams.js` -- URL param extraction (replaces `useParams`).

### 6.2 -- Route Definitions

**Create:** `src/router/routes.js` -- centralized route config replacing `RoutesConfig.tsx`.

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

async function bootstrap() {
  const isAuthenticated = await initAuth();

  if (isAuthenticated) {
    initSockets();
    const router = new Router(routes, {
      outlet: document.getElementById('app'),
    });
    router.resolve();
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

## Phase 8: Error Handling & Global Services

**Goal:** Replace `react-error-boundary` and global React lifecycle patterns.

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
  app.innerHTML = `
    <div class="error-boundary" role="alert">
      <h2>Something went wrong</h2>
      <pre>${escapeHtml(error.message)}</pre>
      <button onclick="location.reload()">Try again</button>
    </div>
  `;
}
```

### 8.2 -- Delete React Error Boundary Files

| File | Action |
|---|---|
| `src/services/hook/shared/ErrorBoundary.tsx` | Delete |
| `src/services/hook/shared/withErrorBoundary.tsx` | Delete |

### 8.3 -- Delete React-Specific Files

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
| `test/store/createStore.test.js` | Reactive store unit tests |
| `test/store/cache.test.js` | Cache layer tests |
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

### 10.3 -- File Count Summary

| Category | Before | After | Delta |
|---|---|---|---|
| Component files (.tsx → .js) | 170 | ~170 (vanilla JS) | 0 (converted, not removed) |
| Hook files (.ts/.tsx → .js) | ~55 | 0 (→ services) | -55 |
| Service files (new) | 0 | ~40 | +40 |
| Store files (new) | 0 | ~8 | +8 |
| Cache files (new) | 0 | ~5 | +5 |
| Router files (new) | 0 | ~3 | +3 |
| Style files (.ts → .css) | ~60 | ~60 (.css) | 0 (converted) |
| Type files (.ts → JSDoc) | ~12 | 0 (→ JSDoc) | -12 |
| API files (keep) | ~21 | ~21 | 0 |
| Utils (keep) | ~17 | ~17 | 0 |
| Config files | ~8 | ~4 | -4 |
| Test files | ~19 | ~19+ | ~+4 |
| **Net src/ files** | **~356** | **~320** | **~-36** |

---

## Conversion Order Summary

| Phase | Focus | Files | Risk | Dependencies |
|---|---|---|---|---|
| **1** | Utils, Constants, Schemas, API | ~41 | Low | None |
| **2** | Types, Theme CSS, Styles | ~84 | Low | Phase 1 |
| **3** | Stores, Cache | ~16 | Medium | Phase 1-2 |
| **4** | Hooks → Services | ~55 | Medium | Phase 1-3 |
| **5** | Components | ~170 | High | Phase 1-4 |
| **6** | Routing | ~3 | Medium | Phase 3-5 |
| **7** | Entry Points | ~2 | Medium | Phase 1-6 |
| **8** | Error Handling, Cleanup | ~5 | Low | Phase 1-7 |
| **9** | Testing | ~19+ | Medium | Phase 1-8 |
| **10** | Final Cleanup | ~30 deletions | Low | All phases |

---

## Verification Checklist

After each phase, verify:
- [ ] No React imports remain in converted files (`grep -r "from 'react'" src/`)
- [ ] No Mantine imports remain (`grep -r "@mantine" src/`)
- [ ] No TypeScript syntax remains in `.js` files (`grep -r ": " --include="*.js" src/`)
- [ ] All tests pass (`npm test`)
- [ ] Build succeeds (`npm run build`)
- [ ] Lint passes (`npm run lint`)
- [ ] App loads in browser and core flows work (auth, feed, chat, profile)
- [ ] WebSocket connections work (chat, notifications)
- [ ] Dark/light theme toggles correctly
- [ ] Infinite scroll works on feed
- [ ] Route navigation works (back/forward, direct URL access)

---

## Best Practice References

| Company/Project | Pattern Adopted |
|---|---|
| **Shopify** (Polaris) | Web Components + CSS Custom Properties for theming |
| **GitHub** (Primer) | BEM CSS methodology, CSS custom properties, vanilla JS utilities |
| **Netflix** | Cellular UI architecture -- small independent modules |
| **YouTube** | History API SPA routing, lazy-loaded route modules |
| **Stripe** | Event-driven architecture, clean module boundaries |
| **Tailwind CSS** | Utility-first approach, CSS custom properties |
| **SvelteKit** | File-based routing conventions (adapted for vanilla JS) |
| **Express.js** | Middleware pattern for route handlers |
| **Redux** | Single source of truth, pure functions for state updates |
| **SWR** | Stale-while-revalidate caching strategy |

---

## Risk Mitigation

| Risk | Mitigation |
|---|---|
| XSS from `innerHTML` | All user content goes through `escapeHtml()` utility |
| Memory leaks from event listeners | All components return cleanup functions; router handles route transitions |
| WebSocket reconnection on route change | Sockets initialized once at app boot, not per-component |
| Build size increase | Vite tree-shaking works with ES Modules; code-split at route level |
| Accessibility regression | Use semantic HTML (`<nav>`, `<main>`, `<article>`, `<button>`); ARIA attributes |
| Browser compatibility | Target modern browsers (ES2020+); use `@vitejs/plugin-legacy` if needed |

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
| `useQuery({ queryKey, queryFn })` | `queryCache.get(key) \|\| fetchData(key)` |
| `useMutation({ mutationFn, onSuccess })` | `async function mutate() { ... }` |
| `useInfiniteQuery` | `fetchPage(pageParam) → append to store` |
| `queryClient.invalidateQueries` | `queryCache.invalidate(key)` |
| `queryClient.getQueryData` | `queryCache.get(key)` |

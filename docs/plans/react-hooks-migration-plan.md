# React Hooks to Framework-Agnostic Migration Plan

## Goal

Remove all `react` and `react-router-dom` imports from `src/services/hook/` to achieve full framework-agnostic compliance in the Domain & State Layer.

**Current state:** 16 files import from `react` or `react-router-dom`.
**Target state:** Zero React dependencies in `src/services/hook/`.

---

## Strategy

The hooks fall into two categories:

### Category A: Dead Code (10 hooks) — DELETE

These hooks have **zero importers** anywhere in the codebase. Their functionality has already been reimplemented inline by BaseView components during the Light View Classes migration.

| # | Hook | Reason Dead |
|---|------|-------------|
| 1 | `useFileUploader` | No importers |
| 2 | `useTheme` | NavMenu uses `useThemeStore` directly |
| 3 | `useMultiSelect` | No importers |
| 4 | `useHoverState` | MessageBox reimplements inline |
| 5 | `useFormInput` | Form hooks manage state inline |
| 6 | `useNavMenu` | NavMenu renders directly |
| 7 | `useUserProfile` / `useCurrentProfile` | Profile containers reimplement `loadData()` inline |
| 8 | `useUserConnection` | ChatQuery/UserConnections handle inline |
| 9 | `useWasSeen` | InfinateScrollContainer reimplements IntersectionObserver inline |
| 10 | `useTimer` | CountdownTimer reimplements `setInterval` inline |

### Category B: Active Code (6 hooks) — MIGRATE

These hooks are actively imported by components. Replace React primitives with framework-agnostic equivalents using `createStore` and `createSignal` from `src/core/`.

| # | Hook | React APIs Used | Migration Target |
|---|------|-----------------|------------------|
| 1 | `useDebounce` | `useCallback`, `useRef` | Plain JS closure |
| 2 | `useUserSearch` | `useState`, `useEffect` | `createSignal` + `setTimeout` |
| 3 | `usePostSearch` | `useState`, `useEffect` | `createSignal` + `setTimeout` |
| 4 | `useSearch` | `useState`, `useCallback`, `useEffect`, `useRef` | `createSignal` + `createStore` |
| 5 | `useProfileSettings` | `useState` | `createStore` |
| 6 | `useNavigation` | `useNavigate` (react-router-dom) | `window.history.pushState` + EventBus |

---

## Phase 1: Delete Dead Code (10 hooks)

**Risk:** Zero — no importers exist.

### Step 1.1: Delete dead hook files

Delete these 10 files:

```
src/services/hook/shared/useFileUploader.js
src/services/hook/shared/useTheme.js
src/services/hook/shared/useMultiSelect.js
src/services/hook/shared/useHoverState.js
src/services/hook/shared/useFormInput.js
src/services/hook/navbar/useNavMenu.js
src/services/hook/profile/useUserProfile.js
src/services/hook/profile/useUserConnection.js
src/services/hook/common/useWasSeen.js
src/services/hook/common/useTimer.js
```

### Step 1.2: Verify build + tests

```bash
npm run build
npm test
```

### Step 1.3: Commit

```
refactor(hooks): delete 10 dead React hook files
```

---

## Phase 2: Migrate useDebounce

**File:** `src/services/hook/search/useDebounce.js`
**Current:** Uses `useCallback` + `useRef` for a debounced function with cleanup.
**Used by:** `useUserSearch.js`, `usePostSearch.js`

### Step 2.1: Rewrite as plain JS

Replace React hooks with a closure-based debounce:

```js
/**
 * Creates a debounced function that delays invoking func until after wait ms.
 * @param {Function} func - The function to debounce
 * @param {number} wait - Delay in milliseconds
 * @returns {{ invoke: Function, cancel: Function }}
 */
export function createDebounce(func, wait) {
  let timeoutId = null;

  return {
    invoke(...args) {
      if (timeoutId !== null) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
        timeoutId = null;
      }, wait);
    },
    cancel() {
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    }
  };
}

export default createDebounce;
```

**Key differences:**
- Returns `{ invoke, cancel }` instead of a bare function — explicit API
- `cancel()` enables cleanup via `this.disposers` in BaseView components
- No React dependency

### Step 2.2: Update consumers (`useUserSearch`, `usePostSearch`)

These will be migrated in Phase 3 since they compose `useDebounce`.

### Step 2.3: Build + test + commit

```
refactor(hooks): migrate useDebounce to plain JS debounce utility
```

---

## Phase 3: Migrate useUserSearch and usePostSearch

**Files:**
- `src/services/hook/search/useUserSearch.js`
- `src/services/hook/search/usePostSearch.js`

**Current:** Both use `useState` + `useEffect` to manage query state and trigger debounced API calls.
**Used by:** `useSearch.js` (which will be migrated in Phase 4)

### Step 3.1: Rewrite useUserSearch

Replace `useState` with `createSignal` and `useEffect` with imperative subscription:

```js
import { createSignal } from '@/core/Signal.js';
import { queryUsers } from '@/services/data/useUserData.js';
import { createDebounce } from './useDebounce.js';

export function createUserSearch() {
  const userListSignal = createSignal([]);
  const prevQuerySignal = createSignal('');
  const isPendingSignal = createSignal(false);
  const isErrorSignal = createSignal(false);
  const errorSignal = createSignal(null);

  const fetchUserQuery = {
    get isPending() { return isPendingSignal.read(); },
    get isError() { return isErrorSignal.read(); },
    get error() { return errorSignal.read(); },
    mutate(value) {
      isPendingSignal.write(true);
      queryUsers(value)
        .then((result) => {
          userListSignal.write(result);
          isPendingSignal.write(false);
        })
        .catch((err) => {
          isErrorSignal.write(true);
          errorSignal.write(err);
          isPendingSignal.write(false);
        });
    }
  };

  const debouncedFetch = createDebounce((value) => {
    const prevQuery = prevQuerySignal.read();
    if (value && value !== prevQuery) {
      fetchUserQuery.mutate(value);
      prevQuerySignal.write(value);
    } else if (!value) {
      userListSignal.write([]);
    }
  }, 300);

  return {
    get userQueryList() { return userListSignal.read(); },
    get fetchUserQuery() { return fetchUserQuery; },
    update(query) {
      debouncedFetch.invoke(query);
    },
    destroy() {
      debouncedFetch.cancel();
    }
  };
}
```

**Key changes:**
- Factory function returns a long-lived object (not a React hook)
- `createSignal` replaces `useState` for reactive state
- `createDebounce` replaces `useDebounce`
- `update(query)` replaces the `useEffect` watcher — consumers call this explicitly
- `destroy()` for cleanup via `this.disposers`

### Step 3.2: Rewrite usePostSearch (same pattern)

Identical structure to `useUserSearch` but calls `queryPosts` from `usePostData.js`.

### Step 3.3: Build + test + commit

```
refactor(hooks): migrate useUserSearch and usePostSearch to framework-agnostic factories
```

---

## Phase 4: Migrate useSearch

**File:** `src/services/hook/search/useSearch.js`
**Current:** Uses `useState`, `useCallback`, `useEffect`, `useRef`. Orchestrates `useUserSearch` and `usePostSearch`.
**Used by:** `SearchContainerView`, `BatchSendFormView`

### Step 4.1: Rewrite as factory function

```js
import { createSignal } from '@/core/Signal.js';
import { createUserSearch } from './useUserSearch.js';
import { createPostSearch } from './usePostSearch.js';

export function createSearch() {
  const focusedSignal = createSignal(false);
  const userQuerySignal = createSignal('');
  const postQuerySignal = createSignal('');

  const userSearch = createUserSearch();
  const postSearch = createPostSearch();

  return {
    get focused() { return focusedSignal.read(); },
    get userQueryList() { return userSearch.userQueryList; },
    get postQueryList() { return postSearch.postQueryList; },
    get fetchUserQuery() { return userSearch.fetchUserQuery; },
    get fetchPostQuery() { return postSearch.fetchPostQuery; },

    handleInputChange(event) {
      event.preventDefault();
      event.stopPropagation();
      const value = event.target.value.trim();
      userQuerySignal.write(value);
      focusedSignal.write(!!value);
      userSearch.update(value);
    },

    handleKeyDown(event) {
      if (event.key === 'Escape') {
        focusedSignal.write(false);
      }
      const input = event.target;
      if (!input || !input.value.length) return;
      if (event.key === 'Enter') {
        const value = input.value.trim();
        postQuerySignal.write(value);
        postSearch.update(value);
      }
    },

    handleInputFocus(event) {
      event.preventDefault();
      event.stopPropagation();
      if (event.target.value.length) focusedSignal.write(true);
    },

    handleInputBlur(event) {
      // no-op (matches original behavior)
    },

    destroy() {
      userSearch.destroy();
      postSearch.destroy();
    }
  };
}

export default createSearch;
```

**Key changes:**
- Factory function returns a long-lived search controller object
- `queryInputRef` removed — event handlers receive the event directly
- `setUserQuery` removed — internal signal management
- `update(query)` replaces `useEffect` watchers
- `destroy()` for cleanup

### Step 4.2: Update consumers

**SearchContainerView** (`src/components/search/SearchContainer.js`):
```js
// Before (React hook):
this._searchMethods = useSearch();

// After (factory):
this._searchMethods = createSearch();
// In destroy(): this._searchMethods.destroy();
```

**BatchSendFormView** (`src/components/chat/form/BatchSendForm.js`):
```js
// Before:
const searchData = useSearch();

// After:
const searchData = createSearch();
```

### Step 4.3: Build + test + commit

```
refactor(hooks): migrate useSearch to framework-agnostic search controller
```

---

## Phase 5: Migrate useProfileSettings

**File:** `src/services/hook/profile/useProfileSettings.js`
**Current:** Uses `useState` to manage profile settings form state.
**Used by:** `SettingContainerView`

### Step 5.1: Rewrite as factory function

```js
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { saveProfileSettings } from '@/services/data/useUserData.js';
import { createStore } from '@/core/createStore.js';

export function createProfileSettings() {
  const user = getSignedUserElseThrow();
  const saveMutation = saveProfileSettings(user.id);

  const store = createStore({
    settings: { ...user.settings },
    isPending: false,
  });

  return {
    get user() { return user; },
    get settings() { return store.getState().settings; },
    get isPending() { return store.getState().isPending; },

    handleChange(event) {
      const { name, value } = event.target;
      const current = store.getState().settings;
      store.setState({ settings: { ...current, [name]: value } });
    },

    handleSwitchChange(event) {
      const { name, checked } = event.currentTarget;
      const current = store.getState().settings;
      store.setState({ settings: { ...current, [name]: checked } });
    },

    handleSubmit() {
      store.setState({ isPending: true });
      saveMutation.mutate(store.getState().settings, {
        onSettled: () => store.setState({ isPending: false }),
      });
    },

    subscribe(fn) {
      return store.subscribe(fn);
    },

    destroy() {
      store.destroy();
    }
  };
}

export default createProfileSettings;
```

### Step 5.2: Update SettingContainerView

```js
// Before:
this._data = useProfileSettings();

// After:
this._data = createProfileSettings();
// In destroy(): this._data.destroy();
```

### Step 5.3: Build + test + commit

```
refactor(hooks): migrate useProfileSettings to framework-agnostic factory
```

---

## Phase 6: Migrate useNavigation

**File:** `src/services/hook/shared/useNavigation.js`
**Current:** Wraps React Router's `useNavigate`.
**Used by:** `usePost.js`, `useRepost.js`

### Step 6.1: Rewrite as plain JS

```js
import { emit, EVENT } from '@/core/EventBus.js';

/**
 * Navigate to a path using the History API + EventBus.
 * @param {string} path - The target URL path
 */
export function navigatePath(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  emit(EVENT.ROUTE_NAVIGATE, path);
}

export default navigatePath;
```

**Key changes:**
- No longer a hook — just a plain function
- Uses `window.history.pushState` + `PopStateEvent` (matches Router.js pattern)
- Emits `ROUTE_NAVIGATE` via EventBus for cross-cutting concerns
- Consumers call `navigatePath(path)` directly instead of destructuring `{ navigatePath }`

### Step 6.2: Update consumers

**usePost.js:**
```js
// Before:
import useNavigation from "../shared/useNavigation";
const { navigatePath } = useNavigation();

// After:
import { navigatePath } from "../shared/useNavigation.js";
// Use navigatePath(path) directly
```

**useRepost.js:**
```js
// Before:
import useNavigation from "../shared/useNavigation";
const { navigatePath } = useNavigation();

// After:
import { navigatePath } from "../shared/useNavigation.js";
// Use navigatePath(path) directly
```

### Step 6.3: Build + test + commit

```
refactor(hooks): migrate useNavigation to plain JS History API navigation
```

---

## Phase 7: Final Cleanup

### Step 7.1: Remove React from remaining hook files

After Phases 1-6, verify no `react` or `react-router-dom` imports remain:

```bash
rg "from ['\"]react['\"]|from ['\"]react-router-dom['\"]" src/services/hook/
```

Expected result: zero matches.

### Step 7.2: Remove `use` prefix convention

Rename remaining files to drop the `use` prefix (optional, improves clarity):

| Old Name | New Name |
|----------|----------|
| `useDebounce.js` | `debounce.js` (or keep — it's now `createDebounce`) |
| `useUserSearch.js` | `userSearch.js` (exports `createUserSearch`) |
| `usePostSearch.js` | `postSearch.js` (exports `createPostSearch`) |
| `useSearch.js` | `search.js` (exports `createSearch`) |
| `useProfileSettings.js` | `profileSettings.js` (exports `createProfileSettings`) |
| `useNavigation.js` | `navigation.js` (exports `navigatePath`) |

### Step 7.3: Build + full test suite

```bash
npm run build
NODE_OPTIONS=--experimental-vm-modules npx jest
```

### Step 7.4: Commit

```
refactor(hooks): complete React removal from services/hook layer
```

---

## Migration Summary

| Phase | Files | Action | Risk |
|-------|-------|--------|------|
| Phase 1 | 10 dead hooks | Delete | Zero |
| Phase 2 | `useDebounce.js` | Rewrite → `createDebounce` | Low |
| Phase 3 | `useUserSearch.js`, `usePostSearch.js` | Rewrite → `createUserSearch`, `createPostSearch` | Medium |
| Phase 4 | `useSearch.js` + 2 consumers | Rewrite → `createSearch` + update components | Medium |
| Phase 5 | `useProfileSettings.js` + 1 consumer | Rewrite → `createProfileSettings` + update component | Low |
| Phase 6 | `useNavigation.js` + 2 consumers | Rewrite → `navigatePath` + update hooks | Low |
| Phase 7 | Cleanup | Verify, rename, commit | Zero |
| **Total** | **16 files** | **10 delete, 6 rewrite** | |

---

## Framework-Agnostic Pattern Reference

### Replacing React APIs

| React API | Replacement | Example |
|-----------|-------------|---------|
| `useState(initial)` | `createSignal(initial)` | `const x = createSignal(0); x.read(); x.write(1);` |
| `useState` (grouped) | `createStore({...})` | `const s = createStore({a: 0, b: 0}); s.getState(); s.setState({a: 1});` |
| `useEffect(() => {}, [deps])` | Explicit `update()` method | Consumer calls `obj.update(value)` when deps change |
| `useCallback(fn, deps)` | Plain function | No memoization needed outside React render cycle |
| `useRef(null)` | Plain variable | `let el = null;` in closure scope |
| `useMemo(() => compute(deps), [deps])` | Lazy getter or `createComputed` | `get value() { if (dirty) cached = compute(); return cached; }` |
| `useNavigate()` | `window.history.pushState` | `navigatePath(path)` via EventBus |

### BaseView Integration

When a component uses a migrated hook:

```js
import { createSearch } from '@/services/hook/search/useSearch.js';

export class SearchContainerView extends BaseView {
  constructor() {
    super();
    this._search = null;
  }

  render() {
    this.element = document.createElement('div');
    this._search = createSearch();
    // Use this._search.handleInputChange, etc.
    return this.element;
  }

  destroy() {
    this._search?.destroy();
    super.destroy();
  }
}
```

---

## Success Criteria

- [ ] Zero `import ... from 'react'` in `src/services/hook/`
- [ ] Zero `import ... from 'react-router-dom'` in `src/services/hook/`
- [ ] `npm run build` succeeds
- [ ] All tests pass (573+ tests)
- [ ] All active hooks use `createStore` or `createSignal` for state
- [ ] All active hooks export factory functions (not React hooks)
- [ ] `destroy()` methods provided for cleanup in all migrated hooks

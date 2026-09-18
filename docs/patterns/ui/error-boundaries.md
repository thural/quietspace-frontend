# Error Boundaries

## Overview

This document defines the Three-Tier Error Boundary Strategy for fault tolerance and graceful degradation. L5 orchestrators (Router, App, Pages) wrap Presenter `onInit` and data parsing in `try/catch` boundaries. On failure, the broken component pair is torn down and replaced with a fallback UI without crashing the routing layer.

---

## Three-Tier Error Boundary Strategy

### Tier 1: Factory-Level Boundary (`ViewPresenterFactory.js`)

```javascript
// src/core/ViewPresenterFactory.js

export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    const view = new ViewClass(props);
    const presenter = new PresenterClass(view, { props });

    presenter.injectServices(services);

    if (presenter.onInit) {
      try {
        presenter.onInit(props);
      } catch (error) {
        console.error(`[ErrorBoundary] Presenter onInit failed:`, error);
        presenter.destroy();
        view.destroy();
        throw error; // Re-throw for L5 boundary to handle
      }
    }

    return {
      mount(container) {
        container.appendChild(view.render());
        return view.element;
      },
      destroy() {
        presenter.destroy();
        view.destroy();
      },
    };
  };
}
```

**Contract:**
- Wraps `presenter.onInit()` in `try/catch`
- On failure: destroys both Presenter and View, then re-throws
- L5 (Router) catches the re-thrown error for Tier 3 handling

---

### Tier 2: Presenter Error Boundary (`createPresenterErrorBoundary`)

```javascript
// src/modules/error/boundary.js

export function createPresenterErrorBoundary({ onError, onFallback } = {}) {
  return function withErrorBoundary(presenter, onInitFn) {
    const originalOnInit = onInitFn || presenter.onInit;

    presenter.onInit = function wrappedOnInit(...args) {
      try {
        return originalOnInit.apply(this, args);
      } catch (error) {
        console.error(`[ErrorBoundary] Presenter onInit failed:`, error);

        onError?.(error, presenter);

        emit(EVENT.APP_ERROR, {
          presenter: presenter.constructor?.name || 'UnknownPresenter',
          error: error.message,
          stack: error.stack,
        });

        // Mount fallback UI if view is available
        if (presenter.view?.setError) {
          presenter.view.setError(error);
        } else if (onFallback) {
          onFallback(error, presenter);
        }

        return undefined;
      }
    };

    return presenter;
  };
}
```

**Contract:**
- Wraps `onInit` with error handling that doesn't re-throw
- Calls `onError` callback for custom error handling
- Emits `EVENT.APP_ERROR` for global error tracking
- Mounts inline fallback via `view.setError()` or `onFallback` callback
- Returns `undefined` to signal failure without crashing

---

### Tier 3: Router-Level Boundary (`router.js`)

```javascript
// src/modules/router/router.js

try {
  // Mount component — detect BaseView class vs factory function
  if (typeof Component === 'function' && Component.prototype?.render) {
    currentInstance = new Component();
    outlet.appendChild(currentInstance.render());
  } else {
    currentInstance = Component();
    currentInstance.mount(outlet);
  }
} catch (error) {
  console.error(`[Router] Failed to mount component:`, error);

  // Clean up failed instance
  if (currentInstance?.destroy) {
    currentInstance.destroy();
  }
  currentInstance = null;

  // Mount inline fallback UI
  outlet.textContent = '';
  const fallback = document.createElement('div');
  fallback.className = 'router-error-fallback';
  fallback.innerHTML = `
    <p>Failed to load ${route.path}</p>
    <button class="retry-btn">Retry</button>
  `;
  fallback.querySelector('.retry-btn').addEventListener('click', () => render(pathname));
  outlet.appendChild(fallback);

  // Emit error event for higher-layer error handlers
  emit(EVENT.APP_ERROR, {
    route: route.path,
    error: error.message,
    stack: error.stack,
  });
}
```

**Contract:**
- Catches errors from component mounting (Tier 1/2 failures)
- Cleans up failed instance via `destroy()`
- Mounts inline fallback UI with retry button
- Emits `EVENT.APP_ERROR` for global error tracking

---

## Fallback UI Patterns

### Inline Fallback (Router)

```javascript
// Router mounts inline fallback with retry
const fallback = document.createElement('div');
fallback.className = 'router-error-fallback';
fallback.innerHTML = `
  <p>Failed to load ${route.path}</p>
  <button class="retry-btn">Retry</button>
`;
```

### View-Level Fallback (`setError`)

```javascript
// Presenter calls view.setError() — View renders error state
if (presenter.view?.setError) {
  presenter.view.setError(error);
}
```

### Global Fallback (`ErrorService`)

```javascript
// Full-screen fallback for unrecoverable errors
export function showErrorFallback(error) {
  document.body.innerHTML = `
    <div class="app-error-fallback">
      <h1>Something went wrong</h1>
      <p>${error.message}</p>
      <button onclick="location.reload()">Refresh Page</button>
    </div>
  `;
}
```

---

## Safe Component Teardown

```javascript
// src/modules/error/boundary.js

export function destroyComponentPair(presenter, view) {
  try {
    presenter?.destroy?.();
  } catch (error) {
    console.error(`[ErrorBoundary] Failed to destroy presenter:`, error);
  }

  try {
    view?.destroy?.();
  } catch (error) {
    console.error(`[ErrorBoundary] Failed to destroy view:`, error);
  }
}
```

**Purpose:** Ensures both presenter and view are safely torn down even if one throws during destruction.

---

## Enforcement Rules

| Tier | Layer | Requirement |
|------|-------|-------------|
| **1** | **L3c Factory** | Wrap `presenter.onInit()` in try/catch; on failure, destroy both Presenter+View, re-throw |
| **2** | **L3b Presenter** | `createPresenterErrorBoundary()` wraps `onInit`; calls `view.setError()` or `onFallback()` for inline UI fallback |
| **3** | **L5 Router** | Wraps component mounting in try/catch; mounts inline fallback with retry button on catastrophic failure |

**Required:** All three tiers implemented.
**Forbidden:** Presenters/Factories handling errors outside their designated tier.
**Required:** Utilities `destroyComponentPair(presenter, view)` and `mountFallbackUI({ container, message, onRetry })` used for safe teardown and fallback rendering.

---

## In The Codebase

| File | Role |
|------|------|
| `src/core/ViewPresenterFactory.js` | Tier 1: Factory-level try/catch around `presenter.onInit()` |
| `src/modules/error/boundary.js` | Tier 2: `createPresenterErrorBoundary`, `destroyComponentPair`, `mountFallbackUI` |
| `src/modules/router/router.js` | Tier 3: Router-level try/catch with inline fallback UI |
| `src/modules/error/reporter.js` | Global fallback — full-screen error UI for unrecoverable errors |

---

## Verification

```bash
# Verify Tier 1: Factory error boundary
grep -rn "try {" src/core/ViewPresenterFactory.js

# Verify Tier 2: Presenter error boundary module
ls -la src/modules/error/boundary.js

# Verify Tier 3: Router error handling
grep -rn "router-error-fallback\|try {" src/modules/router/router.js

# Verify error boundary utilities
grep -rn "destroyComponentPair\|mountFallbackUI" src/modules/error/
```
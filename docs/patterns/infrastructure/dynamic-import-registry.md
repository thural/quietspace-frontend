# Dynamic Import Registry

## Overview

This document defines the Dynamic Import Registry pattern for route-based code splitting and asynchronous loading of heavy L3 UI components. The registry centralizes lazy-loading configuration, enables preloading strategies, and provides error boundaries for failed dynamic imports.

**Rule:** All route-based code splitting uses the Dynamic Import Registry. Direct `import()` calls in Presenters/Factories are discouraged in favor of registry lookups.

---

## Registry API

```javascript
// src/core/DynamicImportRegistry.js

class DynamicImportRegistry {
  constructor() {
    this.#modules = new Map();
    this.#preloadPromises = new Map();
  }

  // Register a lazy-loadable module
  register(key, importFn, options = {}) {
    this.#modules.set(key, { importFn, options });
  }

  // Load a module (returns Promise<Module>)
  async load(key) {
    const entry = this.#modules.get(key);
    if (!entry) throw new Error(`Module "${key}" not registered`);
    
    // Return cached promise if already loading
    if (this.#preloadPromises.has(key)) {
      return this.#preloadPromises.get(key);
    }
    
    const promise = entry.importFn().then((module) => {
      this.#preloadPromises.delete(key);
      return module;
    }).catch((error) => {
      this.#preloadPromises.delete(key);
      throw error;
    });
    
    this.#preloadPromises.set(key, promise);
    return promise;
  }

  // Preload a module (e.g., on hover/intent)
  preload(key) {
    if (!this.#preloadPromises.has(key)) {
      this.load(key).catch(() => {}); // Silently fail preload
    }
  }

  // Check if module is registered
  has(key) {
    return this.#modules.has(key);
  }

  // Get all registered keys
  keys() {
    return Array.from(this.#modules.keys());
  }
}

export const dynamicImportRegistry = new DynamicImportRegistry();

// Convenience function for route-based loading
export async function loadRouteModule(routeKey) {
  return dynamicImportRegistry.load(routeKey);
}
```

---

## Route-Based Registration

Routes declare their required modules in a central configuration:

```javascript
// src/routes/registry.js

import { dynamicImportRegistry } from '@/core/DynamicImportRegistry.js';

// Heavy components (rich text editors, media players, etc.)
dynamicImportRegistry.register('editor:rich-text', () => import('@/modules/ui/components/RichTextEditor'));
dynamicImportRegistry.register('editor:markdown', () => import('@/modules/ui/components/MarkdownEditor'));
dynamicImportRegistry.register('player:video', () => import('@/modules/ui/components/VideoPlayer'));
dynamicImportRegistry.register('player:audio', () => import('@/modules/ui/components/AudioPlayer'));
dynamicImportRegistry.register('chart:analytics', () => import('@/modules/ui/components/AnalyticsChart'));

// Feature-specific components
dynamicImportRegistry.register('feed:post-composer', () => import('@/components/feed/PostComposer'));
dynamicImportRegistry.register('chat:media-picker', () => import('@/components/chat/MediaPicker'));
dynamicImportRegistry.register('profile:avatar-cropper', () => import('@/components/profile/AvatarCropper'));

// Page-level components
dynamicImportRegistry.register('page:search', () => import('@/pages/SearchPage'));
dynamicImportRegistry.register('page:settings', () => import('@/pages/SettingsPage'));
dynamicImportRegistry.register('page:profile', () => import('@/pages/ProfilePage'));
```

---

## Usage in Factory/Router

```javascript
// Factory uses registry for lazy loading
export function createFeedContainerFactory() {
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    {
      feed: feedService,
      // Lazy-load post composer on demand
      createPostComposer: () => dynamicImportRegistry.load('feed:post-composer'),
    }
  );
}

// Router preloads on hover/intent
import { dynamicImportRegistry } from '@/core/DynamicImportRegistry.js';

// Preload search page when user hovers search icon
searchIcon.addEventListener('mouseenter', () => {
  dynamicImportRegistry.preload('page:search');
});

// Preload editor when user focuses composer
composerInput.addEventListener('focus', () => {
  dynamicImportRegistry.preload('editor:rich-text');
});
```

---

## Loading States & Skeleton UI

```javascript
// Presenter handles loading state
export class FeedContainerPresenter extends BasePresenter {
  async onShowComposer() {
    this.setState({ composerLoading: true });
    
    try {
      const { createPostComposer } = await dynamicImportRegistry.load('feed:post-composer');
      this.setState({ composerLoading: false });
      
      const composer = createPostComposer({ onSubmit: this.handlePost });
      this.view.showComposer(composer);
    } catch (error) {
      this.setState({ composerLoading: false, composerError: error });
      this.view.showError('Failed to load composer. Please retry.');
    }
  }
}

// View shows skeleton during load
export class FeedContainerView extends BaseView {
  showComposer(composer) {
    if (this._composerSkeleton) {
      this._composerSkeleton.destroy();
      this._composerSkeleton = null;
    }
    composer.mount(this.$('.composer-container'));
  }
  
  showComposerLoading() {
    if (!this._composerSkeleton) {
      this._composerSkeleton = createPostSkeleton({ size: 'large' });
      this._composerSkeleton.mount(this.$('.composer-container'));
    }
  }
}
```

---

## Preloading Strategies

### 1. Hover/Intent-Based

```javascript
// Preload on hover (100-200ms before click)
element.addEventListener('mouseenter', () => {
  dynamicImportRegistry.preload('page:search');
}, { once: true });

// Preload on focus (form interaction)
input.addEventListener('focus', () => {
  dynamicImportRegistry.preload('editor:rich-text');
}, { once: true });
```

### 2. Route Configuration-Based

```javascript
// src/routes/registry.js

const routePreloadMap = {
  '/feed': ['feed:post-composer'],
  '/chat': ['chat:media-picker', 'player:video'],
  '/profile': ['profile:avatar-cropper'],
  '/search': ['page:search'],
};

// Router middleware preloads on navigation intent
router.addGuard(async (ctx, next) => {
  const toPreload = routePreloadMap[ctx.to] || [];
  toPreload.forEach(key => dynamicImportRegistry.preload(key));
  next();
});
```

### 3. Viewport/Intersection-Based

```javascript
// Preload when element enters viewport (for below-fold heavy components)
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      dynamicImportRegistry.preload(entry.target.dataset.preloadModule);
      observer.unobserve(entry.target);
    }
  }
}, { rootMargin: '200px' });

// Usage: <div data-preload-module="chart:analytics">...</div>
```

---

## Error Boundaries for Dynamic Imports

```javascript
// src/core/DynamicImportRegistry.js

async load(key) {
  // ... existing load logic
  
  try {
    const module = await entry.importFn();
    return module;
  } catch (error) {
    // Emit error event for monitoring
    emit(EVENT.system.MODULE_LOAD_FAILED, { key, error: error.message });
    
    // Attempt fallback if configured
    if (entry.options.fallback) {
      return entry.options.fallback();
    }
    
    throw error;
  }
}

// Usage with fallback
dynamicImportRegistry.register('editor:rich-text', () => import('@/modules/ui/components/RichTextEditor'), {
  fallback: () => import('@/modules/ui/components/SimpleTextarea'), // Lightweight fallback
});
```

---

## Bundle Size Budgets

```javascript
// webpack.config.js or vite.config.js

// Per-route budget (enforced in CI)
const routeBudgets = {
  '/': 50 * 1024,        // 50KB home
  '/feed': 80 * 1024,    // 80KB feed
  '/chat': 100 * 1024,   // 100KB chat
  '/search': 60 * 1024,  // 60KB search
  '/profile': 70 * 1024, // 70KB profile
};

// Heavy component budgets
const componentBudgets = {
  'editor:rich-text': 150 * 1024,
  'player:video': 80 * 1024,
  'chart:analytics': 120 * 1024,
};

// CI check
npm run build:analyze -- --budgets
```

---

## Tier 1 UI Module Integration

The `src/modules/ui/` Tier 1 module (per `modules-architecture-rules.md` Rule 5) already uses lazy loading:

```javascript
// src/modules/ui/index.js

export const UiService = {
  components: {
    // Layout & Containers
    BaseCard: () => import('./components/BaseCard.js'),
    BoxStyled: () => import('./components/BoxStyled.js'),
    
    // Lazy-loaded sub-components
    get buttons() { return import('./components/buttons/index.js'); },
    get 'connection-banner'() { return import('./components/connection-banner/index.js'); },
    // ... all components as dynamic imports
  },
  createMock: createMockUiService,
};
```

**Integration:** Registry can load UI module components on demand:

```javascript
// Instead of direct UI import
// import { VirtualList } from '@/modules/ui';

// Use registry for code splitting
const { VirtualList } = await dynamicImportRegistry.load('ui:virtual-list');
```

---

## Enforcement Rules

| Rule | Requirement |
|------|-------------|
| **Registry Only** | All route-based code splitting uses `dynamicImportRegistry` |
| **No Direct Imports** | Factories/Presenters use registry, not direct `import()` |
| **Preload Strategies** | Implement hover, route-config, and viewport preloading |
| **Loading States** | All lazy loads show skeleton/fallback UI |
| **Error Boundaries** | Failed loads emit `EVENT.system.MODULE_LOAD_FAILED` and use fallbacks |
| **Bundle Budgets** | Per-route and per-component budgets enforced in CI |

---

## In The Codebase

| File | Role |
|------|------|
| `src/core/DynamicImportRegistry.js` | Registry implementation |
| `src/routes/registry.js` | Route-to-module mapping and preload config |
| `src/modules/ui/index.js` | Tier 1 UI Module with lazy exports |
| `src/components/feed/FeedContainerPresenter.js` | Uses registry for composer loading |
| `src/components/chat/ChatContainerPresenter.js` | Uses registry for media picker |

---

## Verification

```bash
# Verify registry exists
ls -la src/core/DynamicImportRegistry.js

# Verify route registry
ls -la src/routes/registry.js

# Verify no direct import() in factories/presenters
grep -rn "import(" src/components/ --include="*Factory.js" --include="*Presenter.js"

# Verify registry usage
grep -rn "dynamicImportRegistry" src/ --include="*.js"

# Verify preload strategies
grep -rn "preload" src/routes/registry.js

# Verify skeleton fallbacks
grep -rn "Skeleton\|skeleton" src/components/ --include="*View.js"

# Verify bundle budgets in CI
grep -rn "budget" package.json .github/workflows/
```
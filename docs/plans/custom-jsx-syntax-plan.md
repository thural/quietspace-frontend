# Custom JSX Syntax Implementation Plan
## For Composing Pure, "Dumb" View Components

**Plan saved to:** `./docs/plans/custom-jsx-syntax-plan.md`
**Date:** 2026-09-01
**Based on:** Generalized guide analysis with priority given to most recent patterns

---

## 1. Overview

Implement a custom JSX syntax system that transpiles JSX tags into calls to a custom factory function `h()` (or `jsx()`). This enables composing pure, "dumb" view components that output real DOM nodes without Virtual DOM overhead, reactive state tracking, or framework hooks.

The implementation follows the **Model-View-Presenter (MVP) architectural blueprint** with strict separation of concerns: a passive JSX factory (Micro Scope), dumb view components (layout blueprinters), and a presenter/orchestrator (Macro Scope) that owns lifecycle, state, and EventBus subscriptions.

Per the specification, this yields a unified, highly efficient Vanilla JavaScript system combining:
- Pure-DOM execution
- Zero Virtual DOM overhead
- Surgical DOM updates
- Complete memory safety

**Build Tool Agnostic**: The custom JSX factory (`h`) is a pure runtime implementation. It is completely agnostic of the build tool. Any JSX-capable build tool (Vite/esbuild, SWC, TypeScript, or Babel) will simply map the XML tags to your `h()` function at compile time. The runtime dependency is zero—only `src/core/jsx-runtime.js` is required.

---

## 2. Architecture & Specification

The custom JSX syntax implementation follows the **HIGH-LEVEL ARCHITECTURAL BLUEPRINT & SYSTEMIC CONSTRAINTS** specification. The architecture divides responsibilities into three distinct operational boundaries:

| Boundary | Role |
|----------|------|
| **A. Custom Build-Time JSX Factory** (`jsx-runtime.js`) | One-shot layout constructor. Parses XML-like nodes, applies literal initial properties, intercepts inline event binders (`on[Event]`), and flattens child layouts. Remains completely passive — no awareness of application lifecycle states, reactive context tracking, or dynamic UI rerunning. |
| **B. Dumb View Component** (e.g., `FeedCardView.jsx`) | Functionally pure layout definitions. Accept parameters and children. Executes exactly once per instantiation. Maps declarative JSX nodes into physical native HTML Element trees. Creates explicit, named internal pointer references to exact leaf nodes requiring async mutation. Returns dual-key interface: `{ el: RootDOMNode, nodes: { ...Pointers } }`. |
| **C. Presenter Component** (e.g., `FeedCardPresenter.js`) | Owns absolute lifecycle and functional control. Instantiates the View and handles physical injection into parent DOM. Binds system logic and action callbacks to initial View parameters. Subscribes explicitly to global asynchronous EventBus system. Listens for inbound event streams and surgically pushes updates to targeted leaf references exposed by the View interface. |

### Composition Resolution & Tree Unpacking Laws

When nesting custom tags, the core factory must abide by:

| Law | Directive |
|-----|-----------|
| **Evaluative Flattening** | JSX compiler reduces nested components from the inside out. Inner component evaluates to its interface object (`{ el, nodes }`) before its parent wrapper processes its own child array. |
| **Polymorphic Appending** | When looping through compiled children to construct a parent element branch, the factory must execute an interface check:<br>1. If child contains valid `child.el` → explicitly extract and append that physical node<br>2. If child is unwrapped native Node or text primitive → append directly through standard text/node appending lanes |

### Persistent Systemic Rules & Immunity from Framework Anomalies

By abandoning reactive virtual tree syncing engines, deterministic execution is gained — but absolute responsibility for memory and structural integrity is assumed. The following mandates must be strictly enforced:

| Rule | Requirement |
|------|-------------|
| **A. Immutable View Structural Integrity** | - The `nodes` reference map returned by a View must be treated as strictly read-only and static after instantiation<br>- Pointers must never be corrupted by direct string overwrites (e.g., `parent.innerHTML = ""`)<br>- If layout section demands extensive structural/conditional reshapes, a distinct sub-View must be built and exchanged cleanly using explicit native node swap mechanisms |
| **B. Explicit Memory Management & Lifecycle Teardowns** | - View component layouts possess zero innate self-awareness and cannot clear themselves from memory if deleted from the visual DOM tree<br>- The Presenter must implement a mandatory `destroy`/`teardown` routine. When a view layout is removed:<br>1. Unsubscribe and sever all active listener channels registered with the EventBus<br>2. Execute physical node clearing via native DOM detachment APIs<br>3. Nullify local View object references to allow clean garbage collection |
| **C. Input Handling & XSS Defense Ingestion** | - The custom factory must enforce native, safe text translation vectors (`document.createTextNode`) whenever mapping standard primitive values or strings through the JSX children tree<br>- User-generated or external data payloads must never be allowed to pass through unchecked markup injection lanes in the View layer<br>- Always use `String(child)` conversion and `createTextNode` for any dynamic content |

---

## 3. Core Components

### 2.1 The Custom JSX Factory (`jsx-runtime.js`)

**File:** `src/core/jsx-runtime.js`

The factory function `h(tag, props, ...children)` is the central compilation target for JSX. It must enforce:

| Rule | Description |
|------|-------------|
| **Component Execution** | If `tag` is a function, call it with `{ ...props, children: children.flat(Infinity) }` |
| **Native Element Creation** | `document.createElement(tag)` for HTML elements |
| **Property & Event Binding** | - `on[Event]` → `addEventListener` (camelCase → lowercase)<br>- `className` / `class` → `element.className`<br>- `ref` → callback(`element`)<br>- Other attributes → `element.setAttribute()` |
| **Polymorphic Child Unpacking** (Rule 2) | - Objects with `{el, nodes}` → append `child.el`<br>- Native `Node` → append directly<br>- Primitives (string/number) → `document.createTextNode(String(child))` (XSS-safe) |
| **Return Value** | Native DOM `HTMLElement` |

**Key Implementation Details:**

```javascript
export function h(tag, props, ...children) {
  // 1. Component functions execute directly
  if (typeof tag === 'function') {
    return tag({ ...props, children: children.flat(Infinity) });
  }

  // 2. Create native HTML element
  const element = document.createElement(tag);

  // 3. Property & Inline Event Binding
  if (props) {
    Object.entries(props).forEach(([key, value]) => {
      if (key.startsWith('on') && typeof value === 'function') {
        element.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === 'className' || key === 'class') {
        element.className = value;
      } else if (key === 'ref' && typeof value === 'function') {
        value(element); // Pointer extraction hook
      } else if (value !== false && value !== null && value !== undefined) {
        element.setAttribute(key, value);
      }
    });
  }

  // 4. Composition Resolution & Polymorphic Child Unpacking
  children.flat(Infinity).forEach((child) => {
    if (child === null || child === undefined || child === false) return;

    // Case A: Nested View Interface Object ({ el, nodes })
    if (typeof child === 'object' && child.el instanceof Node) {
      element.appendChild(child.el);
    }
    // Case B: Raw Native Node
    else if (child instanceof Node) {
      element.appendChild(child);
    }
    // Case C: Primitives -> XSS-safe text node creation
    else {
      element.appendChild(document.createTextNode(String(child)));
    }
  });

  return element;
}

export const jsx = h;
export default h;
```

---

### 2.2 Dumb View Component Pattern

**File:** e.g., `src/components/feed/post/PostCardView.jsx`

View components are pure functions that:

1. Accept parameters and children
2. Execute exactly once per instantiation
3. Return a dual-key interface object: `{ el: RootDOMElement, nodes: { ...pointers } }`
4. Contain zero state logic, no framework magic

**Example Structure:**

```javascript
import { h } from '@/core/jsx-runtime.js';

export function createFeedCardView(props) {
  // Explicit leaf-node pointer dictionary
  const nodes = {};

  const el = (
    <article class="feed-card" data-post-id={props.post.id}>
      <header class="card-header">
        <span class="author">{props.post.author}</span>
      </header>
      <div class="card-body">
        <p class="content">{props.post.text}</p>
      </div>
      <footer class="card-actions">
        <button 
          class={`btn-like ${props.post.liked ? 'is-liked' : ''}`}
          ref={(node) => { nodes.likeBtn = node; }}
          onClick={props.onLike}
        >
          <span ref={(node) => { nodes.likeCount = node; }}>
            {props.post.likesCount}
          </span> ❤️
        </button>
        <button class="btn-reply" onClick={props.onReply}>
          💬 Reply
        </button>
      </footer>
    </article>
  );

  // Dual-key return interface
  return { el, nodes };
}
```

**Pointer Reference Pattern:** Use `ref` callbacks to capture leaf node handles that the Presenter can surgically update later.

---

### 2.3 View Orchestrator (Macro Scope)

**File:** e.g., `src/core/FeedPageOrchestrator.js`

The orchestrator operates at the macro level, consuming the UI tree:

1. Instantiates Views and handles physical DOM injection
2. Binds system logic and action callbacks to initial parameters
3. Subscribes to the global EventBus/STOMP system
4. Listens for inbound events and pushes updates to targeted leaf references

**Example:**

```javascript
import { h } from '@/core/jsx-runtime.js';
import { FeedCardView } from '@/components/feed/post/FeedCardView.jsx';

export class FeedPageOrchestrator {
  constructor(presenter) {
    this.presenter = presenter;
  }

  render(posts) {
    return (
      <main class="feed-page">
        <h2>Home Feed</h2>
        <div class="feed-list">
          {posts.map(post => FeedCardView({
            post,
            onLikeClick: () => this.presenter.handleLike(post.id)
          }))}
        </div>
      </main>
    );
  }
}
```

**Note:** The `{posts.map(...)}` branch compiles to factory calls that the `h()` function polymorphically appends - raw DOM elements from View interfaces are extracted via `child.el`, primitives are text-node'd.

---

## 4. Build Configuration

### 3.1 Babel Configuration

Add to `.babelrc` or `babel.config.js`:

```json
{
  "presets": [
    ["@babel/preset-env", { "targets": { "node": "current" }}],
    "@babel/preset-react"
  ],
  "plugins": [
    ["@babel/plugin-transform-react-jsx", {
      "pragma": "h",
      "pragmaFrag": null,
      "throwIfModuleFormat": true
    }]
  ]
}
```

**JSX Compiler Options in `tsconfig.json`/`jsconfig.json`:**

```json
{
  "compilerOptions": {
    "jsx": "react",
    "jsxFactory": "h"
  }
}
```

This tells any JSX-capable build tool to transpile `<div class="card">...</div>` into `h('div', { class: 'card' }, ...children)`.

### 3.2 Native Vite / esbuild (Recommended)

If you are using Vite (which uses esbuild under the hood), you do not need any Babel plugins. Simply configure `jsxFactory` and `jsxInject` in your `vite.config.js`:

```javascript
// vite.config.js
import {defineConfig} from 'vite';

export default defineConfig({
  esbuild: {
    jsxFactory: 'h',                    // Maps <tag> to h('tag')
    jsxFragment: 'Fragment',
    jsxInject: `import { h } from '@/core/jsx-runtime.js'`, // Auto-imports h in all .jsx files
  },
});

The `jsxInject` option automatically imports `h` from `jsx-runtime.js` in all `.jsx` files, so you can use `<tag>...</tag>` syntax directly without manual imports.

**Alternative Build Tools**:

- **SWC**: Configure `jsxFactory: 'h'` in your SWC config
- **TypeScript**: Set `jsx: "react-jsx"` and `jsxFactory: "h"` in `tsconfig.json`
- **Babel** (optional): Use `["@babel/plugin-transform-react-jsx", { pragma: "h", runtime: "classic" }]` if you prefer Babel, but it is not required

### 3.3 Build Tool Agnostic Approach

If you are not using Vite, configure your build tool to:

1. Set `jsxFactory` to `'h'` (or your custom factory name)
2. Ensure `src/core/jsx-runtime.js` is included in the build (auto-imported via `jsxInject` or manual import)
3. The build tool will convert `<div class="card">...</div>` into `h('div', { class: 'card' }, ...)`

The runtime implementation in `jsx-runtime.js` remains unchanged regardless of the build tool chosen.

---

## 5. Architecture Integration

### 4.1 Base Presenter Updates

**File:** `src/core/BasePresenter.js`

Ensure the BasePresenter supports views that return `{ el, nodes }` interface:

```javascript
export class BasePresenter {
  constructor(view, options = {}) {
    this.view = view;           // Reference to view instance
    this.services = {};         // Injected services
    this.state = {};            // Component state
    this.disposers = [];        // Cleanup callbacks
    this.viewNodes = null;      // Cached node pointers from view
  }

  // Extract node pointers from view's returned interface
  initViewNodes() {
    if (this.view && typeof this.view === 'object' && this.view.el) {
      this.viewNodes = this.view; // { el, nodes }
    }
  }

  // Get a node pointer by key
  getNode(key) {
    if (this.viewNodes && this.viewNodes.nodes && this.viewNodes.nodes[key]) {
      return this.viewNodes.nodes[key];
    }
    return null;
  }

  destroy() {
    this.disposers.forEach(fn => fn());
    this.disposers = [];
    // Physical DOM detachment
    if (this.view?.el?.parentNode) {
      this.view.el.parentNode.removeChild(this.view.el);
    }
    this.view = null;
    this.element = null;
  }
}
```

### 4.2 View Presenter Factory

**File:** `src/core/ViewPresenterFactory.js`

The factory creates View + Presenter pairs with proper lifecycle management:

```javascript
export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    const view = new ViewClass(props);
    const presenter = new PresenterClass(view, { props });

    presenter.injectServices(services);
    presenter.initViewNodes(); // Extract {el, nodes} from view

    if (presenter.onInit) presenter.onInit(props);

    return {
      mount(container) {
        const renderedEl = view.render();
        container.appendChild(renderedEl);
        return renderedEl;
      },
      destroy() {
        presenter.destroy();
        // View destroy handled by presenter or separately
      }
    };
  };
}
```

---

## 6. Step-by-Step Implementation

### Phase 1: Foundation (1-2 days)

| Step | Task | Output |
|------|------|--------|
| 5.1 | Create `src/core/jsx-runtime.js` with `h()` factory function | Custom JSX factory ready |
| 5.2 | Configure Babel with `@babel/plugin-transform-react-jsx` and `jsxFactory: "h"` | Build tool transpiles JSX correctly |
| 5.3 | Add `jsx-runtime.js` import/export to central utils | Factory accessible across codebase |
| 5.4 | Run initial build verification: `npm run build` | No JSX compilation errors |

### Phase 2: View Components (3-5 days)

| Step | Task | Output |
|------|------|--------|
| 5.5 | Create first dumb view component (e.g., `PostCardView.jsx`) using `<article>`, `<span>`, `{props.post.text}` patterns | View returns `{ el, nodes }` via JSX |
| 5.6 | Add `ref` callbacks for leaf node pointers: `ref={(node) => { nodes.likeBtn = node; }}` | Presenter can surgically update DOM |
| 5.7 | Create view components for: FeedContainer, PostCard, CommentPanel, ChatPanel | All views are pure, side-effect-free |
| 5.8 | Verify each view: returns `{ el: HTMLElement, nodes: { ... } }` interface | Consistent dual-key interface |

### Phase 3: Presenter Integration (3-4 days)

| Step | Task | Output |
|------|------|--------|
| 5.9 | Update `BasePresenter` to extract and cache `viewNodes` (`{el, nodes}`) | Presenter can access node pointers |
| 5.10 | Update `ViewPresenterFactory` to call `presenter.initViewNodes()` after view creation | Factory wires up node pointers |
| 5.11 | Create Presenters for: FeedContainer, PostCard, CommentPanel, ChatPanel | Presenters own business logic, state, EventBus subscriptions |
| 5.12 | Move all API calls, STOMP subscriptions, state management from Views to Presenters | Views become truly "dumb" |

### Phase 4: Router and App Updates (1-2 days)

| Step | Task | Output |
|------|------|--------|
| 5.13 | Update `App.js` route definitions to use factory functions: `createFeedContainerFactory()` | Routes consume factory-produced {mount, destroy} |
| 5.14 | Replace direct View class imports with factory function calls in routing | Clean separation of concerns |
| 5.15 | Add teardown/cleanup in router destroy methods | Recursive presenter.destroy() calls |

### Phase 5: Testing and Validation (2-3 days)

| Step | Task | Output |
|------|------|--------|
| 5.16 | Write Presenter unit tests: mock View interface, inject mock Services, test state transitions | Test coverage for Presenter logic |
| 5.17 | Write integration tests: View + Presenter pairs work together correctly | End-to-end verification |
| 5.18 | Run full test suite: `NODE_OPTIONS=--experimental-vm-modules jest` | All 1020+ tests pass |
| 5.19 | Run lint: `npm run lint` | No lint errors |
| 5.20 | Verify JSX compilation: check that `<div>...</div>` transpiles to `h('div', ..., ...)` | Custom factory working |

---

## 7. Persistent Systemic Rules

### 6.1 Immutable View Structural Integrity

- The `nodes` reference map returned by a View must be treated as strictly read-only and static after instantiation
- Pointers must never be corrupted by direct string overwrites (e.g., `parent.innerHTML = ""`)
- If a layout section demands extensive structural changes, build a distinct sub-View and exchange cleanly using native node swap mechanisms

### 6.2 Explicit Memory Management & Lifecycle Teardowns

- View component layouts possess zero innate self-awareness and cannot clear themselves from memory if deleted from the visual DOM tree
- The Presenter must implement a mandatory `destroy` or teardown routine. When a view layout is removed:
  1. Unsubscribe and sever all active listener channels registered with the EventBus
  2. Execute physical node clearing via native DOM detachment APIs (`parentNode.removeChild()`)
  3. Nullify local View object references to allow clean garbage collection

### 6.3 Input Handling & XSS Defense

- The custom factory must enforce native, safe text translation vectors (`document.createTextNode`) whenever mapping standard primitive values or strings passed through the JSX children tree
- User-generated or external data payloads must never be allowed to pass through unchecked markup injection lanes in the View layer
- Always use `String(child)` conversion and `createTextNode` for any dynamic content

---

## 8. Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Breaking existing functionality | 🔴 High | Refactor incrementally; test after each batch |
| Increased file count (new jsx-runtime, Presenters, Factories) | 🉐 Low | Acceptable for better separation |
| Learning curve for team | 🉐 Low | Document patterns, provide examples from this plan |
| Performance overhead | 🟢 Negligible | No runtime overhead from pattern change; pure DOM operations |
| XSS vulnerabilities from unsafe text insertion | 🔴 High | Factory enforces `createTextNode` for all primitives; views use `ref` for pointer safety |

---

## 9. Success Criteria

- [ ] No View class contains business logic (API calls, STOMP subscriptions, state management)
- [ ] All Views are "dumb" - only render HTML and delegate events
- [ ] All Presenters are pure JS - no DOM access
- [ ] Services are injected, not imported directly in Views
- [ ] Factory pattern used for View + Presenter lifecycle
- [ ] All existing functionality preserved (1020 tests passing)
- [ ] Unit tests for Presenters written
- [ ] Lint passes without errors
- [ ] JSX compilation outputs `h()` factory calls correctly
- [ ] View interface `{ el, nodes }` consistently returned and used

---

## 10. Estimated Effort

| Phase | Effort | Dependencies |
|-------|--------|--------------|
| Phase 1: Foundation | 2-3 hours | None |
| Phase 2: View Components | 8-12 hours | Phase 1 |
| Phase 3: Presenter Integration | 6-8 hours | Phase 1 |
| Phase 4: Router and App Updates | 2-3 hours | Phase 2-3 |
| Phase 5: Testing and Validation | 5-7 hours | Phase 2-4 |
| **Total** | **21-33 hours** | |

---

## 11. Appendix: Build Setup Summary
### 11. Appendix: Build Setup Summary

### JSX Transformation Pipeline

```
Write JSX (developer):
  <div class="card"><h1>{title}</h1></div>

Build Tool Configuration:

Vite / esbuild (Recommended):
  jsxFactory: 'h'
  jsxFragment: 'Fragment'
  jsxInject: "import { h } from '@/core/jsx-runtime.js'"

SWC:
  jsxFactory: 'h'

TypeScript:
  jsx: "react-jsx"
  jsxFactory: "h"

Babel (optional):
  ["@babel/plugin-transform-react-jsx", { pragma: "h", runtime: "classic" }]

Compiles to Factory Calls:
  const card = h('div', { class: 'card' },
    h('h1', null, title)
  )

Custom Factory (jsx-runtime.js):
  - Creates DOM elements via document.createElement()
  - Applies properties & event listeners
  - Polymorphically appends children (objects with {el, nodes}, Nodes, primitives)
  - XSS-safe: primitives → document.createTextNode()

Returns: HTMLElement (real DOM node)

View Orchestrator consumes:
  - Pure DOM nodes with zero hidden state
  - Surgical update paths via view.nodes.* pointers
  - Explicit destroy/teardown routines
```

Compiles to Factory Calls:
  const card = h('div', { class: 'card' },
    h('h1', null, title)
  )

Custom Factory (jsx-runtime.js):
  - Creates DOM elements via document.createElement()
  - Applies properties & event listeners
  - Polymorphically appends children (objects with {el, nodes}, Nodes, primitives)
  - XSS-safe: primitives → document.createTextNode()

Returns: HTMLElement (real DOM node)

View Orchestrator consumes:
  - Pure DOM nodes with zero hidden state
  - Surgical update paths via view.nodes.* pointers
  - Explicit destroy/teardown routines
```
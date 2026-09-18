# Liskov Substitution Principle (LSP)

## Overview

The Liskov Substitution Principle states that objects of a superclass must be replaceable with objects of a subclass without breaking the application. In this codebase, LSP is enforced through the `BaseView` and `BasePresenter` contracts: any subclass must honor the preconditions, postconditions, and invariants established by its base class.

This document makes those implicit contracts explicit, covering behavioral subtyping rules for the most commonly overridden methods: `render()`, `destroy()`, `setState()`, `onStateChange()`, `mountChildren()`, `bindEvents()`, and `template()`.

**Required**: File size limits (Factory ≤100, View ≤300, Presenter ≤300), Module tier compliance, AbortSignal integration, `onTyped()` for EventBus, Factory shared AbortSignal, 3-tier error boundaries.

---

## BaseView Subtyping Contract

### Preconditions

A `BaseView` subclass may be substituted anywhere a `BaseView` is expected. The factory, parent views, and router rely on the following guarantees:

| Guarantee | Basis |
|-----------|-------|
| `constructor(props, { signal })` initializes `this.props`, `this.element = null`, `this.children = []`, `this.disposers = []`, `this.abortController`, `this.signal` | Base class invariant |
| `render()` returns an `HTMLElement` assigned to `this.element` | Factory `mount()` contract |
| `destroy()` calls `abortController.abort()`, tears down children, runs disposers, removes DOM | Router/Page navigation contract |
| `setProps(partial)` merges props and returns `this` | Parent View `setProps()` chaining contract |

### AbortSignal Contract (Required for BaseView)

- **Required**: `constructor(props, { signal })` creates `this.abortController` and `this.signal` if not provided via options
- **Required**: All `addEventListener` calls MUST use `{ signal: this.signal }`
- **Required**: `delegate()` MUST bind `this.signal` to all delegated listeners
- **Required**: `destroy()` MUST call `this.abortController?.abort()` for automatic cleanup
- **Forbidden**: Manual `removeEventListener`/`clearTimeout` when `this.signal` available

### `render()` — Must Produce a Valid Element

**Contract:**
- Must set `this.element` to an `HTMLElement`.
- Must return `this.element`.
- Must ensure `mountChildren()` and `bindEvents()` are called (either by `super.render()` or manually).

```javascript
// ✅ LSP-compliant — delegates to super.render()
render() {
  return super.render();
}

// ✅ LSP-compliant — manual element creation + children + events
render() {
  this.element = document.createElement('div');
  this._mountChildrenManually();
  this._bindEventsManually();
  return this.element;
}

// ✅ LSP-compliant — conditional early return, still sets this.element
render() {
  if (this._error) {
    this.element = document.createElement('div');
    const err = this.props.createErrorComponent({ message: this._error.message });
    err.mount(this.element);
    this.children.push(err);
    return this.element;
  }
  return super.render();
}
```

```javascript
// ❌ LSP violation — returns undefined
render() {
  this.element = document.createElement('div');
  // forgot to return this.element
}

// ❌ LSP violation — never calls mountChildren or bindEvents
render() {
  this.element = document.createElement('div');
  this.element.innerHTML = this.template();
  return this.element;
  // mountChildren() never called → child views not created
  // bindEvents() never called → no event listeners attached
}
```

### `destroy()` — Must Tear Down Everything Safely

**Contract:**
- Recursively destroys all `this.children`.
- Runs all `this.disposers`.
- Removes `this.element` from DOM if attached.
- Sets `this.element = null`.
- Is idempotent — safe to call multiple times.

```javascript
// ✅ LSP-compliant — extends destroy, calls super
destroy() {
  this._scoped?.destroy();
  super.destroy();
}

// ✅ LSP-compliant — inherits BaseView.destroy() unchanged
// (no override needed — BaseView handles everything)
```

```javascript
// ❌ LSP violation — skips children teardown
destroy() {
  this.disposers.forEach(fn => fn());
  this.disposers = [];
  // ❌ forgot this.children.forEach(c => c.destroy())
  // ❌ forgot DOM removal
}

// ❌ LSP violation — does not null out element
destroy() {
  this.children.forEach(c => c.destroy());
  this.element?.parentNode?.removeChild(this.element);
  // ❌ this.element = null missing → dangling reference
}
```

### `mountChildren()` — Must Track Children for Recursive Teardown

**Contract:**
- Any child view or factory instance created must be pushed into `this.children`.
- `this.children` is the single source of truth for recursive `destroy()`.

```javascript
// ✅ LSP-compliant — children tracked
mountChildren() {
  const header = this.props.createPostHeader({ post: this.props.post });
  header.mount(this.element);
  this.children.push(header); // ✅ tracked for recursive destroy
}

// ✅ LSP-compliant — factory instances tracked
mountChildren() {
  const child = this.props.createChildFactory({ data: this.props.data });
  const mounted = child.mount(this.element);
  this.children.push(mounted);
}
```

```javascript
// ❌ LSP violation — child not tracked
mountChildren() {
  const header = this.props.createPostHeader({ post: this.props.post });
  header.mount(this.element);
  // ❌ not pushed to this.children → never destroyed recursively
}
```

### `bindEvents()` — Must Register Cleanup via `autoDispose()`

**Contract:**
- Every `addEventListener` must be paired with a cleanup callback registered via `autoDispose()`.
- Every `this.delegate()` call is automatically paired (delegation tracker handles cleanup).

```javascript
// ✅ LSP-compliant — cleanup registered
bindEvents() {
  const handler = (e) => this.props.onClick?.(e);
  this.element.addEventListener('click', handler);
  this.autoDispose(() => this.element.removeEventListener('click', handler));
}

// ✅ LSP-compliant — delegation auto-registers cleanup
bindEvents() {
  this.delegate({
    'post-card': (e) => this.props.onPostClick?.(),
  });
}
```

```javascript
// ❌ LSP violation — no cleanup registered
bindEvents() {
  this.element.addEventListener('click', (e) => this.props.onClick?.(e));
  // ❌ listener never removed → memory leak on destroy
}
```

### `template()` — Must Return a Valid HTML String

**Contract:**
- Must return a string parsable by `innerHTML`.
- The first element in the string becomes `this.element` after `render()` parses it.

```javascript
// ✅ LSP-compliant
template() {
  return `<div class="post-card" data-action="post-card"></div>`;
}

// ❌ LSP violation — returns non-string or empty
template() {
  return null; // ❌ render() will throw on .trim()
}
```

### `setProps()` / `patchProps()` — Must Not Break Incremental Updates

**Contract:**
- `setProps(partial)` merges partial props and calls `patchProps(prev, next)`.
- `patchProps()` must only touch DOM nodes affected by changed props — never do a full re-render.

```javascript
// ✅ LSP-compliant — targeted DOM updates only
patchProps(prev, next) {
  if (next._likeCount !== prev._likeCount) {
    this.updateLikeCount(next._likeCount);
  }
}

// ❌ LSP violation — full re-render in patchProps
patchProps(prev, next) {
  this.element.innerHTML = this.template(); // ❌ destroys event listeners, child state
  this.mountChildren();
  this.bindEvents();
}
```

---

## BasePresenter Subtyping Contract

### Preconditions

A `BasePresenter` subclass may be substituted anywhere a `BasePresenter` is expected. The factory and Presenter tests rely on the following guarantees:

| Guarantee | Basis |
|-----------|-------|
| `constructor(view, options)` calls `super(view, options)` | Factory contract |
| `injectServices(services)` merges into `this.services` | DI contract |
| `setState(partial)` merges state and calls `onStateChange(prev, next)` | View update contract |
| `destroy()` calls `abortController?.abort()`, runs all disposers, clears `this.disposers = []` | Memory safety contract |

### AbortSignal Contract (Required for BasePresenter)

- **Required**: `constructor(view, options)` creates `this.abortController` and `this.signal` if not provided via `options.signal`
- **Required**: All EventBus subscriptions MUST use `onTyped()` which auto-binds cleanup via `this.signal`
- **Required**: All timers/intervals MUST use `this.signal` for automatic cleanup
- **Required**: `destroy()` MUST call `this.abortController?.abort()` for automatic cleanup
- **Forbidden**: Manual `autoDispose()` for EventBus subscriptions — use `onTyped()`

### `setState()` — Must Trigger `onStateChange()`

**Contract:**
- Must merge `partial` into `this.state`.
- Must call `this.onStateChange(prevState, nextState)` with the full previous and next state objects.

```javascript
// ✅ LSP-compliant — inherits BasePresenter.setState() unchanged
// (no override needed)

// ✅ LSP-compliant — calls super.setState()
setState(partial) {
  super.setState(partial);
  // additional side effects
}
```

```javascript
// ❌ LSP violation — does not call onStateChange
setState(partial) {
  Object.assign(this.state, partial);
  // ❌ this.onStateChange never called → View never updates
}
```

### `onStateChange()` — Must Update the View

**Contract:**
- Must drive View updates via `this.view.updateXxx()` or `this.view.setXxx()`.
- Must not skip updates when state keys change.

```javascript
// ✅ LSP-compliant
onStateChange(prevState, nextState) {
  if (prevState.posts !== nextState.posts) {
    this.view.updatePosts(nextState.posts);
  }
  if (prevState.isLoading !== nextState.isLoading) {
    this.view.updateLoading(nextState.isLoading);
  }
}

// ❌ LSP violation — no-op, View never receives state updates
onStateChange() {}
// (only acceptable if the Presenter never calls setState after onInit)
```

### `destroy()` — Must Run All Disposers

**Contract:**
- Must call `this.disposers.forEach(fn => fn())`.
- Must set `this.disposers = []`.
- Subclasses may add extra cleanup before or after `super.destroy()`.

```javascript
// ✅ LSP-compliant — extra cleanup, then super
destroy() {
  this._scoped?.destroy();
  super.destroy();
}

// ✅ LSP-compliant — inherits BasePresenter.destroy() unchanged
```

```javascript
// ❌ LSP violation — skips disposers
destroy() {
  this._scoped?.destroy();
  // ❌ super.destroy() not called → subscriptions leak
}
```

---

## Factory Substitution Contract

Factories produce `{ mount(container), destroy() }` objects. Any factory must be substitutable:

| Guarantee | Basis |
|-----------|-------|
| `mount(container)` appends `this.element` to `container` and returns `this.element` | Router/Page contract |
| `destroy()` is safe to call even if `mount()` was never called | Navigation contract |
| `destroy()` is idempotent | Error boundary contract |

### Factory AbortSignal Contract (Required)

- **Required**: Factory MUST create `const abortController = new AbortController()` for each component instance
- **Required**: Factory MUST pass `{ signal: abortController.signal }` to both View and Presenter constructors
- **Required**: Factory MUST ensure View and Presenter share the same `AbortSignal` for cascading cleanup

```javascript
// ✅ LSP-compliant factory
export function PostCardFactory() {
  return createViewPresenterFactory(PostCardView, PostCardPresenter, { post: postService });
}

// Usage — factory is substitutable
const component = PostCardFactory();
component.mount(container);
// ... later
component.destroy();
component.destroy(); // ✅ safe to call twice
```

---

## LSP Violation Anti-Patterns

### ❌ Overriding `render()` Without Preserving Element Contract

```javascript
// ❌ LSP violation — super.render() never called, mountChildren/bindEvents skipped
render() {
  this.element = document.createElement('div');
  this.element.innerHTML = this.template();
  return this.element;
}
```

### ❌ Overriding `destroy()` Without Recursive Teardown

```javascript
// ❌ LSP violation — children not destroyed, disposers not run
destroy() {
  if (this.element?.parentNode) {
    this.element.parentNode.removeChild(this.element);
  }
  this.element = null;
}
```

### ❌ Overriding `setState()` Without Calling `onStateChange`

```javascript
// ❌ LSP violation — View never notified of state changes
setState(partial) {
  Object.assign(this.state, partial);
  // ❌ missing: this.onStateChange(prev, this.state)
}
```

### ❌ Overriding `mountChildren()` Without Tracking Children

```javascript
// ❌ LSP violation — child not added to this.children
mountChildren() {
  const child = this.props.createChild({ data: this.props.data });
  child.mount(this.element);
  // ❌ missing: this.children.push(child)
}
```

### ❌ Overriding `bindEvents()` Without Cleanup Registration

```javascript
// ❌ LSP violation — listener leaked on destroy
bindEvents() {
  this.element.addEventListener('click', () => this.props.onClick?.());
  // ❌ missing: this.autoDispose(() => this.element.removeEventListener('click', handler))
}
```

---

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Safe Substitution** | Any BaseView/BasePresenter subclass can be used wherever the base is expected |
| **Predictable Lifecycle** | render/destroy contracts guarantee consistent behavior across all subclasses |
| **Memory Safety** | destroy() contract ensures no leaks regardless of subclass implementation |
| **Testability** | Tests can substitute mock subclasses without breaking factory/router contracts |
| **Composability** | Parent views can mount any child factory without knowing the concrete class |
| **AbortSignal Automation** | Automatic cleanup via shared AbortSignal eliminates manual dispose boilerplate |
| **File Size Limits** | Enforced limits (Factory ≤100, View ≤300, Presenter ≤300) prevent bloated components |
| **Tier Compliance** | Module tier matrix ensures proper dependency direction |
| **3-Tier Error Boundaries** | Structured error containment at Factory, Presenter, Router levels |

---

---

## In The Codebase

### Base Classes Defining Contracts

| File | Contract Methods |
|------|-----------------|
| `src/core/BaseView.js` | `template()`, `render()`, `mountChildren()`, `bindEvents()`, `setProps()`, `patchProps()`, `destroy()`, `autoDispose()` |
| `src/core/BasePresenter.js` | `constructor()`, `injectServices()`, `setState()`, `onStateChange()`, `autoDispose()`, `destroy()` |
| `src/core/ViewPresenterFactory.js` | Factory contract: `injectServices()` before `onInit()`, returns `{ mount, destroy }` |

### Compliant Overrides (LSP-Safe)

| File | Overridden Method | Pattern |
|------|-------------------|---------|
| `src/components/feed/post-card/PostCard.js` | `render()` | Conditional early return for error state; calls `super.render()` in happy path |
| `src/components/feed/feed-container/FeedContainer.js` | `render()` | Manual element creation + child mounting + returns `this.element` |
| `src/components/chat/chat-panel/ChatPanel.js` | `render()` | Manual element creation + child mounting + returns `this.element` |
| `src/components/shared/VirtualList.js` | `mountChildren()`, `bindEvents()` | Calls `super.mountChildren()` implicitly via `super.render()`; sets up observer + scroll handler with autoDispose |
| `src/components/feed/feed-container/FeedContainerPresenter.js` | `destroy()` | Extra `_scoped.destroy()` cleanup, then `super.destroy()` |
| `src/components/shared/ComponentList.js` | `mountChildren()` | Creates children, pushes to `this.children` |

### Known Deviations (Documented, Not Fixed)

| File | Issue | Status |
|------|-------|--------|
| `FeedContainer.js`, `ChatPanel.js`, `ChatContainer.js`, `NotificationContainer.js` | Bypass `super.render()` — manual render | Low — functional, documented deviation |
| Various View files | Event subscriptions in constructor (not autoDispose'd) | Medium — planned for Phase 2 continuation |

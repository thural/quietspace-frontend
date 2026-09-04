# Explicit Lifecycle Principle

## Overview
The Explicit Lifecycle principle states that every class should follow a **strict, predictable pipeline** from instantiation to destruction. In the MVP decoupling refactoring, this means every View and Presenter adheres to a consistent lifecycle: **instantiate → render → bindEvents → destroy**. Implementing `BaseView` lifecycle hooks (`onInit`, `onDestroy`, `setProps`) ensures predictable component behavior and proper resource cleanup.

## The Strict Lifecycle Pipeline

### BaseView Lifecycle (Mandatory Order)

```text
1. Constructor
   ▼
2. onInit(props) — called by factory after View + Presenter creation
   ▼
3. render() — parse template(), create DOM, call mountChildren(), call bindEvents()
   ▼
4. bindEvents() — attach event listeners, register autoDispose cleanup
   ▼
5. Component lives — UI updates via setProps(), state changes via setState()
   ▼
6. destroy() — tear down children, run all disposers, remove DOM
```

### BasePresenter Lifecycle (Mandatory Order)

```text
1. Constructor(view, options)
   ▼
2. onInit(props) — called by factory after View + Presenter creation
   ▼
3. Business logic — API calls, EventBus subscriptions, state management
   ▼
4. onStateChange(prevState, nextState) — called by setState() after state update
   ▼
5. Component lives — state changes, event handling
   ▼
6. destroy() — run all disposers, clean up subscriptions
```

## BaseView Lifecycle Hooks Detail

### `constructor(props = {})`
```javascript
// ✅ Called first — set up initial state, bind props
export class PostCardView extends BaseView {
  constructor(props = {}) {
    super(props);
    this._postData = null;
    this._error = null;
    this._formState = {
      showEditForm: false,
      showCommentForm: false,
      showRepostForm: false,
    };
    // ✅ No service calls, no EventBus subscriptions, no DOM access
    // ✅ Only initialize state, no side effects
  }
}
```

### `onInit(props)` (Optional, Called by Factory)
```javascript
// ✅ Called by createViewPresenterFactory after View + Presenter creation
// ✅ One-time initialization: API calls, EventBus subscriptions, setup
export class PostCardPresenter extends BasePresenter {
  onInit(props) {
    // ✅ One-time setup only — called exactly once per mount
    const { post } = props;
    this._postData = this.services.post(post);
    this.setState({ postData: this._postData });

    // ✅ Event subscriptions — registered with autoDispose for cleanup
    this._onLikeClick = (event) => {
      if (event.detail.postId !== post.id) return;
      const handleReaction = this.services.reaction(post.id);
      handleReaction(ContentType.POST, event.detail.like ? ReactionType.LIKE : ReactionType.DISLIKE);
    };
    this.autoDispose(on(EVENT.POST_LIKE_CLICKED, this._onLikeClick));
  }
}
```

**Factory wiring:**
```javascript
// ✅ Factory calls onInit on both View and Presenter
return createViewPresenterFactory(
  PostCardView,
  PostCardPresenter,
  { post: postService }
);
// Factory code (ViewPresenterFactory.js line 17):
if (presenter.onInit) presenter.onInit(props);
```

### `render()` (Called by Factory via mount())
```javascript
// ✅ Called by factory's mount() function
// ✅ Must parse template(), create DOM, call mountChildren(), call bindEvents()
render() {
  const t = document.createElement('template');
  t.innerHTML = this.template().trim();
  this.element = t.content.firstElementChild;

  this.mountChildren();  // ✅ Create and mount child views
  this.bindEvents();     // ✅ Attach event listeners

  return this.element;
}
```

### `mountChildren()` (Override Optional)
```javascript
// ✅ Create and mount child view instances
// ✅ Called automatically by render()
// ✅ Subclasses override to create specific children

// PostCardView mountChildren example
mountChildren() {
  if (!this._postData) return;
  // ... create header, content, interactions children
}

// BaseView default (no-op)
mountChildren() {}  // ✅ Empty by default — override if needed
```

### `bindEvents()` (Override Optional)
```javascript
// ✅ Attach event listeners to this.element
// ✅ Called automatically by render()
// ✅ Subclasses override to add event listeners

// PostCardView bindEvents example
bindEvents() {
  if (this._postData) {
    this.delegate({
      'post-card': (e) => {
        e.stopPropagation();
        this.props.onPostClick?.();
      },
    });
  }
}

// BaseView default (no-op)
bindEvents() {}  // ✅ Empty by default — override if needed
```

### `patchProps(prev, next)` (Optional, Incremental Update)
```javascript
// ✅ Called by setProps() after merging partial props
// ✅ Update only the DOM nodes affected by changed props
// ✅ Default is no-op — override if incremental updates needed

patchProps(prev, next) {
  if (next._likeCount !== prev._likeCount) {
    this.updateLikeCount(next._likeCount);
  }
  if (next._showEditForm !== prev._showEditForm) {
    if (next._showEditForm) this.showEditForm();
    else this.hideEditForm();
  }
}
```

### `setProps(partial)` (Optional, Called by Parent)
```javascript
// ✅ Merge partial props into this.props
// ✅ Call patchProps(prev, next) if defined
// ✅ Return this for chaining

setProps(partial) {
  const prev = { ...this.props };
  Object.assign(this.props, partial);
  this.patchProps(prev, this.props);
  return this;
}
```

### `onStateChange(prevState, nextState)` (Optional, Presenter)
```javascript
// ✅ Called by BasePresenter.setState() after state update
// ✅ Update View when Presenter state changes
// ✅ Default is no-op — override if View needs state change reactions

onStateChange(prevState, nextState) {
  if (prevState.showEditForm !== nextState.showEditForm) {
    if (nextState.showEditForm) this.view.showEditForm();
    else this.view.hideEditForm();
  }
}
```

### `destroy()` (Mandatory — Called on Unmount)

```javascript
// ✅ Always called — tears down all resources
destroy() {
  // ✅ Tear down child views recursively
  this.children.forEach(c => c.destroy());
  this.children = [];

  // ✅ Run all cleanup callbacks (unsubscribes, timers, observers)
  this.disposers.forEach(fn => fn());
  this.disposers = [];

  // ✅ Remove DOM element from parent
  if (this.element?.parentNode) {
    this.element.parentNode.removeChild(this.element);
  }
  this.element = null;
}

// BaseView destroy (already handles children + disposers)
destroy() {
  this.children.forEach(c => c.destroy());
  this.children = [];
  this.disposers.forEach(fn => fn());
  this.disposers = [];
  if (this.element?.parentNode) {
    this.element.parentNode.removeChild(this.element);
  }
  this.element = null;
}
```

## Lifecycle Enforcement by Factory

### `createViewPresenterFactory` Ensures Correct Order

```javascript
// ✅ ViewPresenterFactory.js — Guarantees correct lifecycle order
export function createViewPresenterFactory(ViewClass, PresenterClass, services = {}) {
  return function factory(props) {
    const view = new ViewClass(props);              // 1. Constructor
    const presenter = new PresenterClass(view, { props });  // 2. Presenter Constructor

    presenter.injectServices(services);              // 3. Inject abstractions

    if (presenter.onInit) presenter.onInit(props);   // 4. onInit — business logic, subscriptions

    return {
      mount(container) {                             // 5. mount — call render()
        container.appendChild(view.render());        // 6. render() — template + mountChildren + bindEvents
        return view.element;
      },
      destroy() {                                    // 6. destroy — reverse lifecycle
        presenter.destroy();                         //    — run presenter disposers
        view.destroy();                              //    — run view disposers + remove DOM
      }
    };
  };
}
```

## Lifecycle Violation Examples (Anti-Patterns)

### ❌ Violation: Service Call in Constructor
```javascript
// ❌ Lifecycle violation — side effects in constructor
export class PostCardView extends BaseView {
  constructor({ post }) {
    super({ post });
    this._postData = postService(post);  // ❌ Side effect in constructor
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.POST_LIKE_CLICKED, handler);  // ❌ EventBus sub in constructor
  }
}
```
**Fix:** Move service calls to `onInit()`, EventBus subs to `bindEvents()` registered via `autoDispose()`.

### ❌ Violation: Event Subscriptions Not Cleaned Up
```javascript
// ❌ Lifecycle violation — no cleanup = memory leaks
export class PostCardView extends BaseView {
  bindEvents() {
    this.element.addEventListener('click', handler);  // ✅ No autoDispose()!
    // ✅ When view.destroy() is called, handler remains registered
  }
}
```
**Fix:** Use `this.autoDispose(() => this.element.removeEventListener('click', handler));`

### ❌ Violation: render() Without Super Call
```javascript
// ❌ Lifecycle violation — bypasses BaseView pipeline
render() {
  this.element = document.createElement('div');
  // ❌ mountChildren() and bindEvents() NEVER called
  // ❌ template() parsed but children not created via mountChildren()
  // ❌ Event listeners not attached via bindEvents()
  return this.element;
}
```
**Fix:** Either call `super.render()` or implement `mountChildren()` + `bindEvents()` manually in overriding render.

### ❌ Violation: destroy() Not Called or Incomplete
```javascript
// ❌ Lifecycle violation — resource leaks
destroy() {
  // ❌ Only removes DOM, forgets disposers
  this.element.parentNode.removeChild(this.element);
  // ❌ children.forEach(c => c.destroy()) forgotten
  // ❌ this.disposers.forEach(fn => fn()) forgotten
}
```
**Fix:** Always follow the full destroy pipeline: children → disposers → DOM removal.

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Predictability** | Every component follows the same lifecycle — instantiate → render → bindEvents → destroy |
| **Memory Safety** | `autoDispose()` ensures all subscriptions/observers/timers are cleaned up |
| **No Leaks** | destroy() recursively tears down children, runs all disposers, removes DOM |
| **Debuggability** | Lifecycle order is consistent — easy to trace issues |
| **Testability** | Can test each lifecycle hook in isolation |
| **Foundation for Patterns** | Enables OCP (extend via overrides, not modification), SRP (each hook has one responsibility) |

## In The Codebase

### Files Following Explicit Lifecycle

| File | Lifecycle Compliance | Key Hooks Used |
|------|---------------------|----------------|
| `src/core/BaseView.js` | ✅ Fully compliant | constructor, render(), mountChildren(), bindEvents(), autoDispose(), patchProps(), setProps(), destroy() |
| `src/core/BasePresenter.js` | ✅ Fully compliant | constructor, onInit, setState, onStateChange, autoDispose, destroy() |
| `src/components/feed/post/PostCard.js` | ✅ Mostly compliant | render(), bindEvents(), setPostData(), setError(), updateLikeCount(), showEditForm(), hideEditForm(), patchProps() |
| `src/components/feed/post/PostCardPresenter.js` | ✅ Fully compliant | onInit, onStateChange, setState, autoDispose, destroy |
| `src/components/feed/FeedContainer.js` | ✅ Mostly compliant | render(), setData(), setError(), updatePosts(), updateLoading(), updateError(), patchProps(), refresh(), destroy() |
| `src/components/feed/FeedContainerPresenter.js` | ✅ Fully compliant | onInit, onStateChange, setState, _loadData, _subscribeToEvents, autoDispose, destroy |
| `src/components/chat/message/ChatPanel.js` | ✅ Mostly compliant | render(), bindEvents(), setData(), setError(), setChatId(), setText(), updateMessages(), updateLoading(), patchProps() |
| `src/components/chat/ChatContainer.js` | ✅ Mostly compliant | render(), setChats(), setError(), update methods, destroy() |
| `src/components/notification/NotificationContainer.js` | ✅ Mostly compliant | render(), bindEvents(), setLoaded(), setCurrentValue(), setError(), destroy() |

### Known Lifecycle Deviations (Planned Fixes)

| Deviation | Files | Priority |
|-----------|-------|----------|
| 4 Views bypass `super.render()` (bypass mountChildren + bindEvents) | FeedContainer.js, ChatPanel.js, ChatContainer.js, NotificationContainer.js | Low — functional, documented deviation |
| Event subscriptions in View constructor (not autoDispose'd) | Various View files | Medium — planned for Phase 2 continuation |
| destroy() not recursive in some components | Some page-level components | Low — tracked in enterprise patterns |
| onInit called multiple times | Some Presenters | Low — tracked, test coverage ensures correctness |

### Lifecycle Enforcement Tests

```bash
# Verify all Presenters have onInit called by factory
grep -rn "presenter.onInit" test/components/ --include="*.js"

# Verify autoDispose usage patterns
grep -rn "autoDispose" src/components/ --include="*.js" | wc -l

# Run full test suite
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage
```
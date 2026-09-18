# Open/Closed Principle (OCP)

## Overview
The Open/Closed Principle states that software entities should be **open for extension** but **closed for modification**. In the MVP decoupling context, this means Presenters and Views should be extensible without modifying their core implementation.

**Note**: OCP is a design principle, not an enforceable rule. It is achieved through the enforceable patterns documented in other pattern files: inheritance (Liskov Substitution), factory composition (Component Composition), and hook overrides (Explicit Lifecycle). The rules in `/docs/rules/` enable OCP but don't directly enforce it.

## Application in Vanilla JS MVP

### Extension Without Modification

#### Via Inheritance (Base Classes)
```javascript
// ✅ Open for extension via BaseView subclass
class ExtendedPostCardView extends PostCardView {
  template() {
    return `<div class="post-card extended">...</div>`;
  }
  
  mountChildren() {
    super.mountChildren();
    // ✅ Add extended functionality without modifying base class
    this.addExtraFeatures();
  }
}
```

#### Via Hook/Callback Overrides
```javascript
// ✅ Open for extension via override hooks
class CustomPostCardView extends PostCardView {
  onInit(props) {
    super.onInit(props);
    // ✅ Extend behavior without modifying Parent
    this.customSetup();
  }
  
  patchProps(prev, next) {
    super.patchProps(prev, next);
    // ✅ Additional patching logic
  }
}
```

#### Via Factory Pattern
```javascript
// ✅ Open for extension via factory functions
function createCustomPostCardFactory() {
  return createViewPresenterFactory(
    CustomPostCardView,
    PostCardPresenter,
    { post: postService }
  );
}

// Usage — no modification to existing factory or presenter
const CustomPostCard = createCustomPostCardFactory();
```

### Closure Example — Event Handling
```javascript
// ✅ Open for extension via autoDispose pattern
bindEvents() {
  this.element.addEventListener('click', (e) => {
    this.props.onLikeClick?.(e);
    // ✅ New event handler added without modifying base class
    this.autoDispose(() => e.target.removeEventListener('click', handler));
  });
}
```

## Violation Example (Modifying Base for Each Subclass)
```javascript
// ❌ Closed — every new view type requires modifying BaseView
// ❌ Closed — every new event type requires modifying BasePresenter
```

## Purpose & Benefits

| Benefit | Description |
|---------|-------------|
| **Extensibility** | New view types or presenter behaviors can be added by subclassing, not by modifying existing code |
| **Stability** | Core foundation classes (BaseView, BasePresenter) remain unchanged, reducing regression risk |
| **Flexibility** | Behavior can be composed at runtime via inheritance or factory composition |
| **Team Autonomy** | Different teams can extend components without coordinating base class changes |

## Enabled By Enforceable Rules

| Pattern File | Enforceable Rule | How It Enables OCP |
|--------------|------------------|---------------------|
| `liskov-substitution.md` | BaseView/BasePresenter contracts | Safe subclassing without breaking substitutions |
| `component-composition.md` | Factory pattern | New component pairs via factory composition |
| `explicit-lifecycle.md` | Hook overrides (`onInit`, `onStateChange`, `patchProps`) | Extend behavior without modifying base |
| `dependency-injection.md` | DI via `injectServices()` | Swap implementations at registration time |
| `module-facade-adapter.md` | Adapter pattern | Swap validation engines (custom → Zod) |

## In The Codebase

## In The Codebase

### Base Classes as Extension Points
- `src/core/BaseView.js` — Provides `template()`, `render()`, `mountChildren()`, `bindEvents()`, `patchProps()`, `setProps()`, `autoDispose()`, `delegate()`, `destroy()` — all overridable hooks
- `src/core/BasePresenter.js` — Provides `constructor()`, `injectServices()`, `setState()`, `onStateChange()`, `autoDispose()`, `destroy()` — all overridable

### Extension Patterns Used
1. **Subclassing Views**: `ExtendedPostCardView extends PostCardView`
2. **Subclassing Presenters**: `ExtendedFeedContainerPresenter extends FeedContainerPresenter`
3. **Factory Composition**: `createCustomFactory()` wraps existing factory
4. **Hook Overrides**: `onInit()`, `onStateChange()`, `patchProps()` overridden in subclasses

### Files Demonstrating OCP
- `test/components/PostCard.test.js` — Tests Presenters with mocked Views, no base class modification
- `test/components/FeedContainer.test.js` — Tests Presenter event handling without touching BasePresenter
- `src/components/feed/fragments/PostInteractions.js` — Uses `this.delegate()` for event delegation (open for new event types)
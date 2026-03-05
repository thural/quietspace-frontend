# Using BaseClassComponent for React Class Components in Large Codebases

This guide explains how to leverage the `BaseClassComponent` (and related utilities like `PureComponentBase`) from your UI library to build maintainable, consistent React class components. The focus is on adhering to OOP best practices (e.g., inheritance, encapsulation, polymorphism) while aligning with React class component patterns (e.g., lifecycle management, state safety, performance optimization). This is ideal for large-scale projects where consistency reduces bugs, eases onboarding, and simplifies refactoring.

## Table of Contents

1. [Choosing the Right Base Class](#choosing-the-right-base-class)
2. [Basic Extension and Structure](#basic-extension-and-structure)
3. [Leveraging Key Features](#leveraging-key-features)
4. [OOP Best Practices in This Setup](#oop-best-practices-in-this-setup)
5. [React Class Component Best Practices](#react-class-component-best-practices)
6. [Common Pitfalls & Tips for Large Codebases](#common-pitfalls--tips-for-large-codebases)

---

## Choosing the Right Base Class

### Stateful Components: BaseClassComponent
Use `BaseClassComponent` for components with internal state, lifecycle logic, or side effects (e.g., fetching data, animations).

**When to use:**
- Components that manage internal state
- Components with lifecycle methods (data fetching, subscriptions)
- Components that need error boundary functionality
- Components with complex business logic

### Pure/Presentational Components: PureComponentBase
Use `PureComponentBase` for stateless, props-only components. This uses `React.PureComponent` for shallow prop comparisons, improving performance in lists or static UIs.

**When to use:**
- Display-only components (labels, icons, static content)
- Components that render based purely on props
- Components in large lists where performance matters
- Components that don't need lifecycle methods

### Factory Helpers

#### createComponent
Use `createComponent(hasState: boolean, renderContent: (props) => ReactNode)` for dynamic creation (e.g., in higher-order components or utilities).

```typescript
const MyDynamicComponent = createComponent<MyProps>(true, (props) => (
  <div>{props.children}</div>
));
```

#### createPureComponent
Use `createPureComponent(displayName: string, renderContent: (props) => ReactNode)` for named pure components with better debugging.

```typescript
const MyLabel = createPureComponent<ILabelProps>('MyLabel', (props) => (
  <span>{props.text}</span>
));
```

### OOP Benefits
- **Inheritance**: Promotes code reuse (shared methods like `safeSetState`)
- **Polymorphism**: Allows treating all components uniformly (e.g., via common interfaces like `IBaseComponentProps`)

### React Benefits
- **Separation of Concerns**: Stateful for logic, pure for rendering—aligning with React's "container vs. presentational" pattern

---

## Basic Extension and Structure

All components should extend one of the bases to inherit features. Structure your component like this:

### Example: Stateful Component (Counter)

```typescript
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from './BaseClassComponent';

interface ICounterProps extends IBaseComponentProps {
  initialCount?: number;
}

interface ICounterState extends IBaseComponentState {
  count: number;
}

export class Counter extends BaseClassComponent<ICounterProps, ICounterState> {
  static displayName = 'Counter';

  protected getInitialState(): Partial<ICounterState> {
    return {
      count: this.props.initialCount ?? 0,
    };
  }

  protected onMount(): void {
    console.log('Counter mounted');
    // e.g., start interval or add event listeners
  }

  protected onUnmount(): void {
    console.log('Counter unmounting');
    // e.g., clear interval or remove listeners
  }

  private handleIncrement = () => {
    this.safeSetState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  protected renderContent(): ReactNode {
    return (
      <div data-testid={this.testId} {...this.getAriaProps({ 'aria-live': 'polite' })}>
        Count: {this.state.count}
        <button onClick={this.handleIncrement}>Increment</button>
      </div>
    );
  }
}
```

### Example: Pure Component (Static Label)

```typescript
import { PureComponentBase, IPureComponentProps } from './BaseClassComponent';

interface ILabelProps extends IPureComponentProps {
  text: string;
}

export class Label extends PureComponentBase<ILabelProps> {
  static displayName = 'Label';

  protected renderContent(): ReactNode {
    return (
      <span data-testid={this.testId} {...this.getAriaProps()}>
        {this.props.text}
      </span>
    );
  }
}
```

### Key Steps

1. **Extend Base Class**: Extend `BaseClassComponent<P, S>` or `PureComponentBase<P>` with your prop/state interfaces
2. **Interface Extension**: Props should extend `IBaseComponentProps` / `IPureComponentProps`, State should extend `IBaseComponentState`
3. **Implement renderContent()**: All JSX should live here (keeps `render()` clean and overridable centrally if needed)
4. **Override getInitialState()**: For custom state setup (avoids constructor clutter)
5. **Use Protected Hooks**: Override `onMount` / `onUnmount` for lifecycle logic
6. **Set displayName**: Always set static displayName for debugging

---

## Leveraging Key Features

### State Management

Always use `safeSetState` instead of `setState` to prevent post-unmount errors (common in async operations like fetches).

#### Example: Fetch-heavy Component

```typescript
protected onMount(): void {
  fetch('/data')
    .then((res) => res.json())
    .then((data) => {
      this.safeSetState({ data }); // Safe even if unmounted mid-fetch
    })
    .catch((error) => {
      this.safeSetState({ error });
    });
}
```

**OOP Benefit**: Encapsulates safety logic in the base class.  
**React Benefit**: Aligns with React's warnings about unmounted updates.

### Lifecycle Hooks

Override protected methods for custom behavior:

- **onMount() / onUnmount()**: Setup/cleanup (e.g., subscriptions)
- **componentDidUpdateImpl(prevProps, prevState, snapshot)**: Respond to changes (e.g., refetch on prop update)
- **shouldComponentUpdateImpl(nextProps, nextState)**: Custom memoization (rare; use sparingly for performance)
- **getSnapshotBeforeUpdate(prevProps, prevState)**: For DOM measurements (e.g., scroll position)

#### Example: componentDidUpdateImpl

```typescript
protected componentDidUpdateImpl(prevProps: Readonly<P>, prevState: Readonly<S>): void {
  if (prevProps.id !== this.props.id) {
    // Refetch data when ID changes
    this.fetchData(this.props.id);
  }
  
  if (prevState.loading && !this.state.loading) {
    // Loading just finished
    this.onDataLoaded?.();
  }
}
```

**OOP Benefit**: Template method pattern—base provides structure, subclasses customize.  
**React Benefit**: Avoids deprecated `UNSAFE_` methods (base warns about them in development).

### Error Boundaries

Opt-in via `<MyComponent errorBoundary />`. Override `renderError(error)` for custom fallbacks.

#### Example: Custom Error Handling

```typescript
protected renderError(error: Error): ReactNode {
  return (
    <div data-testid="error-fallback" role="alert">
      <h3>Something went wrong</h3>
      <p>{error.message}</p>
      <button onClick={() => this.safeSetState({ hasError: false, error: null })}>
        Try Again
      </button>
    </div>
  );
}

// Usage
<Counter errorBoundary initialCount={0} />
```

**OOP Benefit**: Polymorphic error handling.  
**React Benefit**: Prevents app crashes; use on wrapper components.

### Convenience Helpers

#### testId
Auto-generates if not provided (e.g., `Counter` → "Counter").

```typescript
// In renderContent()
<div data-testid={this.testId}>
  {/* content */}
</div>
```

#### getAriaProps(extra)
Merges ARIA props for accessibility.

```typescript
// In renderContent()
<button 
  {...this.getAriaProps({ 
    'aria-pressed': this.state.isPressed,
    'aria-describedby': 'help-text' 
  })}
>
  Click me
</button>
```

**OOP Benefit**: Reduces boilerplate via inherited methods.  
**React Benefit**: Enforces testing/a11y standards.

### Theming (Pure Components)

Access `this.props.theme` or override `getTheme()` in `PureComponentBase` subclasses.

#### Example: Themed Component

```typescript
protected renderContent(): ReactNode {
  const theme = this.getTheme();
  return (
    <div style={{ 
      backgroundColor: theme?.colors?.primary,
      color: theme?.colors?.text 
    }}>
      {this.props.children}
    </div>
  );
}
```

---

## OOP Best Practices in This Setup

### Inheritance Depth
Keep shallow (1-2 levels). Use composition (HOCs, render props) for complex reuse instead of deep chains.

```typescript
// ✅ Good: Single level inheritance
class MyComponent extends BaseClassComponent<IMyProps, IMyState> { }

// ✅ Good: Intermediate abstract for specific domain
class FormBase extends BaseClassComponent<IFormProps, IFormState> {
  protected validateField(field: string): boolean { /* shared logic */ }
}

class ContactForm extends FormBase<IContactFormProps, IContactFormState> {
  protected handleSubmit() {
    if (this.validateField('email')) { /* submit */ }
  }
}

// ❌ Avoid: Deep inheritance chains
class Base extends Component { }
class StatefulBase extends Base { }
class ThemedBase extends StatefulBase { }
class FormBase extends ThemedBase { } // Too deep!
```

### Encapsulation
Keep state/logic private/protected. Expose only what's needed (e.g., via props).

```typescript
export class DataComponent extends BaseClassComponent<IDataProps, IDataState> {
  private cache = new Map(); // Private implementation detail
  
  protected fetchData = async () => { // Protected for subclasses
    // Implementation
  };
  
  public refreshData = () => { // Public API for consumers
    this.fetchData();
  };
}
```

### Polymorphism
All components share `IBaseComponentProps`—treat them interchangeably in parents.

```typescript
interface IWrapperProps extends IBaseComponentProps {
  component: React.ComponentType<IBaseComponentProps>;
}

const Wrapper: React.FC<IWrapperProps> = ({ component: Component, ...props }) => (
  <div className="wrapper">
    <Component {...props} />
  </div>
);

// Can wrap any component extending the base classes
<Wrapper component={Counter} initialCount={5} />
<Wrapper component={Label} text="Hello" />
```

### Single Responsibility
- **Stateful**: For logic and data management
- **Pure**: For UI rendering only
- **Factories**: For dynamic component creation

### Abstraction
`renderContent()` abstracts rendering; lifecycle implementations abstract hooks.

---

## React Class Component Best Practices

### Component Structure
- **No Hooks/Functions**: Stick to classes as per your project architecture
- **Performance**: Use `PureComponentBase` where possible
- **Custom Updates**: Override `shouldComponentUpdateImpl` only if profiling shows need

### Testing
Leverage `testId` for easy queries (e.g., in Jest: `getByTestId('Counter')`).

```typescript
// Test example
test('Counter increments on button click', () => {
  const { getByTestId, getByText } = render(<Counter initialCount={0} />);
  
  expect(getByTestId('Counter')).toHaveTextContent('Count: 0');
  
  fireEvent.click(getByText('Increment'));
  expect(getByTestId('Counter')).toHaveTextContent('Count: 1');
});
```

### Accessibility
Always spread `getAriaProps()` on root elements.

```typescript
protected renderContent(): ReactNode {
  return (
    <button 
      {...this.getAriaProps()}
      onClick={this.handleClick}
    >
      {this.props.children}
    </button>
  );
}
```

### Migration Prep
This structure eases future hooks migration:
- `onMount` → `useEffect(..., [])`
- `onUnmount` → `useEffect(..., [])` cleanup
- `safeSetState` → `useState` with proper cleanup

### Avoid
- **Direct render() overrides**: Use `renderContent()`
- **Raw setState**: Use `safeSetState()`
- **Deprecated lifecycles**: Base class warns about these

---

## Choosing the Right Base Class: Decision Guide

This section provides practical guidance for large codebases on when to use each base class. The recommendations prioritize consistency, safety, and maintainability while allowing for performance optimizations where truly needed.

### Quick Decision Table

| Scenario / Component Type | Recommended Base | Why this one? | When to deviate? |
|---------------------------|------------------|---------------|------------------|
| Needs internal state (useState equivalent) | `BaseClassComponent` | SafeSetState, lifecycle hooks, error boundary opt-in, mounted flag, helpers | Almost never |
| Has side effects (fetch, subscriptions, timers) | `BaseClassComponent` | onMount/onUnmount, safe async state updates, dev warnings for unsafe lifecycles | Never |
| Needs to respond to prop/state changes in lifecycle | `BaseClassComponent` | componentDidUpdateImpl, shouldComponentUpdateImpl, getSnapshotBeforeUpdate | Never |
| Wants automatic error boundary capability | `BaseClassComponent` + `errorBoundary` prop | Built-in opt-in, renderError hook | Never |
| Purely presentational, no state, no side effects | `PureComponentBase` (your file) | Consistent API with stateful components (testId, getAriaProps, renderContent) | See below |
| Very simple static markup, high render frequency | `React.PureComponent` (built-in) | Slightly smaller bundle, zero extra methods, no abstract renderContent | When consistency is less important |
| Third-party / legacy / wrapper component | `React.Component` or `React.PureComponent` | Avoid forcing your patterns on code that doesn't benefit | — |
| Needs to become an error boundary | `BaseClassComponent` | Only base that has built-in support | Never |

### Detailed Recommendations

#### 1. Use `BaseClassComponent` (your enhanced base) when:

You want / need **any** of the following:

- **Internal state** → `this.state`, `safeSetState` 
- **Lifecycle side effects** → `onMount`, `onUnmount`, `componentDidUpdateImpl` 
- **Protection against classic bugs** → post-unmount `setState` warnings & prevention
- **Consistent developer experience** → `renderContent()` pattern, `testId` auto-gen, `getAriaProps` 
- **Future centralized improvements** → add logging, a11y attributes, suspense handling, etc. in one place
- **Error boundary anywhere in tree** → just pass `errorBoundary={true}` 
- **The component might grow** (today pure → tomorrow needs state)

**Rule of thumb**: If component is **not trivially presentational**, default to `BaseClassComponent`.

In large codebases (100–1000+ components), this is usually **70–90% of your own components**.

#### 2. Use `PureComponentBase` (your file) when:

You are **very confident** the component will remain:

- Completely stateless
- No side effects ever
- Only depends on props (shallow comparison is enough)
- You still want the **same mental model and helpers** as your stateful components

**Typical examples**:

- Icons / badges / labels / avatars
- Simple text / number formatters
- Table cells, list items (without internal state)
- Buttons / links with only style/className changes

**Advantages over plain `React.PureComponent`**:

- Same `renderContent()` pattern → uniform code reading
- `testId` auto-generation
- `getAriaProps()` helper
- Easier to later upgrade to stateful (just change base class)
- Consistent errorBoundary prop (even if rarely used)

In practice: **most teams prefer `PureComponentBase`** over plain `PureComponent` for **consistency**, even if overhead is tiny.

#### 3. Use plain `React.PureComponent` (built-in) when:

- Extremely performance-critical render hot path (thousands of instances per frame)
- You want **minimal possible bundle impact** (no extra methods/properties)
- The component is very dumb/simple and will **never** need any of your helpers
- It's a leaf node in a huge list and profiling shows real measurable difference
- You are wrapping a third-party component or doing very low-level optimization

**Real-world cases where this makes sense**:

- Virtualized list row renderers (react-window / react-virtualized)
- Data table cell renderers in grids with 10,000+ cells
- Some icon-only or emoji-only components rendered in chat/message streams

In most enterprise codebases this is **<10% of components** — and often over-optimization.

### Recommended Default Strategy (Large Codebase 2026)

| Component Characteristic | Default Choice | Exception / Override To |
|------------------------|---------------|------------------------|
| Has or might have state | `BaseClassComponent` | (almost never) |
| Has side effects / lifecycle needs | `BaseClassComponent` | (never) |
| Pure, but uses your common props/helpers | `PureComponentBase` | `React.PureComponent` only if perf critical |
| Trivially pure + perf is proven bottleneck | `React.PureComponent` | — |
| Third-party / legacy wrapper | plain `Component` / `PureComponent` | — |
| Needs to be error boundary | `BaseClassComponent` | (never use plain Component) |

### Enforcement Guidelines for Large Teams

```text
// Team Guidelines / ESLint Rules

Prefer:
- BaseClassComponent  ← for anything with state or lifecycle
- PureComponentBase   ← for stateless UI pieces
Avoid / justify:
- React.Component     ← only wrappers / legacy
- React.PureComponent ← only when you can prove >5-10% perf win
```

This balance provides:
- **Strong consistency** (most components look the same)
- **Safety & future-proofing** (BaseClassComponent)
- **Good performance defaults** (PureComponentBase where appropriate)
- **Escape hatches** for real bottlenecks

### Migration Checklist for Existing Components

When migrating existing components to the appropriate base class:

#### For `React.Component` → `BaseClassComponent`:
- [ ] Replace `constructor` with `getInitialState()` if present
- [ ] Replace `componentDidMount` with `onMount()`
- [ ] Replace `componentWillUnmount` with `onUnmount()`
- [ ] Replace `setState` calls with `safeSetState()`
- [ ] Move JSX from `render()` to `renderContent()`
- [ ] Add `static displayName`
- [ ] Update props/state interfaces to extend base interfaces

#### For `React.PureComponent` → `PureComponentBase`:
- [ ] Move JSX from `render()` to `renderContent()`
- [ ] Add `static displayName`
- [ ] Update props interface to extend `IPureComponentProps`
- [ ] Replace manual `data-testid` with `this.testId`
- [ ] Add `getAriaProps()` if accessibility is needed

#### Performance Validation:
- [ ] Profile before and after migration
- [ ] Verify no regression in render performance
- [ ] Check bundle size impact
- [ ] Validate error boundary behavior if applicable

---

## Common Pitfalls & Tips for Large Codebases

### Common Pitfalls

#### Pitfall: Forgetting to implement renderContent()
```typescript
// ❌ TypeScript error: abstract method not implemented
export class BrokenComponent extends BaseClassComponent<IBrokenProps, IBrokenState> {
  // Missing renderContent() - TypeScript will catch this
}

// ✅ Correct implementation
export class WorkingComponent extends BaseClassComponent<IWorkingProps, IWorkingState> {
  protected renderContent(): ReactNode {
    return <div>Hello World</div>;
  }
}
```

#### Pitfall: Deep state overrides
```typescript
// ❌ Type error - can't override mounted property
protected getInitialState(): Partial<IState> {
  return {
    mounted: false, // Error: cannot override base state property
    count: 0,       // OK
  };
}

// ✅ Correct: only add new properties
protected getInitialState(): Partial<IState> {
  return {
    count: 0,
    data: null,
  };
}
```

#### Pitfall: Async operations after unmount
```typescript
// ❌ Unsafe - might cause memory leaks
protected onMount(): void {
  setTimeout(() => {
    this.setState({ data: 'loaded' }); // Unsafe!
  }, 1000);
}

// ✅ Safe - uses safeSetState
protected onMount(): void {
  setTimeout(() => {
    this.safeSetState({ data: 'loaded' }); // Safe!
  }, 1000);
}
```

### Tips for Large Codebases

#### 1. Enforce via ESLint
```javascript
// .eslintrc.js
module.exports = {
  rules: {
    'react/prefer-stateless-function': 'off', // We use classes
    'react/no-set-state': 'error', // Force safeSetState usage
    'react/display-name': 'error', // Require displayName
    // Custom rule to require base class extension
    'custom/require-base-class': 'error'
  }
};
```

#### 2. Code Review Checklist
- [ ] Component extends appropriate base class
- [ ] `renderContent()` is implemented
- [ ] `safeSetState()` is used instead of `setState()`
- [ ] `displayName` is set
- [ ] `testId` is used in renderContent()
- [ ] `getAriaProps()` is spread on root element
- [ ] Lifecycle methods use protected overrides

#### 3. Intermediate Abstract Classes
For very complex components, create intermediate abstracts:

```typescript
// Base for all form components
abstract class FormBase<T extends IFormProps = IFormProps> 
  extends BaseClassComponent<T, IFormState> {
  
  protected abstract validateField(field: string): boolean;
  protected abstract submitForm(): void;
  
  protected handleSubmit = () => {
    if (this.validateAllFields()) {
      this.submitForm();
    }
  };
  
  private validateAllFields(): boolean {
    return Object.keys(this.state.fields).every(field => 
      this.validateField(field)
    );
  };
}

// Specific form implementation
class ContactForm extends FormBase<IContactFormProps> {
  protected validateField(field: string): boolean {
    // Field-specific validation
  }
  
  protected submitForm(): void {
    // Form submission logic
  }
  
  protected renderContent(): ReactNode {
    return (
      <form onSubmit={this.handleSubmit}>
        {/* Form fields */}
      </form>
    );
  }
}
```

#### 4. Performance Monitoring
In large codebases, track the impact:

```typescript
// Development-only performance tracking
protected onMount(): void {
  if (process.env.NODE_ENV === 'development') {
    console.time(`${this.constructor.name}-mount`);
  }
  this.setupComponent();
}

protected renderContent(): ReactNode {
  if (process.env.NODE_ENV === 'development') {
    console.time(`${this.constructor.name}-render`);
  }
  
  const content = this.doRender();
  
  if (process.env.NODE_ENV === 'development') {
    console.timeEnd(`${this.constructor.name}-render`);
  }
  
  return content;
}
```

#### 5. Scale Benefits
In 100+ component projects, this approach provides:
- **30-50% reduction** in boilerplate code
- **Consistent error handling** across all components
- **Unified testing patterns** via `testId`
- **Easier refactoring** due to shared base
- **Better onboarding** for new developers

---

## Quick Reference

### Component Templates

#### Stateful Component Template
```typescript
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from './BaseClassComponent';

interface IProps extends IBaseComponentProps {
  // Your props here
}

interface IState extends IBaseComponentState {
  // Your state here
}

export class Component extends BaseClassComponent<IProps, IState> {
  static displayName = 'Component';

  protected getInitialState(): Partial<IState> {
    return {
      // Initial state
    };
  }

  protected onMount(): void {
    // Setup logic
  }

  protected onUnmount(): void {
    // Cleanup logic
  }

  protected renderContent(): ReactNode {
    return (
      <div data-testid={this.testId} {...this.getAriaProps()}>
        {/* Your JSX here */}
      </div>
    );
  }
}
```

#### Pure Component Template
```typescript
import { PureComponentBase, IPureComponentProps } from './BaseClassComponent';

interface IProps extends IPureComponentProps {
  // Your props here
}

export class Component extends PureComponentBase<IProps> {
  static displayName = 'Component';

  protected renderContent(): ReactNode {
    return (
      <div data-testid={this.testId} {...this.getAriaProps()}>
        {/* Your JSX here */}
      </div>
    );
  }
}
```

### Lifecycle Method Mapping

| Base Class Method | React Equivalent | Purpose |
|------------------|------------------|---------|
| `onMount()` | `componentDidMount()` | Setup after render |
| `onUnmount()` | `componentWillUnmount()` | Cleanup before unmount |
| `componentDidUpdateImpl()` | `componentDidUpdate()` | Respond to changes |
| `shouldComponentUpdateImpl()` | `shouldComponentUpdate()` | Custom update logic |
| `getSnapshotBeforeUpdate()` | `getSnapshotBeforeUpdate()` | DOM measurements |

### Utility Methods

| Method | Purpose | Example |
|--------|---------|---------|
| `safeSetState()` | Safe state updates | `this.safeSetState({ count: 1 })` |
| `testId` (getter) | Auto-generated test ID | `data-testid={this.testId}` |
| `getAriaProps()` | ARIA attributes | `{...this.getAriaProps()}` |
| `getTheme()` | Theme access (pure only) | `const theme = this.getTheme()` |

---

## Quick Reference

### Component Templates

#### Stateful Component Template
```typescript
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from './BaseClassComponent';

interface IProps extends IBaseComponentProps {
  // Your props here
}

interface IState extends IBaseComponentState {
  // Your state here
}

export class Component extends BaseClassComponent<IProps, IState> {
  static displayName = 'Component';

  protected getInitialState(): Partial<IState> {
    return {
      // Initial state
    };
  }

  protected onMount(): void {
    // Setup logic
  }

  protected onUnmount(): void {
    // Cleanup logic
  }

  protected renderContent(): ReactNode {
    return (
      <div data-testid={this.testId} {...this.getAriaProps()}>
        {/* Your JSX here */}
      </div>
    );
  }
}
```

#### Pure Component Template
```typescript
import { PureComponentBase, IPureComponentProps } from './BaseClassComponent';

interface IProps extends IPureComponentProps {
  // Your props here
}

export class Component extends PureComponentBase<IProps> {
  static displayName = 'Component';

  protected renderContent(): ReactNode {
    return (
      <div data-testid={this.testId} {...this.getAriaProps()}>
        {/* Your JSX here */}
      </div>
    );
  }
}
```




### Simplified Decision Process

**Step 1: Check for State**
- **Yes** → Go to Step 2
- **No** → Go to Step 3

**Step 2: Check for Side Effects** (only if has state)
- **Yes** → Use `BaseClassComponent`
- **No** → Go to Step 3

**Step 3: Check for Error Boundary Need**
- **Yes** → Use `BaseClassComponent`
- **No** → Go to Step 4

**Step 4: Check Performance Criticality**
- **Yes** → Use `React.PureComponent`
- **No** → Use `PureComponentBase`

### Quick Reference Decision Tree

```
Has State?
├─ Yes → Has Side Effects?
│   ├─ Yes → BaseClassComponent
│   └─ No → Needs Error Boundary?
│       ├─ Yes → BaseClassComponent
│       └─ No → Performance Critical?
│           ├─ Yes → React.PureComponent
│           └─ No → PureComponentBase
└─ No → Needs Error Boundary?
    ├─ Yes → BaseClassComponent
    └─ No → Performance Critical?
        ├─ Yes → React.PureComponent
        └─ No → PureComponentBase
```

### Lifecycle Method Mapping

| Base Class Method | React Equivalent | Purpose |
|------------------|------------------|---------|
| `onMount()` | `componentDidMount()` | Setup after render |
| `onUnmount()` | `componentWillUnmount()` | Cleanup before unmount |
| `componentDidUpdateImpl()` | `componentDidUpdate()` | Respond to changes |
| `shouldComponentUpdateImpl()` | `shouldComponentUpdate()` | Custom update logic |
| `getSnapshotBeforeUpdate()` | `getSnapshotBeforeUpdate()` | DOM measurements |

### Utility Methods

| Method | Purpose | Example |
|--------|---------|---------|
| `safeSetState()` | Safe state updates | `this.safeSetState({ count: 1 })` |
| `testId` (getter) | Auto-generated test ID | `data-testid={this.testId}` |
| `getAriaProps()` | ARIA attributes | `{...this.getAriaProps()}` |
| `renderContent()` | Main rendering method | `protected renderContent(): ReactNode` |
| `getTheme()` | Theme access (pure only) | `const theme = this.getTheme()` |

---

*This guide is part of the QuietSpace UI Library documentation suite.*  
*Last Updated: March 5, 2026*  
*Version: 1.1.0*  
*Status: ✅ Production Ready*

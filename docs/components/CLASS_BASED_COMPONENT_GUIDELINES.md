# Class-Based Component Guidelines

## 🎯 Overview

This comprehensive guide consolidates all class-based React component patterns, best practices, and implementation guidelines for building enterprise-grade React applications in the QuietSpace Frontend project.

---

## 📋 Table of Contents

1. [Class-Based React Fundamentals](#class-based-react-fundamentals)
2. [16 Best Practices](#16-best-practices)
3. [Component Architecture Patterns](#component-architecture-patterns)
4. [Enterprise Integration](#enterprise-integration)
5. [Migration Strategies](#migration-strategies)
6. [Performance Optimization](#performance-optimization)
7. [Testing Class Components](#testing-class-components)
8. [Real-World Examples](#real-world-examples)

---

## 🏗️ Class-Based React Fundamentals

### **Why Class-Based Components?**
Class-based components offer several advantages for enterprise applications and remain fully supported by React:

- **Official Support**: React continues to fully support class components (React 19+ and beyond)
- **Backward Compatibility**: No plans to deprecate class components
- **Stability**: Long-term support for existing class-based codebases
- **Predictable Mental Model**: Explicit lifecycle methods easier to reason about in complex components
- **Better Debugging**: Class instances are long-lived objects, easier to inspect in dev tools
- **Familiarity**: Natural for developers from class-heavy languages/frameworks
- **Hook-Free**: Automatically avoid hook rule footguns and dependency array issues

### **When to Choose Class Components**
Class components are ideal for:
- **Enterprise Applications**: Large, complex components with clear lifecycle needs
- **Team Consistency**: When entire codebase or team prefers class-based patterns
- **Legacy Integration**: Maintaining consistency with existing class-based systems
- **Precise Control**: When you need fine-grained lifecycle control (shouldComponentUpdate, componentDidCatch)
- **Error Boundaries**: componentDidCatch has no direct hook equivalent
- **Performance**: PureComponent + shouldComponentUpdate for predictable optimization

### **Modern Class-Based Development**
Build modern-feeling apps without hooks using established patterns:

#### **Container/Presentational Split**
Keep UI components "dumb" (presentational) → logic lives in "smart" container classes

#### **Service Layer Extraction**
Move business logic to plain JavaScript classes outside React components

#### **Higher-Order Components (HOCs)**
Cleanest way to share cross-cutting concerns without hooks

#### **Render Props**
Powerful pattern for sharing stateful behavior in class-based world

#### **Classic State Management**
Redux/MobX/Zustand with connect/observer HOCs still have excellent class support

#### **Lifecycle Methods + Instance Properties**
Use lifecycle methods deliberately and bind methods for clarity

#### **PureComponent + shouldComponentUpdate**
For fine-grained performance control, more predictable than React.memo + manual memoization:

```typescript
class OptimizedComponent extends PureComponent<IOptimizedComponentProps> {
  // PureComponent automatically implements shouldComponentUpdate
  // with a shallow comparison of props and state
  
  render(): ReactNode {
    // This will only re-render if props or state change
    return <div>{this.props.content}</div>;
  }
}
```

### **Avoiding Hook Footguns**
By staying purely in class world, you automatically avoid:
- Wrong dependency arrays
- Stale closures
- Hook rules violations
- Complex useEffect dependency management

### **Basic Class Component Structure**
```typescript
import React, { PureComponent } from 'react';

interface IComponentProps {
  // Component props interface
}

interface IComponentState {
  // Component state interface
}

class ComponentName extends PureComponent<IComponentProps, IComponentState> {
  // 1. Static properties
  static defaultProps: Partial<IComponentProps> = {
    // Default props
  };

  // 2. Private properties
  private service: ServiceType;
  private ref = React.createRef<HTMLDivElement>();

  // 3. Constructor
  constructor(props: IComponentProps) {
    super(props);
    this.state = {
      // Initial state
    };
    
    // 4. Method binding
    this.handleClick = this.handleClick.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  // 5. Lifecycle methods
  componentDidMount(): void {
    // Component mounted
  }

  componentDidUpdate(prevProps: IComponentProps): void {
    // Component updated
  }

  componentWillUnmount(): void {
    // Component will unmount
  }

  // 6. Event handlers
  private handleClick = (): void => {
    // Handle click event
  };

  private handleChange = (value: string): void => {
    // Handle change event
  };

  // 7. Private methods
  private validateInput = (input: string): boolean => {
    // Validate input
    return true;
  };

  private fetchData = async (): Promise<void> => {
    // Fetch data
  };

  // 8. Render helpers
  private renderLoadingState = (): ReactNode => {
    return <div>Loading...</div>;
  };

  private renderErrorState = (error: Error): ReactNode => {
    return <div>Error: {error.message}</div>;
  };

  // 9. Main render method
  render(): ReactNode {
    const { prop1, prop2 } = this.props;
    const { state1, state2 } = this.state;

    return (
      <div ref={this.ref}>
        {/* JSX content */}
      </div>
    );
  }
}

export default ComponentName;
```

---

## 🏗️ CURRENT CONSOLIDATED COMPONENT PATTERNS (Updated March 2026)

### **Standard File Structure**
```
ComponentName/
├── ComponentName.tsx           # Main class component
├── interfaces/
│   └── IComponentName.ts       # TypeScript interfaces
├── styles/
│   └── ComponentName.styles.ts  # Emotion CSS styles
└── index.ts                    # Barrel exports
```

### **Enterprise Class Component Template**
```typescript
/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { IComponentNameProps, IComponentNameState } from './interfaces/IComponentName';
import { createComponentStyles } from './styles/ComponentName.styles';

class ComponentName extends PureComponent<IComponentNameProps, IComponentNameState> {
  static defaultProps: Partial<IComponentNameProps> = {
    variant: 'default',
    size: 'md',
    disabled: false,
    className: '',
    testId: 'component-name'
  };

  constructor(props: IComponentNameProps) {
    super(props);
    this.state = {
      isFocused: false,
      isLoading: false,
      error: null
    };
  }

  // Event handlers
  private handleClick = (event: React.MouseEvent): void => {
    this.props.onClick?.(event);
  };

  private handleFocus = (): void => {
    this.setState({ isFocused: true });
    this.props.onFocus?.();
  };

  private handleBlur = (): void => {
    this.setState({ isFocused: false });
    this.props.onBlur?.();
  };

  // Render helpers
  private renderContent = (): ReactNode => {
    if (this.state.isLoading) {
      return <div>Loading...</div>;
    }

    if (this.state.error) {
      return <div>Error: {this.state.error.message}</div>;
    }

    return this.props.children;
  };

  // Main render method
  render(): ReactNode {
    const { theme, variant, size, disabled, className, testId } = this.props;
    const { isFocused } = this.state;

    const styles = createComponentStyles({
      theme,
      variant,
      size,
      disabled,
      isFocused,
      className
    });

    return (
      <div 
        css={styles}
        className={className}
        data-testid={testId}
        disabled={disabled}
        onClick={this.handleClick}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
      >
        {this.renderContent()}
      </div>
    );
  }
}

export default ComponentName;
```

### **Interface Pattern**
```typescript
// interfaces/IComponentName.ts
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';

export type ComponentVariant = 'default' | 'primary' | 'secondary' | 'outlined' | 'filled';

export interface IComponentNameProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  /** Component variant */
  variant?: ComponentVariant;
  /** Component size */
  size?: ComponentSize;
  /** Disabled state */
  disabled?: boolean;
  /** Custom CSS class */
  className?: string;
  /** Test ID for testing */
  testId?: string;
  /** Click handler */
  onClick?: (event: React.MouseEvent) => void;
  /** Focus handler */
  onFocus?: () => void;
  /** Blur handler */
  onBlur?: () => void;
  /** Child elements */
  children?: ReactNode;
}

export interface IComponentNameState {
  /** Whether component is focused */
  isFocused: boolean;
  /** Whether component is loading */
  isLoading: boolean;
  /** Component error state */
  error: Error | null;
}
```

### **Style Pattern**
```typescript
// styles/ComponentName.styles.ts
import { css } from '@emotion/css';
import { 
  getSpacing, 
  getColor, 
  getTypography, 
  getRadius, 
  getBorderWidth, 
  getTransition, 
  getShadow 
} from '../../utils';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { IComponentNameProps } from '../interfaces/IComponentName';

interface IStyleConfig {
  theme: ThemeTokens;
  variant: ComponentVariant;
  size: ComponentSize;
  disabled: boolean;
  isFocused: boolean;
  className?: string;
}

export const createComponentStyles = (config: IStyleConfig) => {
  const { theme, variant, size, disabled, isFocused, className } = config;

  return css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: ${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')};
    border-radius: ${getRadius(theme, 'md')};
    font-size: ${getTypography(theme, 'fontSize').md};
    font-weight: ${getTypography(theme, 'fontWeight').medium};
    border: ${getBorderWidth(theme, 'sm')} solid;
    transition: ${getTransition(theme, 'fast')};
    cursor: ${disabled ? 'not-allowed' : 'pointer'};
    opacity: ${disabled ? 0.6 : 1};

    /* Variant styles */
    ${variant === 'default' && css`
      background-color: ${getColor(theme, 'background.primary')};
      border-color: ${getColor(theme, 'border.primary')};
      color: ${getColor(theme, 'text.primary')};
    `}

    ${variant === 'primary' && css`
      background-color: ${getColor(theme, 'primary.main')};
      border-color: ${getColor(theme, 'primary.main')};
      color: ${getColor(theme, 'text.inverse')};
    `}

    ${variant === 'outlined' && css`
      background-color: transparent;
      border-color: ${getColor(theme, 'primary.main')};
      color: ${getColor(theme, 'primary.main')};
    `}

    /* Size styles */
    ${size === 'sm' && css`
      padding: ${getSpacing(theme, 'xs')} ${getSpacing(theme, 'sm')};
      font-size: ${getTypography(theme, 'fontSize').sm};
    `}

    ${size === 'lg' && css`
      padding: ${getSpacing(theme, 'md')} ${getSpacing(theme, 'lg')};
      font-size: ${getTypography(theme, 'fontSize').lg};
    `}

    /* State styles */
    ${isFocused && css`
      outline: 2px solid ${getColor(theme, 'primary.main')};
      outline-offset: 2px;
    `}

    ${!disabled && css`
      &:hover {
        ${variant === 'default' && css`
          background-color: ${getColor(theme, 'background.secondary')};
        `}
        
        ${variant === 'primary' && css`
          background-color: ${getColor(theme, 'primary.dark')};
        `}
      }
    `}

    /* Custom class */
    ${className}
  `;
};
```

### **Consolidated Components Examples**

#### **Badge Component Pattern**
```typescript
class Badge extends PureComponent<IBadgeProps, IBadgeState> {
  static defaultProps: Partial<IBadgeProps> = {
    variant: 'default',
    size: 'md',
    shape: 'rounded',
    position: 'top-right',
    dot: false,
    showZero: false,
    maxCount: 99
  };

  render(): ReactNode {
    const { theme, variant, size, shape, position, dot, count, showZero, maxCount } = this.props;
    
    const styles = createUnifiedBadgeStyles({
      theme,
      variant,
      size,
      shape,
      position,
      dot,
      count,
      showZero,
      maxCount
    });

    return (
      <div css={styles.container}>
        {this.props.children}
        <div css={styles.badge}>
          {this.renderBadgeContent()}
        </div>
      </div>
    );
  }
}
```

#### **Input Component Pattern**
```typescript
class Input extends PureComponent<IInputProps, IInputState> {
  static defaultProps: Partial<IInputProps> = {
    type: 'text',
    variant: 'default',
    size: 'md',
    fullWidth: false,
    required: false,
    readOnly: false,
    disabled: false,
    error: false,
    autoFocus: false,
    loading: false,
    multiline: false,
    showCharacterCount: false
  };

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const value = event.target.value;
    this.setState({ characterCount: value.length });
    this.props.onChange?.(event);
  };

  render(): ReactNode {
    const { theme, variant, size, multiline, error, disabled } = this.props;
    
    const styles = createInputStyles({
      theme,
      variant,
      size,
      multiline,
      error,
      disabled,
      isFocused: this.state.isFocused
    });

    return (
      <div css={styles.container}>
        {multiline ? (
          <textarea
            css={styles.input}
            value={this.props.value}
            onChange={this.handleInputChange}
            disabled={disabled}
            {...this.props}
          />
        ) : (
          <input
            css={styles.input}
            type={this.props.type}
            value={this.props.value}
            onChange={this.handleInputChange}
            disabled={disabled}
            {...this.props}
          />
        )}
        {this.renderCharacterCount()}
        {this.renderHelperText()}
      </div>
    );
  }
}
```

---

## 📚 16 Best Practices

### **1. Separate Logic from Rendering**
```typescript
class UserProfile extends PureComponent<IUserProfileProps, IUserProfileState> {
  // ✅ GOOD: Separate business logic
  private calculateUserAge = (): number => {
    const { birthDate } = this.props.user;
    const today = new Date();
    const birth = new Date(birthDate);
    return today.getFullYear() - birth.getFullYear();
  };

  // ✅ GOOD: Separate rendering logic
  private renderUserAge = (): ReactNode => {
    const age = this.calculateUserAge();
    return <span>Age: {age}</span>;
  };

  render(): ReactNode {
    return (
      <div>
        <h1>{this.props.user.name}</h1>
        {this.renderUserAge()}
      </div>
    );
  }
}
```

### **2. Bind Methods in Constructor**
```typescript
class SearchComponent extends PureComponent<ISearchProps, ISearchState> {
  constructor(props: ISearchProps) {
    super(props);
    
    // ✅ GOOD: Bind methods in constructor
    this.handleSearch = this.handleSearch.bind(this);
    this.handleClear = this.handleClear.bind(this);
  }

  private handleSearch = (query: string): void => {
    // Search logic
  };

  private handleClear = (): void => {
    // Clear logic
  };
}
```

### **3. Destructure Props and State**
```typescript
class ProductCard extends PureComponent<IProductCardProps, IProductCardState> {
  render(): ReactNode {
    // ✅ GOOD: Destructure props and state
    const { 
      product: { name, price, description }, 
      onAddToCart,
      className 
    } = this.props;
    
    const { 
      isLoading, 
      error, 
      quantity 
    } = this.state;

    return (
      <div className={className}>
        <h2>{name}</h2>
        <p>${price}</p>
        <p>{description}</p>
        <button onClick={() => onAddToCart(product)}>
          Add to Cart ({quantity})
        </button>
      </div>
    );
  }
}
```

### **4. Group Related Lifecycle Methods**
```typescript
class DataComponent extends PureComponent<IDataProps, IDataState> {
  // ✅ GOOD: Group lifecycle methods by phase
  
  // Mounting phase
  componentDidMount(): void {
    this.loadData();
    this.setupEventListeners();
  }

  // Updating phase
  componentDidUpdate(prevProps: IDataProps): void {
    if (prevProps.id !== this.props.id) {
      this.loadData();
    }
  }

  // Unmounting phase
  componentWillUnmount(): void {
    this.cleanupEventListeners();
  }

  // Private methods
  private loadData = async (): Promise<void> => {
    // Load data logic
  };

  private setupEventListeners = (): void => {
    // Setup listeners
  };

  private cleanupEventListeners = (): void => {
    // Cleanup listeners
  };
}
```

### **5. Break Down into Smaller Components**
```typescript
class ComplexForm extends PureComponent<IComplexFormProps, IComplexFormState> {
  render(): ReactNode {
    return (
      <div>
        <UserSection user={this.props.user} />
        <AddressSection address={this.props.address} />
        <PaymentSection payment={this.props.payment} />
      </div>
    );
  }
}

// ✅ GOOD: Break down into smaller components
class UserSection extends PureComponent<IUserSectionProps> {
  render(): ReactNode {
    return (
      <div>
        <h2>User Information</h2>
        <UserBasicInfo user={this.props.user} />
        <UserPreferences preferences={this.props.user.preferences} />
      </div>
    );
  }
}
```

### **6. Use Default Props and PropTypes**
```typescript
interface IButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: (event: React.MouseEvent) => void;
}

class Button extends PureComponent<IButtonProps> {
  // ✅ GOOD: Default props
  static defaultProps: Partial<IButtonProps> = {
    variant: 'primary',
    size: 'medium',
    disabled: false
  };

  render(): ReactNode {
    const { children, variant, size, disabled, onClick } = this.props;
    
    return (
      <button 
        className={`btn btn-${variant} btn-${size}`}
        disabled={disabled}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }
}
```

### **7. Handle State Updates Immutably**
```typescript
class TodoList extends PureComponent<ITodoListProps, ITodoListState> {
  private addTodo = (text: string): void => {
    // ✅ GOOD: Immutable state update
    this.setState(prevState => ({
      todos: [...prevState.todos, {
        id: Date.now(),
        text,
        completed: false
      }]
    }));
  };

  private toggleTodo = (id: number): void => {
    // ✅ GOOD: Immutable state update
    this.setState(prevState => ({
      todos: prevState.todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    }));
  };
}
```

### **8. Implement Error Boundaries**
```typescript
class ErrorBoundary extends PureComponent<IErrorBoundaryProps, IErrorBoundaryState> {
  constructor(props: IErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): IErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong.</h2>
          <details>
            {this.state.error && this.state.error.toString()}
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### **9. Follow Consistent Naming and Formatting**
```typescript
class UserProfile extends PureComponent<IUserProfileProps, IUserProfileState> {
  // ✅ GOOD: Consistent naming
  private userService: UserService;
  private userRef = React.createRef<HTMLDivElement>();
  private isLoading = false;

  constructor(props: IUserProfileProps) {
    super(props);
    this.userService = new UserService();
  }

  // ✅ GOOD: Consistent method naming
  private fetchUserData = async (): Promise<void> => {
    // Implementation
  };

  private validateUserData = (user: User): boolean => {
    // Implementation
  };

  private renderUserProfile = (): ReactNode => {
    // Implementation
  };
}
```

### **10. Avoid Inline Styles and Logic**
```typescript
class StyledComponent extends PureComponent<IStyledComponentProps> {
  // ✅ GOOD: Use CSS classes instead of inline styles
  private getButtonClassName = (): string => {
    const baseClass = 'btn';
    const variantClass = `btn-${this.props.variant}`;
    const sizeClass = `btn-${this.props.size}`;
    
    return [baseClass, variantClass, sizeClass].join(' ');
  };

  render(): ReactNode {
    return (
      <button className={this.getButtonClassName()}>
        {this.props.children}
      </button>
    );
  }
}
```

### **11. Use React.PureComponent by Default**
```typescript
// ✅ GOOD: Use PureComponent for performance
class ProductCard extends PureComponent<IProductCardProps, IProductCardState> {
  render(): ReactNode {
    return (
      <div className="product-card">
        {/* Component content */}
      </div>
    );
  }
}

// ✅ GOOD: Use Component only when needed
class ComplexComponent extends Component<IComplexComponentProps, IComplexComponentState> {
  shouldComponentUpdate(nextProps: IComplexComponentProps): boolean {
    // Custom update logic
    return nextProps.id !== this.props.id;
  }

  render(): ReactNode {
    return (
      <div className="complex-component">
        {/* Component content */}
      </div>
    );
  }
}
```

### **12. Organize by "The Class Anatomy"**
```typescript
class WellOrganizedComponent extends PureComponent<IProps, IState> {
  // 1. Static properties
  static defaultProps: Partial<IProps> = {};
  static propTypes = {};

  // 2. Private properties
  private service: ServiceType;
  private ref = React.createRef<HTMLDivElement>();

  // 3. Constructor
  constructor(props: IProps) {
    super(props);
    this.state = {};
    this.service = new ServiceType();
    this.handleClick = this.handleClick.bind(this);
  }

  // 4. Lifecycle methods (grouped by phase)
  componentDidMount(): void {}
  componentDidUpdate(): void {}
  componentWillUnmount(): void {}

  // 5. Event handlers
  private handleClick = (): void => {};
  private handleChange = (value: string): void => {};

  // 6. Private methods
  private validateInput = (input: string): boolean => true;
  private fetchData = async (): Promise<void> => {};

  // 7. Render helpers
  private renderLoading = (): ReactNode => <div>Loading...</div>;
  private renderError = (error: Error): ReactNode => <div>Error: {error.message}</div>;

  // 8. Main render method
  render(): ReactNode {
    return <div>{/* JSX content */}</div>;
  }
}
```

### **13. Avoid Anonymous Functions in Render**
```typescript
class BadComponent extends PureComponent<IBadComponentProps> {
  render(): ReactNode {
    return (
      <div>
        {/* ❌ BAD: Anonymous function in render */}
        <button onClick={() => this.handleClick()}>
          Click me
        </button>
      </div>
    );
  }
}

class GoodComponent extends PureComponent<IGoodComponentProps> {
  constructor(props: IGoodComponentProps) {
    super(props);
    this.handleClick = this.handleClick.bind(this);
  }

  private handleClick = (): void => {
    // Handle click
  };

  render(): ReactNode {
    return (
      <div>
        {/* ✅ GOOD: Bound method */}
        <button onClick={this.handleClick}>
          Click me
        </button>
      </div>
    );
  }
}
```

### **14. Leverage Private Class Fields**
```typescript
class ModernComponent extends PureComponent<IModernComponentProps, IModernComponentState> {
  // ✅ GOOD: Private class fields
  #userService = new UserService();
  #isLoading = false;
  #error: Error | null = null;

  // ✅ GOOD: Private methods
  #fetchData = async (): Promise<void> => {
    this.#isLoading = true;
    try {
      const data = await this.#userService.getData();
      this.setState({ data });
    } catch (error) {
      this.#error = error as Error;
    } finally {
      this.#isLoading = false;
    }
  };

  render(): ReactNode {
    return (
      <div>
        {this.#isLoading && <div>Loading...</div>}
        {this.#error && <div>Error: {this.#error.message}</div>}
      </div>
    );
  }
}
```

### **15. Strict TypeScript Interfaces**
```typescript
interface IUserProfileProps {
  user: User;
  onUpdate?: (user: User) => void;
  className?: string;
  testId?: string;
}

interface IUserProfileState {
  isEditing: boolean;
  formData: Partial<User>;
  validationErrors: Record<string, string>;
}

class UserProfile extends PureComponent<IUserProfileProps, IUserProfileState> {
  // ✅ GOOD: Strict TypeScript interfaces
  private handleUpdate = async (updates: Partial<User>): Promise<void> => {
    try {
      const updatedUser = { ...this.props.user, ...updates };
      this.props.onUpdate?.(updatedUser);
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  render(): ReactNode {
    const { user, className, testId } = this.props;
    const { isEditing, formData, validationErrors } = this.state;

    return (
      <div className={className} data-testid={testId}>
        {/* Component content */}
      </div>
    );
  }
}
```

### **16. Debounced State Updates**
```typescript
class SearchComponent extends PureComponent<ISearchProps, ISearchState> {
  private debounceTimer: NodeJS.Timeout | null = null;

  private debouncedSearch = (query: string): void => {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(() => {
      this.performSearch(query);
    }, 300);
  };

  private performSearch = async (query: string): Promise<void> => {
    this.setState({ isLoading: true });
    
    try {
      const results = await this.searchService.search(query);
      this.setState({ results, isLoading: false });
    } catch (error) {
      this.setState({ error: error as Error, isLoading: false });
    }
  };

  componentWillUnmount(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
  }

  render(): ReactNode {
    return (
      <div>
        <input
          type="text"
          onChange={(e) => this.debouncedSearch(e.target.value)}
          placeholder="Search..."
        />
      </div>
    );
  }
}
```

---

## � Component Architecture Patterns

### **Container/Presentational Pattern**
Split components into two: a "container" class component that handles logic (data fetching, state updates, API calls), and a "presentational" class component that focuses solely on rendering UI based on props.

```typescript
// Container class (handles logic)
class UserContainer extends PureComponent<IUserContainerProps, IUserContainerState> {
  constructor(props: IUserContainerProps) {
    super(props);
    this.state = { users: [], loading: true };
  }

  componentDidMount() {
    // Fetch data (decoupled logic)
    fetch('/api/users')
      .then(res => res.json())
      .then(users => this.setState({ users, loading: false }))
      .catch(error => console.error(error));
  }

  render() {
    return <UserList users={this.state.users} loading={this.state.loading} />;
  }
}

// Presentational class (handles only UI)
class UserList extends PureComponent<IUserListProps> {
  render() {
    const { users, loading } = this.props;
    if (loading) return <div>Loading...</div>;
    return (
      <ul>
        {users.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    );
  }
}
```

### **Service Layer Pattern**
Move non-UI logic (API interactions, filtering, validations) into plain JavaScript classes outside React components.

```typescript
// Separate service class (no React imports)
class UserService {
  fetchUsers(): Promise<User[]> {
    return fetch('/api/users').then(res => res.json());
  }

  filterUsers(users: User[], query: string): User[] {
    return users.filter(user => user.name.includes(query));
  }
}

// React class component using service
class UserDashboard extends PureComponent<IUserDashboardProps, IUserDashboardState> {
  private userService: UserService;

  constructor(props: IUserDashboardProps) {
    super(props);
    this.state = { users: [], query: '' };
    this.userService = new UserService();
  }

  componentDidMount() {
    this.userService.fetchUsers()
      .then(users => this.setState({ users }))
      .catch(error => console.error(error));
  }

  private handleSearch = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const query = event.target.value;
    const filtered = this.userService.filterUsers(this.state.users, query);
    this.setState({ query, users: filtered });
  };

  render() {
    return (
      <div>
        <input 
          type="text" 
          onChange={this.handleSearch} 
          value={this.state.query} 
        />
        <ul>
          {this.state.users.map(user => <li key={user.id}>{user.name}</li>)}
        </ul>
      </div>
    );
  }
}
```

### **Higher-Order Components (HOCs)**
HOCs are functions that take a class component and return an enhanced version with injected logic.

```typescript
// HOC function (wraps any class component)
function withDataLoading<T extends IBaseProps>(
  WrappedComponent: React.ComponentType<T>, 
  apiUrl: string
) {
  return class extends PureComponent<T & IDataLoadingState> {
    constructor(props: T & IDataLoadingState) {
      super(props);
      this.state = { data: null, loading: true };
    }

    componentDidMount() {
      fetch(apiUrl)
        .then(res => res.json())
        .then(data => this.setState({ data, loading: false }))
        .catch(error => console.error(error));
    }

    render() {
      return (
        <WrappedComponent 
          {...this.props} 
          data={this.state.data} 
          loading={this.state.loading} 
        />
      );
    }
  };
}

// Your base class component
class ProductList extends PureComponent<IProductListProps> {
  render() {
    const { data, loading } = this.props;
    if (loading) return <div>Loading...</div>;
    return <ul>{data.map(product => <li key={product.id}>{product.name}</li>)}</ul>;
  }
}

// Enhanced version
const EnhancedProductList = withDataLoading(ProductList, '/api/products');
```

### **Render Props Pattern**
Create a class component that encapsulates logic and exposes it via a render prop function.

```typescript
// Logic-sharing class
class DataFetcher extends PureComponent<IDataFetcherProps, IDataFetcherState> {
  constructor(props: IDataFetcherProps) {
    super(props);
    this.state = { data: [], loading: true };
  }

  componentDidMount() {
    fetch(this.props.url)
      .then(res => res.json())
      .then(data => this.setState({ data, loading: false }))
      .catch(error => console.error(error));
  }

  render() {
    // Call the render prop with logic/state
    return this.props.render(this.state);
  }
}

// Consumer class
class ArticleList extends PureComponent<IArticleListProps> {
  render() {
    return (
      <DataFetcher 
        url="/api/articles" 
        render={({ data, loading }: IDataFetcherState) => (
          loading ? 
            <div>Loading...</div> : 
            <ul>
              {data.map(article => <li key={article.id}>{article.title}</li>)}
            </ul>
        )} 
      />
    );
  }
}
```

### **Standard Directory Pattern**
```
ComponentName/
├── index.ts              # Clean barrel exports
├── interfaces/
│   ├── IComponentName.ts     # TypeScript interfaces
│   └── index.ts              # Interface exports
├── styles/
│   ├── ComponentName.styles.ts  # Emotion CSS styles
│   └── index.ts              # Style exports
└── ComponentName.tsx       # Pure component logic
```

### **Interface Separation**
```typescript
// interfaces/IComponentName.ts
export interface IComponentNameProps {
  // Props definition with comprehensive JSDoc
}

export interface IComponentNameState {
  // State definition with type safety
}
```

### **Style Extraction**
```typescript
// styles/ComponentName.styles.ts
import { css } from '@emotion/css';
import { getSpacing, getColor, getRadius } from '../../../utils';
import { ThemeTokens } from '@/core/theming';

export const createComponentStyles = (props: IComponentNameProps & { theme: ThemeTokens }) => css`
  // Enterprise-grade Emotion CSS with theme dependency injection
  padding: ${getSpacing(props.theme, 'md')};
  background-color: ${getColor(props.theme, 'background.primary')};
  border-radius: ${getRadius(props.theme, 'md')};
`;
```

### **Component Purity**
```typescript
// ComponentName.tsx
import { createComponentStyles } from './styles';
import { IComponentNameProps } from './interfaces';

interface IComponentNamePropsWithTheme extends IComponentNameProps {
  theme: ThemeTokens;
}

class ComponentName extends PureComponent<IComponentNamePropsWithTheme> {
  override render() {
    // Pure rendering logic with theme dependency injection
    return <div css={createComponentStyles(this.props)}>...</div>;
  }
}
```

---

## 🏢 Enterprise Integration

### **Theme Integration**
```typescript
// Theme utility functions
import { 
  getSpacing, 
  getColor, 
  getTypography, 
  getRadius, 
  getShadow, 
  getTransition 
} from '../../../utils';

// Component with theme integration
class ThemedComponent extends PureComponent<IComponentProps> {
  private getStyles = () => {
    return css`
      padding: ${getSpacing(this.props.theme, 'md')};
      background-color: ${getColor(this.props.theme, 'background.primary')};
      border-radius: ${getRadius(this.props.theme, 'md')};
      transition: ${getTransition(this.props.theme, 'fast')};
    `;
  };

  render(): ReactNode {
    return (
      <div className={this.getStyles()}>
        {this.props.children}
      </div>
    );
  }
}
```

### **Dependency Injection**
```typescript
// Service injection through constructor
class ServiceComponent extends PureComponent<IServiceComponentProps> {
  constructor(
    props: IServiceComponentProps,
    @Inject(TYPES.AUTH_SERVICE) private authService: IAuthService
  ) {
    super(props);
  }

  private handleAuth = async (): Promise<void> => {
    try {
      await this.authService.authenticate(this.props.credentials);
    } catch (error) {
      console.error('Authentication failed:', error);
    }
  };

  render(): ReactNode {
    return (
      <div>
        <button onClick={this.handleAuth}>
          Authenticate
        </button>
      </div>
    );
  }
}
```

### **Error Handling**
```typescript
class ErrorHandlingComponent extends PureComponent<IErrorHandlingProps> {
  constructor(props: IErrorHandlingProps) {
    super(props);
    this.state = {
      error: null,
      hasError: false
    };
  }

  static getDerivedStateFromError(error: Error): IErrorHandlingState {
    return {
      error,
      hasError: true
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Component error:', error, errorInfo);
    // Log to error service
    this.errorService.logError(error, errorInfo);
  }

  private retry = (): void => {
    this.setState({ error: null, hasError: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h2>Something went wrong</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={this.retry}>Retry</button>
        </div>
      );
    }

    return this.props.children;
  }
```

```typescript
// BEFORE: Basic Class Component (for comparison only)
class UserProfile extends React.Component<IUserProfileProps> {
  constructor(props: IUserProfileProps) {
    super(props);
    this.state = {
      isEditing: false,
      formData: {}
    };
  }

  private handleEdit = (): void => {
    this.setState({ 
      isEditing: true,
      formData: this.props.user 
    });
  };

  private handleSave = (): void => {
    this.props.onUpdate(this.state.formData);
    this.setState({ isEditing: false });
  };

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState(prevState => ({
      formData: { ...prevState.formData, name: event.target.value }
    }));
  };

  render() {
    const { isEditing, formData } = this.state;
    const { user } = this.props;

    return (
      <div>
        {isEditing ? (
          <input
            value={formData.name || ''}
            onChange={this.handleInputChange}
          />
        ) : (
          <span>{user.name}</span>
        )}
        <button onClick={isEditing ? this.handleSave : this.handleEdit}>
          {isEditing ? 'Save' : 'Edit'}
        </button>
      </div>
    );
  }
}

// AFTER: Enhanced Class Component (recommended approach)
class UserProfile extends React.PureComponent<IUserProfileProps, IUserProfileState> {
  constructor(props: IUserProfileProps) {
    super(props);
    this.state = {
      isEditing: false,
      formData: {},
      validationErrors: {},
      isLoading: false
    };
  }

  public componentDidMount(): void {
    // Initialize form data when component mounts
    if (this.props.user) {
      this.setState({ formData: this.props.user });
    }
  }

  public componentDidUpdate(prevProps: IUserProfileProps): void {
    // Update form data if user prop changes
    if (prevProps.user !== this.props.user) {
      this.setState({ formData: this.props.user });
    }
  }

  private handleEdit = (): void => {
    this.setState({ 
      isEditing: true,
      validationErrors: {}
    });
  };

  private handleSave = async (): Promise<void> => {
    try {
      this.setState({ isLoading: true });
      
      // Validate form data
      const errors = this.validateFormData(this.state.formData);
      if (Object.keys(errors).length > 0) {
        this.setState({ validationErrors: errors });
        return;
      }

      // Save changes
      await this.props.onUpdate(this.state.formData);
      this.setState({ isEditing: false, validationErrors: {} });
    } catch (error) {
      console.error('Failed to save user profile:', error);
    } finally {
      this.setState({ isLoading: false });
    }
  };

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = event.target;
    this.setState(prevState => ({
      formData: { ...prevState.formData, [name]: value },
      validationErrors: { ...prevState.validationErrors, [name]: undefined }
    }));
  };

  private validateFormData = (formData: Partial<User>): Record<string, string> => {
    const errors: Record<string, string> = {};
    
    if (!formData.name || formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters long';
    }
    
    return errors;
  };

  private renderError = (fieldName: string): React.ReactNode => {
    const error = this.state.validationErrors[fieldName];
    return error ? <span className="error">{error}</span> : null;
  };

  public render(): React.ReactNode {
    const { isEditing, formData, isLoading } = this.state;
    const { user } = this.props;

    return (
      <div className="user-profile">
        {isEditing ? (
          <div className="edit-form">
            <input
              name="name"
              value={formData.name || ''}
              onChange={this.handleInputChange}
              disabled={isLoading}
              className="form-input"
            />
            {this.renderError('name')}
          </div>
        ) : (
          <span className="user-name">{user.name}</span>
        )}
        
        <button 
          onClick={isEditing ? this.handleSave : this.handleEdit}
          disabled={isLoading}
          className="btn btn-primary"
        >
          {isLoading ? 'Saving...' : (isEditing ? 'Save' : 'Edit')}
        </button>
      </div>
    );
  }
}
```

---

## 🔄 Modern Class-Based Development with Core Libraries

### **Core Query Integration with Class Components**

Since you cannot use `useQuery` directly in class components, use these patterns with your existing `@quiet-space/core-data-service`:

#### **Core Query Service Integration**
```typescript
// Using @quiet-space/core-data-service
import { createQuery, IQuery } from '@quiet-space/core-data-service';
import { userApi } from '@/shared/api';

class UserListContainer extends PureComponent<IUserListProps, IUserListState> {
  private userQuery: IQuery<User[], { page: number }>;

  constructor(props: IUserListProps) {
    super(props);
    
    // Create query using core service
    this.userQuery = createQuery(
      (params) => userApi.getUsers(params?.page || 1),
      {
        cache: true,
        cacheTTL: 5 * 60 * 1000, // 5 minutes
        retryAttempts: 3,
        retryDelay: 1000
      }
    );
    
    this.state = { 
      users: [], 
      loading: true, 
      error: null,
      page: 1 
    };
  }

  componentDidMount() {
    this.loadUsers();
  }

  private loadUsers = async (): Promise<void> => {
    this.setState({ loading: true, error: null });
    
    try {
      const users = await this.userQuery.execute({ page: this.state.page });
      this.setState({ users, loading: false });
    } catch (error) {
      this.setState({ error: error as Error, loading: false });
    }
  };

  private handlePageChange = (page: number): void => {
    this.setState({ page }, () => {
      this.loadUsers();
    });
  };

  render() {
    const { users, loading, error } = this.state;
    
    return (
      <UserList
        users={users}
        loading={loading}
        error={error}
        onPageChange={this.handlePageChange}
      />
    );
  }
}
```

#### **Query Wrapper Component Pattern (Alternative: Class-Based Wrapper)**
```typescript
// components/query/QueryWrapper.tsx - Class-based wrapper without hooks
import { IQuery } from '@quiet-space/core-data-service';

interface IQueryWrapperProps<T, P> {
  query: IQuery<T, P>;
  params?: P;
  children: (result: { data: T | null; loading: boolean; error: Error | null }) => ReactNode;
}

export class QueryWrapper<T, P> extends PureComponent<IQueryWrapperProps<T, P>, IQueryWrapperState> {
  private isMounted = false;
  private currentRequestId = 0;

  constructor(props: IQueryWrapperProps<T, P>) {
    super(props);
    this.state = {
      data: null,
      loading: false,
      error: null
    };
  }

  componentDidMount() {
    this.isMounted = true;
    this.executeQuery();
  }

  componentDidUpdate(prevProps: IQueryWrapperProps<T, P>) {
    if (prevProps.query !== this.props.query || prevProps.params !== this.props.params) {
      this.executeQuery();
    }
  }

  componentWillUnmount() {
    this.isMounted = false;
  }

  private executeQuery = async (): Promise<void> => {
    const requestId = ++this.currentRequestId;
    
    if (!this.isMounted) return;
    
    this.setState({ loading: true, error: null });
    
    try {
      const result = await this.props.query.execute(this.props.params);
      
      // Only update if this is the latest request
      if (requestId === this.currentRequestId && this.isMounted) {
        this.setState({ data: result, loading: false });
      }
    } catch (err) {
      if (requestId === this.currentRequestId && this.isMounted) {
        this.setState({ error: err as Error, loading: false });
      }
    }
  };

  render() {
    return this.props.children(this.state);
  }
}

// Usage in Class Component
class ProductListContainer extends PureComponent<IProductListProps, IProductListState> {
  private productQuery: IQuery<Product[], { category: string }>;

  constructor(props: IProductListProps) {
    super(props);
    
    this.productQuery = createQuery(
      (params) => productApi.getProducts(params?.category),
      { cache: true, cacheTTL: 10 * 60 * 1000 }
    );
    
    this.state = { products: [], loading: true };
  }

  render() {
    return (
      <QueryWrapper query={this.productQuery} params={{ category: this.props.category }}>
        {({ data, loading, error }) => (
          <ProductList
            products={data || []}
            loading={loading}
            error={error}
          />
        )}
      </QueryWrapper>
    );
  }
}
```

#### **Direct Query Usage in Class Components (No Hooks)**
```typescript
// Direct usage without any wrapper components
class UserListContainer extends PureComponent<IUserListProps, IUserListState> {
  private userQuery: IQuery<User[], { page: number }>;
  private isMounted = false;

  constructor(props: IUserListProps) {
    super(props);
    
    this.userQuery = createQuery(
      (params) => userApi.getUsers(params?.page || 1),
      {
        cache: true,
        cacheTTL: 5 * 60 * 1000,
        retryAttempts: 3,
        retryDelay: 1000
      }
    );
    
    this.state = { 
      users: [], 
      loading: true, 
      error: null,
      page: 1 
    };
  }

  componentDidMount() {
    this.isMounted = true;
    this.loadUsers();
  }

  componentWillUnmount() {
    this.isMounted = false;
  }

  private loadUsers = async (): Promise<void> => {
    if (!this.isMounted) return;
    
    this.setState({ loading: true, error: null });
    
    try {
      const users = await this.userQuery.execute({ page: this.state.page });
      
      if (this.isMounted) {
        this.setState({ users, loading: false });
      }
    } catch (error) {
      if (this.isMounted) {
        this.setState({ error: error as Error, loading: false });
      }
    }
  };

  private handlePageChange = (page: number): void => {
    this.setState({ page }, () => {
      this.loadUsers();
    });
  };

  private handleRefresh = (): void => {
    // Invalidate cache and reload
    this.userQuery.invalidateCache({ page: this.state.page });
    this.loadUsers();
  };

  private handleClearCache = (): void => {
    // Clear all cache for this query
    this.userQuery.clearCache();
    this.loadUsers();
  };

  render() {
    const { users, loading, error } = this.state;
    
    return (
      <UserList
        users={users}
        loading={loading}
        error={error}
        onPageChange={this.handlePageChange}
        onRefresh={this.handleRefresh}
        onClearCache={this.handleClearCache}
      />
    );
  }
}
```

#### **Advanced Query Management in Class Components**
```typescript
// Advanced usage with multiple queries and cache management
class AdvancedDataManager extends PureComponent<IAdvancedDataProps, IAdvancedDataState> {
  private userQuery: IQuery<User[], { page: number }>;
  private productQuery: IQuery<Product[], { category: string }>;
  private isMounted = false;

  constructor(props: IAdvancedDataProps) {
    super(props);
    
    this.userQuery = createQuery(
      (params) => userApi.getUsers(params?.page || 1),
      { cache: true, cacheTTL: 5 * 60 * 1000 }
    );
    
    this.productQuery = createQuery(
      (params) => productApi.getProducts(params?.category),
      { cache: true, cacheTTL: 10 * 60 * 1000 }
    );
    
    this.state = {
      users: [],
      products: [],
      loading: false,
      error: null,
      cacheStats: { userQuery: {}, productQuery: {} }
    };
  }

  componentDidMount() {
    this.isMounted = true;
    this.loadAllData();
    this.updateCacheStats();
  }

  componentWillUnmount() {
    this.isMounted = false;
  }

  private loadAllData = async (): Promise<void> => {
    if (!this.isMounted) return;
    
    this.setState({ loading: true, error: null });
    
    try {
      // Execute multiple queries in parallel
      const [users, products] = await Promise.all([
        this.userQuery.execute({ page: 1 }),
        this.productQuery.execute({ category: 'all' })
      ]);
      
      if (this.isMounted) {
        this.setState({ 
          users, 
          products, 
          loading: false 
        });
      }
    } catch (error) {
      if (this.isMounted) {
        this.setState({ error: error as Error, loading: false });
      }
    }
  };

  private updateCacheStats = (): void => {
    this.setState({
      cacheStats: {
        userQuery: this.userQuery.getCacheStats(),
        productQuery: this.productQuery.getCacheStats()
      }
    });
  };

  private handleInvalidateUserCache = (): void => {
    this.userQuery.invalidateCache();
    this.loadAllData();
  };

  private handleInvalidateProductCache = (): void => {
    this.productQuery.invalidateCache();
    this.loadAllData();
  };

  private handleClearAllCache = (): void => {
    this.userQuery.clearCache();
    this.productQuery.clearCache();
    this.updateCacheStats();
    this.loadAllData();
  };

  render() {
    const { users, products, loading, error, cacheStats } = this.state;
    
    return (
      <div>
        <CacheStats stats={cacheStats} />
        <UserList users={users} loading={loading} error={error} />
        <ProductList products={products} loading={loading} error={error} />
        <CacheControls 
          onInvalidateUsers={this.handleInvalidateUserCache}
          onInvalidateProducts={this.handleInvalidateProductCache}
          onClearAll={this.handleClearAllCache}
        />
      </div>
    );
  }
}
```

### **Core Store Integration with Class Components**

Using your existing Zustand stores from `@quiet-space` packages:

```typescript
// Using existing store pattern
import { useFeedUIStore } from '@/features/feed/application/stores';

class FeedContainer extends PureComponent<IFeedContainerProps, IFeedContainerState> {
  private unsubscribe: (() => void) | null = null;
  private store = useFeedUIStore.getState();

  constructor(props: IFeedContainerProps) {
    super(props);
    this.state = { 
      store: this.store,
      posts: [],
      loading: false 
    };
  }

  componentDidMount() {
    // Subscribe to store changes
    this.unsubscribe = useFeedUIStore.subscribe(
      (newState) => this.setState({ store: newState })
    );
    
    // Load initial data
    this.loadFeed();
  }

  componentWillUnmount() {
    this.unsubscribe?.();
  }

  private loadFeed = async (): Promise<void> => {
    this.setState({ loading: true });
    
    try {
      // Use store methods for UI state
      this.store.setIsLoading(true);
      
      // Load posts using core query service
      const posts = await this.feedQuery.execute();
      
      this.setState({ posts, loading: false });
      this.store.setIsLoading(false);
    } catch (error) {
      this.setState({ error: error as Error, loading: false });
      this.store.setError(error.message);
    }
  };

  private handleCreatePost = async (postData: ICreatePostData): Promise<void> => {
    try {
      this.store.setHasPendingOperations(true);
      
      // Optimistic update
      const optimisticPost = { ...postData, id: 'temp-' + Date.now() };
      this.store.addOptimisticUpdate({
        id: optimisticPost.id,
        type: 'create',
        timestamp: new Date(),
        data: optimisticPost
      });
      
      // Create post
      const createdPost = await this.postApi.createPost(postData);
      
      // Update store with real data
      this.store.removeOptimisticUpdate(optimisticPost.id);
      this.setState(prevState => ({
        posts: [createdPost, ...prevState.posts]
      }));
      
      this.store.setHasPendingOperations(false);
    } catch (error) {
      this.store.setError(error.message);
      this.store.setHasPendingOperations(false);
    }
  };

  render() {
    const { store, posts, loading } = this.state;
    
    return (
      <FeedComponent
        posts={posts}
        loading={loading}
        isCreatePostFormOpen={store.isCreatePostFormOpen}
        activeFilter={store.activeFilter}
        searchQuery={store.searchQuery}
        onCreatePost={this.handleCreatePost}
        onToggleCreateForm={() => this.store.setIsCreatePostFormOpen(!store.isCreatePostFormOpen)}
        onFilterChange={(filter) => this.store.setActiveFilter(filter)}
        onSearchChange={(query) => this.store.setSearchQuery(query)}
      />
    );
  }
}
```

### **Core API Client Integration**

Using your existing `@quiet-space/core-network` API client:

```typescript
// services/apiService.ts
import { ApiClient } from '@quiet-space/core-network';

class ApiService {
  private client: ApiClient;

  constructor() {
    this.client = new ApiClient({
      baseURL: '/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      },
      retryConfig: {
        maxAttempts: 3,
        retryDelay: 1000,
        exponentialBackoff: true
      }
    });
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.client.get(endpoint);
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.client.post(endpoint, data);
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    return this.client.put(endpoint, data);
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.client.delete(endpoint);
  }
}

// Usage in Class Component
class DataManager extends PureComponent<IDataManagerProps, IDataManagerState> {
  private apiService: ApiService;

  constructor(props: IDataManagerProps) {
    super(props);
    this.apiService = new ApiService();
    this.state = { data: null, loading: false, error: null };
  }

  componentDidMount() {
    this.loadData();
  }

  private loadData = async (): Promise<void> => {
    this.setState({ loading: true, error: null });
    
    try {
      const data = await this.apiService.get(this.props.endpoint);
      this.setState({ data, loading: false });
    } catch (error) {
      this.setState({ error: error as Error, loading: false });
    }
  };

  render() {
    const { data, loading, error } = this.state;
    
    return (
      <div>
        {loading && <div>Loading...</div>}
        {error && <div>Error: {error.message}</div>}
        {data && <DataDisplay data={data} />}
      </div>
    );
  }
}
```

## ⚡ Performance Optimization

### **PureComponent Usage**
```typescript
class OptimizedComponent extends PureComponent<IOptimizedComponentProps> {
  // PureComponent automatically implements shouldComponentUpdate
  // with a shallow comparison of props and state
  
  render(): ReactNode {
    // This will only re-render if props or state change
    return <div>{this.props.content}</div>;
  }
}
```

### **Memoization Techniques**
```typescript
class MemoizedComponent extends PureComponent<IMemoizedComponentProps, IMemoizedComponentState> {
  // Memoize expensive calculations
  private expensiveCalculation = (data: any[]): any => {
    // Expensive computation
    return data.reduce((sum, item) => sum + item.value, 0);
  };

  render(): ReactNode {
    const { data } = this.props;
    
    // Only re-calculate if data changes
    const result = this.expensiveCalculation(data);
    
    return <div>Total: {result}</div>;
  }
}
```

### **Lazy Loading**
```typescript
class LazyLoadingComponent extends PureComponent<ILazyLoadingProps, ILazyLoadingState> {
  constructor(props: ILazyLoadingProps) {
    super(props);
    this.state = {
      component: null,
      isLoading: false
    };
  }

  private loadComponent = async (): Promise<void> => {
    this.setState({ isLoading: true });
    
    try {
      const module = await import('./HeavyComponent');
      this.setState({ 
        component: module.default,
        isLoading: false 
      });
    } catch (error) {
      this.setState({ isLoading: false });
    }
  };

  render(): ReactNode {
    const { component, isLoading } = this.state;
    const { trigger } = this.props;

    if (trigger && !component && !isLoading) {
      this.loadComponent();
      return <div>Loading component...</div>;
    }

    if (isLoading) {
      return <div>Loading...</div>;
    }

    if (component) {
      const LazyComponent = component;
      return <LazyComponent />;
    }

    return <div>Click to load component</div>;
  }
}
```

---

## 🧪 Testing Class Components

### **Unit Testing**
```typescript
describe('UserProfile', () => {
  let mockUserService: jest.Mocked<UserService>;
  let defaultProps: IUserProfileProps;

  beforeEach(() => {
    mockUserService = createMockUserService();
    defaultProps = {
      user: {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com'
      },
      userService: mockUserService
    };
  });

  it('should render user profile correctly', () => {
    const wrapper = mount(<UserProfile {...defaultProps} />);
    
    expect(wrapper.find('h1').text()).toBe('John Doe');
    expect(wrapper.find('p').text()).toBe('john@example.com');
  });

  it('should handle edit mode', () => {
    const wrapper = mount(<UserProfile {...defaultProps} />);
    
    wrapper.find('button').simulate('click');
    
    expect(wrapper.state('isEditing')).toBe(true);
    expect(wrapper.find('input').exists()).toBe(true);
  });

  it('should call onUpdate when saving', () => {
    const onUpdate = jest.fn();
    const wrapper = mount(<UserProfile {...defaultProps} onUpdate={onUpdate} />);
    
    wrapper.find('button').simulate('click'); // Enter edit mode
    wrapper.find('input').simulate('change', { target: { value: 'Jane Doe' } });
    wrapper.find('button').simulate('click'); // Save
    
    expect(onUpdate).toHaveBeenCalledWith({
      ...defaultProps.user,
      name: 'Jane Doe'
    });
  });
});
```

### **Integration Testing**
```typescript
describe('UserProfile Integration', () => {
  it('should integrate with user service', async () => {
    const mockUserService = new MockUserService();
    const user = await mockUserService.getUser('1');
    
    const wrapper = mount(<UserProfile user={user} userService={mockUserService} />);
    
    expect(wrapper.find('h1').text()).toBe(user.name);
  });
});
```

### **Snapshot Testing**
```typescript
describe('UserProfile Snapshots', () => {
  it('should match snapshot', () => {
    const wrapper = mount(<UserProfile {...defaultProps} />);
    expect(wrapper).toMatchSnapshot();
  });
});
```

---

## 🎯 Real-World Examples

### **Button Component**
```typescript
interface IButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  onClick?: (event: React.MouseEvent) => void;
  className?: string;
  theme?: ThemeTokens;
}

interface IButtonState {
  isPressed: boolean;
}

class Button extends PureComponent<IButtonProps, IButtonState> {
  static defaultProps: Partial<IButtonProps> = {
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false
  };

  constructor(props: IButtonProps) {
    super(props);
    this.state = { isPressed: false };
    this.handleClick = this.handleClick.bind(this);
    this.handleMouseDown = this.handleMouseDown.bind(this);
    this.handleMouseUp = this.handleMouseUp.bind(this);
  }

  private handleClick = (event: React.MouseEvent): void => {
    if (!this.props.disabled && !this.props.loading) {
      this.props.onClick?.(event);
    }
  };

  private handleMouseDown = (): void => {
    this.setState({ isPressed: true });
  };

  private handleMouseUp = (): void => {
    this.setState({ isPressed: false });
  };

  private getButtonStyles = (): string => {
    const { variant, size, disabled, loading, theme } = this.props;
    const { isPressed } = this.state;

    return css`
      padding: ${getSpacing(theme, getSizeSpacing(size))};
      background-color: ${getButtonColor(variant, disabled, isPressed, theme)};
      border-radius: ${getRadius(theme, 'md')};
      border: none;
      cursor: ${disabled || loading ? 'not-allowed' : 'pointer'};
      opacity: ${disabled ? 0.6 : 1};
      transition: all 0.2s ease;
      
      &:hover {
        transform: ${!disabled && !loading ? 'translateY(-2px)' : 'none'};
        box-shadow: ${!disabled && !loading ? `0 4px 12px ${getShadowColor(variant, theme)}` : 'none'};
      }
      
      &:active {
        transform: ${!disabled && !loading ? 'translateY(0)' : 'none'};
      }
      
      ${getResponsiveStyles(theme)}
    `;
  };

  render(): ReactNode {
    const { children, disabled, loading, className } = this.props;

    return (
      <button
        className={`${this.getButtonStyles()} ${className || ''}`}
        disabled={disabled || loading}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onClick={this.handleClick}
      >
        {loading ? 'Loading...' : children}
      </button>
    );
  }
}

// Helper functions
const getSizeSpacing = (size: string): string => {
  const sizeMap = {
    xs: 'xs',
    sm: 'sm',
    md: 'md',
    lg: 'lg',
    xl: 'xl'
  };
  return sizeMap[size] || 'md';
};

const getButtonColor = (variant: string, disabled: boolean, pressed: boolean, theme: ThemeTokens): string => {
  if (disabled) return getColor(theme, 'neutral.300');
  if (pressed) return getColor(theme, `${variant}.600`);
  return getColor(theme, `${variant}.500`);
};

const getShadowColor = (variant: string, theme: ThemeTokens): string => {
  return getColor(theme, `${variant}.200`);
};

const getResponsiveStyles = (theme: ThemeTokens): string => {
  return css`
    @media (max-width: ${getBreakpoint(theme, 'sm')}) {
      padding: ${getSpacing(theme, 'sm')};
      font-size: ${getTypography(theme, 'sm')};
    }
    
    @media (min-width: ${getBreakpoint(theme, 'lg')}) {
      padding: ${getSpacing(theme, 'lg')};
      font-size: ${getTypography(theme, 'lg')};
    }
  `;
};
```

### **Form Component**
```typescript
interface IFormProps {
  onSubmit: (data: FormData) => void;
  initialValues?: FormData;
  validation?: ValidationSchema;
  children: ReactNode;
  theme?: ThemeTokens;
}

interface IFormState {
  data: FormData;
  errors: Record<string, string>;
  isSubmitting: boolean;
}

class Form extends PureComponent<IFormProps, IFormState> {
  constructor(props: IFormProps) {
    super(props);
    this.state = {
      data: props.initialValues || {},
      errors: {},
      isSubmitting: false
    };
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  private handleChange = (field: string, value: string): void => {
    this.setState(prevState => ({
      data: { ...prevState.data, [field]: value },
      errors: { ...prevState.errors, [field]: '' }
    }));
  };

  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();
    
    this.setState({ isSubmitting: true });

    try {
      await this.props.onSubmit(this.state.data);
    } catch (error) {
      this.setState({ errors: { submit: error.message } });
    } finally {
      this.setState({ isSubmitting: false });
    }
  };

  private getFormStyles = (): string => {
    const { theme } = this.props;

    return css`
      display: flex;
      flex-direction: column;
      gap: ${getSpacing(theme, 'md')};
      padding: ${getSpacing(theme, 'lg')};
      background-color: ${getColor(theme, 'background.primary')};
      border-radius: ${getRadius(theme, 'lg')};
      box-shadow: ${getShadow(theme, 'md')};
      
      ${getResponsiveStyles(theme)}
    `;
  };

  render(): ReactNode {
    const { data, errors, isSubmitting } = this.state;
    const { children, theme } = this.props;

    return (
      <form className={this.getFormStyles()} onSubmit={this.handleSubmit}>
        {React.Children.map(children, child => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, {
              value: data[child.props.name] || '',
              error: errors[child.props.name] || '',
              onChange: (value: string) => this.handleChange(child.props.name, value),
              theme
            });
          }
          return child;
        })}
        
        {errors.submit && (
          <div className="error-message">
            {errors.submit}
          </div>
        )}
        
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    );
  }
}
```

---

## 📚 Additional Resources

### **Related Documentation**
- [Enterprise Architecture Patterns Guide](./ENTERPRISE_PATTERNS_GUIDE.md)
- [Component Design Principles](./COMPONENT_DESIGN_PRINCIPLES.md)
- [Best Practices Guide](./BEST_PRACTICES.md)
- [Developer Onboarding](./DEVELOPER_ONBOARDING.md)

### **Tools and Utilities**
- **React DevTools**: Component debugging
- **React Testing Library**: Component testing
- **Storybook**: Component development
- **TypeScript**: Type safety and IntelliSense

### **Quick Reference**
- **16 Best Practices**: Follow all listed practices
- **Component Anatomy**: Use the standard structure
- **Performance**: Always use PureComponent
- **Testing**: Write comprehensive tests
- **Documentation**: Include JSDoc for all public APIs

---

**Last Updated**: February 23, 2026  
**Version**: 1.0.0  
**Consolidated From**: Multiple scattered documents  
**Coverage**: Complete class-based component guidelines

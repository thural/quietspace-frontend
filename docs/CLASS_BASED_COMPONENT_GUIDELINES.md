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
Class-based components offer several advantages for enterprise applications:
- **Better State Management**: Explicit state management with lifecycle methods
- **Cleaner Architecture**: Clear separation of concerns with method organization
- **Enhanced Debugging**: Better stack traces and debugging capabilities
- **Performance Optimization**: PureComponent for efficient re-rendering
- **Type Safety**: Strong TypeScript integration with interfaces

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

## 🏗️ Component Architecture Patterns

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
}
```

---

## 🔄 Migration Strategies

### **From Functional to Class-Based**
```typescript
// BEFORE: Functional Component
const UserProfile = ({ user, onUpdate }: IUserProfileProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  const handleEdit = () => {
    setIsEditing(true);
    setFormData(user);
  };

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  return (
    <div>
      {isEditing ? (
        <input
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      ) : (
        <span>{user.name}</span>
      )}
      <button onClick={isEditing ? handleSave : handleEdit}>
        {isEditing ? 'Save' : 'Edit'}
      </button>
    </div>
  );
};

// AFTER: Class-Based Component
class UserProfile extends PureComponent<IUserProfileProps, IUserProfileState> {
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

  render(): ReactNode {
    const { user } = this.props;
    const { isEditing, formData } = this.state;

    return (
      <div>
        {isEditing ? (
          <input
            value={formData.name || ''}
            onChange={(e) => this.setState(prevState => ({
              ...prevState,
              formData: { ...prevState.formData, name: e.target.value }
            }))}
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
```

---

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

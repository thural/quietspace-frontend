# TypeScript Guidelines

## 🎯 **Overview**

Comprehensive **Java-like TypeScript configuration and best practices** for the QuietSpace Frontend project, ensuring strict typing, class-first architecture, and enterprise-grade code maintainability. This guide emphasizes explicit types, access modifiers, and Java-style syntax patterns.

---

## 📋 **Table of Contents**

1. [Configuration](#configuration)
2. [Java-Like Type Safety](#java-like-type-safety)
3. [Class-Based Component Patterns](#class-based-component-patterns)
4. [Interface Design Patterns](#interface-design-patterns)
5. [Best Practices](#best-practices)
6. [Common Pitfalls](#common-pitfalls)
7. [Advanced Patterns](#advanced-patterns)
8. [Migration Guide](#migration-guide)

---

## ⚙️ **Configuration**

### **tsconfig.json for Java-Like Development**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["DOM", "DOM.Iterable", "ES6"],
    "allowSyntheticDefaultImports": false,
    "esModuleInterop": true,
    "allowJs": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noImplicitThis": true,
    "alwaysStrict": true,
    "noImplicitReturns": true,
    "noUnusedLocals": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "moduleResolution": "node",
    "baseUrl": "./src",
    "paths": {
      "@/*": ["./src/*"],
      "@quiet-space/*": ["./packages/@quiet-space/*"]
    },
    "resolveJsonModule": true,
    "allowImportingTsExtensions": [".ts", ".tsx"],
    "isolatedModules": true,
    "module": "ESNext",
    "jsx": "react-jsx",
    "jsxFactory": "react"
  },
  "include": ["src/**/*"],
  "exclude": [
    "node_modules",
    "dist",
    "**/*.test.ts",
    "**/*.spec.ts",
    "**/*.stories.tsx"
  ]
}
```

**Key Java-Like Settings:**
- `"strict": true` - Enforces Java-like strict typing
- `"noImplicitAny": true` - Eliminates loose typing like Java's strict types
- `"strictNullChecks": true` - Java-style null safety
- `"noImplicitThis": true` - Explicit `this` binding like Java
- `"alwaysStrict": true` - Java-style strict mode

### **Environment Variables**
```typescript
// .env.local
NODE_ENV=development
API_BASE_URL=http://localhost:3000/api
JWT_SECRET=your-jwt-secret-key
```

---

## ☕ **Java-Like Type Safety**

### **Core Java-Like Principles**
- **Explicit Typing**: All variables and functions must have explicit types like Java
- **No Implicit Any**: Avoid `any` type - use strict typing like Java's static types
- **Null Safety**: Handle null and undefined explicitly like Java's NullPointerException
- **Type Guards**: Use type guards for runtime type checking
- **Interface Segregation**: Create small, focused interfaces like Java interfaces
- **Generic Types**: Use generics for reusable components like Java generics
- **Explicit Access Modifiers**: Use `public`, `private`, `protected` like Java

### **Java-Like Type Safety Techniques**
```typescript
// ✅ Good: Explicit interface with Java-like access modifiers
public interface IComponentProps {
  public readonly className?: string;
  public readonly children?: React.ReactNode;
  public readonly onClick?: () => void;
}

// ✅ Good: Type guards for runtime safety like Java's instanceof
public const processValue = (value: string | null): string => {
  return value ?? 'default';
};

// ✅ Good: Discriminated unions like Java's enums
public type Theme = 'light' | 'dark' | 'auto';

public interface IThemeContext {
  public readonly theme: Theme;
  public toggleTheme(): void;
}

// ✅ Good: Generic utility functions like Java generics
public function createRepository<T>(): IRepository<T> {
  return new Repository<T>();
}
```

### **Java-Like Advanced Type Patterns**
```typescript
// ✅ Good: Conditional types like Java's generic constraints
public type ApiResponse<T> = 
  | { success: true; data: T }
  | { success: false; error: string };

// ✅ Good: Utility types with constraints like Java bounded types
public interface IValidatedInput<T extends Record<string, any>> {
  public readonly [K in keyof T]: T[K] extends IValidatedInput<T[K]>;
}

// ✅ Good: Builder pattern like Java's StringBuilder
public class QueryBuilder<T> {
  private readonly conditions: Array<(item: T) => boolean> = [];
  
  public where(condition: (item: T) => boolean): this {
    this.conditions.push(condition);
    return this;
  }
  
  public select(fields: (keyof T)[]): this {
    return this.conditions.reduce((query, item) => {
      return query(item) ? item : null;
    }, {} as Record<keyof T, T | null>);
  }
}
```

---

## �️ **Class-Based Component Patterns**

### **Java-Like Class Components**
Prefer class components over functional components for enterprise-grade applications with explicit access modifiers and lifecycle methods.

```typescript
// ✅ Good: Java-like class component with explicit access modifiers
public class Button extends React.Component<IButtonProps, IButtonState> {
  private readonly clickHandler: () => void;
  
  constructor(props: IButtonProps) {
    super(props);
    this.state = {
      isPressed: false,
      isLoading: false
    };
    
    this.clickHandler = this.handleClick.bind(this);
  }
  
  public componentDidMount(): void {
    // Component mounted - similar to Java constructor logic
    this.initializeButton();
  }
  
  public componentWillUnmount(): void {
    // Cleanup - similar to Java finalize()
    this.cleanupButton();
  }
  
  public handleClick(): void {
    if (this.props.onClick) {
      this.props.onClick();
    }
    this.setState({ isPressed: true });
    
    // Auto-reset after animation
    setTimeout(() => {
      this.setState({ isPressed: false });
    }, 200);
  }
  
  public render(): React.ReactNode {
    const { variant, size, disabled, children } = this.props;
    const { isPressed, isLoading } = this.state;
    
    return (
      <button
        className={`btn btn-${variant} btn-${size} ${isPressed ? 'pressed' : ''}`}
        disabled={disabled || isLoading}
        onClick={this.clickHandler}
      >
        {isLoading ? 'Loading...' : children}
      </button>
    );
  }
  
  private initializeButton(): void {
    // Private helper method
    if (this.props.autoFocus) {
      // Auto-focus logic
    }
  }
  
  private cleanupButton(): void {
    // Private cleanup method
  }
}
```

### **Java-Like Service Classes**
Use service classes with dependency injection for business logic.

```typescript
// ✅ Good: Java-like service class with explicit access modifiers
public class UserService {
  private readonly repository: IUserRepository;
  private readonly cache: ICacheService;
  private readonly logger: ILogger;
  
  constructor(
    repository: IUserRepository,
    cache: ICacheService,
    logger: ILogger
  ) {
    this.repository = repository;
    this.cache = cache;
    this.logger = logger;
  }
  
  public async getUser(id: string): Promise<User | null> {
    try {
      // Try cache first
      const cached: User | null = await this.cache.get(`user:${id}`);
      if (cached) {
        this.logger.info(`User ${id} found in cache`);
        return cached;
      }
      
      // Fetch from repository
      const user: User | null = await this.repository.findById(id);
      if (user) {
        await this.cache.set(`user:${id}`, user);
        this.logger.info(`User ${id} loaded from repository`);
      }
      
      return user;
    } catch (error) {
      this.logger.error(`Failed to load user ${id}:`, error);
      throw new Error(`User not found: ${id}`);
    }
  }
  
  public async createUser(userData: CreateUserRequest): Promise<User> {
    try {
      const user: User = await this.repository.create(userData);
      await this.cache.set(`user:${user.id}`, user);
      this.logger.info(`User ${user.id} created successfully`);
      return user;
    } catch (error) {
      this.logger.error(`Failed to create user:`, error);
      throw new Error(`User creation failed: ${error.message}`);
    }
  }
  
  private validateUserData(userData: CreateUserRequest): boolean {
    // Private validation method
    return userData.email && userData.name && userData.name.length > 0;
  }
}
```

### **Java-Like Abstract Classes**
Use abstract classes for base functionality with enforced implementation.

```typescript
// ✅ Good: Java-like abstract class
public abstract class BaseService<T> {
  protected readonly repository: IRepository<T>;
  protected readonly logger: ILogger;
  
  constructor(repository: IRepository<T>, logger: ILogger) {
    this.repository = repository;
    this.logger = logger;
  }
  
  public async findById(id: string): Promise<T | null> {
    try {
      const entity: T | null = await this.repository.findById(id);
      if (entity) {
        this.logger.info(`${this.getEntityName()} ${id} found`);
      }
      return entity;
    } catch (error) {
      this.logger.error(`Failed to find ${this.getEntityName()} ${id}:`, error);
      throw error;
    }
  }
  
  public async create(data: Omit<T, 'id'>): Promise<T> {
    try {
      this.validateCreateData(data);
      const entity: T = await this.repository.create(data as T);
      this.logger.info(`${this.getEntityName()} created successfully`);
      return entity;
    } catch (error) {
      this.logger.error(`Failed to create ${this.getEntityName()}:`, error);
      throw error;
    }
  }
  
  // Abstract methods that must be implemented by subclasses
  protected abstract getEntityName(): string;
  protected abstract validateCreateData(data: Omit<T, 'id'>): void;
  
  // Protected helper method
  protected logOperation(operation: string, id?: string): void {
    const message = id 
      ? `${operation} ${this.getEntityName()} ${id}`
      : `${operation} ${this.getEntityName()}`;
    this.logger.info(message);
  }
}

// Implementation
public class UserService extends BaseService<User> {
  constructor(repository: IRepository<User>, logger: ILogger) {
    super(repository, logger);
  }
  
  protected getEntityName(): string {
    return 'User';
  }
  
  protected validateCreateData(data: Omit<User, 'id'>): void {
    if (!data.email || !data.name) {
      throw new Error('Email and name are required');
    }
  }
}
```

---

## � **Interface Design Patterns**

### **Component Interface Design**
```typescript
// ✅ Good: Java-like interfaces with explicit access modifiers
public interface IButtonProps {
  public readonly variant?: 'primary' | 'secondary' | 'danger';
  public readonly size?: 'small' | 'medium' | 'large';
  public readonly disabled?: boolean;
  public readonly onClick?: () => void;
  public readonly children?: React.ReactNode;
}

// ✅ Good: Extensible interfaces with generics like Java generics
public interface IDataService<T> {
  public findById(id: string): Promise<T | null>;
  public create(data: Omit<T, 'id'>): Promise<T>;
  public update(id: string, data: Partial<T>): Promise<T>;
  public delete(id: string): Promise<void>;
}

// ✅ Good: Configuration interfaces
public interface IThemeConfig {
  public readonly colors: {
    public readonly primary: string;
    public readonly secondary: string;
    public readonly accent: string;
  };
  public readonly typography: {
    public readonly fontFamily: string;
    public readonly fontSize: Record<string, string>;
  };
  public readonly spacing: Record<string, string>;
}
```

### **Interface Extension Patterns**
```typescript
// ✅ Good: Extending base interfaces like Java inheritance
public interface IPrimaryButtonProps extends IButtonProps {
  public readonly icon?: React.ReactNode;
  public readonly loading?: boolean;
}

public interface IIconButtonProps extends IButtonProps {
  public readonly icon: React.ReactNode;
  public readonly iconPosition?: 'left' | 'right';
}

// ✅ Good: Mixin interfaces for shared behavior like Java interfaces
public interface IClickable {
  public onClick(): void;
}

public interface IHoverable {
  public onHover(isHovered: boolean): void;
}

public interface IButton extends IButtonProps, IClickable, IHoverable {
  // Inherits all button, clickable, and hoverable properties
}
```

---

## 🚀 **Best Practices**

### **Class-Based Component Development**
```typescript
// ✅ Good: Java-like class components with proper typing
public class Button extends React.Component<IButtonProps, IButtonState> {
  private readonly handleClick: () => void;
  
  constructor(props: IButtonProps) {
    super(props);
    this.state = { isPressed: false };
    this.handleClick = this.handleButtonClick.bind(this);
  }
  
  public handleButtonClick(): void {
    if (this.props.onClick) {
      this.props.onClick();
    }
    this.setState({ isPressed: true });
  }
  
  public render(): React.ReactNode {
    const { variant, size, disabled, children } = this.props;
    const { isPressed } = this.state;
    
    return (
      <button
        className={`btn btn-${variant} btn-${size} ${isPressed ? 'pressed' : ''}`}
        disabled={disabled}
        onClick={this.handleClick}
      >
        {children}
      </button>
    );
  }
}

// ✅ Good: Props with explicit defaults in constructor
public class Component extends React.Component<IComponentProps, IComponentState> {
  constructor(props: IComponentProps) {
    super({
      className: '',
      children: null,
      ...props
    });
    this.state = { loading: false };
  }
  
  public render(): React.ReactNode {
    return <div className={this.props.className}>{this.props.children}</div>;
  }
}
```

### **Type Safety Utilities**
```typescript
// ✅ Good: Type-safe utility functions with explicit types
public const isString = (value: unknown): value is string => {
  return typeof value === 'string';
};

public const isArray = <T>(value: unknown): value is T[] => {
  return Array.isArray(value);
};

public const hasProperty = <T, K extends keyof T>(
  obj: T, 
  prop: K
): obj is T & Record<K, unknown> => {
  return prop in obj && obj[prop] !== undefined;
};
```

---

## ⚠️ **Common Pitfalls**

### **Type Safety Issues**
```typescript
// ❌ Avoid: Using any type like Java's Object without generics
public const processData = (data: any): any => {
  // Loses all type safety
  return data.map(item => item.value); // No type checking
};

// ✅ Better: Use generic types like Java generics
public interface IProcessedData {
  public readonly id: string;
  public readonly value: number;
  public readonly timestamp: Date;
}

public const processData = <T extends { id: string; value: any }>(data: T[]): IProcessedData[] => {
  return data.map(item => ({
    id: item.id,
    value: item.value,
    timestamp: new Date()
  }));
};
```

### **Performance Pitfalls**
```typescript
// ❌ Avoid: Unnecessary re-renders in components without proper optimization
public class ExpensiveComponent extends React.Component<IExpensiveProps> {
  public render(): React.ReactNode {
    // Re-renders on every render - not optimized
    return <div>{this.props.data.map(item => <Item key={item.id} data={item} />)}</div>;
  }
}

// ✅ Better: Use PureComponent for automatic optimization
public class ExpensiveComponent extends React.PureComponent<IExpensiveProps> {
  public render(): React.ReactNode {
    // Only re-renders when props change
    return <div>{this.props.data.map(item => <Item key={item.id} data={item} />)}</div>;
  }
}
```

// ✅ Alternative: Class component with shouldComponentUpdate
public class OptimizedComponent extends React.Component<OptimizedProps, IOptimizedState> {
  public shouldComponentUpdate(nextProps: OptimizedProps): boolean {
    return nextProps.data !== this.props.data;
  }
  
  public render(): React.ReactNode {
    return (
      <div>
        {this.props.data.map(item => (
          <Item key={item.id} data={item} />
        ))}
      </div>
    );
  }
}
```

---

## 🔧 **Advanced Patterns**

### **Java-Like Higher-Order Components**
```typescript
// ✅ Good: HOC for cross-cutting concerns using class patterns
public const withLoading = <P extends object>(Component: React.ComponentType<P>) => 
  class LoadingWrapper extends React.Component<P, ILoadingState> {
    constructor(props: P) {
      super(props);
      this.state = { isLoading: false };
    }
    
    public loadData = async (): Promise<void> => {
      this.setState({ isLoading: true });
      try {
        await (this.props as any).loadData();
      } finally {
        this.setState({ isLoading: false });
      }
    };
    
    public render(): React.ReactNode {
      return (
        <Component 
          {...this.props} 
          loading={this.state.isLoading}
          loadData={this.loadData}
        />
      );
    }
  };

// ✅ Good: Error boundary HOC like Java exception handling
public const withErrorBoundary = <P extends object>(Component: React.ComponentType<P>) => 
  class ErrorBoundaryWrapper extends React.Component<P, IErrorBoundaryState> {
    constructor(props: P) {
      super(props);
      this.state = { error: null, errorInfo: null };
    }
    
    public componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
      this.setState({ error, errorInfo });
      console.error('Error caught by boundary:', error, errorInfo);
    }
    
    public render(): React.ReactNode {
      if (this.state.error) {
        return (
          <div className="error-boundary">
            <h2>Something went wrong.</h2>
            <details style={{ whiteSpace: 'pre-wrap' }}>
              {this.state.error && this.state.error.toString()}
              <br />
              {this.state.errorInfo.componentStack}
            </details>
          </div>
        );
      }
      
      return <Component {...this.props} />;
    }
  };
```

### **Java-Like Factory Pattern**
```typescript
// ✅ Good: Service factory with dependency injection like Java factories
public interface IServiceFactory {
  public create<T>(config?: ServiceConfig): IService<T>;
}

public class DefaultServiceFactory implements IServiceFactory {
  private readonly container: IDIContainer;
  
  constructor(container: IDIContainer) {
    this.container = container;
  }
  
  public create<T>(config?: ServiceConfig): IService<T> {
    const defaultConfig = { timeout: 5000, retries: 3 };
    const finalConfig = { ...defaultConfig, ...config };
    
    return new ConcreteService<T>(finalConfig, this.container);
  }
}

// ✅ Good: Abstract factory pattern like Java's abstract factory
public abstract class ComponentFactory {
  public abstract createButton(props: IButtonProps): IButton;
  public abstract createInput(props: IInputProps): IInput;
  public abstract createModal(props: IModalProps): IModal;
}

public class MaterialComponentFactory extends ComponentFactory {
  public createButton(props: IButtonProps): IButton {
    return new MaterialButton(props);
  }
  
  public createInput(props: IInputProps): IInput {
    return new MaterialInput(props);
  }
  
  public createModal(props: IModalProps): IModal {
    return new MaterialModal(props);
  }
}
```

---

## 📚 **Migration Guide**

### **From JavaScript to TypeScript**
```typescript
// ❌ Before: JavaScript with loose typing
function processUser(user) {
  // No type safety
  return user.name.toUpperCase(); // Could fail if user.name is null
}

// ✅ After: TypeScript with proper typing
public interface IUser {
  public readonly name: string;
  public readonly email: string;
}

public function processUser(user: IUser): string {
  return user.name.toUpperCase(); // Type-safe
}
```

### **From Class Components to Enhanced Class Components**
```typescript
// ❌ Before: Basic class component without optimization
public class UserComponent extends React.Component<IUserProps, IUserState> {
  constructor(props: IUserProps) {
    super(props);
    this.state = { user: null, loading: false };
  }
  
  public componentDidMount(): void {
    this.loadUser();
  }
  
  public render(): React.ReactNode {
    const { user, loading } = this.state;
    
    if (loading) return <div>Loading...</div>;
    return <div>{user?.name}</div>;
  }
  
  private async loadUser(): Promise<void> {
    this.setState({ loading: true });
    try {
      const userData = await this.userService.getUser(this.props.userId);
      this.setState({ user: userData, loading: false });
    } catch (error) {
      this.setState({ loading: false });
    }
  }
}

// ✅ After: Enhanced class component with proper optimization and error handling
public class UserComponent extends React.PureComponent<IUserProps, IUserState> {
  constructor(props: IUserProps) {
    super(props);
    this.state = { user: null, loading: false, error: null };
  }
  
  public componentDidMount(): void {
    this.loadUser();
  }
  
  public componentDidUpdate(prevProps: IUserProps): void {
    if (prevProps.userId !== this.props.userId) {
      this.loadUser();
    }
  }
  
  public render(): React.ReactNode {
    const { user, loading, error } = this.state;
    
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    return <div>{user?.name}</div>;
  }
  
  private async loadUser(): Promise<void> {
    this.setState({ loading: true, error: null });
    try {
      const userData = await this.userService.getUser(this.props.userId);
      this.setState({ user: userData, loading: false });
    } catch (error) {
      this.setState({ error: error as Error, loading: false });
    }
  }
}
```

### **From Hooks to Service Classes**
```typescript
// ❌ Before: Hook-based data fetching
public const useUserService = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const loadUser = async (id: string) => {
    setLoading(true);
    try {
      const userData = await api.getUser(id);
      setUser(userData);
    } finally {
      setLoading(false);
    }
  };
  
  return { user, loading, loadUser };
};

// ✅ After: Service class with dependency injection
public class UserService {
  constructor(
    private readonly api: IApiService,
    private readonly logger: ILogger
  ) {}
  
  public async getUser(id: string): Promise<User | null> {
    try {
      this.logger.info(`Loading user ${id}`);
      const user = await this.api.getUser(id);
      this.logger.info(`User ${id} loaded successfully`);
      return user;
    } catch (error) {
      this.logger.error(`Failed to load user ${id}:`, error);
      throw new Error(`User not found: ${id}`);
    }
  }
}

// Usage in component
public class UserComponent extends React.Component<IUserProps, IUserState> {
  private userService: UserService;
  
  constructor(props: IUserProps) {
    super(props);
    this.userService = ServiceContainer.getInstance().resolve<UserService>('UserService');
    this.state = { user: null, loading: false };
  }
  
  public async componentDidMount(): Promise<void> {
    await this.loadUser();
  }
  
  private async loadUser(): Promise<void> {
    this.setState({ loading: true });
    try {
      const user = await this.userService.getUser(this.props.userId);
      this.setState({ user, loading: false });
    } catch (error) {
      this.setState({ loading: false, user: null });
    }
  }
}
```

---

*Last Updated: February 23, 2026*  
*Version: 1.0*  
*Scope: TypeScript Configuration & Best Practices*

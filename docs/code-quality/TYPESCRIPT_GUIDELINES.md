# TypeScript Guidelines

## 🎯 **Overview**

Comprehensive TypeScript configuration and best practices for the QuietSpace Frontend project, ensuring type safety, developer productivity, and code maintainability.

---

## 📋 **Table of Contents**

1. [Configuration](#configuration)
2. [Type Safety Principles](#type-safety-principles)
3. [Interface Design Patterns](#interface-design-patterns)
4. [Best Practices](#best-practices)
5. [Common Pitfalls](#common-pitfalls)
6. [Advanced Patterns](#advanced-patterns)
7. [Migration Guide](#migration-guide)

---

## ⚙️ **Configuration**

### **tsconfig.json**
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
    "noImplicitReturns": true,
    "noImplicitThis": true,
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

### **Environment Variables**
```typescript
// .env.local
NODE_ENV=development
API_BASE_URL=http://localhost:3000/api
JWT_SECRET=your-jwt-secret-key
```

---

## 🛡️ **Type Safety Principles**

### **Core Principles**
- **Explicit Typing**: All variables and functions must have explicit types
- **No Implicit Any**: Avoid `any` type unless absolutely necessary
- **Null Safety**: Handle null and undefined explicitly
- **Type Guards**: Use type guards for runtime type checking
- **Interface Segregation**: Create small, focused interfaces for specific use cases
- **Generic Types**: Use generics for reusable components and utilities

### **Type Safety Techniques**
```typescript
// ✅ Good: Explicit interface with optional properties
interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

// ✅ Good: Type guards for runtime safety
const processValue = (value: string | null): string => {
  return value ?? 'default';
};

// ✅ Good: Discriminated unions for type safety
type Theme = 'light' | 'dark' | 'auto';
interface ThemeContext {
  theme: Theme;
  toggleTheme: () => void;
}

// ✅ Good: Generic utility functions
function createRepository<T>(): Repository<T> {
  return new Repository();
}
```

### **Advanced Type Patterns**
```typescript
// ✅ Good: Conditional types with type guards
type ApiResponse<T> = 
  | { success: true; data: T }
  | { success: false; error: string };

// ✅ Good: Utility types with constraints
interface ValidatedInput<T extends Record<string, any>> {
  [K in keyof T]: T[K] extends ValidatedInput<T[K]>;
}

// ✅ Good: Builder pattern for complex objects
class QueryBuilder<T> {
  private conditions: Array<(item: T) => boolean> = [];
  
  where(condition: (item: T) => boolean): this {
    this.conditions.push(condition);
    return this;
  }
  
  select(fields: (keyof T)[]): this {
    return this.conditions.reduce((query, item) => {
      return query(item) ? item : null;
    }, {} as Record<keyof T, T | null>);
  }
}
```

---

## 🎨 **Interface Design Patterns**

### **Component Interface Design**
```typescript
// ✅ Good: Small, focused interfaces
interface IButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

// ✅ Good: Extensible interfaces with generics
interface IDataService<T> {
  findById(id: string): Promise<T | null>;
  create(data: Omit<T, 'id'>): Promise<T>;
  update(id: string, data: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}

// ✅ Good: Configuration interfaces
interface IThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  typography: {
    fontFamily: string;
    fontSize: Record<string, string>;
  };
  spacing: Record<string, string>;
}
```

### **Interface Extension Patterns**
```typescript
// ✅ Good: Extending base interfaces
interface IPrimaryButtonProps extends IButtonProps {
  icon?: React.ReactNode;
  loading?: boolean;
}

interface IIconButtonProps extends IButtonProps {
  icon: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

// ✅ Good: Mixin interfaces for shared behavior
interface IClickable {
  onClick: () => void;
}

interface IHoverable {
  onHover: (isHovered: boolean) => void;
}

interface IButton extends IButtonProps, IClickable, IHoverable {
  // Inherits all button, clickable, and hoverable properties
}
```

---

## 🚀 **Best Practices**

### **Component Development**
```typescript
// ✅ Good: Functional components with proper typing
const Button: React.FC<IButtonProps> = ({ variant, size, disabled, onClick, children }) => {
  const handleClick = () => {
    onClick?.();
  };

  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};

// ✅ Good: Props destructuring with defaults
const Component: React.FC<ComponentProps> = ({ 
  className = '', 
  children, 
  ...props 
}) => {
  return <div className={className}>{children}</div>;
};
```

### **Type Safety Utilities**
```typescript
// ✅ Good: Type-safe utility functions
const isString = (value: unknown): value is string => {
  return typeof value === 'string';
};

const isArray = <T>(value: unknown): value is T[] => {
  return Array.isArray(value);
};

const hasProperty = <T, K extends keyof T>(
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
// ❌ Avoid: Using any type
const processData = (data: any): any => {
  // Los all type safety
  return data.map(item => item.value); // No type checking
};

// ✅ Better: Use generic types
interface ProcessedData {
  id: string;
  value: number;
  timestamp: Date;
}

const processData = <T>(data: T[]): ProcessedData<T>[] => {
  return data.map(item => ({
    id: item.id,
    value: item.value,
    timestamp: new Date()
  }));
};
```

### **Performance Pitfalls**
```typescript
// ❌ Avoid: Unnecessary re-renders
const ExpensiveComponent: React.FC<ExpensiveProps> = ({ data }) => {
  // Re-renders on every render
  return <div>{data.map(item => <Item key={item.id} data={item} />)}</div>;
};

// ✅ Better: Use React.memo and useMemo
const ExpensiveComponent: React.memo<ExpensiveProps> = ({ data }) => {
  const processedData = useMemo(() => 
    data.map(item => ({ ...item, processed: true })), 
    [data]
  );
  
  return <div>{processedData.map(item => <Item key={item.id} data={item} />)}</div>;
};
```

---

## 🔧 **Advanced Patterns**

### **Higher-Order Components**
```typescript
// ✅ Good: HOC for cross-cutting concerns
const withLoading = <P extends object>(Component: React.ComponentType<P>) => 
  (props: P) => {
    const [isLoading, setIsLoading] = useState(false);
    
    const loadData = async () => {
      setIsLoading(true);
      try {
        await props.loadData();
      } finally {
        setIsLoading(false);
      }
    };
    
    return (
      <Component {...props} loading={isLoading} />
    );
  };
};

// ✅ Good: Render props pattern
const withErrorBoundary = <P extends object>(Component: React.ComponentType<P>) => 
  (props: P) => {
    const [error, setError] = useState<Error | null>(null);
    
    const handleError = (error: Error) => {
      setError(error);
    };
    
    return (
      <ErrorBoundary onError={handleError}>
        <Component {...props} />
      </ErrorBoundary>
    );
  };
};
```

### **Factory Pattern**
```typescript
// ✅ Good: Service factory with dependency injection
interface ServiceFactory {
  create<T>(config?: ServiceConfig): Service<T>;
}

class DefaultServiceFactory implements ServiceFactory {
  create<T>(config?: ServiceConfig): Service<T> {
    const defaultConfig = { timeout: 5000, retries: 3 };
    const finalConfig = { ...defaultConfig, ...config };
    
    return new ConcreteService(finalConfig);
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
interface User {
  name: string;
  email: string;
}

function processUser(user: User): string {
  return user.name.toUpperCase(); // Type-safe
}
```

### **From Hooks to Class Components**
```typescript
// ❌ Before: Functional components with hooks
const UserComponent: React.FC = () => {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    // Load user data
  }, []);
  
  return <div>{user?.name}</div>;
};

// ✅ After: Class components with lifecycle methods
class UserComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = { user: null, loading: false };
  }
  
  componentDidMount() {
    // Load user data
    this.loadUser();
  }
  
  render() {
    const { user, loading } = this.state;
    
    if (loading) return <div>Loading...</div>;
    return <div>{user?.name}</div>;
  }
}
```

---

*Last Updated: February 23, 2026*  
*Version: 1.0*  
*Scope: TypeScript Configuration & Best Practices*

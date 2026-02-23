# Class-Based Service Layer Guide

## 🎯 Overview

This guide provides comprehensive patterns for building class-based services and components without using hooks, following enterprise-grade architecture principles.

## 🏗️ Service Layer Patterns

### **Base Service Class Pattern**
```typescript
// ✅ Good: Class-based service with dependency injection
class BaseService {
  protected apiClient: IApiClient;
  protected logger: ILogger;

  constructor(apiClient: IApiClient, logger: ILogger) {
    this.apiClient = apiClient;
    this.logger = logger;
  }

  protected async executeWithLogging<T>(
    operation: string,
    operationFn: () => Promise<T>
  ): Promise<T> {
    const startTime = Date.now();
    this.logger.info(`Starting ${operation}`);
    
    try {
      const result = await operationFn();
      const duration = Date.now() - startTime;
      this.logger.info(`${operation} completed in ${duration}ms`);
      return result;
    } catch (error) {
      this.logger.error(`${operation} failed:`, error);
      throw error;
    }
  }
}
```

### **Query Service Class Pattern**
```typescript
// ✅ Good: Class-based query service using @quiet-space/core-data-service
class QueryService {
  private queries = new Map<string, IQuery<any, any>>();

  constructor() {
    this.setupDefaultQueries();
  }

  private setupDefaultQueries(): void {
    // User queries
    this.queries.set('getUser', createQuery(
      (params) => this.apiClient.get(`/users/${params.userId}`),
      { cache: true, cacheTTL: 10 * 60 * 1000 }
    ));

    this.queries.set('updateUser', createQuery(
      (params) => this.apiClient.put(`/users/${params.userId}`, params.data),
      { cache: false }
    ));

    // Post queries
    this.queries.set('getPosts', createQuery(
      (params) => this.apiClient.get('/posts', { params }),
      { cache: true, cacheTTL: 5 * 60 * 1000 }
    ));
  }

  async getUser(userId: string): Promise<User> {
    const query = this.queries.get('getUser');
    return await query.execute({ userId });
  }

  async updateUser(userId: string, userData: Partial<User>): Promise<User> {
    const query = this.queries.get('updateUser');
    const result = await query.execute({ userId, data: userData });
    
    // Invalidate related queries
    this.queries.get('getUser')?.invalidateCache({ userId });
    
    return result;
  }

  async getPosts(params: PostQueryParams): Promise<Post[]> {
    const query = this.queries.get('getPosts');
    return await query.execute(params);
  }

  invalidateUserCache(userId: string): void {
    this.queries.get('getUser')?.invalidateCache({ userId });
  }

  getQueryStats(): QueryStats {
    return {
      userQueries: this.queries.size,
      cacheStats: Array.from(this.queries.values()).map(q => q.getCacheStats())
    };
  }
}
```

## 🎨 Component Integration Patterns

### **Service Injection in Class Components**
```typescript
// ✅ Good: Service injection via constructor
class UserContainer extends PureComponent<IUserContainerProps, IUserContainerState> {
  private userService: UserService;
  private queryService: QueryService;

  constructor(props: IUserContainerProps, userService: UserService, queryService: QueryService) {
    super(props);
    this.userService = userService;
    this.queryService = queryService;
    this.state = {
      user: null,
      isLoading: false,
      error: null
    };
  }

  componentDidMount() {
    this.loadUser();
  }

  private loadUser = async (): Promise<void> => {
    this.setState({ isLoading: true, error: null });
    
    try {
      const user = await this.userService.getUser(this.props.userId);
      this.setState({ user, isLoading: false });
    } catch (error) {
      this.setState({ error: error as Error, isLoading: false });
    }
  };

  private handleUpdate = async (updates: Partial<User>): Promise<void> => {
    try {
      const updatedUser = await this.userService.updateUser(this.props.userId, updates);
      this.setState({ user: updatedUser });
    } catch (error) {
      this.setState({ error: error as Error });
    }
  };

  render() {
    const { user, isLoading, error } = this.state;
    
    return (
      <UserView
        user={user}
        loading={isLoading}
        error={error}
        onUpdate={this.handleUpdate}
      />
    );
  }
}
```

### **Higher-Order Components for Services**
```typescript
// ✅ Good: HOC for service injection
function withService<T extends IBaseProps>(
  ServiceClass: new (...args: any[]) => any,
  ...serviceArgs: ConstructorParameters<typeof ServiceClass>
) {
  return class extends PureComponent<T> {
    private service: InstanceType<typeof ServiceClass>;

    constructor(props: T) {
      super(props);
      this.service = new ServiceClass(...serviceArgs);
    }

    render() {
      return (
        <ServiceContext.Provider value={this.service}>
          <WrappedComponent {...this.props} service={this.service} />
        </ServiceContext.Provider>
      );
    }
  };
}

// Usage
const UserContainerWithService = withService(UserService)(UserContainer);
```

## 🔄 State Management Patterns

### **Class-Based State Management**
```typescript
// ✅ Good: Class-based state management
class StateManager {
  private state = new Map<string, any>();
  private subscribers = new Set<StateSubscriber>();

  subscribe(key: string, callback: StateSubscriber): () => {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  };

  setState(key: string, value: any): void {
    this.state.set(key, value);
    this.notifySubscribers(key, value);
  }

  getState(key: string): any {
    return this.state.get(key);
  }

  private notifySubscribers(key: string, value: any): void {
    this.subscribers.forEach(callback => callback(key, value));
  }
}

// Usage in class component
class StatefulComponent extends PureComponent<IProps, IState> {
  private stateManager: StateManager;
  private unsubscribe: (() => void) | null = null;

  constructor(props: IProps) {
    super(props);
    this.stateManager = new StateManager();
    this.state = { data: this.stateManager.getState('data') };
  }

  componentDidMount() {
    this.unsubscribe = this.stateManager.subscribe('data', (data) => {
      this.setState({ data });
    });
  }

  componentWillUnmount() {
    this.unsubscribe?.();
  }

  render() {
    return <DataView data={this.state.data} />;
  }
}
```

## 🎯 Best Practices

### **Error Handling Patterns**
```typescript
// ✅ Good: Comprehensive error handling in class services
class RobustService {
  private retryConfig = {
    maxAttempts: 3,
    baseDelay: 1000,
    maxDelay: 10000
  };

  async executeWithRetry<T>(
    operation: () => Promise<T>,
    context: string
  ): Promise<T> {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= this.retryConfig.maxAttempts; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error as Error;
        
        if (attempt === this.retryConfig.maxAttempts) {
          throw new Error(`${context} failed after ${this.retryConfig.maxAttempts} attempts: ${error.message}`);
        }

        const delay = Math.min(
          this.retryConfig.baseDelay * Math.pow(2, attempt - 1),
          this.retryConfig.maxDelay
        );
        
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }

    // Should never reach here
    throw lastError || new Error('Unknown error in retry logic');
  }
}
```

### **Performance Optimization**
```typescript
// ✅ Good: Memoization and caching in class services
class OptimizedService {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private memoCache = new Map<string, any>();

  async getCachedData<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
    // Check cache first
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < 5 * 60 * 1000) {
      return cached.data;
    }

    // Fetch and cache
    const data = await fetcher();
    this.cache.set(key, { data, timestamp: Date.now() });
    return data;
  }

  memoize<T>(key: string, fn: () => T): T {
    if (this.memoCache.has(key)) {
      return this.memoCache.get(key);
    }

    const result = fn();
    this.memoCache.set(key, result);
    return result;
  }
}
```

## 📚 Documentation Guidelines

### **Service Documentation**
```typescript
// ✅ Good: Comprehensive service documentation
/**
 * User Service
 * 
 * Provides user-related operations including data fetching, updates,
 * and cache management using class-based patterns.
 * 
 * @example
 * ```typescript
 * const userService = new UserService();
 * const user = await userService.getUser('123');
 * ```
 */
class UserService {
  /**
   * Gets user by ID
   * @param userId - User identifier
   * @returns Promise<User> - User data
   */
  async getUser(userId: string): Promise<User> {
    // Implementation
  }

  /**
   * Updates user data
   * @param userId - User identifier
   * @param updates - Partial user data to update
   * @returns Promise<User> - Updated user data
   */
  async updateUser(userId: string, updates: Partial<User>): Promise<User> {
    // Implementation
  }
}
```

## 🎉 Migration Guide

### **From Hooks to Classes**
```typescript
// ❌ Before: Hook-based service
const useUserService = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const loadUser = useCallback(async (userId: string) => {
    setLoading(true);
    try {
      const userData = await apiClient.get(`/users/${userId}`);
      setUser(userData);
    } finally {
      setLoading(false);
    }
  }, []);
  
  return { user, loading, loadUser };
};

// ✅ After: Class-based service
class UserService {
  private apiClient: IApiClient;

  constructor(apiClient: IApiClient) {
    this.apiClient = apiClient;
  }

  async getUser(userId: string): Promise<User> {
    return await this.apiClient.get(`/users/${userId}`);
  }
}

// Usage in class component
class UserComponent extends PureComponent {
  private userService: UserService;

  constructor(props: IProps) {
    super(props);
    this.userService = new UserService(apiClient);
  }

  componentDidMount() {
    this.loadUser();
  }

  private async loadUser(): Promise<void> => {
    try {
      const user = await this.userService.getUser(this.props.userId);
      this.setState({ user });
    } catch (error) {
      this.setState({ error });
    }
  }
}
```

This guide provides comprehensive patterns for building enterprise-grade class-based services and components without relying on hooks, ensuring maintainability and performance.

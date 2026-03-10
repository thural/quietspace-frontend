import { Container } from "@quiet-space/core-dependency-injection";
import { ErrorInfo, PureComponent, ReactNode } from 'react';

/**
 * Base interface for all class component props
 */
export interface IBaseComponentProps {
  className?: string;
  testId?: string;
  children?: ReactNode;
}

/**
 * Base interface for all class component state
 */
export interface IBaseComponentState {
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: ErrorInfo | null;
  isMounted?: boolean;
}

/**
 * Query options interface for better type safety
 */
export interface QueryOptions {
  cache?: boolean;
  staleTime?: number;
  cacheTime?: number;
}

/**
 * Query state interface for type safety
 */
export interface QueryState<T = any> {
  isLoading: boolean;
  isFetching: boolean;
  error: Error | null;
  data: T | null;
}

/**
 * Base class component with common functionality
 * Provides error handling, lifecycle management, and type-safe operations
 * Enhanced with enterprise features from UI-Library
 * 
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @abstract
 * @version 3.0.0 - Enhanced with enterprise features and better documentation
 */
export abstract class BaseClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends PureComponent<Readonly<P>, Readonly<S>> {
  protected isDestroyed: boolean = false;
  protected subscriptions: Array<() => void> = [];
  protected timers: Array<number | NodeJS.Timeout> = [];

  constructor(props: P) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      isMounted: false,
      ...this.getInitialState(),
    } as S;

    // Warn on deprecated lifecycle methods (from UI-Library)
    if (process.env.NODE_ENV !== 'production') {
      const unsafeMethods = [
        'UNSAFE_componentWillMount',
        'UNSAFE_componentWillReceiveProps',
        'UNSAFE_componentWillUpdate',
      ];
      for (const method of unsafeMethods) {
        if (method in this) {
          console.warn(
            `[${this.constructor.name}] uses deprecated ${method}. ` +
            'Migrate to modern patterns (componentDidMount, getDerivedStateFromProps, etc.)'
          );
        }
      }
    }
  }

  /**
   * Required: Provide initial state specific to component
   * Forces subclasses to implement proper state initialization
   * 
   * @returns {Partial<S>} Initial state
   * @abstract
   * @protected
   */
  protected abstract getInitialState(): Partial<S>;

  /**
   * Required: Render the main component content
   * Forces subclasses to implement proper rendering
   * 
   * @returns {ReactNode} Component content
   * @abstract
   * @protected
   */
  protected abstract renderContent(): ReactNode;

  /**
   * Optional: Get DI container if needed
   * 
   * @returns {Container | undefined} DI container instance
   * @protected
   */
  protected getContainer?(): Container;

  /**
   * Optional: Mount-specific logic
   * 
   * @protected
   */
  protected onMount?(): void;

  /**
   * Optional: Update-specific logic
   * 
   * @param {Readonly<P>} prevProps - Previous props
   * @param {Readonly<S>} prevState - Previous state
   * @protected
   */
  protected onUpdate?(_prevProps: Readonly<P>, _prevState: Readonly<S>): void;

  /**
   * Optional: Unmount-specific logic
   * 
   * @protected
   */
  protected onUnmount?(): void;

  /**
   * Optional: Error-specific logic
   * 
   * @param {Error} error - The error that occurred
   * @param {ErrorInfo} errorInfo - Additional error information
   * @protected
   */
  protected onError?(_error: Error, _errorInfo: ErrorInfo): void;

  /**
   * Optional: Custom error renderer (from UI-Library)
   * Allows complete override of error display
   * 
   * @param {Error | null} error - The error that occurred
   * @param {ErrorInfo | null} errorInfo - Additional error information
   * @returns {ReactNode} Custom error UI
   * @protected
   */
  protected customErrorRenderer?(error: Error | null, errorInfo: ErrorInfo | null): ReactNode;

  override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.onMount?.();
  }

  override componentDidUpdate(prevProps: Readonly<P>, prevState: Readonly<S>): void {
    this.onUpdate?.(prevProps, prevState);
  }

  override componentWillUnmount(): void {
    this.isDestroyed = true;
    this.setState({ isMounted: false });
    this.cleanup();
    this.onUnmount?.();
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(`${this.constructor.name} error:`, { error, errorInfo });
    this.setState({
      hasError: true,
      error,
      errorInfo
    });
    this.onError?.(error, errorInfo);
  }

  /**
   * Optional shouldComponentUpdate with default behavior
   * Can be overridden for custom update logic
   * 
   * @param {Readonly<P>} nextProps - Next props
   * @param {Readonly<S>} nextState - Next state
   * @returns {boolean} Whether component should update
   */
  override shouldComponentUpdate(_nextProps: Readonly<P>, _nextState: Readonly<S>): boolean {
    // Default shallow comparison (PureComponent behavior)
    // Override for custom logic if needed
    return true;
  }

  /**
   * Type-safe setState that checks if component is mounted and not destroyed
   * Enhanced with better typing and safety checks (from UI-Library)
   * 
   * @template K - Keys of state
   * @param {((prevState: Readonly<S>, props: Readonly<P>) => Pick<S, K> | S | null) | Pick<S, K> | S | null} updater - State update function or partial state
   * @param {() => void} [callback] - Optional callback after state update
   * @returns {void}
   * @protected
   */
  protected safeSetState<K extends keyof S>(
    updater: ((prevState: Readonly<S>, props: Readonly<P>) => Pick<S, K> | S | null) | Pick<S, K> | S | null,
    callback?: () => void
  ): void {
    if (!this.isDestroyed && this.state.isMounted) {
      this.setState(updater as any, callback); // TypeScript needs 'as any' due to React setState overloads
    } else if (process.env.NODE_ENV !== 'production') {
      console.warn(
        `[${this.constructor.name}] safeSetState called after unmount — update ignored.\n` +
        'Common causes: async operations (fetch, setTimeout) completing after unmount.\n' +
        'Solutions: use AbortController, cancel tokens, or check isMounted manually.'
      );
    }
  }

  /**
   * Add subscription to cleanup list
   */
  protected addSubscription(unsubscribe: () => void): void {
    this.subscriptions.push(unsubscribe);
  }

  /**
   * Add timer to cleanup list
   */
  protected addTimer(timer: number | NodeJS.Timeout): void {
    this.timers.push(timer);
  }

  /**
   * Cleanup all subscriptions and timers
   */
  protected cleanup(): void {
    // Cleanup subscriptions
    this.subscriptions.forEach(unsubscribe => {
      try {
        unsubscribe();
      } catch (error) {
        console.error('Error cleaning up subscription:', error);
      }
    });
    this.subscriptions = [];

    // Cleanup timers
    this.timers.forEach(timer => {
      try {
        clearTimeout(timer);
      } catch (error) {
        console.error('Error cleaning up timer:', error);
      }
    });
    this.timers = [];
  }

  /**
   * Enhanced error fallback with better UX and customization options (from UI-Library)
   * 
   * @returns {ReactNode} Error fallback UI
   * @protected
   */
  protected renderError(): ReactNode {
    const { error, errorInfo } = this.state;

    // Allow subclasses to provide completely custom error rendering
    return this.customErrorRenderer?.(error ?? null, errorInfo ?? null) ?? (
      <div className="error-boundary-fallback" data-testid="error-fallback" role="alert">
        <h2>Something went wrong in {this.constructor.name}</h2>
        <details>
          <summary>Details</summary>
          <pre>{error?.message}</pre>
          {process.env.NODE_ENV !== 'production' && (
            <pre>{errorInfo?.componentStack}</pre>
          )}
        </details>
        <button onClick={() => window.location.reload()} data-testid="error-reload-button">
          Reload Page
        </button>
        <button
          onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}
          data-testid="error-retry-button"
        >
          Try Again
        </button>
      </div>
    );
  }

  override render(): ReactNode {
    const { hasError } = this.state;
    const { className, testId } = this.props;

    if (hasError) {
      return this.renderError();
    }

    return (
      <div
        className={className}
        data-testid={testId}
        data-component={this.constructor.name}
      >
        {this.renderContent()}
      </div>
    );
  }
}

/**
 * DI-aware component class with mandatory dependency injection
 * Extends BaseClassComponent with required DI container
 * Enhanced with enterprise features from UI-Library
 * 
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @abstract
 * @version 3.0.0 - Enhanced with enterprise features
 */
export abstract class DiAwareClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends BaseClassComponent<P, S> {
  /** Required DI container - enforces SOLID dependency inversion */
  protected abstract readonly container: Container;

  /**
   * Get DI container instance
   * 
   * @returns {Container} The DI container
   * @protected
   */
  protected override getContainer(): Container {
    return this.container;
  }

  /**
   * Get service from DI container with type safety
   * 
   * @template T - Service type
   * @param {string | symbol} token - Service token
   * @returns {T} Service instance
   * @protected
   */
  protected getService<T>(token: string | symbol): T {
    return this.container.get<T>(token);
  }

  /**
   * Get service from DI container with fallback
   * 
   * @template T - Service type
   * @param {string | symbol} token - Service token
   * @param {T} fallback - Fallback value if service not found
   * @returns {T} Service instance or fallback
   * @protected
   */
  protected getServiceSafe<T>(token: string | symbol, fallback: T): T {
    try {
      return this.container.get<T>(token as any);
    } catch {
      return fallback;
    }
  }
}

/**
 * Query-aware component class with enhanced type safety and enterprise features
 * Extends DiAwareClassComponent with advanced query management
 * Enhanced with comprehensive features from UI-Library
 * 
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @abstract
 * @version 3.0.0 - Enhanced with enterprise features and comprehensive documentation
 */
export abstract class QueryClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends DiAwareClassComponent<P, S> {
  protected queryClient: any;
  protected queryCache: any;
  protected performanceMonitor: any;

  /**
   * Required: Provide initial state with query state
   * 
   * @returns {Partial<S>} Initial state with query properties
   * @protected
   */
  protected getInitialState(): Partial<S> {
    return {
      queryState: {
        isLoading: false,
        isFetching: false,
        error: null,
        data: null
      }
    } as unknown as Partial<S>;
  }

  /**
   * Initialize query system on mount
   * 
   * @protected
   */
  protected override onMount(): void {
    super.onMount?.();
    this.initializeQuerySystem();
  }

  /**
   * Initialize custom query system integration
   * 
   * @private
   */
  private initializeQuerySystem(): void {
    try {
      // Get query client from DI container
      this.queryClient = this.getService('QueryClient');
      this.queryCache = this.getService('QueryCache');
      this.performanceMonitor = this.getService('PerformanceMonitor');
    } catch (error) {
      console.warn('Query system not available:', error);
    }
  }

  /**
   * Get query data from cache with type safety
   * 
   * @template T - Data type
   * @param {string | string[]} queryKey - Query key
   * @returns {T | null} Cached data or null
   * @protected
   */
  protected getQueryData<T>(queryKey: string | string[]): T | null {
    if (!this.queryCache) return null;

    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    return this.queryCache.get(key);
  }

  /**
   * Set query data in cache with type safety
   * 
   * @template T - Data type
   * @param {string | string[]} queryKey - Query key
   * @param {T} data - Data to cache
   * @param {QueryOptions} [options] - Cache options
   * @returns {void}
   * @protected
   */
  protected setQueryData<T>(queryKey: string | string[], data: T, options?: QueryOptions): void {
    if (!this.queryCache) return;

    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    this.queryCache.set(key, data, options);
  }

  /**
   * Invalidate query cache
   * 
   * @param {string | string[]} queryKey - Query key to invalidate
   * @returns {void}
   * @protected
   */
  protected invalidateQuery(queryKey: string | string[]): void {
    if (!this.queryCache) return;

    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    this.queryCache.invalidate(key);
  }

  /**
   * Subscribe to query changes with type safety
   * 
   * @template T - Data type
   * @param {string | string[]} queryKey - Query key
   * @param {(data: T) => void} callback - Callback for data changes
   * @returns {(() => void) | null} Unsubscribe function or null
   * @protected
   */
  protected subscribeToQuery<T>(queryKey: string | string[], callback: (data: T) => void): (() => void) | null {
    if (!this.queryCache) return null;

    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    return this.queryCache.subscribe(key, callback) || (() => { });
  }

  /**
   * Execute query with enhanced type safety and error handling
   * Enhanced with comprehensive error handling from UI-Library
   * 
   * @template T - Data type
   * @param {string | string[]} queryKey - Query key
   * @param {() => Promise<T>} fetcher - Data fetching function
   * @param {QueryOptions} [options] - Query options with type safety
   * @returns {Promise<T>} Query result
   * @protected
   */
  protected async executeQuery<T>(
    queryKey: string | string[],
    fetcher: () => Promise<T>,
    options?: QueryOptions
  ): Promise<T> {
    if (!this.queryClient || !this.performanceMonitor) {
      return fetcher();
    }

    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    const trackingId = this.performanceMonitor.startQuery(key);

    try {
      // Cache check with type safety
      if (options?.cache !== false) {
        const cached = this.getQueryData<T>(queryKey);
        if (cached && this.isCacheValid(cached, options)) {
          this.performanceMonitor.endQuery(trackingId, true, undefined, 'cache_hit');
          return cached;
        }
      }

      this.safeSetState({
        queryState: {
          isLoading: true,
          isFetching: true,
          error: null,
          data: null
        }
      } as unknown as Pick<S, keyof S>);

      const result = await fetcher();

      // Cache result with type safety
      if (options?.cache !== false) {
        this.setQueryData(queryKey, result, {
          staleTime: options?.staleTime ?? 5 * 60 * 1000,
          cacheTime: options?.cacheTime ?? 10 * 60 * 1000
        });
      }

      this.safeSetState({
        queryState: {
          isLoading: false,
          isFetching: false,
          error: null,
          data: result
        }
      } as unknown as Pick<S, keyof S>);

      this.performanceMonitor.endQuery(trackingId, true);
      return result;
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));

      this.safeSetState({
        queryState: {
          isLoading: false,
          isFetching: false,
          error: err,
          data: null
        }
      } as unknown as Pick<S, keyof S>);

      this.performanceMonitor.endQuery(trackingId, false, err);
      throw err;
    }
  }

  /**
   * Check if cache entry is valid with type safety
   * 
   * @param {any} cached - Cached data
   * @param {QueryOptions} [options] - Validation options
   * @returns {boolean} Whether cache is valid
   * @private
   */
  private isCacheValid(cached: any, options?: QueryOptions): boolean {
    if (!cached || !cached.timestamp) return false;

    const now = Date.now();
    const staleTime = options?.staleTime ?? 5 * 60 * 1000;

    return now < cached.timestamp + staleTime;
  }
}

// Legacy exports for backward compatibility
export { DiAwareClassComponent as ContainerClassComponent };

/**
 * Mixin class for convenience getters (from UI-Library)
 * Can be used by components that want access to these utilities
 */
export abstract class BaseClassComponentWithGetters<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends BaseClassComponent<P, S> {
  /**
   * Gets the test ID for the component
   * 
   * Returns the testId prop or derives it from component class name.
   * 
   * @returns {string} Test ID for testing
   * @protected
   */
  protected get testId(): string {
    return this.props.testId ?? this.constructor.name.replace(/Component$/, '');
  }

  /**
   * Gets ARIA props for accessibility
   * 
   * Returns common ARIA attributes from props with optional extras.
   * 
   * @param {Record<string, any>} [extra={}] - Additional ARIA attributes
   * @returns {Record<string, any>} ARIA attributes object
   * @protected
   */
  protected getAriaProps(extra: Record<string, any> = {}): Record<string, any> {
    return {
      'aria-label': (this.props as any)['aria-label'],
      role: (this.props as any).role,
      ...extra,
    };
  }
}

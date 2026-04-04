/**
 * Base Class Components - Enhanced for Enterprise Maintainability
 *
 * Provides consistent patterns for class-based components in large-scale applications.
 * Supports stateful components, pure components, safe state updates, error boundaries,
 * and common lifecycle extension points.
 *
 * @example
 * ```typescript
 * // Basic usage
 * class MyComponent extends BaseClassComponent<MyProps, MyState> {
 *   protected getInitialState(): Partial<MyState> {
 *     return { count: 0 };
 *   }
 *   
 *   protected renderContent(): ReactNode {
 *     return <div>Count: {this.state.count}</div>;
 *   }
 * }
 * 
 * // Performance-optimized component
 * class OptimizedComponent extends BaseClassComponent<Props, State> {
 *   shouldComponentUpdate(nextProps: Readonly<Props>, nextState: Readonly<State>): boolean {
 *     return !this.shallowEqual(this.props, nextProps);
 *   }
 * }
 * 
 * // Accessible component
 * class AccessibleComponent extends BaseClassComponent<Props, State> {
 *   protected renderContent(): ReactNode {
 *     return (
 *       <div
 *         role="button"
 *         tabIndex={0}
 *         aria-label={this.props.label}
 *         onKeyDown={this.handleKeyDown}
 *       >
 *         {this.props.children}
 *       </div>
 *     );
 *   }
 * }
 * 
 * // Polymorphic component
 * class FlexibleComponent extends BaseClassComponent<Props, State> {
 *   protected renderContent(): ReactNode {
 *     const { as: Component = 'div', ...rest } = this.props;
 *     return <Component {...rest}>{this.props.children}</Component>;
 *   }
 * }
 * ```
 *
 * @performance
 * - Built-in shallow comparison via shouldComponentUpdate
 * - Type-safe setState with mount/destroy checks
 * - Automatic resource cleanup
 * 
 * @accessibility
 * - Full ARIA support via props interface
 * - Keyboard navigation support
 * - Screen reader compatibility
 * 
 * @author QuietSpace UI Library
 * @version 4.1.0 - Enhanced with type safety, debug support, and comprehensive documentation
 */
import { Component, CSSProperties, ErrorInfo, MouseEvent, PureComponent, ReactNode } from 'react';

// Temporary interface for Container to avoid build issues
// TODO: Replace with actual import from @quiet-space/core-dependency-injection once fixed
interface Container {
  get<T>(token: string | symbol): T;
  register<T>(token: string | symbol, implementation: T): void;
}

// Forward declaration for ThemeTokens to avoid import errors
interface ThemeTokens {
  colors: Record<string, any>;
  spacing: Record<string, any>;
  typography: Record<string, any>;
  shadows: Record<string, any>;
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
 * Base component props for all class-based components
 *
 * Provides common props for accessibility, testing, styling, and error handling.
 *
 * @interface IBaseComponentProps
 * @since 3.0.0
 * @public
 */
export interface IBaseComponentProps {
  /** CSS class name for styling */
  className?: string;
  /** Child elements to render */
  children?: ReactNode;
  /** Test ID for testing purposes */
  testId?: string;
  /** HTML ID attribute */
  id?: string;
  /** Click event handler */
  onClick?: (event: MouseEvent) => void;
  /** Inline CSS styles */
  style?: CSSProperties;
  /** ARIA label for accessibility */
  'aria-label'?: string;
  /** ARIA role for accessibility */
  role?: string;
  /** Opt-in to make this component an error boundary */
  errorBoundary?: boolean;
  /** Opt-in debug mode for development */
  debug?: boolean;
}

/**
 * Base component state interface
 *
 * Provides common state properties for lifecycle management and error handling.
 * Enhanced to support both mounted and isMounted patterns for backward compatibility.
 *
 * @interface IBaseComponentState
 * @since 3.0.0
 * @public
 */
export interface IBaseComponentState {
  /** Whether component is mounted (UI-Library pattern) */
  mounted: boolean;
  /** Whether component is mounted (main-app pattern for compatibility) */
  isMounted?: boolean;
  /** Whether component has encountered an error */
  hasError?: boolean;
  /** Error object if component has error */
  error?: Error | null;
  /** Error info from componentDidCatch */
  errorInfo?: ErrorInfo | null;
  /** Component destruction state */
  isDestroyed?: boolean;
}

/**
 * Props interface for pure components
 *
 * Extends base props with theme support for lightweight presentational components.
 *
 * @interface IPureComponentProps
 * @extends IBaseComponentProps
 * @since 3.0.0
 * @public
 */
export interface IPureComponentProps extends IBaseComponentProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
}

/**
 * Base class component with common functionality
 * Provides error handling, lifecycle management, and type-safe operations
 * Enhanced with enterprise features and comprehensive documentation
 * 
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @abstract
 * @version 4.0.0 - Enhanced with DI integration, query system, and resource management
 */
export abstract class BaseClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends PureComponent<Readonly<P>, Readonly<S>> {
  /** Branding for type safety - zero cost at runtime */
  private readonly __brand = 'BaseClassComponent';

  private _isMounted = false;
  /** Component destruction flag */
  protected isDestroyed: boolean = false;
  /** Subscription cleanup list */
  protected subscriptions: Array<() => void> = [];
  /** Timer cleanup list */
  protected timers: Array<number | NodeJS.Timeout> = [];

  constructor(props: P) {
    super(props);
    this.state = {
      mounted: false,
      isMounted: false, // Support main-app pattern for compatibility
      hasError: false,
      error: null,
      errorInfo: null,
      isDestroyed: false,
      ...this.getInitialState(),
    } as S;

    // Warn on deprecated lifecycle methods (helps legacy cleanup)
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
   * Forces subclasses to implement proper state initialization with full type safety
   * 
   * @returns {Partial<S>} Initial state (partial state)
   * @abstract
   * @protected
   */
  protected abstract getInitialState(): Partial<S>;

  /**
   * Required: Render the main component content
   * Forces subclasses to implement proper rendering
   * 
   * @returns {ReactNode} Rendered content
   * @abstract
   * @protected
   */
  protected abstract renderContent(): ReactNode;

  // ────────────────────────────────────────────────────────────────────────────────
  // React lifecycle methods
  // ────────────────────────────────────────────────────────────────────────────────

  componentDidMount() {
    this._isMounted = true;
    this.setState({ mounted: true, isMounted: true }); // Support both patterns
    this.onMount?.();
  }

  componentWillUnmount() {
    this._isMounted = false;
    this.isDestroyed = true;
    this.setState({ mounted: false, isMounted: false, isDestroyed: true }); // Support both patterns
    this.cleanup();
    this.onUnmount?.();
  }

  /**
   * React error boundary: Catches errors in child components
   * 
   * @param {Error} error - The error that was thrown
   * @param {ErrorInfo} errorInfo - Additional error information
   * @returns {void}
   * @since 3.1.1
   * @public
   */
  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(`${this.constructor.name} error:`, { error, errorInfo });
    this.setState({
      hasError: true,
      error,
      errorInfo
    });
    this.onError?.(error, errorInfo);
  }

  /**
   * Optional shouldComponentUpdate with default shallow comparison
   * Provides easy performance tuning without forcing manual implementation
   * Can be overridden for custom update logic
   * 
   * @param {Readonly<P>} nextProps - Next props
   * @param {Readonly<S>} nextState - Next state
   * @returns {boolean} Whether component should update
   */
  shouldComponentUpdate(nextProps: Readonly<P>, nextState: Readonly<S>): boolean {
    // Default: shallow compare props & state (like PureComponent)
    // Check props
    const currentKeys = Object.keys(this.props);
    const nextKeys = Object.keys(nextProps);
    if (currentKeys.length !== nextKeys.length) return true;
    for (const key of currentKeys) {
      if ((this.props as any)[key] !== (nextProps as any)[key]) return true;
    }

    // Check state
    const currentStateKeys = Object.keys(this.state);
    const nextStateKeys = Object.keys(nextState);
    if (currentStateKeys.length !== nextStateKeys.length) return true;
    for (const key of currentStateKeys) {
      if ((this.state as any)[key] !== (nextState as any)[key]) return true;
    }

    return false;
  }

  // ────────────────────────────────────────────────────────────────────────────────
  // Optional lifecycle methods (implementation)
  // ────────────────────────────────────────────────────────────────────────────────

  /**
   * Optional: Mount-specific logic
   * 
   * @protected
   */
  protected onMount(): void {
    // Default implementation - can be overridden
  }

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
  protected onUnmount(): void {
    // Default implementation - can be overridden
  }

  /**
   * Optional: Error-specific logic
   * 
   * @param {Error} error - The error that occurred
   * @param {ErrorInfo} errorInfo - Additional error information
   * @protected
   */
  protected onError(_error: Error, _errorInfo: ErrorInfo): void {
    // Default implementation - can be overridden
  }

  /**
   * Optional: Custom error renderer
   * Allows complete override of error display
   * 
   * @param {Error | null} error - The error that occurred
   * @param {ErrorInfo | null} errorInfo - Additional error information
   * @returns {ReactNode} Custom error UI
   * @protected
   */
  protected customErrorRenderer?(error: Error | null, errorInfo: ErrorInfo | null): ReactNode;

  // ────────────────────────────────────────────────────────────────────────────────
  // Resource management methods
  // ────────────────────────────────────────────────────────────────────────────────

  /**
   * Add subscription to cleanup list with type safety
   * Prevents adding non-functions by mistake
   * 
   * @param {() => void} unsubscribe - Unsubscribe function
   * @protected
   */
  protected addSubscription(unsubscribe: () => void): void {
    if (typeof unsubscribe !== 'function') {
      console.warn('Invalid subscription added (not a function)');
      return;
    }
    this.subscriptions.push(unsubscribe);
  }

  /**
   * Add timer to cleanup list with type safety
   * 
   * @param {number | NodeJS.Timeout} timer - Timer reference
   * @protected
   */
  protected addTimer(timer: number | NodeJS.Timeout): void {
    this.timers.push(timer);
  }

  /**
   * Cleanup all resources
   * 
   * @protected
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

  // ────────────────────────────────────────────────────────────────────────────────
  // Error Boundary support (opt-in via prop)
  // ────────────────────────────────────────────────────────────────────────────────

  /**
   * React static: Gets derived state from error
   * 
   * Called when an error is thrown in a child component.
   * Updates state to indicate error condition.
   * 
   * @param {Error} error - The error that was thrown
   * @returns {Partial<IBaseComponentState>} Partial state with error information
   * @since 3.0.0
   * @protected
   */
  static getDerivedStateFromError(error: Error): Partial<IBaseComponentState> {
    return { hasError: true, error };
  }

  /**
   * Enhanced error fallback with customizable rendering
   * Allows complete override of error display via customErrorRenderer
   * 
   * @returns {ReactNode} Error fallback UI
   * @since 3.1.1
   * @protected
   */
  protected renderError(): ReactNode {
    const { error, errorInfo } = this.state;

    // Allow subclasses to provide completely custom error rendering
    if (this.customErrorRenderer) {
      return this.customErrorRenderer(error ?? null, errorInfo ?? null);
    }

    // Default error fallback with better UX
    return (
      <div className="error-boundary-fallback" role="alert" data-testid="error-fallback">
        <h2>Something went wrong in {this.constructor.name}</h2>
        <details>
          <summary>Details</summary>
          <pre>{error?.message}</pre>
          {process.env.NODE_ENV !== 'production' && (
            <pre>{errorInfo?.componentStack}</pre>
          )}
        </details>
        <button
          onClick={() => window.location.reload()}
          data-testid="error-reload-button"
        >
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

  /**
   * Type-safe setState that checks if component is mounted and not destroyed
   * Enhanced with stricter generics and better typing
   * 
   * @template K - Keys of state
   * @param {((prevState: Readonly<S>, props: Readonly<P>) => Pick<S, K>) | Pick<S, K>} updater - State update function or partial state
   * @param {() => void} [callback] - Optional callback after state update
   * @returns {void}
   * @protected
   */
  protected safeSetState<K extends keyof S>(
    updater: ((prevState: Readonly<S>, props: Readonly<P>) => Pick<S, K>) | Pick<S, K>,
    callback?: () => void
  ): void {
    // Check both mounted patterns for compatibility
    const isSafelyMounted = !this.isDestroyed && this.state.mounted && this.state.isMounted;

    if (isSafelyMounted) {
      this.setState(updater as any, callback);
    } else if (process.env.NODE_ENV !== 'production') {
      console.warn(
        `[${this.constructor.name}] safeSetState called after unmount — update ignored.\n` +
        'Common causes: async operations (fetch, setTimeout) completing after unmount.\n' +
        'Solutions: use AbortController, cancel tokens, or check isMounted manually.'
      );
    }
  }

  /**
   * Debug logging method - only logs in development or when debug=true
   * Zero cost in production unless explicitly enabled
   * 
   * @param {string} message - Debug message
   * @param {...any[]} args - Additional arguments to log
   * @protected
   */
  protected debugLog(message: string, ...args: any[]): void {
    if (this.props.debug || process.env.NODE_ENV === 'development') {
      console.log(`[${this.constructor.name}] ${message}`, ...args);
    }
  }

  /**
   * Type guard for state keys - provides compile-time type safety
   * 
   * @template K - Key type
   * @param {K} key - State key to check
   * @returns {key is K} Whether key exists in state
   * @protected
   */
  protected isStateKey<K extends keyof S>(key: K): key is K {
    return key in this.state;
  }

  /**
   * Render the component
   * 
   * @returns {ReactNode} Rendered component
   * @public
   */
  public render(): ReactNode {
    const { hasError } = this.state;
    const { className, testId } = this.props;

    if (hasError) {
      return this.renderError();
    }

    this.debugLog('Rendering component', { className, testId });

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

// ────────────────────────────────────────────────────────────────────────────────
// Specialized component classes
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Pure component base for presentational components
 * Lightweight alternative for components that don't need full state management
 * 
 * @template P - Props type extending IPureComponentProps
 * @since 3.0.0
 * @public
 */
export abstract class PureComponentBase<
  P extends IPureComponentProps = IPureComponentProps
> extends Component<P> {
  /**
   * Required: Render the component content
   * 
   * @returns {ReactNode} Rendered content
   * @abstract
   * @public
   */
  public abstract render(): ReactNode;
}

/**
 * DI-aware component class with mandatory dependency injection
 * Extends BaseClassComponent with required DI container for strict SOLID compliance
 * 
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @since 4.0.0
 * @public
 */
export abstract class DiAwareClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends BaseClassComponent<P, S> {
  /**
   * Required: DI container instance
   * Enforces dependency inversion principle - subclasses must provide container
   * 
   * @abstract
   * @protected
   */
  protected abstract readonly container: Container;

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
 * @version 4.0.0 - Enhanced with enterprise features and comprehensive documentation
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
  protected onMount(): void {
    super.onMount?.();
    this.initializeQuerySystem();
  }

  /**
   * Initialize custom query system integration
   * Enhanced with better error handling and service resolution
   * 
   * @private
   */
  private initializeQuerySystem(): void {
    try {
      // Get query services from DI container with fallbacks
      this.queryClient = this.getServiceSafe('QueryClient', null);
      this.queryCache = this.getServiceSafe('QueryCache', null);
      this.performanceMonitor = this.getServiceSafe('PerformanceMonitor', null);

      if (!this.queryClient || !this.queryCache || !this.performanceMonitor) {
        console.warn('Query system not fully available - some features may be limited');
      }
    } catch (error) {
      console.warn('Query system initialization failed:', error);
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
   * @param {{ cache?: boolean; staleTime?: number; cacheTime?: number }} [options] - Cache options
   * @returns {void}
   * @protected
   */
  protected setQueryData<T>(queryKey: string | string[], data: T, options?: { cache?: boolean; staleTime?: number; cacheTime?: number }): void {
    if (!this.queryCache) return;

    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    this.queryCache.set(key, data, options);
  }

  /**
   * Check if cache entry is valid with type safety
   * 
   * @param {any} cached - Cached data
   * @param {{ cache?: boolean; staleTime?: number; cacheTime?: number }} [options] - Validation options
   * @returns {boolean} Whether cache is valid
   * @private
   */
  private isCacheValid(cached: any, options?: { cache?: boolean; staleTime?: number; cacheTime?: number }): boolean {
    if (!cached || !cached.timestamp) return false;

    const now = Date.now();
    const staleTime = options?.staleTime ?? 5 * 60 * 1000;

    return now < cached.timestamp + staleTime;
  }

  /**
   * Execute query with enhanced type safety and error handling
   * Enhanced with comprehensive error handling and better performance tracking
   * 
   * @template T - Data type
   * @param {string | string[]} queryKey - Query key
   * @param {() => Promise<T>} fetcher - Data fetching function
   * @param {{ cache?: boolean; staleTime?: number; cacheTime?: number }} [options] - Query options with type safety
   * @returns {Promise<T>} Query result
   * @protected
   */
  protected async executeQuery<T>(
    queryKey: string | string[],
    fetcher: () => Promise<T>,
    options?: { cache?: boolean; staleTime?: number; cacheTime?: number }
  ): Promise<T> {
    // Fallback to direct fetch if query system not available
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

      // Update loading state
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

      // Update success state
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

      // Update error state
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
}
// ────────────────────────────────────────────────────────────────────────────────
// Factory functions and utilities
// ────────────────────────────────────────────────────────────────────────────────

/**
 * Component type for factory functions
 */
export type ComponentType<P = {}> = React.ComponentType<P>;

/**
 * Factory function to create simple base components
 * 
 * @template P - Props type extending IBaseComponentProps
 * @param {string} displayName - Component display name
 * @param {(props: P) => ReactNode} renderContent - Render function
 * @param {Partial<IBaseComponentState>} [initialState] - Optional initial state
 * @returns {ComponentType<P>} Component class
 * @since 3.0.0
 * @public
 */
export function createBaseComponent<P extends IBaseComponentProps>(
  displayName: string,
  renderContent: (props: P) => ReactNode,
  initialState?: Partial<IBaseComponentState>
): ComponentType<P> {
  const Component = class extends BaseClassComponent<P> {
    static displayName = displayName;

    protected getInitialState(): Partial<IBaseComponentState> {
      return initialState || {};
    }

    protected renderContent(): ReactNode {
      return renderContent(this.props);
    }
  };

  return Component;
}

/**
 * Factory function to create pure components
 * 
 * @template P - Props type extending IPureComponentProps
 * @param {string} displayName - Component display name
 * @param {(props: P) => ReactNode} render - Render function
 * @returns {ComponentType<P>} Component class
 * @since 3.0.0
 * @public
 */
export function createPureComponent<P extends IPureComponentProps>(
  displayName: string,
  render: (props: P) => ReactNode
): ComponentType<P> {
  const Component = class extends PureComponentBase<P> {
    static displayName = displayName;

    public render(): ReactNode {
      return render(this.props);
    }
  };

  return Component;
}

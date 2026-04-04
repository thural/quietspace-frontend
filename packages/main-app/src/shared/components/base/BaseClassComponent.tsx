import { ErrorInfo, PureComponent, ReactNode } from 'react';

// Temporary Container interface until dependency injection package is built
interface Container {
  get<T>(token: string | symbol): T;
  register<T>(token: string | symbol, implementation: T): void;
}

/**
 * Enhanced Base interface for all class component props
 * Merges main-app and UI-Library patterns for maximum compatibility
 */
export interface IBaseComponentProps {
  className?: string;
  testId?: string;
  children?: ReactNode;
  id?: string;
  onClick?: (event: any) => void;
  style?: React.CSSProperties;
  'aria-label'?: string;
  role?: string;
  errorBoundary?: boolean;
  debug?: boolean;
}

/**
 * Enhanced Base interface for all class component state
 * Supports both mounted and isMounted patterns for compatibility
 */
export interface IBaseComponentState {
  mounted: boolean;
  isMounted?: boolean; // main-app pattern compatibility
  hasError?: boolean;
  error?: Error | null;
  errorInfo?: ErrorInfo | null;
  isDestroyed?: boolean;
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
 * Enhanced Base class component with common functionality
 * Merges the best features from both main-app and UI-Library implementations
 * 
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @abstract
 * @version 4.1.0 - Enhanced merged implementation
 */
export abstract class BaseClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends PureComponent<Readonly<P>, Readonly<S>> {
  protected isDestroyed: boolean = false;
  protected subscriptions: Array<() => void> = [];
  protected timers: Array<number | NodeJS.Timeout> = [];
  private _isMounted = false;

  constructor(props: P) {
    super(props);
    this.state = {
      mounted: false,
      isMounted: false, // Support main-app pattern
      hasError: false,
      error: null,
      errorInfo: null,
      isDestroyed: false,
      ...this.getInitialState(),
    } as S;

    // Warn on deprecated lifecycle methods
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
   * 
   * @returns {Partial<S>} Initial state
   * @abstract
   * @protected
   */
  protected abstract getInitialState(): Partial<S>;

  /**
   * Required: Render the main component content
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
   * Optional: Custom error renderer
   * 
   * @param {Error | null} error - The error that occurred
   * @param {ErrorInfo | null} errorInfo - Additional error information
   * @returns {ReactNode} Custom error UI
   * @protected
   */
  protected customErrorRenderer?(error: Error | null, errorInfo: ErrorInfo | null): ReactNode;

  override componentDidMount(): void {
    this._isMounted = true;
    this.setState({ mounted: true, isMounted: true }); // Support both patterns
    this.onMount?.();
  }

  override componentWillUnmount(): void {
    this._isMounted = false;
    this.isDestroyed = true;
    this.setState({ mounted: false, isMounted: false, isDestroyed: true });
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
   * Enhanced safeSetState that checks both mounted patterns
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
   * Enhanced error fallback with better UX
   * 
   * @returns {ReactNode} Error fallback UI
   * @protected
   */
  protected renderError(): ReactNode {
    const { error, errorInfo } = this.state;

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
 * 
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @abstract
 */
export abstract class DiAwareClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends BaseClassComponent<P, S> {
  protected abstract readonly container: Container;

  protected override getContainer(): Container {
    return this.container;
  }

  protected getService<T>(token: string | symbol): T {
    return this.container.get<T>(token);
  }

  protected getServiceSafe<T>(token: string | symbol, fallback: T): T {
    try {
      return this.container.get<T>(token as any);
    } catch {
      return fallback;
    }
  }
}

/**
 * Query-aware component class with enhanced type safety
 * 
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @abstract
 */
export abstract class QueryClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends DiAwareClassComponent<P, S> {
  protected queryClient: any;
  protected queryCache: any;
  protected performanceMonitor: any;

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

  protected override onMount(): void {
    super.onMount?.();
    this.initializeQuerySystem();
  }

  private initializeQuerySystem(): void {
    try {
      this.queryClient = this.getService('QueryClient');
      this.queryCache = this.getService('QueryCache');
      this.performanceMonitor = this.getService('PerformanceMonitor');
    } catch (error) {
      console.warn('Query system not available:', error);
    }
  }

  protected getQueryData<T>(queryKey: string | string[]): T | null {
    if (!this.queryCache) return null;
    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    return this.queryCache.get(key);
  }

  protected setQueryData<T>(queryKey: string | string[], data: T, options?: QueryOptions): void {
    if (!this.queryCache) return;
    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    this.queryCache.set(key, data, options);
  }

  protected invalidateQuery(queryKey: string | string[]): void {
    if (!this.queryCache) return;
    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;
    this.queryCache.invalidate(key);
  }

  protected async executeQuery<T>(
    queryKey: string | string[],
    fetcher: () => Promise<T>,
    options?: QueryOptions
  ): Promise<T> {
    if (!this.queryClient || !this.performanceMonitor) {
      return fetcher();
    }

    const key = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;

    try {
      if (options?.cache !== false) {
        const cached = this.getQueryData<T>(queryKey);
        if (cached && this.isCacheValid(cached, options)) {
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

      throw err;
    }
  }

  private isCacheValid(cached: any, options?: QueryOptions): boolean {
    if (!cached || !cached.timestamp) return false;
    const now = Date.now();
    const staleTime = options?.staleTime ?? 5 * 60 * 1000;
    return now < cached.timestamp + staleTime;
  }
}

/**
 * Mixin class for convenience getters
 */
export abstract class BaseClassComponentWithGetters<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends BaseClassComponent<P, S> {
  protected get testId(): string {
    return this.props.testId ?? this.constructor.name.replace(/Component$/, '');
  }

  protected getAriaProps(extra: Record<string, any> = {}): Record<string, any> {
    return {
      'aria-label': (this.props as any)['aria-label'],
      role: (this.props as any).role,
      ...extra,
    };
  }
}

// Legacy exports
export { DiAwareClassComponent as ContainerClassComponent };
export default BaseClassComponent;

import { PureComponent, ReactNode, ErrorInfo } from 'react';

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
 * Base class component with common functionality
 * Provides error handling, lifecycle management, and DI integration
 */
export abstract class BaseClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends PureComponent<P, S> {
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
      ...this.getInitialState()
    } as S;
  }

  /**
   * Override to provide initial state specific to component
   */
  protected getInitialState(): Partial<S> {
    return {};
  }

  /**
   * Override to get DI container if needed
   */
  protected getContainer?(): any;

  override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.onMount();
  }

  override componentDidUpdate(prevProps: P, prevState: S): void {
    this.onUpdate(prevProps, prevState);
  }

  override componentWillUnmount(): void {
    this.isDestroyed = true;
    this.setState({ isMounted: false });
    this.cleanup();
    this.onUnmount();
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(`${this.constructor.name} error:`, { error, errorInfo });
    this.setState({
      hasError: true,
      error,
      errorInfo
    });
    this.onError(error, errorInfo);
  }

  /**
   * Override to implement mount-specific logic
   */
  protected onMount(): void {
    // Override in subclasses
  }

  /**
   * Override to implement update-specific logic
   */
  protected onUpdate(_prevProps: P, _prevState: S): void {
    // Override in subclasses
  }

  /**
   * Override to implement unmount-specific logic
   */
  protected onUnmount(): void {
    // Override in subclasses
  }

  /**
   * Override to implement error-specific logic
   */
  protected onError(_error: Error, _errorInfo: ErrorInfo): void {
    // Override in subclasses
  }

  /**
   * Safe setState that checks if component is mounted
   */
  protected safeSetState<K extends keyof S>(
    state: ((prevState: Readonly<S>, props: Readonly<P>) => Pick<S, K> | S | null) | Pick<S, K> | S | null,
    callback?: () => void
  ): void {
    if (!this.isDestroyed && this.state.isMounted) {
      this.setState(state, callback);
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
   * Render error fallback
   */
  protected renderError(): ReactNode {
    const { error, errorInfo } = this.state;

    return (
      <div className="error-boundary-fallback" data-testid="error-fallback">
        <h2>Something went wrong</h2>
        <details>
          <summary>Error details</summary>
          <pre>{error?.message}</pre>
          {process.env.NODE_ENV === 'development' && (
            <pre>{errorInfo?.componentStack}</pre>
          )}
        </details>
        <button onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}>
          Try Again
        </button>
      </div>
    );
  }

  /**
   * Main render method - override in subclasses
   */
  protected renderContent(): ReactNode {
    return this.props.children || null;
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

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
 * Provides error handling, lifecycle management, and utility methods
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
   * Safe setState with component lifecycle check
   */
  protected safeSetState = (state: Partial<S> | ((prevState: S, props: P) => Partial<S>), callback?: () => void): void => {
    if (!this.isDestroyed) {
      this.setState(state as any, callback);
    }
  };

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    this.safeSetState({ isMounted: true } as any);
    this.onMount();
  }

  /**
   * Component will unmount lifecycle
   */
  public componentWillUnmount(): void {
    this.isDestroyed = true;
    this.safeSetState({ isMounted: false } as any);
    this.onUnmount();
    this.cleanup();
  }

  /**
   * Override to handle component mount
   */
  protected onMount(): void {
    // Override in subclasses
  }

  /**
   * Override to handle component unmount
   */
  protected onUnmount(): void {
    // Override in subclasses
  }

  /**
   * Cleanup timers and subscriptions
   */
  protected cleanup(): void {
    // Clear timers
    this.timers.forEach(timer => {
      if (typeof timer === 'number') {
        clearTimeout(timer);
      } else {
        clearTimeout(timer);
      }
    });
    this.timers = [];

    // Clear subscriptions
    this.subscriptions.forEach(unsubscribe => unsubscribe());
    this.subscriptions = [];
  }

  /**
   * Add timer to cleanup list
   */
  protected addTimer(timer: number | NodeJS.Timeout): void {
    this.timers.push(timer);
  }

  /**
   * Add subscription to cleanup list
   */
  protected addSubscription(unsubscribe: () => void): void {
    this.subscriptions.push(unsubscribe);
  }

  /**
   * Error boundary catch
   */
  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.safeSetState({
      hasError: true,
      error,
      errorInfo
    } as any);
    this.onError(error, errorInfo);
  }

  /**
   * Override to handle errors
   */
  protected onError(error: Error, errorInfo: ErrorInfo): void {
    // Override in subclasses
    console.error('Component Error:', error, errorInfo);
  }

  /**
   * Render error fallback
   */
  protected renderError(): ReactNode {
    const { error } = this.state;
    if (error) {
      return (
        <div role="alert" style={{ padding: '16px', border: '1px solid #ff6b6b', borderRadius: '4px', backgroundColor: '#ffe0e0' }}>
          <h3>Something went wrong</h3>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            <summary>Error details</summary>
            {error && error.toString()}
          </details>
        </div>
      );
    }
    return null;
  }

  /**
   * Override renderContent instead of render
   */
  protected abstract renderContent(): ReactNode;

  /**
   * Main render method
   */
  public override render(): ReactNode {
    const { hasError } = this.state;

    if (hasError) {
      return this.renderError();
    }

    return this.renderContent();
  }
}

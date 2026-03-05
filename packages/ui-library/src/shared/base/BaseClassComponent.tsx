/**
 * Base Class Components - Enhanced for Enterprise Maintainability
 *
 * Provides consistent patterns for class-based components in large-scale applications.
 * Supports stateful components, pure components, safe state updates, error boundaries,
 * and common lifecycle extension points.
 *
 * @author QuietSpace UI Library
 * @version 3.1.1 - Fixed lifecycle forwarding, removed unsafe theme getter, improved types
 */
import * as React from 'react';
import { Component, PureComponent, ReactNode } from 'react';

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
  onClick?: (event: React.MouseEvent) => void;
  /** Inline CSS styles */
  style?: React.CSSProperties;
  /** ARIA label for accessibility */
  'aria-label'?: string;
  /** ARIA role for accessibility */
  role?: string;
  /** Opt-in to make this component an error boundary */
  errorBoundary?: boolean;
}

/**
 * Base component state interface
 *
 * Provides common state properties for lifecycle management and error handling.
 *
 * @interface IBaseComponentState
 * @since 3.0.0
 * @public
 */
export interface IBaseComponentState {
  /** Whether component is mounted */
  mounted: boolean;
  /** Whether component has encountered an error */
  hasError?: boolean;
  /** Error object if component has error */
  error?: Error | null;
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
  /** Theme object for styling */
  theme?: any;
}

/**
 * Abstract base class for stateful class components
 *
 * Provides enterprise-grade patterns for class-based React components including
 * lifecycle management, safe state updates, error boundary support, and common
 * utility methods.
 *
 * @template P - Props type extending IBaseComponentProps
 * @template S - State type extending IBaseComponentState
 * @abstract
 * @since 3.0.0
 * @public
 */
export abstract class BaseClassComponent<
  P extends IBaseComponentProps = IBaseComponentProps,
  S extends IBaseComponentState = IBaseComponentState
> extends Component<P, S> {
  private _isMounted = false;

  constructor(props: P) {
    super(props);
    this.state = {
      mounted: false,
      hasError: false,
      error: null,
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

  componentDidMount() {
    this._isMounted = true;
    this.setState({ mounted: true });
    this.onMount();
  }

  componentWillUnmount() {
    this._isMounted = false;
    this.setState({ mounted: false });
    this.onUnmount();
  }

  // ────────────────────────────────────────────────────────────────────────────────
  // Protected lifecycle extension points (override when needed)
  // ────────────────────────────────────────────────────────────────────────────────

  protected getInitialState(): Partial<S> {
    return {};
  }

  protected onMount(): void { }

  protected onUnmount(): void { }

  protected componentDidUpdateImpl(
    prevProps: Readonly<P>,
    prevState: Readonly<S>,
    snapshot?: any
  ): void { }

  protected shouldComponentUpdateImpl(
    nextProps: Readonly<P>,
    nextState: Readonly<S>
  ): boolean {
    return true;
  }

  getSnapshotBeforeUpdate?(
    prevProps: Readonly<P>,
    prevState: Readonly<S>
  ): any;

  // Forward React lifecycle methods to impl versions
  public shouldComponentUpdate(nextProps: Readonly<P>, nextState: Readonly<S>): boolean {
    return this.shouldComponentUpdateImpl(nextProps, nextState);
  }

  public componentDidUpdate(prevProps: Readonly<P>, prevState: Readonly<S>, snapshot?: any): void {
    this.componentDidUpdateImpl(prevProps, prevState, snapshot);
  }

  // ────────────────────────────────────────────────────────────────────────────────
  // Safe state updates (prevents post-unmount setState errors)
  // ────────────────────────────────────────────────────────────────────────────────

  protected safeSetState(
    updater: Partial<S> | ((prevState: Readonly<S>, props: Readonly<P>) => Partial<S> | S | null),
    callback?: () => void
  ): void {
    if (!this._isMounted) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn(
          `[${this.constructor.name}] safeSetState called after unmount — update ignored.\n` +
          'Common causes: async operations (fetch, setTimeout) completing after unmount.\n' +
          'Solutions: use AbortController, cancel tokens, or check _isMounted manually.'
        );
      }
      return;
    }
    this.setState(updater as any, callback);
  }

  // ────────────────────────────────────────────────────────────────────────────────
  // Error Boundary support (opt-in via prop)
  // ────────────────────────────────────────────────────────────────────────────────

  static getDerivedStateFromError(error: Error): Partial<IBaseComponentState> {
    return { hasError: true, error };
  }

  protected renderError?(error: Error): ReactNode;

  // ────────────────────────────────────────────────────────────────────────────────
  // Rendering
  // ────────────────────────────────────────────────────────────────────────────────

  /**
   * Subclasses MUST implement this method.
   * All JSX should live here — keeps render() clean and consistent.
   */
  protected abstract renderContent(): ReactNode;

  render(): ReactNode {
    const { hasError, error } = this.state;

    if (hasError && this.props.errorBoundary) {
      return this.renderError?.(error!) ?? (
        <div data-testid="error-fallback" role="alert">
          Something went wrong. Please try again later.
        </div>
      );
    }

    return this.renderContent();
  }

  // ────────────────────────────────────────────────────────────────────────────────
  // Convenience getters (reduce boilerplate in subclasses)
  // ────────────────────────────────────────────────────────────────────────────────

  protected get testId(): string {
    return this.props.testId ?? this.constructor.name.replace(/Component$/, '');
  }

  protected getAriaProps(extra: Record<string, any> = {}): Record<string, any> {
    return {
      'aria-label': this.props['aria-label'],
      role: this.props.role,
      ...extra,
    };
  }
}

/**
 * Base class for pure (stateless) presentational components
 */
export abstract class PureComponentBase<P extends IPureComponentProps = IPureComponentProps> extends PureComponent<P> {
  static displayName = 'PureComponentBase';

  protected abstract renderContent(): ReactNode;

  render(): ReactNode {
    return this.renderContent();
  }

  protected get testId(): string {
    return this.props.testId ?? this.constructor.name.replace(/Component$/, '');
  }

  protected getAriaProps(extra: Record<string, any> = {}): Record<string, any> {
    return {
      'aria-label': this.props['aria-label'],
      role: this.props.role,
      ...extra,
    };
  }

  protected getTheme(): any {
    return this.props.theme;
  }
}

/**
 * Factory to create components with the appropriate base class
 */
export function createComponent<P extends IBaseComponentProps>(
  hasState: boolean,
  renderContent: (props: P) => ReactNode
): new (props: P) => BaseClassComponent<P> | PureComponentBase<P> {
  if (hasState) {
    return class extends BaseClassComponent<P> {
      protected renderContent(): ReactNode {
        return renderContent(this.props);
      }
    };
  }

  return class extends PureComponentBase<P> {
    protected renderContent(): ReactNode {
      return renderContent(this.props);
    }
  };
}

/**
 * Helper for creating named pure components
 */
export function createPureComponent<P extends IPureComponentProps>(
  displayName: string,
  renderContent: (props: P) => ReactNode
): new (props: P) => PureComponentBase<P> {
  return class extends PureComponentBase<P> {
    static displayName = displayName;
    protected renderContent(): ReactNode {
      return renderContent(this.props);
    }
  };
}

// ────────────────────────────────────────────────────────────────────────────────
// Legacy / compatibility exports
// ────────────────────────────────────────────────────────────────────────────────
export { Component as ReactComponent };
export { PureComponent as ReactPureComponent };
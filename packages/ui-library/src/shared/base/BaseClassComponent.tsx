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
import { Component, CSSProperties, MouseEvent, PureComponent, ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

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
  theme?: ThemeTokens;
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

  /**
   * Extension point: Get initial state for component
   * 
   * Override this method to provide initial state values.
   * 
   * @returns {Partial<S>} Partial initial state object
   * @since 3.0.0
   * @protected
   */
  protected getInitialState(): Partial<S> {
    return {};
  }

  /**
   * Extension point: Called after component mounts
   * 
   * Override this method to perform setup operations after mounting.
   * 
   * @returns {void}
   * @since 3.0.0
   * @protected
   */
  protected onMount(): void { }

  /**
   * Extension point: Called before component unmounts
   * 
   * Override this method to perform cleanup operations before unmounting.
   * 
   * @returns {void}
   * @since 3.0.0
   * @protected
   */
  protected onUnmount(): void { }

  /**
   * Extension point: Called after component updates
   * 
   * Override this method to respond to prop or state changes.
   * 
   * @param {Readonly<P>} prevProps - Previous props
   * @param {Readonly<S>} prevState - Previous state
   * @param {any} snapshot - Snapshot from getSnapshotBeforeUpdate
   * @returns {void}
   * @since 3.0.0
   * @protected
   */
  protected componentDidUpdateImpl(
    prevProps: Readonly<P>,
    prevState: Readonly<S>,
    snapshot?: any
  ): void { }

  /**
   * Extension point: Determines if component should update
   * 
   * Override this method to implement custom update logic.
   * 
   * @param {Readonly<P>} nextProps - Next props
   * @param {Readonly<S>} nextState - Next state
   * @returns {boolean} Whether component should update
   * @since 3.0.0
   * @protected
   */
  protected shouldComponentUpdateImpl(
    nextProps: Readonly<P>,
    nextState: Readonly<S>
  ): boolean {
    return true;
  }

  /**
   * Extension point: Captures snapshot before update
   * 
   * Override this method to capture values before DOM updates.
   * 
   * @param {Readonly<P>} prevProps - Previous props
   * @param {Readonly<S>} prevState - Previous state
   * @returns {any} Snapshot value
   * @since 3.0.0
   * @public
   */
  getSnapshotBeforeUpdate?(
    prevProps: Readonly<P>,
    prevState: Readonly<S>
  ): any;

  /**
   * React lifecycle: Determines if component should update
   * 
   * Forwards to protected shouldComponentUpdateImpl extension method.
   * 
   * @param {Readonly<P>} nextProps - Next props
   * @param {Readonly<S>} nextState - Next state
   * @returns {boolean} Whether component should update
   * @since 3.0.0
   * @public
   */
  public shouldComponentUpdate(nextProps: Readonly<P>, nextState: Readonly<S>): boolean {
    return this.shouldComponentUpdateImpl(nextProps, nextState);
  }

  /**
   * React lifecycle: Called after component updates
   * 
   * Forwards to protected componentDidUpdateImpl extension method.
   * 
   * @param {Readonly<P>} prevProps - Previous props
   * @param {Readonly<S>} prevState - Previous state
   * @param {any} snapshot - Snapshot from getSnapshotBeforeUpdate
   * @returns {void}
   * @since 3.0.0
   * @public
   */
  public componentDidUpdate(prevProps: Readonly<P>, prevState: Readonly<S>, snapshot?: any): void {
    this.componentDidUpdateImpl(prevProps, prevState, snapshot);
  }

  // ────────────────────────────────────────────────────────────────────────────────
  // Safe state updates (prevents post-unmount setState errors)
  // ────────────────────────────────────────────────────────────────────────────────

  /**
   * Safely updates component state
   * 
   * Prevents setState calls after component unmount to avoid memory leaks.
   * Logs warnings in development mode when called after unmount.
   * 
   * @param {Partial<S> | ((prevState: Readonly<S>, props: Readonly<P>) => Partial<S> | S | null)} updater - State update function or partial state
   * @param {() => void} [callback] - Optional callback after state update
   * @returns {void}
   * @since 3.0.0
   * @protected
   */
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
   * Extension point: Renders error fallback UI
   * 
   * Override this method to provide custom error rendering.
   * 
   * @param {Error} error - The error that occurred
   * @returns {ReactNode} Error fallback UI
   * @since 3.0.0
   * @protected
   */
  protected renderError?(error: Error): ReactNode;

  // ────────────────────────────────────────────────────────────────────────────────
  // Rendering
  // ────────────────────────────────────────────────────────────────────────────────

  /**
   * Renders the main component content
   * 
   * Subclasses MUST implement this method with their JSX content.
   * All JSX should live here to keep render() clean and consistent.
   * 
   * @returns {ReactNode} Component content to render
   * @abstract
   * @since 3.0.0
   * @protected
   */
  protected abstract renderContent(): ReactNode;

  /**
   * Main render method
   * 
   * Handles error boundary logic and delegates to renderContent().
   * 
   * @returns {ReactNode} Rendered component or error fallback
   * @since 3.0.0
   * @protected
   */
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
 * 
 * Uses React.PureComponent for optimal performance in components that
 * only depend on props and don't have internal state.
 * 
 * @template P - Props type extending IPureComponentProps
 * @abstract
 * @since 3.0.0
 * @public
 */
export abstract class PureComponentBase<P extends IPureComponentProps = IPureComponentProps> extends PureComponent<P> {
  static displayName = 'PureComponentBase';

  /**
   * Renders the component content
   * 
   * Subclasses MUST implement this method with their JSX content.
   * 
   * @returns {ReactNode} Component content to render
   * @abstract
   * @since 3.0.0
   * @protected
   */
  protected abstract renderContent(): ReactNode;

  /**
   * Main render method
   * 
   * Delegates directly to renderContent() for consistency.
   * 
   * @returns {ReactNode} Rendered component
   * @since 3.0.0
   * @protected
   */
  render(): ReactNode {
    return this.renderContent();
  }

  /**
   * Gets the test ID for the component
   * 
   * Returns the testId prop or derives it from component class name.
   * 
   * @returns {string} Test ID for testing
   * @since 3.0.0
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
   * @since 3.0.0
   * @protected
   */
  protected getAriaProps(extra: Record<string, any> = {}): Record<string, any> {
    return {
      'aria-label': this.props['aria-label'],
      role: this.props.role,
      ...extra,
    };
  }

  /**
   * Gets the theme object from props
   * 
   * Returns theme prop for styling.
   * 
   * @returns {any} Theme object
   * @since 3.0.0
   * @protected
   */
  protected getTheme(): any {
    return this.props.theme;
  }
}

/**
 * Factory function to create components with appropriate base class
 * 
 * Creates either a stateful BaseClassComponent or stateless PureComponentBase
 * based on the hasState parameter.
 * 
 * @template P - Props type extending IBaseComponentProps
 * @param {boolean} hasState - Whether component should have state management
 * @param {(props: P) => ReactNode} renderContent - Function that renders component content
 * @returns {new (props: P) => BaseClassComponent<P> | PureComponentBase<P>} Component class
 * @since 3.0.0
 * @public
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
 * Helper function for creating named pure components
 * 
 * Creates a PureComponentBase with a specific display name for debugging.
 * 
 * @template P - Props type extending IPureComponentProps
 * @param {string} displayName - Display name for debugging
 * @param {(props: P) => ReactNode} renderContent - Function that renders component content
 * @returns {new (props: P) => PureComponentBase<P>} Named pure component class
 * @since 3.0.0
 * @public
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
export { Component as ReactComponent, PureComponent as ReactPureComponent };

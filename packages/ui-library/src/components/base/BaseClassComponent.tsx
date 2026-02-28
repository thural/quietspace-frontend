/**
 * Base Class Component - Enhanced for Pure Component Compatibility
 * 
 * Enhanced base component that supports both traditional class-based components
 * and pure presentational components with enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0 - Pure Component Compatible
 */

import * as React from 'react';
import { Component, PureComponent, ReactNode } from 'react';

/**
 * Base component props interface
 */
export interface IBaseComponentProps {
  className?: string;
  children?: ReactNode;
  testId?: string;
  id?: string;
  onClick?: (event: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

/**
 * Base component state interface
 */
export interface IBaseComponentState {
  mounted: boolean;
}

/**
 * Pure component props interface
 */
export interface IPureComponentProps extends IBaseComponentProps {
  theme?: any;
}

/**
 * Base Class Component
 * 
 * A base component class that provides common functionality
 * for all UI library components following enterprise patterns.
 * 
 * Enhanced to support pure component patterns while maintaining
 * backward compatibility with existing class-based components.
 */
export abstract class BaseClassComponent<P extends IBaseComponentProps = IBaseComponentProps, S extends IBaseComponentState = IBaseComponentState> extends Component<P, S> {
  constructor(props: P) {
    super(props);
    this.state = {
      mounted: false,
      ...this.getInitialState()
    } as S;
  }

  componentDidMount() {
    this.setState({ mounted: true });
    this.onMount();
  }

  componentWillUnmount() {
    this.setState({ mounted: false });
    this.onUnmount();
  }

  /**
   * Get initial state for the component
   * Override this method to provide custom initial state
   */
  protected getInitialState(): Partial<S> {
    return {};
  }

  /**
   * Called when component mounts
   * Override this method to perform setup actions
   */
  protected onMount(): void {
    // Override in subclasses
  }

  /**
   * Called when component will unmount
   * Override this method to perform cleanup actions
   */
  protected onUnmount(): void {
    // Override in subclasses
  }

  /**
   * Safe setState wrapper that checks if component is mounted
   */
  protected safeSetState(state: Partial<S> | ((prevState: Readonly<S>, props: Readonly<P>) => Partial<S> | S | Pick<S, keyof S> | null), callback?: () => void): void {
    if (this.state.mounted) {
      this.setState(state as any, callback);
    }
  }

  /**
   * Render component content
   * Must be implemented by subclasses
   */
  protected abstract renderContent(): ReactNode;

  render(): ReactNode {
    return this.renderContent();
  }
}

/**
 * Pure Component Base
 * 
 * Base class for pure presentational components that don't need
 * internal state management. Extends PureComponent for
 * performance optimization.
 */
export abstract class PureComponentBase<P extends IPureComponentProps = IPureComponentProps> extends PureComponent<P> {
  static displayName = 'PureComponentBase';

  /**
   * Render component content
   * Must be implemented by subclasses
   */
  protected abstract renderContent(): ReactNode;

  render(): ReactNode {
    return this.renderContent();
  }
}

/**
 * Component Factory
 * 
 * Utility function to create components with appropriate base class
 * based on whether they need state management.
 */
export function createComponent<P extends IBaseComponentProps>(
  hasState: boolean,
  renderContent: (props: P) => ReactNode
) {
  if (hasState) {
    return class extends BaseClassComponent<P> {
      protected renderContent(): ReactNode {
        return renderContent(this.props);
      }
    };
  } else {
    return class extends PureComponentBase<P> {
      protected renderContent(): ReactNode {
        return renderContent(this.props);
      }
    };
  }
}

/**
 * Theme-aware pure component helper
 * 
 * Helper function to create theme-aware pure components
 * with proper TypeScript typing and enterprise patterns.
 */
export function createPureComponent<P extends IPureComponentProps>(
  displayName: string,
  renderContent: (props: P) => ReactNode
) {
  const component = class extends PureComponentBase<P> {
    static displayName = displayName;

    protected renderContent(): ReactNode {
      return renderContent(this.props);
    }
  };

  return component;
}

/**
 * Component type utilities
 */
export type ComponentType<P = {}> =
  | React.ComponentType<P>
  | React.ComponentClass<P>
  | React.ExoticComponent<P>;

/**
 * HOC for pure components
 * 
 * Higher-order component wrapper for pure components
 * that need additional props injection.
 */
export function withPureComponent<P extends IPureComponentProps>(
  WrappedComponent: React.ComponentType<P>
) {
  const WithPureComponent = (props: P) => {
    return <WrappedComponent {...props} />;
  };

  WithPureComponent.displayName = `withPureComponent(${WrappedComponent.displayName || WrappedComponent.name})`;

  return WithPureComponent;
}

/**
 * Legacy compatibility exports
 */
export { Component as ReactComponent };
export { PureComponent as ReactPureComponent };

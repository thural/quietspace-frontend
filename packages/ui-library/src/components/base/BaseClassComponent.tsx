import React, { Component, ReactNode } from 'react';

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
 * Base Class Component
 * 
 * A base component class that provides common functionality
 * for all UI library components following enterprise patterns.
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
   * Render the component content
   * Must be implemented by subclasses
   */
  protected abstract renderContent(): ReactNode;

  render(): ReactNode {
    return this.renderContent();
  }
}

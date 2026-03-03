import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

/**
 * Props interface for withHoverState HOC
 */
export interface IWithHoverStateProps {
  /** Current hover state */
  isHovering: boolean;

  /** Mouse over event handler */
  handleMouseOver: () => void;

  /** Mouse out event handler */
  handleMouseOut: () => void;
}

/**
 * Higher-Order Component that provides hover state functionality
 * 
 * Replaces the useHoverState hook with a class-based HOC following
 * enterprise Java OOP patterns and @emotion/css styling standards.
 * 
 * @param WrappedComponent - The component to wrap with hover state functionality
 * @returns - Enhanced component with hover state props injected
 */
export function withHoverState<P extends object>(
  WrappedComponent: React.ComponentType<P & IWithHoverStateProps>
) {
  return class WithHoverState extends PureComponent<P, {}> {
    public isHovering = false;

    constructor(props: P) {
      super(props);
      this.handleMouseOver = this.handleMouseOver.bind(this);
      this.handleMouseOut = this.handleMouseOut.bind(this);
    }

    /**
     * Handle mouse over event
     */
    public handleMouseOver = (): void => {
      if (!this.isHovering) {
        this.isHovering = true;
        this.forceUpdate();
      }
    };

    /**
     * Handle mouse out event
     */
    public handleMouseOut = (): void => {
      if (this.isHovering) {
        this.isHovering = false;
        this.forceUpdate();
      }
    };

    /**
     * Render the wrapped component with hover state props
     */
    public override render(): ReactNode {
      const hoverStateProps: IWithHoverStateProps = {
        isHovering: this.isHovering,
        handleMouseOver: this.handleMouseOver,
        handleMouseOut: this.handleMouseOut
      };

      return (
        <div onMouseOver={this.handleMouseOver} onMouseOut={this.handleMouseOut}>
          <WrappedComponent {...this.props} {...hoverStateProps} />
        </div>
      );
    }
  };
}

export default withHoverState;

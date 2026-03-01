/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { createHoverStateHookService } from '../hooks/HoverStateHookService';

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
    private hoverStateService = createHoverStateHookService();
    private isHovering = false;

    constructor(props: P) {
      super(props);
      this.handleMouseOver = this.handleMouseOver.bind(this);
      this.handleMouseOut = this.handleMouseOut.bind(this);
    }

    public override componentDidMount(): void {
      // Subscribe to hover state changes
      this.hoverStateService.subscribe((newHoverState) => {
        this.isHovering = newHoverState;
        this.forceUpdate();
      });
    }

    public override componentWillUnmount(): void {
      // Cleanup hover state service
      // No destroy method available, so we skip cleanup
    }

    /**
     * Handle mouse over events
     */
    private handleMouseOver = (): void => {
      this.hoverStateService.handleMouseOver();
    };

    /**
     * Handle mouse out events
     */
    private handleMouseOut = (): void => {
      this.hoverStateService.handleMouseOut();
    };

    /**
     * Get hover state utilities to inject into wrapped component
     */
    private getHoverStateUtilities(): IWithHoverStateProps {
      return {
        isHovering: this.isHovering,
        handleMouseOver: this.handleMouseOver,
        handleMouseOut: this.handleMouseOut
      };
    }

    /**
     * Create styles for the HOC wrapper
     */
    private getWrapperStyles = (): string => {
      return css`
        display: contents;
        /* HOC wrapper should be transparent */
      `;
    };

    public override render(): ReactNode {
      const hoverStateProps = this.getHoverStateUtilities();
      
      return (
        <div className={this.getWrapperStyles()}>
          <WrappedComponent 
            {...this.props} 
            {...hoverStateProps} 
          />
        </div>
      );
    }
  };
}

/**
 * HoverState Provider Component (Class-based)
 * 
 * Replaces the functional HoverStateProvider with a class-based component
 * following enterprise patterns.
 */
export class HoverStateProvider extends PureComponent<{ children: ReactNode }, {}> {
  private hoverStateService = createHoverStateHookService();

  constructor(props: { children: ReactNode }) {
    super(props);
  }

  public override componentDidMount(): void {
    // Initialize hover state service
  }

  public override componentWillUnmount(): void {
    // Cleanup hover state service
    // No destroy method available, so we skip cleanup
  }

  /**
   * Create styles for the provider
   */
  private getProviderStyles = (): string => {
    return css`
      display: contents;
      /* Provider wrapper should be transparent */
    `;
  };

  public override render(): ReactNode {
    const { children } = this.props;
    
    return (
      <div className={this.getProviderStyles()}>
        {children}
      </div>
    );
  }
}

export default withHoverState;

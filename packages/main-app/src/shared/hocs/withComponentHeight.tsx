/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode, RefObject } from 'react';
import { css } from '@emotion/css';
import { createComponentHeightHookService } from '../hooks/ComponentHeightHookService';

/**
 * Props interface for withComponentHeight HOC
 */
export interface IWithComponentHeightProps {
  /** Current component height */
  height: number;
}

/**
 * Higher-Order Component that provides component height functionality
 * 
 * Replaces the useComponentHeight hook with a class-based HOC following
 * enterprise Java OOP patterns and @emotion/css styling standards.
 * 
 * @param WrappedComponent - The component to wrap with component height functionality
 * @returns - Enhanced component with component height props injected
 */
export function withComponentHeight<P extends object>(
  WrappedComponent: React.ComponentType<P & IWithComponentHeightProps>
) {
  return class WithComponentHeight extends PureComponent<P, {}> {
    private elementRef: RefObject<HTMLElement> = React.createRef();
    private heightService = createComponentHeightHookService({ ref: this.elementRef });
    private height = 0;

    constructor(props: P) {
      super(props);
      this.handleHeightChange = this.handleHeightChange.bind(this);
    }

    public override componentDidMount(): void {
      // Subscribe to height changes
      this.heightService.subscribe(this.handleHeightChange);

      // Set initial height
      this.height = this.heightService.getHeight();
    }

    public override componentWillUnmount(): void {
      // Cleanup height service
      // No destroy method available, so we skip cleanup
    }

    /**
     * Handle height changes
     */
    private handleHeightChange = (newHeight: number): void => {
      this.height = newHeight;
      this.forceUpdate();
    };

    /**
     * Get component height utilities to inject into wrapped component
     */
    private getComponentHeightUtilities(): IWithComponentHeightProps {
      return {
        height: this.height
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
      const heightProps = this.getComponentHeightUtilities();

      return (
        <div className={this.getWrapperStyles()}>
          <WrappedComponent
            {...this.props}
            {...heightProps}
          />
        </div>
      );
    }
  };
}

/**
 * ComponentHeight Provider Component (Class-based)
 * 
 * Replaces the functional ComponentHeightProvider with a class-based component
 * following enterprise patterns.
 */
export class ComponentHeightProvider extends PureComponent<{
  children: ReactNode;
  ref: RefObject<HTMLElement>
}, {}> {
  private heightService = createComponentHeightHookService({ ref: React.createRef() });

  constructor(props: {
    children: ReactNode;
    ref: RefObject<HTMLElement>
  }) {
    super(props);
  }

  public override componentDidMount(): void {
    // Initialize height service
    this.heightService.subscribe(() => {
      // Height changes are handled internally
    });
  }

  public override componentDidUpdate(prevProps: {
    children: ReactNode;
    ref: RefObject<HTMLElement>
  }): void {
    // Update service if ref changes
    if (prevProps.ref !== this.props.ref) {
      this.heightService = createComponentHeightHookService({ ref: this.props.ref });
    }
  }

  public override componentWillUnmount(): void {
    // Cleanup height service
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

export default withComponentHeight;

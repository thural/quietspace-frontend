import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

export type DisplayType = 'mobile' | 'wide';

/**
 * Props interface for withResponsive HOC
 */
export interface IWithResponsiveProps {
  /** Current display type */
  display: DisplayType;

  /** Whether current display is mobile */
  isMobile: boolean;

  /** Whether current display is wide */
  isWide: boolean;
}

/**
 * Higher-Order Component that provides responsive functionality
 * 
 * Replaces the useResponsive hook with a class-based HOC following
 * enterprise Java OOP patterns and @emotion/css styling standards.
 * 
 * @param WrappedComponent - The component to wrap with responsive functionality
 * @returns - Enhanced component with responsive props injected
 */
export function withResponsive<P extends object>(
  WrappedComponent: React.ComponentType<P & IWithResponsiveProps>
) {
  return class WithResponsive extends PureComponent<P, {}> {
    public display: DisplayType = 'mobile';
    public resizeListener: (() => void) | null = null;
    public mobileBreakpoint = 768; // Default mobile breakpoint

    constructor(props: P) {
      super(props);
      this.handleResize = this.handleResize.bind(this);
      this.updateDisplay = this.updateDisplay.bind(this);
    }

    /**
     * Handle window resize events
     */
    public handleResize = (): void => {
      this.updateDisplay();
    };

    /**
     * Update display based on window width
     */
    public updateDisplay = (): void => {
      const newDisplay = window.innerWidth < this.mobileBreakpoint ? 'mobile' : 'wide';

      if (newDisplay !== this.display) {
        this.display = newDisplay;
        this.forceUpdate();
      }
    };

    public override componentDidMount(): void {
      // Set initial display
      this.updateDisplay();

      // Add resize listener
      window.addEventListener('resize', this.handleResize);
      this.resizeListener = this.handleResize;
    }

    public override componentWillUnmount(): void {
      // Clean up resize listener
      if (this.resizeListener) {
        window.removeEventListener('resize', this.resizeListener);
        this.resizeListener = null;
      }
    }

    /**
     * Render the wrapped component with responsive props
     */
    public override render(): ReactNode {
      const responsiveProps: IWithResponsiveProps = {
        display: this.display,
        isMobile: this.display === 'mobile',
        isWide: this.display === 'wide'
      };

      return <WrappedComponent {...this.props} {...responsiveProps} />;
    }
  };
}

export default withResponsive;

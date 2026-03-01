/** @jsx jsx */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { breakpoints } from '../../platform_shell/responsive/breakpoints';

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
    private display: DisplayType = 'mobile';
    private resizeListener: (() => void) | null = null;

    constructor(props: P) {
      super(props);
      this.handleResize = this.handleResize.bind(this);
    }

    public override componentDidMount(): void {
      // Set initial display type
      this.updateDisplayType();
      
      // Add resize listener
      window.addEventListener('resize', this.handleResize);
      this.resizeListener = this.handleResize;
    }

    public override componentWillUnmount(): void {
      // Cleanup resize listener
      if (this.resizeListener) {
        window.removeEventListener('resize', this.resizeListener);
        this.resizeListener = null;
      }
    }

    /**
     * Handle window resize events
     */
    private handleResize = (): void => {
      this.updateDisplayType();
      this.forceUpdate();
    };

    /**
     * Update display type based on window width
     */
    private updateDisplayType = (): void => {
      this.display = window.innerWidth <= breakpoints.mobile ? 'mobile' : 'wide';
    };

    /**
     * Get responsive utilities to inject into wrapped component
     */
    private getResponsiveUtilities(): IWithResponsiveProps {
      return {
        display: this.display,
        isMobile: this.display === 'mobile',
        isWide: this.display === 'wide'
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
      const responsiveProps = this.getResponsiveUtilities();
      
      return (
        <div className={this.getWrapperStyles()}>
          <WrappedComponent 
            {...this.props} 
            {...responsiveProps} 
          />
        </div>
      );
    }
  };
}

/**
 * Responsive Provider Component (Class-based)
 * 
 * Replaces the functional ResponsiveProvider with a class-based component
 * following enterprise patterns.
 */
export class ResponsiveProvider extends PureComponent<{ children: ReactNode }, {}> {
  private display: DisplayType = 'mobile';

  constructor(props: { children: ReactNode }) {
    super(props);
    this.handleResize = this.handleResize.bind(this);
  }

  public override componentDidMount(): void {
    // Set initial display type
    this.updateDisplayType();
    
    // Add resize listener
    window.addEventListener('resize', this.handleResize);
  }

  public override componentWillUnmount(): void {
    // Cleanup resize listener
    window.removeEventListener('resize', this.handleResize);
  }

  /**
   * Handle window resize events
   */
  private handleResize = (): void => {
    this.updateDisplayType();
    this.forceUpdate();
  };

  /**
   * Update display type based on window width
   */
  private updateDisplayType = (): void => {
    this.display = window.innerWidth <= breakpoints.mobile ? 'mobile' : 'wide';
  };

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
    const responsiveProps = {
      display: this.display,
      isMobile: this.display === 'mobile',
      isWide: this.display === 'wide'
    };
    
    return (
      <div className={this.getProviderStyles()}>
        {children}
      </div>
    );
  }
}

export default withResponsive;

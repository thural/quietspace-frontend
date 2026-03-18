/**
 * Grid RSD Implementation
 *
 * RSD version of Grid component using React Strict DOM with css.create styling.
 * Maintains same interface as unified Grid for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IGridProps, GridBreakpoint } from './interfaces/IGrid';

/**
 * RSD Grid Component Props - Same as unified for compatibility
 */
export interface IGridRsdProps extends IGridProps {
  // Inherits ALL functionality from IGridProps
  // Additional RSD-specific props if needed
}

/**
 * RSD Grid Component State
 */
export interface IGridRsdState extends IBaseComponentState {
  /** Current breakpoint for responsive behavior */
  currentBreakpoint?: GridBreakpoint;

  /** Whether grid is responsive */
  isResponsive?: boolean;

  /** Current grid width */
  gridWidth?: number;

  /** Whether grid is currently hovered */
  isHovered?: boolean;

  /** Whether grid is currently focused */
  isFocused?: boolean;
}

/**
 * RSD Grid Component
 * 
 * Multiplatform grid utility using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Grid extends BaseClassComponent<IGridRsdProps, IGridRsdState> {
  static displayName = 'Grid';

  private resizeObserver: ResizeObserver | null = null;
  private gridRef = React.createRef<HTMLDivElement>();

  /**
   * Get initial state
   */
  protected getInitialState(): IGridRsdState {
    return {
      mounted: false,
      currentBreakpoint: 'md',
      isResponsive: false,
      gridWidth: 0,
      isHovered: false,
      isFocused: false,
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  /**
   * Component did mount - initialize resize observer
   */
  public componentDidMount(): void {
    this.initializeResizeObserver();
    this.updateGridWidth();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IGridRsdProps): void {
    if (prevProps.responsive !== this.props.responsive) {
      this.setState({ isResponsive: !!this.props.responsive });
    }
  }

  /**
   * Component will unmount - cleanup resize observer
   */
  public componentWillUnmount(): void {
    this.cleanupResizeObserver();
  }

  /**
   * Initialize resize observer for responsive behavior
   */
  private initializeResizeObserver = (): void => {
    if (typeof window !== 'undefined' && window.ResizeObserver) {
      this.resizeObserver = new ResizeObserver(this.handleResize);

      if (this.gridRef.current) {
        this.resizeObserver.observe(this.gridRef.current);
      }
    }
  };

  /**
   * Cleanup resize observer
   */
  private cleanupResizeObserver = (): void => {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
  };

  /**
   * Handle resize events and update breakpoint
   */
  private handleResize = (entries: ResizeObserverEntry[]): void => {
    const entry = entries[0];
    if (entry) {
      const width = entry.contentRect.width;
      this.setState({ gridWidth: width });
      this.updateBreakpoint(width);
    }
  };

  /**
   * Update grid width manually
   */
  private updateGridWidth = (): void => {
    if (this.gridRef.current) {
      const width = this.gridRef.current.offsetWidth;
      this.setState({ gridWidth: width });
      this.updateBreakpoint(width);
    }
  };

  /**
   * Determine current breakpoint based on width
   */
  private updateBreakpoint = (width: number): void => {
    const { theme } = this.props;
    let breakpoint: GridBreakpoint = 'md';

    // Determine breakpoint based on theme breakpoints
    if (theme && theme.breakpoints) {
      if (width <= (theme.breakpoints.xs || 480)) {
        breakpoint = 'xs';
      } else if (width <= (theme.breakpoints.sm || 768)) {
        breakpoint = 'sm';
      } else if (width <= (theme.breakpoints.md || 1024)) {
        breakpoint = 'md';
      } else if (width <= (theme.breakpoints.lg || 1280)) {
        breakpoint = 'lg';
      } else if (width <= (theme.breakpoints.xl || 1536)) {
        breakpoint = 'xl';
      } else {
        breakpoint = 'xxl';
      }
    }

    if (breakpoint !== this.state.currentBreakpoint) {
      this.setState({ currentBreakpoint: breakpoint });
    }
  };

  /**
   * Get gap value using simple approach
   */
  private getGapValue(gap?: string): string {
    switch (gap) {
      case 'none':
        return '0';
      case 'xs':
        return '4px';
      case 'sm':
        return '8px';
      case 'md':
        return '16px';
      case 'lg':
        return '24px';
      case 'xl':
        return '32px';
      case 'xxl':
        return '48px';
      default:
        return '16px';
    }
  }

  /**
   * Get align value
   */
  private getAlignValue(align?: string): string {
    switch (align) {
      case 'start':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'end':
        return 'flex-end';
      case 'stretch':
        return 'stretch';
      default:
        return 'stretch';
    }
  }

  /**
   * Get justify value
   */
  private getJustifyValue(justify?: string): string {
    switch (justify) {
      case 'start':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'end':
        return 'flex-end';
      case 'space-between':
        return 'space-between';
      case 'space-around':
        return 'space-around';
      case 'space-evenly':
        return 'space-evenly';
      default:
        return 'stretch';
    }
  }

  /**
   * Get direction value
   */
  private getDirectionValue(direction?: string): string {
    switch (direction) {
      case 'row':
        return 'row';
      case 'column':
        return 'column';
      case 'row-reverse':
        return 'row-reverse';
      case 'column-reverse':
        return 'column-reverse';
      default:
        return 'row';
    }
  }

  /**
   * Get wrap value
   */
  private getWrapValue(wrap?: string): string {
    switch (wrap) {
      case 'nowrap':
        return 'nowrap';
      case 'wrap':
        return 'wrap';
      case 'wrap-reverse':
        return 'wrap-reverse';
      default:
        return 'wrap';
    }
  }

  /**
   * Build grid styles using simple approach
   */
  private getGridStyles() {
    const {
      columns = 12,
      gap = 'md',
      align = 'stretch',
      justify = 'stretch',
      direction = 'row',
      wrap = 'wrap',
      minItemHeight,
      maxWidth,
      fullWidth = false,
      style
    } = this.props;

    const gapValue = this.getGapValue(gap);

    // Build style object without complex type assertions
    const finalStyles: any = {
      display: 'grid',
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gap: gapValue,
      alignItems: this.getAlignValue(align),
      justifyContent: this.getJustifyValue(justify),
      flexDirection: this.getDirectionValue(direction),
      flexWrap: this.getWrapValue(wrap),
    };

    // Min item height
    if (minItemHeight) {
      finalStyles.gridAutoRows = `minmax(${minItemHeight}, auto)`;
    }

    // Max width
    if (maxWidth) {
      finalStyles.maxWidth = maxWidth;
    }

    // Full width
    if (fullWidth) {
      finalStyles.width = '100%';
    }

    // Interactive states
    if (this.state.isHovered) {
      finalStyles.opacity = 0.9;
    }

    if (this.state.isFocused) {
      finalStyles.outline = '2px solid #007acc';
      finalStyles.outlineOffset = '2px';
    }

    // Custom styles
    if (style) {
      Object.assign(finalStyles, style);
    }

    return finalStyles;
  }

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: true });

    if (this.props.onMouseEnter) {
      this.props.onMouseEnter(event);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: false });

    if (this.props.onMouseLeave) {
      this.props.onMouseLeave(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.setState({ isFocused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    this.setState({ isFocused: false });

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IGridRsdState> {
    return {
      hasError: true,
      error,
    };
  }

  /**
   * Error boundary catch
   */
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.setState({
      hasError: true,
      error,
      errorInfo,
    });
  }

  /**
   * Render grid content
   */
  protected renderContent(): React.ReactNode {
    const {
      theme,
      columns = 12,
      responsive,
      gap = 'md',
      align = 'stretch',
      justify = 'stretch',
      direction = 'row',
      wrap = 'wrap',
      minItemHeight,
      maxWidth,
      fullWidth = false,
      className,
      testId = 'grid',
      style,
      ...restProps
    } = this.props;

    const gridStyles = this.getGridStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    // Error boundary fallback
    if (this.state.hasError) {
      return (
        <div
          className={combinedClassName}
          data-testid={testId}
          style={gridStyles}
          role="alert"
          aria-live="polite"
        >
          <h3>Something went wrong</h3>
          <p>Grid encountered an error. Please check console for details.</p>
        </div>
      );
    }

    return (
      <div
        ref={this.gridRef}
        className={combinedClassName}
        data-testid={testId}
        style={gridStyles}
        onMouseEnter={this.props.onMouseEnter ? this.handleMouseEnter : undefined}
        onMouseLeave={this.props.onMouseLeave ? this.handleMouseLeave : undefined}
        onFocus={this.props.onFocus ? this.handleFocus : undefined}
        onBlur={this.props.onBlur ? this.handleBlur : undefined}
        data-breakpoint={this.state.currentBreakpoint}
        data-responsive={this.state.isResponsive}
        data-grid-width={this.state.gridWidth}
        role="grid"
        aria-label="Grid layout container"
        {...restProps}
      >
        {this.props.children}
      </div>
    );
  }
}

export default Grid;

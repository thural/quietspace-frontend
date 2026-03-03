/**
 * Grid Component
 * 
 * Enterprise-grade 12-column responsive CSS Grid system
 * with comprehensive breakpoint support and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IGridProps, IGridState, GridBreakpoint } from './interfaces/Grid.types';
import { createGridStyles, createResponsiveGridStyles } from './styles/Grid.styles';

/**
 * Grid Component
 * 
 * A flexible 12-column grid system that provides responsive layout
 * capabilities with comprehensive breakpoint support and theme integration.
 * Follows atomic design principles as a layout atom.
 */
export class Grid extends React.PureComponent<IGridProps, IGridState> {
  static defaultProps: Partial<IGridProps> = {
    columns: 12,
    gap: 'md',
    align: 'stretch',
    justify: 'stretch',
    direction: 'row',
    wrap: 'wrap',
    fullWidth: false,
    testId: 'grid'
  };

  private resizeObserver: ResizeObserver | null = null;
  private gridRef = React.createRef<HTMLDivElement>();

  constructor(props: IGridProps) {
    super(props);
    
    this.state = {
      currentBreakpoint: 'md',
      isResponsive: !!props.responsive,
      gridWidth: 0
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
  public componentDidUpdate(prevProps: IGridProps): void {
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
    if (theme.breakpoints) {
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
   * Validates component props
   */
  private validateProps = (props: IGridProps): boolean => {
    const { columns, gap, align, justify, direction, wrap } = props;

    const validColumns = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const validGaps = ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl'];
    const validAlignments = ['start', 'center', 'end', 'stretch'];
    const validJustifications = ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'];
    const validDirections = ['row', 'column', 'row-reverse', 'column-reverse'];
    const validWraps = ['nowrap', 'wrap', 'wrap-reverse'];

    return (
      (!columns || validColumns.includes(columns)) &&
      (!gap || validGaps.includes(gap)) &&
      (!align || validAlignments.includes(align)) &&
      (!justify || validJustifications.includes(justify)) &&
      (!direction || validDirections.includes(direction)) &&
      (!wrap || validWraps.includes(wrap))
    );
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('Grid component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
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
      className = '',
      testId = 'grid',
      children
    } = this.props;

    // Validate props
    if (!this.validateProps({ columns, gap, align, justify, direction, wrap })) {
      console.warn('Grid: Invalid props provided', { columns, gap, align, justify, direction, wrap });
    }

    // Get theme
    const gridTheme = this.getTheme();

    // Generate styles
    const gridStyles = responsive
      ? createResponsiveGridStyles(gridTheme, columns, responsive)
      : createGridStyles(gridTheme, {
          columns,
          gap,
          align,
          justify,
          direction,
          wrap,
          minItemHeight,
          maxWidth,
          fullWidth
        });

    // Combine class names
    const combinedClassName = [
      gridStyles,
      className
    ].filter(Boolean).join(' ');

    // Grid container props
    const gridProps = {
      ref: this.gridRef,
      className: combinedClassName,
      'data-testid': testId,
      'data-breakpoint': this.state.currentBreakpoint,
      'data-responsive': this.state.isResponsive,
      'data-grid-width': this.state.gridWidth,
      role: 'grid',
      'aria-label': 'Grid layout container'
    };

    return (
      <div {...gridProps}>
        {children}
      </div>
    );
  }
}

export default Grid;

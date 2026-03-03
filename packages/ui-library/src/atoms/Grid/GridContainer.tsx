/**
 * GridContainer Component
 * 
 * Enterprise-grade grid container component with responsive
 * sizing and centered layout capabilities.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IGridContainerProps, IGridContainerState } from './interfaces/Grid.types';
import { createGridContainerStyles } from './styles/Grid.styles';

/**
 * GridContainer Component
 * 
 * A container component that provides centered layout with
 * configurable maximum widths and responsive padding.
 * Follows atomic design principles as a layout atom.
 */
export class GridContainer extends React.PureComponent<IGridContainerProps, IGridContainerState> {
  static defaultProps: Partial<IGridContainerProps> = {
    maxWidth: 'xl',
    centered: true,
    padding: 'md',
    testId: 'grid-container'
  };

  private containerRef = React.createRef<HTMLDivElement>();
  private resizeObserver: ResizeObserver | null = null;

  constructor(props: IGridContainerProps) {
    super(props);
    
    this.state = {
      containerWidth: 0,
      isFluid: props.maxWidth === 'full'
    };
  }

  /**
   * Component did mount - initialize resize observer
   */
  public componentDidMount(): void {
    this.initializeResizeObserver();
    this.updateContainerWidth();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IGridContainerProps): void {
    if (prevProps.maxWidth !== this.props.maxWidth) {
      this.setState({ isFluid: this.props.maxWidth === 'full' });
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
      
      if (this.containerRef.current) {
        this.resizeObserver.observe(this.containerRef.current);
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
   * Handle resize events
   */
  private handleResize = (entries: ResizeObserverEntry[]): void => {
    const entry = entries[0];
    if (entry) {
      const width = entry.contentRect.width;
      this.setState({ containerWidth: width });
    }
  };

  /**
   * Update container width manually
   */
  private updateContainerWidth = (): void => {
    if (this.containerRef.current) {
      const width = this.containerRef.current.offsetWidth;
      this.setState({ containerWidth: width });
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IGridContainerProps): boolean => {
    const { maxWidth, padding } = props;

    const validMaxWidths = ['sm', 'md', 'lg', 'xl', 'xxl', 'full'];
    const validPaddings = ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl'];

    return (
      (!maxWidth || validMaxWidths.includes(maxWidth as any) || maxWidth.includes('px')) &&
      (!padding || validPaddings.includes(padding))
    );
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('GridContainer component requires a theme prop');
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
      maxWidth = 'xl',
      centered = true,
      padding = 'md',
      className = '',
      testId = 'grid-container',
      children
    } = this.props;

    const { containerWidth, isFluid } = this.state;

    // Validate props
    if (!this.validateProps({ maxWidth, padding })) {
      console.warn('GridContainer: Invalid props provided', { maxWidth, padding });
    }

    // Get theme
    const containerTheme = this.getTheme();

    // Generate styles
    const containerStyles = createGridContainerStyles(containerTheme, {
      maxWidth,
      centered,
      padding
    });

    // Combine class names
    const combinedClassName = [
      containerStyles,
      className
    ].filter(Boolean).join(' ');

    // Container props
    const containerProps = {
      ref: this.containerRef,
      className: combinedClassName,
      'data-testid': testId,
      'data-max-width': maxWidth,
      'data-centered': centered,
      'data-fluid': isFluid,
      'data-container-width': containerWidth,
      role: 'main',
      'aria-label': 'Grid container for layout content'
    };

    return (
      <div {...containerProps}>
        {children}
      </div>
    );
  }
}

export default GridContainer;

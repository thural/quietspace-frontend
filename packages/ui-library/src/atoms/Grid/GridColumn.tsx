/**
 * GridColumn Component
 * 
 * Enterprise-grade grid column component with responsive
 * span configuration and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IGridColumnProps, IGridColumnState, GridBreakpoint } from './interfaces/Grid.types';
import { createGridColumnStyles, createResponsiveColumnStyles } from './styles/Grid.styles';

/**
 * GridColumn Component
 * 
 * A flexible column component that works within the Grid system
 * to provide responsive column layouts with span and offset capabilities.
 * Follows atomic design principles as a layout atom.
 */
export class GridColumn extends React.PureComponent<IGridColumnProps, IGridColumnState> {
  static defaultProps: Partial<IGridColumnProps> = {
    span: 1,
    testId: 'grid-column'
  };

  constructor(props: IGridColumnProps) {
    super(props);
    
    this.state = {
      calculatedSpan: props.span || 1,
      calculatedOffset: props.offset || 1,
      currentBreakpoint: 'md'
    };
  }

  /**
   * Component did mount - initialize responsive behavior
   */
  public componentDidMount(): void {
    this.updateResponsiveSpan();
  }

  /**
   * Component did update - handle prop changes
   */
  public componentDidUpdate(prevProps: IGridColumnProps): void {
    if (
      prevProps.span !== this.props.span ||
      prevProps.offset !== this.props.offset ||
      prevProps.responsive !== this.props.responsive
    ) {
      this.updateResponsiveSpan();
    }
  }

  /**
   * Update responsive span based on current breakpoint
   */
  private updateResponsiveSpan = (): void => {
    const { span = 1, offset = 1, responsive } = this.props;
    const { currentBreakpoint } = this.state;

    let calculatedSpan = span;
    let calculatedOffset = offset;

    // Apply responsive configuration
    if (responsive) {
      const breakpointOrder: GridBreakpoint[] = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs'];
      
      for (const bp of breakpointOrder) {
        if (responsive[bp]) {
          // Find the current or larger breakpoint that has a configuration
          const currentIndex = breakpointOrder.indexOf(currentBreakpoint);
          const configIndex = breakpointOrder.indexOf(bp);
          
          if (currentIndex >= configIndex) {
            calculatedSpan = responsive[bp]!;
            break;
          }
        }
      }
    }

    this.setState({
      calculatedSpan,
      calculatedOffset
    });
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IGridColumnProps): boolean => {
    const { span, offset } = props;

    const validSpans = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const validOffsets = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

    return (
      (!span || validSpans.includes(span)) &&
      (!offset || validOffsets.includes(offset))
    );
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('GridColumn component requires a theme prop');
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
      span = 1,
      offset,
      order,
      responsive,
      className = '',
      testId = 'grid-column',
      children
    } = this.props;

    const { calculatedSpan, calculatedOffset } = this.state;

    // Validate props
    if (!this.validateProps({ span, offset })) {
      console.warn('GridColumn: Invalid props provided', { span, offset });
    }

    // Get theme
    const columnTheme = this.getTheme();

    // Generate styles
    const columnStyles = responsive
      ? createResponsiveColumnStyles(columnTheme, span, responsive)
      : createGridColumnStyles(columnTheme, {
          span,
          offset,
          order
        });

    // Combine class names
    const combinedClassName = [
      columnStyles,
      className
    ].filter(Boolean).join(' ');

    // Column props
    const columnProps = {
      className: combinedClassName,
      'data-testid': testId,
      'data-span': calculatedSpan,
      'data-offset': calculatedOffset,
      'data-order': order,
      role: 'gridcell',
      'aria-label': `Grid column spanning ${calculatedSpan} columns`
    };

    return (
      <div {...columnProps}>
        {children}
      </div>
    );
  }
}

export default GridColumn;

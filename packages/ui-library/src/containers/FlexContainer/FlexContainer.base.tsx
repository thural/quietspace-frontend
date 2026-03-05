/**
 * Base FlexContainer Component
 * 
 * Revolutionary atomic component with single responsibility for flex layout.
 * Uses PureComponentBase for optimal performance in layout-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseFlexContainerProps } from './interfaces/IFlexContainer.base';

/**
 * Base FlexContainer Component - Single Responsibility: Layout Only
 * 
 * PERFECT: Uses PureComponentBase for layout-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseFlexContainer extends PureComponentBase<IBaseFlexContainerProps> {
  static displayName = 'BaseFlexContainer';

  /**
   * Generate responsive styles based on breakpoints
   */
  private generateResponsiveStyles = (responsive?: IBaseFlexContainerProps['responsive']): React.CSSProperties => {
    if (!responsive) return {};

    const mediaQueries: React.CSSProperties = {};
    
    Object.entries(responsive).forEach(([breakpoint, props]) => {
      const breakpointWidth = {
        xs: '480px',
        sm: '768px',
        md: '1024px',
        lg: '1280px',
        xl: '1536px'
      }[breakpoint];

      if (breakpointWidth && props) {
        const styles = this.generateFlexStyles(props);
        // Note: In a real implementation, you'd use CSS-in-JS or media queries
        // This is a simplified version for demonstration
        Object.assign(mediaQueries, styles);
      }
    });

    return mediaQueries;
  };

  /**
   * Generate flex styles from props
   */
  private generateFlexStyles = (props: Partial<IBaseFlexContainerProps>): React.CSSProperties => {
    const {
      flexDirection,
      flexWrap,
      justifyContent,
      alignItems,
      alignContent,
      gap,
      rowGap,
      columnGap,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order
    } = props;

    const styles: React.CSSProperties = {};

    if (flexDirection) styles.flexDirection = flexDirection;
    if (flexWrap) styles.flexWrap = flexWrap;
    if (justifyContent) styles.justifyContent = justifyContent;
    if (alignItems) styles.alignItems = alignItems;
    if (alignContent) styles.alignContent = alignContent;
    if (gap !== undefined) styles.gap = typeof gap === 'number' ? `${gap}px` : gap;
    if (rowGap !== undefined) styles.rowGap = typeof rowGap === 'number' ? `${rowGap}px` : rowGap;
    if (columnGap !== undefined) styles.columnGap = typeof columnGap === 'number' ? `${columnGap}px` : columnGap;
    if (flexGrow !== undefined) styles.flexGrow = flexGrow;
    if (flexShrink !== undefined) styles.flexShrink = flexShrink;
    if (flexBasis !== undefined) styles.flexBasis = typeof flexBasis === 'number' ? `${flexBasis}px` : flexBasis;
    if (alignSelf) styles.alignSelf = alignSelf;
    if (order !== undefined) styles.order = order;

    return styles;
  };

  /**
   * Render flex container content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      flexDirection = 'row',
      flexWrap = 'nowrap',
      justifyContent = 'flex-start',
      alignItems = 'stretch',
      alignContent = 'stretch',
      gap,
      rowGap,
      columnGap,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order,
      containerSize,
      responsive,
      className,
      testId,
      style
    } = this.props;

    // Build container classes based on props
    const containerClasses = [
      'flex-container',
      `flex-direction-${flexDirection}`,
      `flex-wrap-${flexWrap}`,
      `justify-${justifyContent}`,
      `align-${alignItems}`,
      `align-content-${alignContent}`,
      containerSize && `container-${containerSize}`,
      responsive && 'responsive',
      className
    ].filter(Boolean).join(' ');

    // Generate flex styles
    const flexStyles = this.generateFlexStyles({
      flexDirection,
      flexWrap,
      justifyContent,
      alignItems,
      alignContent,
      gap,
      rowGap,
      columnGap,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order
    });

    // Generate responsive styles
    const responsiveStyles = this.generateResponsiveStyles(responsive);

    // Merge all styles
    const containerStyle: React.CSSProperties = {
      display: 'flex',
      ...flexStyles,
      ...responsiveStyles,
      ...style
    };

    return (
      <div 
        data-testid={testId || 'base-flex-container'} 
        className={containerClasses}
        style={containerStyle}
        {...this.getAriaProps()}
      >
        {children}
      </div>
    );
  }
}

export default BaseFlexContainer;

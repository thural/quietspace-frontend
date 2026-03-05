/**
 * Base Space Component
 * 
 * Revolutionary atomic component with single responsibility for spacing layout.
 * Uses PureComponentBase for optimal performance in layout-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseSpaceProps } from './interfaces/ISpace.base';

/**
 * Base Space Component - Single Responsibility: Spacing Only
 * 
 * PERFECT: Uses PureComponentBase for spacing-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseSpace extends PureComponentBase<IBaseSpaceProps> {
  static displayName = 'BaseSpace';

  /**
   * Get spacing value based on size
   */
  private getSpacingValue = (size: string | number | undefined): string => {
    if (size === undefined) return 'var(--spacing-md)';
    
    if (typeof size === 'number') {
      return `${size}px`;
    }
    
    const spacingMap: Record<string, string> = {
      xs: 'var(--spacing-xs)',
      sm: 'var(--spacing-sm)',
      md: 'var(--spacing-md)',
      lg: 'var(--spacing-lg)',
      xl: 'var(--spacing-xl)',
      xxl: 'var(--spacing-xxl)'
    };
    
    return spacingMap[size] || size;
  };

  /**
   * Generate spacing styles based on direction
   */
  private generateSpacingStyles = (props: Partial<IBaseSpaceProps>): React.CSSProperties => {
    const {
      spaceDirection = 'horizontal',
      spaceSize,
      spaceSizeCustom,
      spaceAlignment = 'center',
      wrap = false
    } = props;

    const spacing = spaceSizeCustom || this.getSpacingValue(spaceSize);
    const styles: React.CSSProperties = {};

    // Set display and direction
    if (spaceDirection === 'horizontal') {
      styles.display = 'flex';
      styles.flexDirection = 'row';
      styles.alignItems = spaceAlignment === 'stretch' ? 'stretch' : 
                          spaceAlignment === 'baseline' ? 'baseline' : 'center';
      styles.gap = spacing;
    } else if (spaceDirection === 'vertical') {
      styles.display = 'flex';
      styles.flexDirection = 'column';
      styles.alignItems = spaceAlignment === 'stretch' ? 'stretch' : 'center';
      styles.gap = spacing;
    } else {
      // both - use flex with wrap
      styles.display = 'flex';
      styles.flexWrap = wrap ? 'wrap' : 'nowrap';
      styles.gap = spacing;
    }

    return styles;
  };

  /**
   * Render children with optional dividers
   */
  private renderChildrenWithDividers = (children: ReactNode, split: boolean, divider: ReactNode): ReactNode => {
    if (!split || !divider) {
      return children;
    }

    const childrenArray = React.Children.toArray(children);
    
    if (childrenArray.length <= 1) {
      return children;
    }

    return childrenArray.map((child, index) => {
      if (index === childrenArray.length - 1) {
        return child;
      }
      
      return (
        <React.Fragment key={index}>
          {child}
          {divider}
        </React.Fragment>
      );
    });
  };

  /**
   * Render space content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      spaceDirection = 'horizontal',
      spaceSize = 'md',
      spaceSizeCustom,
      spaceAlignment = 'center',
      wrap = false,
      split = false,
      divider,
      containerSize,
      responsive,
      className,
      testId,
      style
    } = this.props;

    // Build space classes based on props
    const spaceClasses = [
      'space',
      `space-${spaceDirection}`,
      `space-${spaceSize}`,
      `space-align-${spaceAlignment}`,
      wrap && 'space-wrap',
      split && 'space-split',
      containerSize && `space-${containerSize}`,
      responsive && 'space-responsive',
      className
    ].filter(Boolean).join(' ');

    // Generate spacing styles
    const spacingStyles = this.generateSpacingStyles({
      spaceDirection,
      spaceSize,
      spaceSizeCustom,
      spaceAlignment,
      wrap
    });

    // Render children with optional dividers
    const renderedChildren = this.renderChildrenWithDividers(children, split, divider);

    return (
      <div 
        data-testid={testId || 'base-space'} 
        className={spaceClasses}
        style={{ ...spacingStyles, ...style }}
        {...this.getAriaProps()}
      >
        {renderedChildren}
      </div>
    );
  }
}

export default BaseSpace;

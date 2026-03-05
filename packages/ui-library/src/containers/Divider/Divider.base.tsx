/**
 * Base Divider Component
 * 
 * Revolutionary atomic component with single responsibility for visual separation.
 * Uses PureComponentBase for optimal performance in display-only scenarios.
 * Tree-shakable and performance-optimized for enterprise applications.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { PureComponentBase } from '../../shared/base/BaseClassComponent';
import type { IBaseDividerProps } from './interfaces/IDivider.base';

/**
 * Base Divider Component - Single Responsibility: Visual Separation Only
 * 
 * PERFECT: Uses PureComponentBase for display-only functionality
 * - No internal state needed
 * - No side effects needed
 * - Not performance critical enough for React.PureComponent
 * - Follows proper base class component decision logic
 */
export class BaseDivider extends PureComponentBase<IBaseDividerProps> {
  static displayName = 'BaseDivider';

  /**
   * Get thickness value based on thickness type
   */
  private getThicknessValue = (thickness: string | undefined): string => {
    const thicknessMap: Record<string, string> = {
      thin: '1px',
      medium: '2px',
      thick: '3px'
    };
    
    return thicknessMap[thickness || 'medium'] || thickness || '2px';
  };

  /**
   * Generate divider styles
   */
  private generateDividerStyles = (props: Partial<IBaseDividerProps>): React.CSSProperties => {
    const {
      dividerOrientation = 'horizontal',
      dividerVariant = 'solid',
      dividerThickness = 'medium',
      color,
      margin,
      padding,
      fullWidth = false
    } = props;

    const thickness = this.getThicknessValue(dividerThickness);
    const styles: React.CSSProperties = {};

    // Base styles
    styles.border = 'none';
    styles.backgroundColor = color || 'var(--color-border)';

    if (dividerOrientation === 'horizontal') {
      styles.height = thickness;
      styles.width = fullWidth ? '100%' : 'auto';
      styles.marginTop = typeof margin === 'number' ? `${margin}px` : margin || 'var(--spacing-md)';
      styles.marginBottom = typeof margin === 'number' ? `${margin}px` : margin || 'var(--spacing-md)';
    } else {
      styles.width = thickness;
      styles.height = 'auto';
      styles.marginLeft = typeof margin === 'number' ? `${margin}px` : margin || 'var(--spacing-md)';
      styles.marginRight = typeof margin === 'number' ? `${margin}px` : margin || 'var(--spacing-md)';
    }

    // Apply variant styles
    if (dividerVariant === 'dashed') {
      styles.backgroundImage = `repeating-linear-gradient(${dividerOrientation === 'horizontal' ? '90deg' : '0deg'}, ${color || 'var(--color-border)'}, ${color || 'var(--color-border)'} 5px, transparent 5px, transparent 10px)`;
      styles.backgroundColor = 'transparent';
    } else if (dividerVariant === 'dotted') {
      styles.backgroundImage = `repeating-linear-gradient(${dividerOrientation === 'horizontal' ? '90deg' : '0deg'}, ${color || 'var(--color-border)'}, ${color || 'var(--color-border)'} 2px, transparent 2px, transparent 6px)`;
      styles.backgroundColor = 'transparent';
    } else if (dividerVariant === 'double') {
      styles.backgroundImage = `repeating-linear-gradient(${dividerOrientation === 'horizontal' ? '90deg' : '0deg'}, transparent, transparent 2px, ${color || 'var(--color-border)'} 2px, ${color || 'var(--color-border)'} 4px, transparent 4px, transparent 6px)`;
      styles.backgroundColor = 'transparent';
    }

    return styles;
  };

  /**
   * Render text divider with text content
   */
  private renderTextDivider = (children: ReactNode, textPosition: string, orientation: string): ReactNode => {
    if (!children) return null;

    const alignmentClass = orientation === 'horizontal' 
      ? `divider-text-${textPosition}` 
      : 'divider-text-vertical';

    return (
      <div className={`divider-text-wrapper ${alignmentClass}`}>
        <div className="divider-text">{children}</div>
      </div>
    );
  };

  /**
   * Render divider content following base class component patterns
   * Uses renderContent() for clean JSX organization
   */
  protected renderContent(): ReactNode {
    const { 
      children, 
      dividerOrientation = 'horizontal',
      dividerVariant = 'solid',
      dividerThickness = 'medium',
      color,
      margin,
      padding,
      textPosition = 'center',
      fullWidth = false,
      containerSize,
      className,
      testId,
      style
    } = this.props;

    // Build divider classes based on props
    const dividerClasses = [
      'divider',
      `divider-${dividerOrientation}`,
      `divider-${dividerVariant}`,
      `divider-${dividerThickness}`,
      fullWidth && 'divider-full-width',
      containerSize && `divider-${containerSize}`,
      children && 'divider-with-text',
      className
    ].filter(Boolean).join(' ');

    // Generate divider styles
    const dividerStyles = this.generateDividerStyles({
      dividerOrientation,
      dividerVariant,
      dividerThickness,
      color,
      margin,
      padding,
      fullWidth
    });

    // If there are children, render as text divider
    if (children) {
      return (
        <div 
          data-testid={testId || 'base-divider'} 
          className={dividerClasses}
          style={{ ...dividerStyles, ...style }}
          {...this.getAriaProps()}
        >
          {this.renderTextDivider(children, textPosition, dividerOrientation)}
        </div>
      );
    }

    // Simple divider
    return (
      <div 
        data-testid={testId || 'base-divider'} 
        className={dividerClasses}
        style={{ ...dividerStyles, ...style }}
        role="separator"
        aria-orientation={dividerOrientation}
        {...this.getAriaProps()}
      />
    );
  }
}

export default BaseDivider;

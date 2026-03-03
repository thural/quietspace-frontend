/**
 * Space Component
 * 
 * Enterprise-grade spacing utility for layout gaps with
 * flexible directions, sizes, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Space Size
 */
export type SpaceSize = number | string;

/**
 * Space Direction
 */
export type SpaceDirection = 'horizontal' | 'vertical' | 'both';

/**
 * Space Props Interface
 */
export interface ISpaceProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Space size */
  size?: SpaceSize;
  
  /** Space direction */
  direction?: SpaceDirection;
  
  /** Space wrap */
  wrap?: boolean;
  
  /** Space align */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  
  /** Space justify */
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  
  /** Space split */
  split?: React.ReactNode;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Children elements */
  children?: React.ReactNode;
}

/**
 * Space Component
 * 
 * A comprehensive spacing utility that provides flexible layout gaps,
 * alignment options, and configurable spacing for enterprise applications.
 * Follows atomic design principles as an atom component.
 */
export class Space extends React.PureComponent<ISpaceProps> {
  static defaultProps: Partial<ISpaceProps> = {
    size: 'md',
    direction: 'horizontal',
    wrap: false,
    align: 'center',
    justify: 'start',
    testId: 'space'
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ISpaceProps): boolean => {
    if (!props.theme) {
      console.warn('Space: theme prop is required');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get spacing value
   */
  private getSpacingValue = (size: SpaceSize): string => {
    const { theme } = this.props;
    
    if (typeof size === 'number') {
      return `${size}px`;
    }
    
    // Handle theme spacing tokens
    const spacingTokens: Record<string, string> = {
      xs: theme.spacing.xs,
      sm: theme.spacing.sm,
      md: theme.spacing.md,
      lg: theme.spacing.lg,
      xl: theme.spacing.xl,
      '2xl': theme.spacing['2xl'],
      '3xl': theme.spacing['3xl'],
      '4xl': theme.spacing['4xl']
    };
    
    return spacingTokens[size] || size;
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, direction, wrap, align, justify, size } = this.props;
    const spacingValue = this.getSpacingValue(size || 'md');
    
    const baseStyles: React.CSSProperties = {
      display: 'flex'
    };
    
    // Direction
    if (direction === 'horizontal') {
      baseStyles.flexDirection = 'row';
      baseStyles.alignItems = this.getAlignValue(align);
      baseStyles.justifyContent = this.getJustifyValue(justify);
    } else if (direction === 'vertical') {
      baseStyles.flexDirection = 'column';
      baseStyles.alignItems = this.getAlignValue(align);
      baseStyles.justifyContent = this.getJustifyValue(justify);
    } else {
      // both - default to row
      baseStyles.flexDirection = 'row';
      baseStyles.alignItems = this.getAlignValue(align);
      baseStyles.justifyContent = this.getJustifyValue(justify);
    }
    
    // Wrap
    if (wrap) {
      baseStyles.flexWrap = 'wrap';
    }
    
    return baseStyles;
  };

  /**
   * Get align value
   */
  private getAlignValue = (align?: string): string => {
    const alignMap: Record<string, string> = {
      start: 'flex-start',
      center: 'center',
      end: 'flex-end',
      stretch: 'stretch',
      baseline: 'baseline'
    };
    
    return alignMap[align || 'center'] || 'center';
  };

  /**
   * Get justify value
   */
  private getJustifyValue = (justify?: string): string => {
    const justifyMap: Record<string, string> = {
      start: 'flex-start',
      center: 'center',
      end: 'flex-end',
      between: 'space-between',
      around: 'space-around',
      evenly: 'space-evenly'
    };
    
    return justifyMap[justify || 'start'] || 'flex-start';
  };

  /**
   * Get item styles
   */
  private getItemStyles = (index: number, totalItems: number): React.CSSProperties => {
    const { direction, size } = this.props;
    const spacingValue = this.getSpacingValue(size || 'md');
    
    const baseStyles: React.CSSProperties = {};
    
    if (direction === 'horizontal') {
      if (index > 0) {
        baseStyles.marginLeft = spacingValue;
      }
    } else if (direction === 'vertical') {
      if (index > 0) {
        baseStyles.marginTop = spacingValue;
      }
    } else {
      // both - add margin on both sides except first and last
      if (index > 0) {
        baseStyles.marginLeft = spacingValue;
      }
      if (index < totalItems - 1) {
        baseStyles.marginRight = spacingValue;
      }
    }
    
    return baseStyles;
  };

  /**
   * Render children with spacing
   */
  private renderChildrenWithSpacing = (): React.ReactNode => {
    const { children, split } = this.props;
    
    if (!children) {
      return null;
    }
    
    const childrenArray = React.Children.toArray(children);
    const totalItems = childrenArray.length;
    
    return childrenArray.map((child, index) => {
      if (!React.isValidElement(child)) {
        return child;
      }
      
      const itemStyles = this.getItemStyles(index, totalItems);
      
      return (
        <React.Fragment key={index}>
          <div style={itemStyles}>
            {child}
          </div>
          
          {/* Render split between items */}
          {split && index < totalItems - 1 && (
            <div style={{ margin: itemStyles.marginLeft || itemStyles.marginTop }}>
              {split}
            </div>
          )}
        </React.Fragment>
      );
    });
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const spaceTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={containerStyles}
      >
        {this.renderChildrenWithSpacing()}
      </div>
    );
  }
}

export default Space;

/**
 * Space RSD Implementation
 *
 * RSD version of Space component using React Strict DOM with css.create styling.
 * Maintains same interface as unified Space for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import React from 'react';
import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { ISpaceProps } from './interfaces/ISpace';

/**
 * RSD Space Component Props - Same as unified for compatibility
 */
export interface ISpaceRsdProps extends ISpaceProps {
  // Inherits ALL functionality from ISpaceProps
  // Additional RSD-specific props if needed
}

/**
 * RSD Space Component State
 */
export interface ISpaceRsdState extends IBaseComponentState {
  /** Whether space is currently hovered */
  isHovered?: boolean;

  /** Whether space is currently focused */
  isFocused?: boolean;
}

/**
 * RSD Space Component
 * 
 * Multiplatform spacing utility using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Space extends BaseClassComponent<ISpaceRsdProps, ISpaceRsdState> {
  static displayName = 'Space';

  /**
   * Get initial state
   */
  protected getInitialState(): ISpaceRsdState {
    return {
      mounted: false,
      isHovered: false,
      isFocused: false,
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  /**
   * Get spacing value using simple approach
   */
  private getSpacingValue(size?: number | string): string {
    if (typeof size === 'number') {
      return `${size}px`;
    }

    // Handle theme spacing tokens
    switch (size) {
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
      case '2xl':
        return '48px';
      case '3xl':
        return '64px';
      case '4xl':
        return '80px';
      default:
        return size || '16px';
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
      case 'baseline':
        return 'baseline';
      default:
        return 'center';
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
      case 'between':
        return 'space-between';
      case 'around':
        return 'space-around';
      case 'evenly':
        return 'space-evenly';
      default:
        return 'flex-start';
    }
  }

  /**
   * Build container styles using simple approach
   */
  private getContainerStyles() {
    const {
      direction = 'horizontal',
      wrap = false,
      align = 'center',
      justify = 'start',
      size,
      style
    } = this.props;

    const spacingValue = this.getSpacingValue(size);

    // Build style object without complex type assertions
    const finalStyles: any = {
      display: 'flex',
    };

    // Direction handling
    switch (direction) {
      case 'horizontal':
        finalStyles.flexDirection = 'row';
        break;
      case 'vertical':
        finalStyles.flexDirection = 'column';
        break;
      default:
        finalStyles.flexDirection = 'row';
    }

    // Align and justify
    finalStyles.alignItems = this.getAlignValue(align);
    finalStyles.justifyContent = this.getJustifyValue(justify);

    // Wrap handling
    if (wrap) {
      finalStyles.flexWrap = 'wrap';
    }

    // Interactive states
    if (this.state.isHovered) {
      finalStyles.opacity = 0.8;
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
   * Get item styles for individual children
   */
  private getItemStyles(index: number, totalItems: number) {
    const {
      direction = 'horizontal',
      size,
      style
    } = this.props;

    const spacingValue = this.getSpacingValue(size);

    const finalStyles: any = {};

    // Direction-based margin handling
    if (direction === 'horizontal') {
      if (index > 0) {
        finalStyles.marginLeft = spacingValue;
      }
    } else if (direction === 'vertical') {
      if (index > 0) {
        finalStyles.marginTop = spacingValue;
      }
    } else {
      // both - add margin on both sides except first and last
      if (index > 0) {
        finalStyles.marginLeft = spacingValue;
      }
      if (index < totalItems - 1) {
        finalStyles.marginRight = spacingValue;
      }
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

    if ((this.props as any).onMouseEnter) {
      (this.props as any).onMouseEnter(event);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: false });

    if ((this.props as any).onMouseLeave) {
      (this.props as any).onMouseLeave(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: any): void => {
    this.setState({ isFocused: true });

    if ((this.props as any).onFocus) {
      (this.props as any).onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: any): void => {
    this.setState({ isFocused: false });

    if ((this.props as any).onBlur) {
      (this.props as any).onBlur(event);
    }
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<ISpaceRsdState> {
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
   * Render children with spacing
   */
  private renderChildrenWithSpacing(): React.ReactNode {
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
  }

  /**
   * Render space content
   */
  protected renderContent(): React.ReactNode {
    const {
      className,
      testId = 'space',
      style,
      // Event handlers are handled separately
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      // Style props are handled separately
      direction,
      wrap,
      align,
      justify,
      size,
      split,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();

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
          style={containerStyles}
          role="alert"
          aria-live="polite"
        >
          <h3>Something went wrong</h3>
          <p>Space encountered an error. Please check console for details.</p>
        </div>
      );
    }

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={containerStyles}
        onMouseEnter={(this.props as any).onMouseEnter ? this.handleMouseEnter : undefined}
        onMouseLeave={(this.props as any).onMouseLeave ? this.handleMouseLeave : undefined}
        onFocus={(this.props as any).onFocus ? this.handleFocus : undefined}
        onBlur={(this.props as any).onBlur ? this.handleBlur : undefined}
        {...restProps}
      >
        {this.renderChildrenWithSpacing()}
      </div>
    );
  }
}

export default Space;

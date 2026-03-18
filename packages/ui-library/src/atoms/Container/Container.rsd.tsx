/**
 * Container RSD Implementation
 *
 * RSD version of the Container component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Container for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IContainerProps } from './interfaces/IContainer';

/**
 * RSD Container Component Props - Same as unified for compatibility
 */
export interface IContainerRsdProps extends IContainerProps {
  // Inherits ALL functionality from IContainerProps
  // Additional RSD-specific props if needed
}

/**
 * RSD Container Component State
 */
export interface IContainerRsdState extends IBaseComponentState {
  /** Whether container is currently hovered */
  isHovered?: boolean;

  /** Whether container is currently focused */
  isFocused?: boolean;

  /** Whether container has an error */
  hasError?: boolean;

  /** Error information */
  error?: Error | null;

  /** Error details from error boundary */
  errorInfo?: any;
}

/**
 * RSD Container Component
 * 
 * Multiplatform container component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Container extends BaseClassComponent<IContainerRsdProps, IContainerRsdState> {
  static displayName = 'Container';

  // RSD styles using simple approach without complex tokens
  private getContainerStyles() {
    const {
      variant = 'default',
      size = 'md',
      padding = 'md',
      margin = 'none',
      maxWidth,
      minWidth,
      fullHeight = false,
      verticalAlign = 'center',
      horizontalAlign = 'stretch',
      overflow = 'visible',
      backgroundColor,
      borderRadius,
      boxShadow,
      style
    } = this.props;

    // Build style object without complex type assertions
    const finalStyles: any = {};

    // Base styles
    finalStyles.display = 'block';
    finalStyles.boxSizing = 'border-box';

    // Apply variant styles using simple switch/case
    switch (variant) {
      case 'centered':
        finalStyles.marginLeft = 'auto';
        finalStyles.marginRight = 'auto';
        finalStyles.maxWidth = '1200px';
        break;
      case 'fluid':
        finalStyles.width = '100%';
        finalStyles.maxWidth = 'none';
        break;
      case 'constrained':
        finalStyles.marginLeft = 'auto';
        finalStyles.marginRight = 'auto';
        finalStyles.maxWidth = '1200px';
        break;
      case 'default':
      default:
        finalStyles.width = '100%';
        break;
    }

    // Apply size-based max-width constraints
    switch (size) {
      case 'xs':
        finalStyles.maxWidth = '480px';
        break;
      case 'sm':
        finalStyles.maxWidth = '640px';
        break;
      case 'md':
        finalStyles.maxWidth = '768px';
        break;
      case 'lg':
        finalStyles.maxWidth = '1024px';
        break;
      case 'xl':
        finalStyles.maxWidth = '1280px';
        break;
    }

    // Apply padding
    switch (padding) {
      case 'xs':
        finalStyles.padding = '4px';
        break;
      case 'sm':
        finalStyles.padding = '8px';
        break;
      case 'md':
        finalStyles.padding = '16px';
        break;
      case 'lg':
        finalStyles.padding = '24px';
        break;
      case 'xl':
        finalStyles.padding = '32px';
        break;
      default:
        if (typeof padding === 'string') {
          finalStyles.padding = padding;
        }
        break;
    }

    // Apply margin
    switch (margin) {
      case 'xs':
        finalStyles.margin = '4px';
        break;
      case 'sm':
        finalStyles.margin = '8px';
        break;
      case 'md':
        finalStyles.margin = '16px';
        break;
      case 'lg':
        finalStyles.margin = '24px';
        break;
      case 'xl':
        finalStyles.margin = '32px';
        break;
      case 'none':
        finalStyles.margin = '0';
        break;
      default:
        if (typeof margin === 'string') {
          finalStyles.margin = margin;
        }
        break;
    }

    // Apply custom dimensions
    if (maxWidth) {
      finalStyles.maxWidth = maxWidth;
    }

    if (minWidth) {
      finalStyles.minWidth = minWidth;
    }

    if (fullHeight) {
      finalStyles.height = '100vh';
      finalStyles.minHeight = '100vh';
    }

    // Apply alignment
    switch (verticalAlign) {
      case 'top':
        finalStyles.display = 'flex';
        finalStyles.alignItems = 'flex-start';
        break;
      case 'center':
        finalStyles.display = 'flex';
        finalStyles.alignItems = 'center';
        break;
      case 'bottom':
        finalStyles.display = 'flex';
        finalStyles.alignItems = 'flex-end';
        break;
      case 'stretch':
        finalStyles.display = 'flex';
        finalStyles.alignItems = 'stretch';
        break;
    }

    switch (horizontalAlign) {
      case 'left':
        finalStyles.display = 'flex';
        finalStyles.justifyContent = 'flex-start';
        break;
      case 'center':
        finalStyles.display = 'flex';
        finalStyles.justifyContent = 'center';
        break;
      case 'right':
        finalStyles.display = 'flex';
        finalStyles.justifyContent = 'flex-end';
        break;
      case 'stretch':
        finalStyles.display = 'flex';
        finalStyles.justifyContent = 'stretch';
        break;
    }

    // Apply overflow
    if (overflow && overflow !== 'visible') {
      finalStyles.overflow = overflow;
    }

    // Apply custom styles
    if (backgroundColor) {
      finalStyles.backgroundColor = backgroundColor;
    }

    if (borderRadius) {
      finalStyles.borderRadius = borderRadius;
    }

    if (boxShadow) {
      finalStyles.boxShadow = boxShadow;
    }

    // Apply interactive states
    if (this.state.isHovered && this.props.interactive) {
      finalStyles.opacity = '0.8';
      finalStyles.cursor = 'pointer';
    }

    if (this.state.isFocused && this.props.interactive) {
      finalStyles.outline = '2px solid #007bff';
      finalStyles.outlineOffset = '2px';
    }

    // Apply error state
    if (this.state.hasError) {
      finalStyles.backgroundColor = '#fee';
      finalStyles.border = '1px solid #fcc';
      finalStyles.borderRadius = '4px';
      finalStyles.padding = '16px';
    }

    // Apply responsive styles
    finalStyles['@media (max-width: 768px)'] = {
      padding: '12px',
      margin: '8px',
    };

    // Merge with custom style prop
    if (style) {
      Object.assign(finalStyles, style);
    }

    return finalStyles;
  }

  protected getInitialState(): Partial<IContainerRsdState> {
    return {
      isHovered: false,
      isFocused: false,
      hasError: false,
      error: null,
      errorInfo: null,
    };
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
  private handleFocus = (event: any): void => {
    this.setState({ isFocused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: any): void => {
    this.setState({ isFocused: false });

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Handle click
   */
  private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    if (this.props.onClick) {
      this.props.onClick(event);
    }
  };

  /**
   * Handle drag start
   */
  private handleDragStart = (event: React.DragEvent<HTMLDivElement>): void => {
    if (this.props.onDragStart) {
      this.props.onDragStart(event);
    }
  };

  /**
   * Handle drag end
   */
  private handleDragEnd = (event: React.DragEvent<HTMLDivElement>): void => {
    if (this.props.onDragEnd) {
      this.props.onDragEnd(event);
    }
  };

  /**
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IContainerRsdState> {
    return {
      hasError: true,
      error,
    };
  }

  /**
   * Error boundary log
   */
  componentDidCatch(error: Error, errorInfo: any): void {
    this.setState({
      error,
      errorInfo,
    });
  }

  /**
   * Render container content
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      as = 'div',
      className,
      testId,
      id,
      // Event handlers are handled separately
      onClick,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      onDragStart,
      onDragEnd,
      // Style props are handled separately
      variant,
      size,
      padding,
      margin,
      maxWidth,
      minWidth,
      fullHeight,
      verticalAlign,
      horizontalAlign,
      overflow,
      backgroundColor,
      borderRadius,
      boxShadow,
      style,
      ...restProps
    } = this.props;

    const containerStyles = this.getContainerStyles();
    const Component = as;

    // Error boundary fallback
    if (this.state.hasError) {
      return (
        <Component
          className={className}
          data-testid={testId}
          id={id}
          style={containerStyles}
          role="alert"
          aria-live="polite"
        >
          <h3>Something went wrong</h3>
          <p>Container encountered an error. Please check the console for details.</p>
        </Component>
      );
    }

    return (
      <Component
        className={className}
        data-testid={testId}
        id={id}
        style={containerStyles}
        draggable={this.props.draggable}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onClick={this.handleClick}
        onDragStart={this.handleDragStart}
        onDragEnd={this.handleDragEnd}
        {...restProps}
      >
        {children}
      </Component>
    );
  }
}

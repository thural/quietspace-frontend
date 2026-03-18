/**
 * FlexContainer RSD Implementation
 *
 * RSD version of the FlexContainer component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified FlexContainer for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IFlexContainerProps } from './interfaces/IFlexContainer';

/**
 * RSD FlexContainer Component Props - Same as unified for compatibility
 */
export interface IFlexContainerRsdProps extends IFlexContainerProps {
  // Inherits ALL functionality from IFlexContainerProps
  // Additional RSD-specific props if needed
}

/**
 * RSD FlexContainer Component State
 */
export interface IFlexContainerRsdState extends IBaseComponentState {
  /** Whether flex container is currently hovered */
  isHovered?: boolean;

  /** Whether flex container is currently focused */
  isFocused?: boolean;

  /** Error boundary info */
  errorInfo?: React.ErrorInfo | null;
}

/**
 * RSD FlexContainer Component
 * 
 * Multiplatform flex container component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class FlexContainer extends BaseClassComponent<IFlexContainerRsdProps, IFlexContainerRsdState> {
  static displayName = 'FlexContainer';

  /**
   * Get initial state
   */
  protected getInitialState(): IFlexContainerRsdState {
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
   * Build flex container styles using simple approach
   */
  private getFlexContainerStyles() {
    const {
      direction = 'row',
      flexWrap = 'nowrap',
      flexJustify = 'flex-start',
      flexAlign = 'stretch',
      inline = false,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order,
      style
    } = this.props;

    // Build style object without complex type assertions
    const finalStyles: any = {};

    // Base flex styles
    finalStyles.display = inline ? 'inline-flex' : 'flex';
    finalStyles.flexDirection = direction;
    finalStyles.flexWrap = flexWrap;
    finalStyles.justifyContent = flexJustify;
    finalStyles.alignItems = flexAlign;

    // Gap handling - use gap from ILayoutConfig
    if ('gap' in this.props) {
      const gap = (this.props as any).gap;
      switch (gap) {
        case 'xs':
          finalStyles.gap = '4px';
          break;
        case 'sm':
          finalStyles.gap = '8px';
          break;
        case 'md':
          finalStyles.gap = '16px';
          break;
        case 'lg':
          finalStyles.gap = '24px';
          break;
        case 'xl':
          finalStyles.gap = '32px';
          break;
        default:
          finalStyles.gap = gap;
      }
    }

    // Padding handling - use padding from ILayoutConfig
    if ('padding' in this.props) {
      const padding = (this.props as any).padding;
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
          finalStyles.padding = padding;
      }
    }

    // Margin handling - use margin from ILayoutConfig
    if ('margin' in this.props) {
      const margin = (this.props as any).margin;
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
        default:
          finalStyles.margin = margin;
      }
    }

    // Flex properties
    if (flexGrow !== undefined) {
      finalStyles.flexGrow = flexGrow;
    }

    if (flexShrink !== undefined) {
      finalStyles.flexShrink = flexShrink;
    }

    if (flexBasis !== undefined) {
      finalStyles.flexBasis = flexBasis;
    }

    if (alignSelf !== undefined) {
      finalStyles.alignSelf = alignSelf;
    }

    if (order !== undefined) {
      finalStyles.order = order;
    }

    // Height constraints - use from ILayoutConfig
    if ('minHeight' in this.props) {
      finalStyles.minHeight = (this.props as any).minHeight;
    }

    if ('maxHeight' in this.props) {
      finalStyles.maxHeight = (this.props as any).maxHeight;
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
   * Handle mouse enter
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: true });

    const onMouseEnter = (this.props as any).onMouseEnter;
    if (onMouseEnter) {
      onMouseEnter(event);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
    this.setState({ isHovered: false });

    const onMouseLeave = (this.props as any).onMouseLeave;
    if (onMouseLeave) {
      onMouseLeave(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: any): void => {
    this.setState({ isFocused: true });

    const onFocus = (this.props as any).onFocus;
    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: any): void => {
    this.setState({ isFocused: false });

    const onBlur = (this.props as any).onBlur;
    if (onBlur) {
      onBlur(event);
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
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IFlexContainerRsdState> {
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
   * Render flex container content
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      className,
      testId = 'flex-container',
      id,
      // Event handlers are handled separately
      onClick,
      // Style props are handled separately
      direction,
      flexWrap,
      flexJustify,
      flexAlign,
      inline,
      flexGrow,
      flexShrink,
      flexBasis,
      alignSelf,
      order,
      style,
      ...restProps
    } = this.props;

    const flexContainerStyles = this.getFlexContainerStyles();

    // Combine class names - check for containerClassName
    const containerClassName = (this.props as any).containerClassName;
    const combinedClassName = [
      className,
      containerClassName
    ].filter(Boolean).join(' ');

    // Error boundary fallback
    if (this.state.hasError) {
      return (
        <div
          className={combinedClassName}
          data-testid={testId}
          id={id}
          style={flexContainerStyles}
          role="alert"
          aria-live="polite"
        >
          <h3>Something went wrong</h3>
          <p>FlexContainer encountered an error. Please check the console for details.</p>
        </div>
      );
    }

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        id={id}
        style={flexContainerStyles}
        onMouseEnter={(this.props as any).onMouseEnter ? this.handleMouseEnter : undefined}
        onMouseLeave={(this.props as any).onMouseLeave ? this.handleMouseLeave : undefined}
        onFocus={(this.props as any).onFocus ? this.handleFocus : undefined}
        onBlur={(this.props as any).onBlur ? this.handleBlur : undefined}
        onClick={this.handleClick}
        {...restProps}
      >
        {children}
      </div>
    );
  }
}

export default FlexContainer;

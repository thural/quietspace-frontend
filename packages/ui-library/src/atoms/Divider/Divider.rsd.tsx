/**
 * Divider RSD Implementation
 *
 * RSD version of Divider component using React Strict DOM with css.create styling.
 * Maintains same interface as unified Divider for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IDividerProps } from './interfaces/IDivider';

/**
 * RSD Divider Component Props - Same as unified for compatibility
 */
export interface IDividerRsdProps extends IDividerProps {
  // Inherits ALL functionality from IDividerProps
  // Additional RSD-specific props if needed
}

/**
 * RSD Divider Component State
 */
export interface IDividerRsdState extends IBaseComponentState {
  /** Whether divider is currently hovered */
  isHovered?: boolean;

  /** Whether divider is currently focused */
  isFocused?: boolean;
}

/**
 * RSD Divider Component
 * 
 * Multiplatform divider component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Divider extends BaseClassComponent<IDividerRsdProps, IDividerRsdState> {
  static displayName = 'Divider';

  /**
   * Get initial state
   */
  protected getInitialState(): IDividerRsdState {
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
   * Build divider styles using simple approach
   */
  private getDividerStyles() {
    const {
      orientation = 'horizontal',
      dividerVariant = 'solid',
      thickness = 1,
      color,
      size = 'md',
      style
    } = this.props;

    // Build style object without complex type assertions
    const finalStyles: any = {};

    // Base divider styles
    finalStyles.backgroundColor = 'transparent';
    finalStyles.outline = 'none';
    finalStyles.flexShrink = 0;

    // Size handling
    switch (size) {
      case 'sm':
        finalStyles.margin = orientation === 'horizontal' ? '8px 0' : '0 8px';
        break;
      case 'md':
        finalStyles.margin = orientation === 'horizontal' ? '16px 0' : '0 16px';
        break;
      case 'lg':
        finalStyles.margin = orientation === 'horizontal' ? '24px 0' : '0 24px';
        break;
      default:
        finalStyles.margin = orientation === 'horizontal' ? '16px 0' : '0 16px';
    }

    // Variant handling
    switch (dividerVariant) {
      case 'solid':
        finalStyles.borderStyle = 'solid';
        break;
      case 'dashed':
        finalStyles.borderStyle = 'dashed';
        break;
      case 'dotted':
        finalStyles.borderStyle = 'dotted';
        break;
      case 'double':
        finalStyles.borderStyle = 'double';
        break;
      default:
        finalStyles.borderStyle = 'solid';
    }

    // Thickness and color
    finalStyles.borderWidth = `${thickness}px`;
    finalStyles.borderColor = color || '#e0e0e0';

    // Orientation handling
    if (orientation === 'horizontal') {
      finalStyles.width = '100%';
      finalStyles.height = 0;
      finalStyles.borderTopWidth = `${thickness}px`;
      finalStyles.borderBottomWidth = '0';
      finalStyles.borderLeftWidth = '0';
      finalStyles.borderRightWidth = '0';
    } else {
      finalStyles.width = 0;
      finalStyles.height = '100%';
      finalStyles.borderTopWidth = '0';
      finalStyles.borderBottomWidth = '0';
      finalStyles.borderLeftWidth = `${thickness}px`;
      finalStyles.borderRightWidth = '0';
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
   * Build container styles
   */
  private getContainerStyles() {
    const {
      orientation = 'horizontal',
      length,
      style
    } = this.props;

    const finalStyles: any = {
      display: 'flex',
      alignItems: 'center',
      width: orientation === 'horizontal' ? '100%' : 'auto',
      height: orientation === 'vertical' ? '100%' : 'auto',
    };

    // Length handling
    if (length) {
      if (typeof length === 'number') {
        if (orientation === 'horizontal') {
          finalStyles.width = `${length}px`;
        } else {
          finalStyles.height = `${length}px`;
        }
      } else if (typeof length === 'string') {
        if (orientation === 'horizontal') {
          finalStyles.width = length;
        } else {
          finalStyles.height = length;
        }
      }
    }

    // Custom styles
    if (style) {
      Object.assign(finalStyles, style);
    }

    return finalStyles;
  }

  /**
   * Build label container styles
   */
  private getLabelContainerStyles() {
    const {
      orientation = 'horizontal',
      labelPosition = 'center',
      labelSpacing,
      style
    } = this.props;

    const spacing = labelSpacing || '16px';

    const finalStyles: any = {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
    };

    if (orientation === 'horizontal') {
      const positionStyles: any = {
        left: {
          justifyContent: 'flex-start',
        },
        center: {
          justifyContent: 'center',
        },
        right: {
          justifyContent: 'flex-end',
        },
      };

      Object.assign(finalStyles, positionStyles[labelPosition]);
    } else {
      // Vertical orientation - stack label and divider
      finalStyles.flexDirection = 'column';
      finalStyles.alignItems = 'center';
      finalStyles.height = '100%';
      finalStyles.justifyContent =
        labelPosition === 'top' ? 'flex-start' :
          labelPosition === 'bottom' ? 'flex-end' : 'center';
    }

    // Custom styles
    if (style) {
      Object.assign(finalStyles, style);
    }

    return finalStyles;
  }

  /**
   * Build label styles
   */
  private getLabelStyles() {
    const {
      orientation = 'horizontal',
      labelSpacing,
      style
    } = this.props;

    const spacing = labelSpacing || '16px';

    const finalStyles: any = {
      padding: orientation === 'horizontal' ? `0 ${spacing}` : `${spacing} 0`,
      backgroundColor: '#ffffff',
      zIndex: 1,
    };

    // Custom styles
    if (style) {
      Object.assign(finalStyles, style);
    }

    return finalStyles;
  }

  /**
   * Build line styles
   */
  private getLineStyles(hasLabel: boolean) {
    const {
      orientation = 'horizontal',
      labelPosition,
      style
    } = this.props;

    const finalStyles: any = {
      flex: hasLabel ? 1 : 'none',
      ...this.getDividerStyles(),
    };

    // Adjust for label positioning
    if (hasLabel && orientation === 'horizontal') {
      if (labelPosition === 'left') {
        finalStyles.marginLeft = 0;
      } else if (labelPosition === 'right') {
        finalStyles.marginRight = 0;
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
   * Error boundary catch
   */
  static getDerivedStateFromError(error: Error): Partial<IDividerRsdState> {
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
   * Render divider with label
   */
  private renderDividerWithLabel(): React.ReactNode {
    const {
      theme,
      orientation = 'horizontal',
      label,
      labelPosition = 'center',
    } = this.props;

    if (orientation === 'horizontal') {
      return (
        <div style={this.getLabelContainerStyles()}>
          {/* Left line */}
          {labelPosition !== 'left' && (
            <div style={this.getLineStyles(true)} />
          )}

          {/* Label */}
          <div style={this.getLabelStyles()}>
            <span
              style={{
                fontSize: '14px',
                color: '#666666',
                fontWeight: '500',
              }}
            >
              {label}
            </span>
          </div>

          {/* Right line */}
          {labelPosition !== 'right' && (
            <div style={this.getLineStyles(true)} />
          )}
        </div>
      );
    } else {
      // Vertical orientation
      return (
        <div style={this.getLabelContainerStyles()}>
          {/* Top line */}
          {labelPosition !== 'top' && (
            <div style={this.getLineStyles(true)} />
          )}

          {/* Label */}
          <div style={this.getLabelStyles()}>
            <span
              style={{
                fontSize: '14px',
                color: '#666666',
                fontWeight: '500',
                writingMode: 'vertical-rl',
              }}
            >
              {label}
            </span>
          </div>

          {/* Bottom line */}
          {labelPosition !== 'bottom' && (
            <div style={this.getLineStyles(true)} />
          )}
        </div>
      );
    }
  }

  /**
   * Render simple divider
   */
  private renderSimpleDivider(): React.ReactNode {
    return <div style={this.getDividerStyles()} />;
  }

  /**
   * Render divider content
   */
  protected renderContent(): React.ReactNode {
    const {
      label,
      decorative,
      className,
      testId = 'divider',
      style,
      // Event handlers are handled separately
      onClick,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      // Style props are handled separately
      orientation,
      dividerVariant,
      thickness,
      color,
      size,
      length,
      labelPosition,
      labelSpacing,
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
          <p>Divider encountered an error. Please check the console for details.</p>
        </div>
      );
    }

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        style={containerStyles}
        onMouseEnter={onMouseEnter ? this.handleMouseEnter : undefined}
        onMouseLeave={onMouseLeave ? this.handleMouseLeave : undefined}
        onFocus={onFocus ? this.handleFocus : undefined}
        onBlur={onBlur ? this.handleBlur : undefined}
        onClick={this.handleClick}
        role={decorative ? 'presentation' : 'separator'}
        aria-orientation={orientation}
        {...restProps}
      >
        {label ? this.renderDividerWithLabel() : this.renderSimpleDivider()}
      </div>
    );
  }
}

export default Divider;

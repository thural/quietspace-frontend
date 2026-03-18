/**
 * Text RSD Implementation
 *
 * RSD version of the Text component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Text for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { TypographyProps } from '../../utils/types';
import { createRsdStyles, createRsdDynamicStyles } from './Text.rsd.styles';

/**
 * RSD Text Component Props - Same as unified for compatibility
 */
export interface ITextProps extends TypographyProps {
  // Inherits ALL functionality from TypographyProps
  // Additional RSD-specific props if needed
}

/**
 * RSD Text Component State
 */
export interface ITextState extends IBaseComponentState {
  /** Whether text is currently hovered */
  isHovered?: boolean;

  /** Whether text is currently focused */
  isFocused?: boolean;
}

/**
 * RSD Text Component
 * 
 * Multiplatform text component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Text extends BaseClassComponent<ITextProps, ITextState> {
  static displayName = 'Text';

  // RSD styles using simple approach without complex tokens
  private getTextStyles() {
    const {
      variant = 'body1',
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp,
      style
    } = this.props;

    // Build style object without complex type assertions
    const finalStyles: any = {};

    // Base styles
    finalStyles.margin = 0;
    finalStyles.boxSizing = 'border-box';
    finalStyles.color = color || '#212529';
    finalStyles.fontFamily = 'system-ui, sans-serif';
    finalStyles.lineHeight = '1.5';

    // Apply variant styles using simple switch/case
    switch (variant) {
      case 'h1':
        finalStyles.fontSize = '2rem';
        finalStyles.fontWeight = '700';
        finalStyles.lineHeight = '1.25';
        break;
      case 'h2':
        finalStyles.fontSize = '1.5rem';
        finalStyles.fontWeight = '600';
        finalStyles.lineHeight = '1.25';
        break;
      case 'h3':
        finalStyles.fontSize = '1.125rem';
        finalStyles.fontWeight = '600';
        finalStyles.lineHeight = '1.5';
        break;
      case 'h4':
        finalStyles.fontSize = '1rem';
        finalStyles.fontWeight = '500';
        finalStyles.lineHeight = '1.5';
        break;
      case 'h5':
        finalStyles.fontSize = '0.875rem';
        finalStyles.fontWeight = '500';
        finalStyles.lineHeight = '1.5';
        break;
      case 'h6':
        finalStyles.fontSize = '0.875rem';
        finalStyles.fontWeight = '700';
        finalStyles.lineHeight = '1.5';
        break;
      case 'body2':
        finalStyles.fontSize = '0.875rem';
        finalStyles.fontWeight = '400';
        finalStyles.lineHeight = '1.625';
        break;
      case 'caption':
        finalStyles.fontSize = '0.75rem';
        finalStyles.fontWeight = '400';
        finalStyles.lineHeight = '1.5';
        finalStyles.color = '#6c757d';
        break;
      case 'overline':
        finalStyles.fontSize = '0.75rem';
        finalStyles.fontWeight = '500';
        finalStyles.lineHeight = '1.5';
        finalStyles.textTransform = 'uppercase';
        finalStyles.letterSpacing = '0.1em';
        finalStyles.color = '#6c757d';
        break;
      case 'body1':
      default:
        finalStyles.fontSize = '1rem';
        finalStyles.fontWeight = '400';
        finalStyles.lineHeight = '1.5';
        break;
    }

    // Apply weight styles
    switch (weight) {
      case 'light':
        finalStyles.fontWeight = '300';
        break;
      case 'normal':
        finalStyles.fontWeight = '400';
        break;
      case 'medium':
        finalStyles.fontWeight = '500';
        break;
      case 'semibold':
        finalStyles.fontWeight = '600';
        break;
      case 'bold':
        finalStyles.fontWeight = '700';
        break;
      case 'extrabold':
        finalStyles.fontWeight = '800';
        break;
      case 'black':
        finalStyles.fontWeight = '900';
        break;
    }

    // Apply alignment
    if (textAlign) {
      finalStyles.textAlign = textAlign;
    }

    // Apply transformation
    if (textTransform) {
      finalStyles.textTransform = textTransform;
    }

    // Apply decoration
    if (textDecoration && textDecoration !== 'none') {
      finalStyles.textDecoration = textDecoration;
    }

    // Apply truncation
    if (truncate) {
      finalStyles.overflow = 'hidden';
      finalStyles.textOverflow = 'ellipsis';
      finalStyles.whiteSpace = 'nowrap';
    }

    // Apply line clamping
    if (lineClamp) {
      finalStyles.display = '-webkit-box';
      finalStyles.WebkitLineClamp = lineClamp;
      finalStyles.WebkitBoxOrient = 'vertical';
      finalStyles.overflow = 'hidden';
    }

    // Apply interactive states
    if (this.state.isHovered) {
      finalStyles.opacity = '0.8';
    }

    if (this.state.isFocused) {
      finalStyles.outline = '2px solid #007bff';
      finalStyles.outlineOffset = '2px';
    }

    // Apply custom styles
    if (size) {
      finalStyles.fontSize = typeof size === 'number' ? `${size}px` : size;
    }

    if (lineHeight) {
      finalStyles.lineHeight = typeof lineHeight === 'number' ? lineHeight : lineHeight;
    }

    if (letterSpacing) {
      finalStyles.letterSpacing = typeof letterSpacing === 'number' ? `${letterSpacing}px` : letterSpacing;
    }

    // Apply responsive styles
    finalStyles['@media (max-width: 768px)'] = {
      fontSize: '0.9em',
    };

    // Merge with custom style prop
    if (style) {
      Object.assign(finalStyles, style);
    }

    return finalStyles;
  };

  protected getInitialState(): Partial<ITextState> {
    return {
      isHovered: false,
      isFocused: false,
    };
  }

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (event: React.MouseEvent): void => {
    this.setState({ isHovered: true });

    if (this.props.onMouseEnter) {
      this.props.onMouseEnter(event);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent): void => {
    this.setState({ isHovered: false });

    if (this.props.onMouseLeave) {
      this.props.onMouseLeave(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent): void => {
    this.setState({ isFocused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent): void => {
    this.setState({ isFocused: false });

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Handle click
   */
  private handleClick = (event: React.MouseEvent): void => {
    if (this.props.onClick) {
      this.props.onClick(event);
    }
  };


  /**
   * Render text content
   */
  protected renderContent(): React.ReactNode {
    const {
      children,
      as = 'p',
      className,
      testId,
      id,
      // Event handlers are handled separately
      onClick,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      // Style props are handled separately
      variant,
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp,
      style,
      ...restProps
    } = this.props;

    const textStyles = this.getTextStyles();
    const Component = as;

    return html`
      <${Component}
        class=${className}
        data-testid=${testId}
        id=${id}
        style=${textStyles}
        onMouseEnter=${this.handleMouseEnter}
        onMouseLeave=${this.handleMouseLeave}
        onFocus=${this.handleFocus}
        onBlur=${this.handleBlur}
        onClick=${this.handleClick}
        ...${restProps}
      >
        ${children}
      </${Component}>
    `;
  }
}

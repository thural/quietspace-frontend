/**
 * Unified Button Component - Consolidated Implementation
 * 
 * Consolidates all button implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - Button.tsx (atoms/Button) - Main unified implementation
 * - ButtonClass.tsx - Class-based with forwardRef
 * - ButtonClassNew.tsx - Simplified class implementation  
 * - Button.tsx (components/interactive) - Interactive styling
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import React, { PureComponent, forwardRef, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import { createButtonStyles } from './Button.styles';
import type { IButtonProps, IButtonState } from './interfaces';

/**
 * Enhanced Button Component State
 */
interface IEnhancedButtonState extends IButtonState {
  isPressed?: boolean;
  isHovered?: boolean;
  isFocused?: boolean;
}

/**
 * Unified Button Component - Forward Ref Wrapper
 * 
 * Provides forwardRef compatibility while maintaining class-based architecture
 * and all enterprise features from consolidated implementations.
 */
const UnifiedButton = forwardRef<HTMLButtonElement, IButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      loading = false,
      disabled = false,
      className = '',
      testId = 'button',
      type = 'button',
      children,
      onClick,
      onSubmit,
      onFocus,
      onBlur,
      onMouseEnter,
      onMouseLeave,
      theme,
      ...rest
    },
    ref
  ) => {
    return (
      <ButtonComponent
        ref={ref}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        rounded={rounded}
        outlined={outlined}
        gradient={gradient}
        loading={loading}
        disabled={disabled}
        className={className}
        testId={testId}
        type={type}
        onClick={onClick}
        onSubmit={onSubmit}
        onFocus={onFocus}
        onBlur={onBlur}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        theme={theme}
        {...rest}
      >
        {children}
      </ButtonComponent>
    );
  }
);

/**
 * Unified Button Component Class
 * 
 * Enterprise-grade button component that consolidates all features from
 * multiple implementations with comprehensive state management and interactions.
 */
class ButtonComponent extends PureComponent<IButtonProps, IEnhancedButtonState> {
  static displayName = 'Button';

  static defaultProps: Partial<IButtonProps> = {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    rounded: false,
    outlined: false,
    gradient: false,
    loading: false,
    disabled: false,
    className: '',
    testId: 'button',
    type: 'button'
  };

  constructor(props: IButtonProps) {
    super(props);
    this.state = {
      isInternalLoading: false,
      error: null,
      isPressed: false,
      isHovered: false,
      isFocused: false
    };
  }

  /**
   * Component did mount lifecycle with validation
   */
  componentDidMount(): void {
    this.validateProps();
  }

  /**
   * Validates component props to ensure proper usage
   * @throws {Error} When required props are missing or invalid
   */
  private validateProps = (): void => {
    const { variant, size, type, theme } = this.props;

    if (!theme) {
      throw new Error('Button component requires a theme prop for enterprise consistency');
    }

    const validVariants = ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'light', 'dark'];
    const validSizes = ['xs', 'sm', 'md', 'lg', 'xl'];
    const validTypes = ['button', 'submit', 'reset'];

    if (variant && !validVariants.includes(variant)) {
      console.warn(`Button: Invalid variant "${variant}". Using "primary" instead.`);
    }

    if (size && !validSizes.includes(size)) {
      console.warn(`Button: Invalid size "${size}". Using "md" instead.`);
    }

    if (type && !validTypes.includes(type)) {
      console.warn(`Button: Invalid type "${type}". Using "button" instead.`);
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Button component requires a theme prop');
    }
    return theme;
  };

  /**
   * Handles click events with comprehensive error handling
   * @param {React.MouseEvent<HTMLButtonElement>} event - Click event
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disabled, loading, onClick } = this.props;

    if (disabled || loading) {
      event.preventDefault();
      return;
    }

    try {
      onClick?.(event);
    } catch (error) {
      this.setState({ error: error as Error });
      console.error('Button click error:', error);
    }
  };

  /**
   * Handles form submit events
   * @param {React.FormEvent<HTMLButtonElement>} event - Form event
   */
  private handleSubmit = (event: React.FormEvent<HTMLButtonElement>): void => {
    const { disabled, loading, onSubmit, type } = this.props;

    if (disabled || loading || type !== 'submit') {
      event.preventDefault();
      return;
    }

    try {
      onSubmit?.(event);
    } catch (error) {
      this.setState({ error: error as Error });
      console.error('Button submit error:', error);
    }
  };

  /**
   * Handles focus events with state management
   * @param {React.FocusEvent<HTMLButtonElement>} event - Focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLButtonElement>): void => {
    this.setState({ isFocused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handles blur events with state management
   * @param {React.FocusEvent<HTMLButtonElement>} event - Blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLButtonElement>): void => {
    this.setState({ isFocused: false, isPressed: false });
    this.props.onBlur?.(event);
  };

  /**
   * Handles mouse enter events with state management
   * @param {React.MouseEvent<HTMLButtonElement>} event - Mouse event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isHovered: true });
    this.props.onMouseEnter?.(event);
  };

  /**
   * Handles mouse leave events with state management
   * @param {React.MouseEvent<HTMLButtonElement>} event - Mouse event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isHovered: false, isPressed: false });
    this.props.onMouseLeave?.(event);
  };

  /**
   * Handles mouse down events for pressed state
   * @param {React.MouseEvent<HTMLButtonElement>} event - Mouse event
   */
  private handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isPressed: true });
    // Allow event to propagate for proper button behavior
  };

  /**
   * Handles mouse up events for pressed state
   * @param {React.MouseEvent<HTMLButtonElement>} event - Mouse event
   */
  private handleMouseUp = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isPressed: false });
    // Allow event to propagate for proper button behavior
  };

  /**
   * Creates interactive styles based on component state
   * @returns {string} CSS for interactive states
   */
  private getInteractiveStyles = (): string => {
    const { theme } = this.props;
    const { isPressed, isHovered, isFocused } = this.state;

    return css`
      &:active:not(:disabled) {
        transform: ${isPressed ? 'scale(0.98)' : 'scale(1)'};
      }
      
      &:hover:not(:disabled) {
        opacity: ${isHovered ? 0.9 : 1};
      }
      
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[300]};
        outline-offset: 2px;
        ${isFocused && css`
          transform: scale(1.02);
        `}
      }
    `;
  };

  /**
   * Renders loading spinner with proper accessibility
   * @returns {ReactNode} Loading spinner element
   */
  private renderLoadingSpinner = (): ReactNode => {
    return (
      <span 
        className="button-loading-indicator" 
        aria-hidden="true"
        css={css`
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 1em;
          height: 1em;
          border: 2px solid transparent;
          border-top-color: currentColor;
          border-radius: 50%;
          animation: button-spin 0.6s linear infinite;
          
          @keyframes button-spin {
            to {
              transform: translate(-50%, -50%) rotate(360deg);
            }
          }
        `}
      >
        <span className="loading-spinner" />
      </span>
    );
  };

  /**
   * Main render method with comprehensive styling and event handling
   * @returns {React.ReactNode} Rendered button element
   */
  render(): React.ReactNode {
    const {
      children,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      loading = false,
      disabled = false,
      className = '',
      testId = 'button',
      type = 'button',
      theme,
      ...rest
    } = this.props;

    const { isPressed, isHovered, isFocused } = this.state;

    // Get validated theme
    const buttonTheme = this.getTheme();

    // Create style configuration
    const styleConfig = {
      fullWidth,
      rounded,
      outlined,
      gradient,
      loading,
      disabled,
      isPressed,
      hasFocus: isFocused
    };

    // Generate comprehensive styles
    const buttonStyles = createButtonStyles(buttonTheme, variant, size, styleConfig);
    const interactiveStyles = this.getInteractiveStyles();

    // Combine class names
    const combinedClassName = [
      buttonStyles,
      interactiveStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <button
        className={combinedClassName}
        type={type}
        disabled={disabled || loading}
        data-testid={testId}
        onClick={this.handleClick}
        onSubmit={this.handleSubmit}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        aria-disabled={disabled || loading}
        aria-busy={loading}
        {...rest}
      >
        {loading && this.renderLoadingSpinner()}
        <span 
          className="button-content"
          css={css`
            opacity: ${loading ? 0 : 1};
            transition: opacity 0.2s ease;
          `}
        >
          {children}
        </span>
      </button>
    );
  }
}

// Set display names for debugging
UnifiedButton.displayName = 'Button';
ButtonComponent.displayName = 'Button';

export default UnifiedButton;
export { UnifiedButton as Button };
export type { IButtonProps, IButtonState };

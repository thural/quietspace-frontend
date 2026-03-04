/**
 * Unified Button Component
 * 
 * Consolidates features from all button implementations to provide
 * enterprise-grade functionality with class-based architecture.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IButtonProps, IButtonState } from './interfaces';
import {
  createInteractiveButtonStyles,
  getLoadingSpinnerStyles,
  createButtonStyles
} from './styles';

// Import Text atom for internal text handling
import Text from '../Text/Text';

/**
 * Unified Button Component
 * 
 * Enterprise-grade button component that consolidates all features
 * from atoms/Button, components/Button, and components/interactive/Button
 * implementations.
 */
export class Button extends React.PureComponent<IButtonProps, IButtonState> {
  static defaultProps: Partial<IButtonProps> = {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    rounded: false,
    outlined: false,
    gradient: false,
    loading: false,
    disabled: false,
    type: 'button',
    className: '',
    testId: 'button',
    animation: 'none',
    shape: 'default',
    elevation: 'none',
    showSpinner: true,
    active: false
  };

  constructor(props: IButtonProps) {
    super(props);
    this.state = {
      isInternalLoading: false,
      error: null
    };
  }

  /**
   * Validates component props to ensure proper usage
   * @param {IButtonProps} props - Component props
   * @returns {boolean} Whether props are valid
   */
  private validateProps = (props: IButtonProps): boolean => {
    const { variant, size, type } = props;

    const validVariants = ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'light', 'dark'];
    const validSizes = ['xs', 'sm', 'md', 'lg', 'xl'];
    const validTypes = ['button', 'submit', 'reset'];

    return (
      validVariants.includes(variant || 'primary') &&
      validSizes.includes(size || 'md') &&
      validTypes.includes(type || 'button')
    );
  };

  /**
   * Validates theme prop presence
   * @throws {Error} If theme is not provided
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('Button component requires a theme prop');
    }
  };

  /**
   * Gets the theme for styling
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Handles click events with proper error handling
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
      console.error('Error occurred during click event:', error);
    }
  };

  /**
   * Handles focus events for both button and anchor elements
   * @param {React.FocusEvent} event - Focus event
   */
  private handleFocus = (event: React.FocusEvent): void => {
    const { onFocus } = this.props;
    onFocus?.(event as any);
  };

  /**
   * Handles blur events for both button and anchor elements
   * @param {React.FocusEvent} event - Focus event
   */
  private handleBlur = (event: React.FocusEvent): void => {
    const { onBlur } = this.props;
    onBlur?.(event as any);
  };

  /**
   * Handles mouse enter events for both button and anchor elements
   * @param {React.MouseEvent} event - Mouse event
   */
  private handleMouseEnter = (event: React.MouseEvent): void => {
    const { onMouseEnter } = this.props;
    onMouseEnter?.(event as any);
  };

  /**
   * Handles mouse leave events for both button and anchor elements
   * @param {React.MouseEvent} event - Mouse event
   */
  private handleMouseLeave = (event: React.MouseEvent): void => {
    const { onMouseLeave } = this.props;
    onMouseLeave?.(event as any);
  };

  /**
   * Handles key down events for both button and anchor elements
   * @param {React.KeyboardEvent} event - Key down event
   */
  private handleKeyDown = (event: React.KeyboardEvent): void => {
    const { onKeyDown } = this.props;
    onKeyDown?.(event as any);
  };

  /**
   * Handles form submit events
   * @param {React.FormEvent<HTMLButtonElement>} event - Form event
   */
  private handleSubmit = (event: React.FormEvent<HTMLButtonElement>): void => {
    const { onSubmit } = this.props;
    onSubmit?.(event);
  };

  /**
   * Main render method
   * @returns {React.ReactNode} Rendered button element
   */
  public override render(): React.ReactNode {
    const {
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
      href,
      target,
      rel,
      onClick,
      onSubmit,
      onFocus,
      onBlur,
      onMouseEnter,
      onMouseLeave,
      onKeyDown,
      children,
      text,
      textVariant = 'body2',
      textColor = 'inherit',
      ariaLabel,
      ariaDescribedBy,
      pressed = false,
      autoFocus = false,
      form,
      formAction,
      formMethod,
      formNoValidate = false,
      formTarget,

      // Interactive Button features
      animation = 'none',
      shape = 'default',
      elevation = 'none',
      showSpinner = true,
      loadingText,
      iconPosition = 'left',
      active = false,
      styleConfig,
      theme,
      ...rest
    } = this.props;

    // Validate props
    if (!this.validateProps({ variant, size, type } as IButtonProps)) {
      console.warn('Button: Invalid props provided', { variant, size, type });
    }

    // Get theme (with fallback)
    const buttonTheme = this.getTheme();

    // Create style configuration for interactive styles
    const interactiveOptions = {
      fullWidth,
      rounded,
      outlined,
      gradient,
      loading,
      disabled,
      animation,
      shape,
      elevation,
      active
    };

    // Generate styles using interactive button styles
    const buttonStyles = createInteractiveButtonStyles(
      buttonTheme,
      variant as any, // Type cast to handle extended variants
      size,
      interactiveOptions
    );

    // Combine class names
    const combinedClassName = [
      buttonStyles,
      className
    ].filter(Boolean).join(' ');

    // Generate accessibility attributes
    const accessibilityProps = {
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedBy,
      'aria-pressed': pressed,
      'aria-disabled': disabled,
      'auto-focus': autoFocus
    };

    // Determine if should render as anchor or button
    const isLink = !!href;
    const ElementType = isLink ? 'a' : 'button';

    // Render loading content
    const renderContent = (): React.ReactNode => {
      if (loading && showSpinner) {
        return (
          <>
            <span className="button-loading-spinner" />
            {loadingText || renderButtonContent()}
          </>
        );
      }
      return renderButtonContent();
    };

    // Render button content with text handling
    const renderButtonContent = (): React.ReactNode => {
      // If text prop is provided, render it with Text atom
      if (text) {
        return (
          <Text
            theme={theme}
            variant={textVariant}
            color={textColor}
            style={{ margin: 0 }}
          >
            {text}
          </Text>
        );
      }
      
      // If children is provided and it's a string, wrap it in Text atom
      if (typeof children === 'string') {
        return (
          <Text
            theme={theme}
            variant={textVariant}
            color={textColor}
            style={{ margin: 0 }}
          >
            {children}
          </Text>
        );
      }
      
      // Otherwise, render children as-is
      return children;
    };

    // Button-specific props
    const buttonProps: React.ButtonHTMLAttributes<HTMLButtonElement> = {
      type,
      disabled,
      form,
      formAction,
      formMethod,
      formNoValidate,
      formTarget
    };

    // Anchor-specific props
    const anchorProps: React.AnchorHTMLAttributes<HTMLAnchorElement> = {
      href,
      target,
      rel: rel || (target === '_blank' ? 'noopener noreferrer' : undefined)
    };

    // Common props for both button and anchor
    const commonProps = {
      className: combinedClassName,
      'data-testid': testId,
      onClick: this.handleClick,
      onFocus: this.handleFocus,
      onBlur: this.handleBlur,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      onKeyDown: this.handleKeyDown,
      ...accessibilityProps,
      ...(isLink ? {} : buttonProps),
      ...(isLink ? anchorProps : {}),
      ...rest
    };

    return (
      <ElementType {...(commonProps as any)}>
        {renderContent()}
      </ElementType>
    );
  }
}

export default Button;

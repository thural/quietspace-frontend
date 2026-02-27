/**
 * Unified Button Component
 * 
 * Consolidates features from all button implementations to provide
 * enterprise-grade functionality with class-based architecture.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { PureComponent } from 'react';
import type { IButtonProps, IButtonState } from './interfaces';
import { createButtonStyles } from './Button.styles';

/**
 * Unified Button Component
 * 
 * Enterprise-grade button component that consolidates all features
 * from atoms/Button, components/Button, and components/interactive/Button
 * implementations.
 */
export class Button extends PureComponent<IButtonProps, IButtonState> {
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
    testId: 'button'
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
   * Gets a fallback theme if none is provided
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    if (this.props.theme) {
      return this.props.theme;
    }

    // Fallback theme for development/testing
    return {
      colors: {
        brand: {
          50: '#eff6ff',
          300: '#93c5fd',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8'
        },
        text: {
          primary: '#1e293b',
          inverse: '#ffffff'
        },
        background: {
          secondary: '#f8fafc',
          tertiary: '#f1f5f9'
        },
        border: {
          light: '#e2e8f0',
          medium: '#cbd5e1',
          dark: '#94a3b8'
        },
        semantic: {
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
          info: '#06b6d4'
        },
        neutral: {
          800: '#343a40',
          900: '#212529'
        }
      },
      spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        xxl: '3rem'
      },
      typography: {
        fontSize: {
          xs: '0.75rem',
          sm: '0.875rem',
          base: '1rem',
          lg: '1.125rem',
          xl: '1.25rem'
        },
        fontWeight: {
          medium: '500'
        },
        fontFamily: {
          sans: ['system-ui', 'sans-serif']
        }
      },
      radius: {
        sm: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem'
      },
      shadows: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
      },
      animation: {
        duration: {
          fast: '150ms'
        },
        easing: {
          ease: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }
      },
      breakpoints: {
        sm: '640px'
      }
    } as ThemeTokens;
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
   * Handles focus events
   * @param {React.FocusEvent<HTMLButtonElement>} event - Focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLButtonElement>): void => {
    const { onFocus } = this.props;
    onFocus?.(event);
  };

  /**
   * Handles blur events
   * @param {React.FocusEvent<HTMLButtonElement>} event - Blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLButtonElement>): void => {
    const { onBlur } = this.props;
    onBlur?.(event);
  };

  /**
   * Handles mouse enter events
   * @param {React.MouseEvent<HTMLButtonElement>} event - Mouse event
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { onMouseEnter } = this.props;
    onMouseEnter?.(event);
  };

  /**
   * Handles mouse leave events
   * @param {React.MouseEvent<HTMLButtonElement>} event - Mouse event
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { onMouseLeave } = this.props;
    onMouseLeave?.(event);
  };

  /**
   * Renders the button with comprehensive styling and event handling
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
      onClick,
      onSubmit,
      onFocus,
      onBlur,
      onMouseEnter,
      onMouseLeave,
      theme,
      ...rest
    } = this.props;

    // Validate props
    if (!this.validateProps({ variant, size, type } as IButtonProps)) {
      console.warn('Button: Invalid props provided', { variant, size, type });
    }

    // Get theme (with fallback)
    const buttonTheme = this.getTheme();

    // Create style configuration
    const styleConfig = {
      fullWidth,
      rounded,
      outlined,
      gradient,
      loading,
      disabled,
      isPressed: false,
      hasFocus: false
    };

    // Generate styles
    const buttonStyles = createButtonStyles(buttonTheme, variant, size, styleConfig);

    // Combine class names
    const combinedClassName = [
      buttonStyles,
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
        aria-disabled={disabled || loading}
        aria-busy={loading}
        {...rest}
      >
        {loading && (
          <span className="button-loading-indicator" aria-hidden="true">
            <span className="loading-spinner" />
          </span>
        )}
        <span className="button-content">
          {children}
        </span>
      </button>
    );
  }
}

export default Button;

/**
 * Button Component - RSD Implementation
 *
 * Class-based button component using React Strict DOM with css.create styling.
 * Follows the revolutionary component architecture with enhanced BaseClassComponent.
 *
 * Features:
 * - Class-based component with BaseClassComponent inheritance
 * - Decoupled styling using css.create() from react-strict-dom
 * - ThemeTokens integration from @quiet-space/core-theming
 * - Platform-agnostic behavior
 * - Enhanced accessibility support
 * - Performance optimized
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import { createThemeStyles, createDynamicStyles, ThemeTokens } from './styles/Button.rsd.styles';

/**
 * Button component props interface
 */
export interface IButtonProps extends IBaseComponentProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onPress?: () => void;
  theme?: ThemeTokens;
  className?: string;
  testId?: string;
}

/**
 * Button component state interface
 */
export interface IButtonState extends IBaseComponentState {
  isPressed: boolean;
  isHovered: boolean;
  isFocused: boolean;
}

/**
 * Button Component - RSD Implementation
 *
 * @example
 * ```typescript
 * <Button variant="primary" size="md" onPress={handleClick}>
 *   Click me
 * </Button>
 * ```
 */
export class Button extends BaseClassComponent<IButtonProps, IButtonState> {
  static displayName = 'Button';

  /**
   * Get initial state for the button component
   */
  protected getInitialState(): Partial<IButtonState> {
    return {
      isPressed: false,
      isHovered: false,
      isFocused: false,
    };
  }

  /**
   * Handle button press
   */
  private handlePress = (): void => {
    const { onPress, disabled } = this.props;
    const { isPressed } = this.state;

    if (onPress && !disabled && !isPressed) {
      this.safeSetState({ isPressed: true });
      onPress();

      // Reset pressed state after animation
      setTimeout(() => {
        this.safeSetState({ isPressed: false });
      }, 150);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.safeSetState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.safeSetState({ isHovered: false, isFocused: false });
  };

  /**
   * Handle focus
   */
  private handleFocus = (): void => {
    this.safeSetState({ isFocused: true });
  };

  /**
   * Handle blur
   */
  private handleBlur = (): void => {
    this.safeSetState({ isFocused: false });
  };

  /**
   * Get theme-aware styles
   * Uses ThemeTokens from props or falls back to default theme
   */
  private getThemeStyles = () => {
    const { theme } = this.props;

    // If theme is provided, use theme-aware styles
    if (theme) {
      return createThemeStyles(theme);
    }

    // Fallback to default styles (could be enhanced with a default theme)
    return css.create({
      base: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '4px',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '1.2',
        textDecoration: 'none',
        transition: 'all 0.15s ease',
        outline: 'none',
        userSelect: 'none',
      },
      primary: {
        backgroundColor: '#007bff',
        color: '#ffffff',
      },
      secondary: {
        backgroundColor: '#6c757d',
        color: '#ffffff',
      },
      outline: {
        backgroundColor: 'transparent',
        color: '#007bff',
        border: '1px solid #007bff',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: '#6c757d',
      },
      sm: {
        padding: '4px 8px',
        fontSize: '12px',
        minHeight: '28px',
      },
      md: {
        padding: '8px 16px',
        fontSize: '14px',
        minHeight: '36px',
      },
      lg: {
        padding: '12px 24px',
        fontSize: '16px',
        minHeight: '44px',
      },
      disabled: {
        opacity: '0.5',
        cursor: 'not-allowed',
      },
      pressed: {
        opacity: '0.8',
        transform: 'scale(0.98)',
      },
      focused: {
        outlineWidth: '2px',
        outlineStyle: 'solid',
        outlineColor: '#007bff',
        outlineOffset: '2px',
      },
    });
  };

  /**
   * Get button styles based on props, state, and theme
   */
  private getButtonStyles = () => {
    const { variant = 'primary', size = 'md', disabled } = this.props;
    const { isPressed, isFocused } = this.state;

    const themeStyles = this.getThemeStyles();

    return [
      themeStyles.base,
      themeStyles[variant],
      themeStyles[size],
      disabled && themeStyles.disabled,
      isPressed && themeStyles.pressed,
      isFocused && themeStyles.focused,
    ];
  };

  /**
   * Get dynamic styles for runtime customization
   */
  private getDynamicStyles = () => {
    const { theme } = this.props;

    if (theme) {
      return createDynamicStyles(theme);
    }

    // Fallback dynamic styles
    return css.create({
      customBackgroundColor: (color: string) => ({ backgroundColor: color }),
      customTextColor: (color: string) => ({ color: color }),
      customPadding: (padding: string) => ({ padding: padding }),
      customBorderRadius: (radius: string) => ({ borderRadius: radius }),
      withOpacity: (opacity: number) => ({ opacity: opacity }),
      withTransform: (transform: string) => ({ transform: transform }),
    });
  };

  /**
   * Render the button content
   */
  protected renderContent(): React.ReactNode {
    const { children, disabled, onPress } = this.props;

    return (
      <html.button
        style={this.getButtonStyles()}
        disabled={disabled}
        onClick={this.handlePress}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        data-testid={this.testId}
        {...this.getAriaProps()}
      >
        {children}
      </html.button>
    );
  }
}

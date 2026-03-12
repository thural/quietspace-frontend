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
import { styles, dynamicStyles, createThemeStyles, createDynamicStyles } from './styles/Button.rsd.styles';

/**
 * Button component props interface
 */
export interface IButtonProps extends IBaseComponentProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
  onPress?: () => void;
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
   * Get button styles based on props and state
   */
  private getButtonStyles = () => {
    const { variant = 'primary', size = 'md', disabled, fullWidth } = this.props;
    const { isPressed, isFocused } = this.state;

    const themeStyles = createThemeStyles();

    return [
      themeStyles.base,
      themeStyles[variant],
      themeStyles[size],
      disabled && themeStyles.disabled,
      isPressed && themeStyles.pressed,
      isFocused && themeStyles.focused,
      fullWidth && themeStyles.fullWidth,
    ];
  };

  /**
   * Get dynamic styles for runtime customization
   */
  private getDynamicStyles = () => {
    return createDynamicStyles();
  };

  /**
   * Render button content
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
        data-testid={this.props.testId || this.testId}
        aria-label={this.props['aria-label']}
        role={this.props.role as any}
      >
        {children}
      </html.button>
    );
  }
}

import * as React from 'react';
import { PureComponent, forwardRef, ButtonHTMLAttributes } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { BaseClassComponent, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { createButtonStyles } from './Button.styles';
import type { ComponentVariant, ComponentSize } from '../../utils/types';
import type { IButtonProps } from './interfaces';

/**
 * Button Component State
 */
interface IButtonState extends IBaseComponentState {
  isPressed?: boolean;
  isHovered?: boolean;
  isFocused?: boolean;
}

/**
 * Button Component - Class-Based Implementation
 * 
 * Enterprise-grade button component with multiple variants, sizes,
 * and states for consistent user interactions.
 * 
 * Converted to class-based architecture following enterprise patterns
 * with proper lifecycle management and state handling.
 */
const ButtonClass = forwardRef<HTMLButtonElement, IButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      loading = false,
      className,
      children,
      disabled,
      type = 'button',
      theme,
      ...buttonProps
    },
    ref
  ) => {
    return (
      <ButtonComponent
        ref={ref as any}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        rounded={rounded}
        outlined={outlined}
        gradient={gradient}
        loading={loading}
        className={className}
        theme={theme}
        disabled={disabled}
        type={type}
        {...buttonProps}
      >
        {children}
      </ButtonComponent>
    );
  }
);

/**
 * Button Component Class
 */
class ButtonComponent extends PureComponent<IButtonProps, IButtonState> {
  static displayName = 'Button';

  static defaultProps: Partial<IButtonProps> = {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    rounded: false,
    outlined: false,
    gradient: false,
    loading: false,
    className: '',
    type: 'button'
  };

  /**
   * Get initial state for component
   */
  protected getInitialState(): Partial<IButtonState> {
    return {
      isPressed: false,
      isHovered: false,
      isFocused: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  public componentDidMount(): void {
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('Button component requires a theme prop for enterprise consistency');
    }
  }

  /**
   * Handles mouse down event
   */
  private handleMouseDown = (): void => {
    this.setState({ isPressed: true });
  };

  /**
   * Handles mouse up event
   */
  private handleMouseUp = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Handles mouse enter event
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handles mouse leave event
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false, isPressed: false });
  };

  /**
   * Handles focus event
   */
  private handleFocus = (): void => {
    this.setState({ isFocused: true });
  };

  /**
   * Handles blur event
   */
  private handleBlur = (): void => {
    this.setState({ isFocused: false, isPressed: false });
  };

  /**
   * Gets interactive styles based on state
   * @returns {string} CSS for interactive states
   */
  private getInteractiveStyles = (): string => {
    const { theme } = this.props;
    const { isPressed, isHovered, isFocused } = this.state;

    return css`
      &:active {
        transform: ${isPressed ? 'scale(0.98)' : 'scale(1)'};
      }
      
      &:hover {
        opacity: ${isHovered ? 0.8 : 1};
      }
      
      &:focus {
        outline: 2px solid ${theme.colors.brand?.['500'] || theme.colors.text.primary};
        outline-offset: 2px;
      }
    `;
  };

  /**
   * Main render method using BaseClassComponent pattern
   */
  public render(): React.ReactNode {
    const {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      loading = false,
      className,
      children,
      disabled,
      type = 'button',
      theme,
      ...buttonProps
    } = this.props;

    const buttonClassName = createButtonStyles(
      theme,
      variant,
      size,
      {
        fullWidth,
        rounded,
        outlined,
        gradient,
        loading,
      }
    );

    const interactiveStyles = this.getInteractiveStyles();

    return (
      <button
        className={cx(buttonClassName, interactiveStyles, className)}
        type={type}
        disabled={disabled || loading}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        {...buttonProps}
      >
        {
          loading ? (
            <span style={{ opacity: 0 }} >
              {children}
            </span >
          ) : (
            children
          )}
      </button >
    );
  }
}

ButtonClass.displayName = 'Button';
ButtonComponent.displayName = 'Button';

export default ButtonClass;
export { ButtonClass as Button };

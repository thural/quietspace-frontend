/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IButtonProps, IButtonState } from './interfaces/IButton';
import {
  createButtonStyles,
  createSpinnerStyles,
  createResponsiveStyles
} from './styles/Button.styles';

/**
 * Button Component
 * 
 * Enterprise-grade button component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Button extends PureComponent<IButtonProps, IButtonState> {
  static defaultProps: Partial<IButtonProps> = {
    size: 'md',
    variant: 'primary',
    disabled: false,
    loading: false,
    outlined: false,
    flat: false,
    rounded: false,
    fullWidth: false,
    shadow: false,
    iconOnly: false,
    type: 'button',
    tabIndex: 0
  };

  constructor(props: IButtonProps) {
    super(props);
    
    this.state = {
      isFocused: false,
      isHovered: false,
      isActive: false,
      isLoading: props.loading || false
    };
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IButtonProps): void {
    if (prevProps.loading !== this.props.loading) {
      this.setState({ isLoading: this.props.loading || false });
    }
  }

  /**
   * Handle button click
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { disabled, loading, onClick } = this.props;
    const { isLoading } = this.state;

    if (disabled || isLoading) {
      event.preventDefault();
      return;
    }

    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle button focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLButtonElement>): void => {
    this.setState({ isFocused: true });
    
    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle button blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLButtonElement>): void => {
    this.setState({ isFocused: false });
    
    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isHovered: true });
    
    if (this.props.onMouseEnter) {
      this.props.onMouseEnter(event);
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (event: React.MouseEvent<HTMLButtonElement>): void => {
    this.setState({ isHovered: false });
    
    if (this.props.onMouseLeave) {
      this.props.onMouseLeave(event);
    }
  };

  /**
   * Handle mouse down
   */
  private handleMouseDown = (): void => {
    this.setState({ isActive: true });
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (): void => {
    this.setState({ isActive: false });
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Button Error
        </div>
        
        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>
        
        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      size = 'md',
      variant = 'primary',
      disabled = false,
      loading = false,
      outlined = false,
      flat = false,
      rounded = false,
      fullWidth = false,
      shadow = false,
      iconOnly = false,
      type = 'button',
      children,
      leftIcon,
      rightIcon,
      className,
      testId,
      width,
      height,
      minWidth,
      maxWidth,
      id,
      title,
      ariaLabel,
      ariaDescribedBy,
      autoFocus,
      form,
      formAction,
      formMethod,
      formNoValidate,
      formTarget,
      name,
      value,
      tabIndex = 0
    } = this.props;

    const { isFocused, isHovered, isActive, isLoading } = this.state;

    const buttonStyles = createButtonStyles(theme, {
      size,
      variant,
      disabled: disabled || isLoading,
      loading: isLoading,
      outlined,
      flat,
      rounded,
      fullWidth,
      shadow,
      iconOnly
    });
    const spinnerStyles = createSpinnerStyles(theme);
    const responsiveStyles = createResponsiveStyles(theme);

    const isDisabled = disabled || isLoading;
    const showSpinner = isLoading;
    const showLeftIcon = leftIcon && !showSpinner;
    const showRightIcon = rightIcon && !showSpinner;
    const showContent = children && !iconOnly && !showSpinner;

    return (
      <button
        id={id}
        type={type}
        className={css`
          ${buttonStyles}
          ${responsiveStyles}
          ${className || ''}
          ${isFocused ? 'focused' : ''}
          ${isHovered ? 'hovered' : ''}
          ${isActive ? 'active' : ''}
        `}
        data-testid={testId}
        disabled={isDisabled}
        onClick={this.handleClick}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onMouseDown={this.handleMouseDown}
        onMouseUp={this.handleMouseUp}
        title={title}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-disabled={isDisabled}
        aria-busy={isLoading}
        autoFocus={autoFocus}
        form={form}
        formAction={formAction}
        formMethod={formMethod}
        formNoValidate={formNoValidate}
        formTarget={formTarget}
        name={name}
        value={value}
        tabIndex={isDisabled ? -1 : tabIndex}
        style={{
          width,
          height,
          minWidth,
          maxWidth
        }}
      >
        {showSpinner && (
          <span className={css`${spinnerStyles} button-spinner`} aria-hidden="true">
            ⏳
          </span>
        )}
        
        {showLeftIcon && (
          <span className="button-icon" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        
        {showContent && (
          <span>{children}</span>
        )}
        
        {showRightIcon && (
          <span className="button-icon" aria-hidden="true">
            {rightIcon}
          </span>
        )}
        
        {iconOnly && !showSpinner && (
          <span className="button-icon" aria-hidden="true">
            {leftIcon || rightIcon || children}
          </span>
        )}
      </button>
    );
  }
}

export default Button;

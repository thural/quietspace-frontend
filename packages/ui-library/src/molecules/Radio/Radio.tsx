/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IRadioProps, IRadioState } from './interfaces/IRadio';
import {
  createRadioStyles,
  createResponsiveStyles,
  createRadioAnimations
} from './styles/Radio.styles';

/**
 * Radio Component
 * 
 * Enterprise-grade radio component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Radio extends React.PureComponent<IRadioProps, IRadioState> {
  static defaultProps: Partial<IRadioProps> = {
    checked: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    readOnly: false,
    labelPosition: 'right',
    showError: false,
    showIcon: false,
    ariaLive: 'polite'
  };

  private inputRef = React.createRef<HTMLInputElement>();
  private buttonRef = React.createRef<HTMLButtonElement>();

  constructor(props: IRadioProps) {
    super(props);
    
    this.state = {
      isMounted: false,
      isFocused: false,
      isPressed: false,
      internalChecked: props.checked || props.defaultChecked || false
    };
  }

  /**
   * Component did mount - set up radio
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IRadioProps): void {
    const { checked } = this.props;
    const { internalChecked } = this.state;

    // Update internal state if controlled component
    if (prevProps.checked !== checked && checked !== undefined) {
      this.setState({ internalChecked: checked });
    }
  }

  /**
   * Component will unmount - clean up radio
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Get current checked state
   */
  private getCheckedState = (): boolean => {
    const { checked } = this.props;
    const { internalChecked } = this.state;

    // Use controlled state if provided, otherwise use internal state
    return checked !== undefined ? checked : internalChecked;
  };

  /**
   * Handle radio change
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, disabled, loading, readOnly } = this.props;

    if (disabled || loading || readOnly) {
      return;
    }

    const newChecked = event.target.checked;

    // Update internal state for uncontrolled component
    if (this.props.checked === undefined) {
      this.setState({ internalChecked: newChecked });
    }

    // Call onChange callback
    if (onChange) {
      onChange(newChecked, event);
    }
  };

  /**
   * Handle radio click
   */
  private handleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const { onClick, disabled, loading, readOnly } = this.props;

    if (disabled || loading || readOnly) {
      event.preventDefault();
      return;
    }

    // Trigger input change
    if (this.inputRef.current) {
      this.inputRef.current.click();
    }

    // Call onClick callback
    if (onClick) {
      onClick(event);
    }
  };

  /**
   * Handle focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLButtonElement>): void => {
    const { onFocus } = this.props;

    this.setState({ isFocused: true });

    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLButtonElement>): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });

    if (onBlur) {
      onBlur(event);
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    const { onKeyDown, disabled, loading, readOnly } = this.props;

    if (disabled || loading || readOnly) {
      return;
    }

    // Handle space key to toggle
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.handleClick(event as any);
    }

    if (onKeyDown) {
      onKeyDown(event);
    }
  };

  /**
   * Handle mouse down
   */
  private handleMouseDown = (): void => {
    this.setState({ isPressed: true });
  };

  /**
   * Handle mouse up
   */
  private handleMouseUp = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isPressed: false });
  };

  /**
   * Render radio icon
   */
  private renderRadioIcon = (): ReactNode => {
    const { showIcon, checkedIcon, uncheckedIcon } = this.props;
    const isChecked = this.getCheckedState();

    if (!showIcon) {
      return null;
    }

    if (isChecked && checkedIcon) {
      return checkedIcon;
    }

    if (!isChecked && uncheckedIcon) {
      return uncheckedIcon;
    }

    // Default icons - use dot instead of custom icons for standard radio
    return null;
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
          🚨 Radio Error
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
      checked,
      defaultChecked,
      variant = 'default',
      size = 'md',
      disabled = false,
      loading = false,
      readOnly = false,
      label,
      labelPosition = 'right',
      description,
      helperText,
      error,
      showError = false,
      checkedIcon,
      uncheckedIcon,
      showIcon = false,
      onChange,
      onClick,
      onBlur,
      onFocus,
      onKeyDown,
      name,
      value,
      form,
      required,
      autoFocus,
      tabIndex,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaChecked,
      ariaInvalid,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isFocused } = this.state;

    if (!isMounted) {
      return null;
    }

    const isChecked = this.getCheckedState();
    const hasError = showError && error;

    const radioStyles = createRadioStyles(theme, {
      variant,
      size,
      checked: isChecked,
      disabled,
      loading,
      error: Boolean(hasError),
      labelPosition,
      showIcon
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createRadioAnimations();

    return (
      <div className={css`${radioStyles} ${responsiveStyles} ${animations}`}>
        <label className={css`radio-label ${className || ''}`}>
          {label && labelPosition === 'left' && (
            <div className="radio-label-content">
              <div className="radio-label-text">{label}</div>
              {description && (
                <div className="radio-description">{description}</div>
              )}
            </div>
          )}
          
          <div className="radio-wrapper">
            <input
              ref={this.inputRef}
              type="radio"
              className="radio-input"
              checked={isChecked}
              defaultChecked={defaultChecked}
              onChange={this.handleChange}
              disabled={disabled}
              readOnly={readOnly}
              name={name}
              value={value}
              form={form}
              required={required}
              autoFocus={autoFocus}
              aria-checked={ariaChecked !== undefined ? ariaChecked : isChecked}
              aria-label={ariaLabel}
              aria-describedby={ariaDescribedBy}
              aria-invalid={ariaInvalid !== undefined ? ariaInvalid.toString() as any : hasError}
              aria-live={ariaLive}
              data-testid={testId}
              id={id}
            />
            
            <button
              ref={this.buttonRef}
              type="button"
              className="radio-button"
              role="radio"
              aria-checked={ariaChecked !== undefined ? ariaChecked : isChecked}
              aria-label={ariaLabel}
              aria-describedby={ariaDescribedBy}
              aria-invalid={ariaInvalid !== undefined ? ariaInvalid.toString() as any : hasError}
              disabled={disabled || loading}
              tabIndex={tabIndex}
              onClick={this.handleClick}
              onFocus={this.handleFocus}
              onBlur={this.handleBlur}
              onKeyDown={this.handleKeyDown}
              onMouseDown={this.handleMouseDown}
              onMouseUp={this.handleMouseUp}
              onMouseLeave={this.handleMouseLeave}
              data-focused={isFocused}
            >
              <div className="radio-dot" />
              {this.renderRadioIcon()}
            </button>
          </div>
          
          {label && labelPosition === 'right' && (
            <div className="radio-label-content">
              <div className="radio-label-text">{label}</div>
              {description && (
                <div className="radio-description">{description}</div>
              )}
            </div>
          )}
        </label>
        
        {(helperText || hasError) && (
          <div className="radio-helper-text">
            {hasError ? error : helperText}
          </div>
        )}
      </div>
    );
  }
}

export default Radio;

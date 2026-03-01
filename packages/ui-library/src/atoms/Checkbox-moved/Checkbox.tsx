/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ICheckboxProps, ICheckboxState } from './interfaces/ICheckbox';
import {
  createCheckboxStyles,
  createResponsiveStyles,
  createCheckboxAnimations
} from './styles/Checkbox.styles';

/**
 * Checkbox Component
 * 
 * Enterprise-grade checkbox component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Checkbox extends React.PureComponent<ICheckboxProps, ICheckboxState> {
  static defaultProps: Partial<ICheckboxProps> = {
    checked: false,
    indeterminate: false,
    variant: 'default',
    size: 'md',
    disabled: false,
    loading: false,
    readOnly: false,
    labelPosition: 'right',
    showError: false,
    showIcon: true,
    ariaLive: 'polite'
  };

  private inputRef = React.createRef<HTMLInputElement>();
  private buttonRef = React.createRef<HTMLButtonElement>();

  constructor(props: ICheckboxProps) {
    super(props);

    this.state = {
      isMounted: false,
      isFocused: false,
      isPressed: false,
      internalChecked: props.checked || props.defaultChecked || false,
      internalIndeterminate: props.indeterminate || false
    };
  }

  /**
   * Component did mount - set up checkbox
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.updateIndeterminateState();
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: ICheckboxProps): void {
    const { checked, indeterminate } = this.props;
    const { internalChecked, internalIndeterminate } = this.state;

    // Update internal state if controlled component
    if (prevProps.checked !== checked && checked !== undefined) {
      this.setState({ internalChecked: checked });
    }

    if (prevProps.indeterminate !== indeterminate && indeterminate !== undefined) {
      this.setState({ internalIndeterminate: indeterminate });
    }

    // Update indeterminate state on input element
    this.updateIndeterminateState();
  }

  /**
   * Component will unmount - clean up checkbox
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Update indeterminate state on input element
   */
  private updateIndeterminateState = (): void => {
    if (this.inputRef.current) {
      const { indeterminate } = this.props;
      const { internalIndeterminate } = this.state;

      this.inputRef.current.indeterminate = indeterminate !== undefined ? indeterminate : internalIndeterminate;
    }
  };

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
   * Get current indeterminate state
   */
  private getIndeterminateState = (): boolean => {
    const { indeterminate } = this.props;
    const { internalIndeterminate } = this.state;

    // Use controlled state if provided, otherwise use internal state
    return indeterminate !== undefined ? indeterminate : internalIndeterminate;
  };

  /**
   * Handle checkbox change
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, disabled, loading, readOnly } = this.props;

    if (disabled || loading || readOnly) {
      return;
    }

    const newChecked = event.target.checked;
    const newIndeterminate = this.inputRef.current?.indeterminate || false;

    // Update internal state for uncontrolled component
    if (this.props.checked === undefined) {
      this.setState({
        internalChecked: newChecked,
        internalIndeterminate: newIndeterminate
      });
    }

    // Call onChange callback
    if (onChange) {
      onChange(newChecked, newIndeterminate, event);
    }
  };

  /**
   * Handle checkbox click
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
   * Render checkbox icon
   */
  private renderCheckboxIcon = (): ReactNode => {
    const { showIcon, checkedIcon, uncheckedIcon, indeterminateIcon } = this.props;
    const isChecked = this.getCheckedState();
    const isIndeterminate = this.getIndeterminateState();

    if (!showIcon) {
      return null;
    }

    if (isIndeterminate && indeterminateIcon) {
      return indeterminateIcon;
    }

    if (isChecked && checkedIcon) {
      return checkedIcon;
    }

    if (!isChecked && !isIndeterminate && uncheckedIcon) {
      return uncheckedIcon;
    }

    // Default icons
    if (isIndeterminate) {
      return (
        <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="11" width="12" height="2" />
        </svg>
      );
    }

    if (isChecked) {
      return (
        <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      );
    }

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
          🚨 Checkbox Error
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
      indeterminate,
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
      indeterminateIcon,
      showIcon = true,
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
    const isIndeterminate = this.getIndeterminateState();
    const hasError = showError && error;

    const checkboxStyles = createCheckboxStyles(theme, {
      variant,
      size,
      checked: isChecked,
      indeterminate: isIndeterminate,
      disabled,
      loading,
      error: Boolean(hasError),
      labelPosition,
      showIcon
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createCheckboxAnimations();

    return (
      <div className={css`${checkboxStyles} ${responsiveStyles} ${animations}`}>
        <label className={css`checkbox-label ${className || ''}`}>
          {label && labelPosition === 'left' && (
            <div className="checkbox-label-content">
              <div className="checkbox-label-text">{label}</div>
              {description && (
                <div className="checkbox-description">{description}</div>
              )}
            </div>
          )}

          <div className="checkbox-wrapper">
            <input
              ref={this.inputRef}
              type="checkbox"
              className="checkbox-input"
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
              aria-checked={ariaChecked !== undefined ? ariaChecked :
                isIndeterminate ? 'mixed' : isChecked}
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
              className="checkbox-button"
              role="checkbox"
              aria-checked={ariaChecked !== undefined ? ariaChecked :
                isIndeterminate ? 'mixed' : isChecked}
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
              <div className="checkbox-icon">
                {this.renderCheckboxIcon()}
              </div>
            </button>
          </div>

          {label && labelPosition === 'right' && (
            <div className="checkbox-label-content">
              <div className="checkbox-label-text">{label}</div>
              {description && (
                <div className="checkbox-description">{description}</div>
              )}
            </div>
          )}
        </label>

        {(helperText || hasError) && (
          <div className="checkbox-helper-text">
            {hasError ? error : helperText}
          </div>
        )}
      </div>
    );
  }
}

export default Checkbox;

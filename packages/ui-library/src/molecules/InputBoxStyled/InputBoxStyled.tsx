
/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { IInputBoxStyledProps, IInputBoxStyledState } from './interfaces/IInputBoxStyled';
import {
  createInputBoxWrapperStyles,
  createInputBoxLabelStyles,
  createInputBoxHelperStyles
} from './styles/InputBoxStyled.styles';

/**
 * InputBoxStyled Molecule Component
 * 
 * Enterprise-grade input box container component with atomic composition
 * following class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class InputBoxStyled extends PureComponent<IInputBoxStyledProps, IInputBoxStyledState> {
  constructor(props: IInputBoxStyledProps) {
    super(props);
    this.state = {
      isFocused: false,
      hasError: false,
      errorMessage: ''
    };
  }

  /**
   * Handle focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ isFocused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ isFocused: false });

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  /**
   * Handle change event
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const value = event.target.value;

    if (this.props.onChange) {
      this.props.onChange(value, event);
    }
  };

  /**
   * Get input box CSS classes
   */
  private getInputBoxClasses = (): string => {
    const { theme, variant = 'default', size = 'md', className, disabled = false, error = false } = this.props;
    const { isFocused } = this.state;

    const baseStyles = createInputBoxWrapperStyles(theme, variant, size, disabled, error);

    return css`
      ${createInputBoxWrapperStyles(theme, 'default', 'md', false, false)}
      ${className || ''}
      ${baseStyles}
      ${isFocused && css`
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      `}
      ${className || ''}
    `;
  };

  /**
   * Render label
   */
  private renderLabel = (): ReactNode => {
    const { theme, label, required = false, size = 'md' } = this.props;

    if (!label) return null;

    const labelStyles = createInputBoxLabelStyles(theme, size, required);

    return (
      <div className={labelStyles}>
        {label}
        {required && (
          <span className={css`
            color: ${theme.colors.semantic.error};
            margin-left: ${theme.spacing.xs};
          `}>
            *
          </span>
        )}
      </div>
    );
  };

  /**
   * Render helper text
   */
  private renderHelper = (): ReactNode => {
    const { theme, helperText, error, size = 'md' } = this.props;

    if (!helperText && !error) return null;

    const helperStyles = createInputBoxHelperStyles(theme, !!error, size);

    return (
      <div className={helperStyles}>
        {error || helperText}
      </div>
    );
  };

  /**
   * Render input
   */
  private renderInput = (): ReactNode => {
    const {
      theme,
      placeholder,
      value,
      disabled = false,
      type = 'text',
      name,
      id,
      autoComplete,
      maxLength,
      minLength,
      pattern,
      inputRef,
      inputRender
    } = this.props;

    const inputStyles = css`
      width: 100%;
      padding: ${theme.spacing.md};
      border: 1px solid ${this.props.error ? theme.colors.semantic.error : theme.colors.neutral[300]};
      border-radius: ${theme.radius.md};
      font-size: ${theme.typography.fontSize.base};
      font-family: ${theme.typography.fontFamily.sans[0]};
      background-color: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      outline: none;
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.easeOut};
      
      &:focus {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }
      
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        background-color: ${theme.colors.neutral[100]};
      }
      
      &::placeholder {
        color: ${theme.colors.text.secondary};
      }
    `;

    if (inputRender) {
      return inputRender({
        value,
        placeholder,
        disabled,
        type,
        name,
        id,
        autoComplete,
        maxLength,
        minLength,
        pattern,
        className: inputStyles,
        onChange: this.handleChange,
        onFocus: this.handleFocus,
        onBlur: this.handleBlur,
        ref: inputRef
      });
    }

    return (
      <input
        ref={inputRef}
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        name={name}
        id={id}
        autoComplete={autoComplete}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        className={inputStyles}
        onChange={this.handleChange}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        aria-label={label}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={helperText ? `${id}-helper` : undefined}
      />
    );
  };

  /**
   * Render error message
   */
  private renderError = (): ReactNode => {
    const { theme, error } = this.props;

    if (!error) return null;

    return (
      <div className={css`
        color: ${theme.colors.semantic.error};
        font-size: ${theme.typography.fontSize.sm};
        margin-top: ${theme.spacing.xs};
        line-height: 1.4;
      `}>
        {typeof error === 'string' ? error : error?.message}
      </div>
    );
  };

  render(): ReactNode {
    const { theme, className, testId, id, style, children } = this.props;

          ${ className || '' }
    `}
      role="group"
    >
      {children}
    </div>
  );
    );
  }
}

export default InputBoxStyled;

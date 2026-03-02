/**
 * Unified Input Component
 * 
 * Consolidates all input patterns from:
 * - main-app TextInput (textarea functionality)
 * - ui-library components/interactive/Input (enterprise features)
 * - ui-library atoms/EnterpriseInput (comprehensive input)
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { IInputProps, IInputState } from './interfaces';
import { createInputStyles } from './styles';

/**
 * Unified Input Component
 * 
 * Enterprise-grade input component that consolidates all features from
 * various input implementations with comprehensive functionality.
 */
export class Input extends PureComponent<IInputProps, IInputState> {
  static defaultProps: Partial<IInputProps> = {
    type: 'text',
    variant: 'default',
    size: 'md',
    fullWidth: false,
    required: false,
    readOnly: false,
    disabled: false,
    error: false,
    autoFocus: false,
    loading: false,
    multiline: false,
    showCharacterCount: false,
    className: '',
    testId: 'input',
    startAdornment: undefined,
    endAdornment: undefined,
    label: undefined,
    helperText: undefined,
    errorText: undefined,
    onMouseEnter: undefined,
    onMouseLeave: undefined,
    onClick: undefined
  };

  constructor(props: IInputProps) {
    super(props);
    this.state = {
      isFocused: false,
      characterCount: props.value?.toString().length || 0
    };
  }

  /**
   * Validates theme prop presence
   * @throws {Error} If theme is not provided
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('Input component requires a theme prop');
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
   * Handles focus events
   * @param {React.FocusEvent} event - Focus event
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ isFocused: true });
    this.props.onFocus?.(event);
  };

  /**
   * Handles blur events
   * @param {React.FocusEvent} event - Blur event
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ isFocused: false });
    this.props.onBlur?.(event);
  };

  /**
   * Handles change events
   * @param {React.ChangeEvent} event - Change event
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const newValue = event.target.value;
    this.setState({ characterCount: newValue.length });
    this.props.onChange?.(event);
    this.props.handleChange?.(newValue);
  };

  /**
   * Handles key down events
   * @param {React.KeyboardEvent} event - Keyboard event
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { multiline, onKeyDown } = this.props;

    // Handle Ctrl+Enter for form submission in multiline inputs
    if (multiline && event.key === 'Enter' && event.ctrlKey) {
      event.preventDefault();
      this.props.onCtrlEnter?.(event as any);
    }

    onKeyDown?.(event);
  };

  /**
   * Renders the input element or textarea
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {ReactNode} Input element
   */
  private renderInputElement = (theme: ThemeTokens): ReactNode => {
    const {
      type = 'text',
      value,
      defaultValue,
      placeholder,
      name,
      id,
      required = false,
      readOnly = false,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      autoFocus = false,
      disabled = false,
      multiline = false,
      rows = 4,
      minHeight,
      inputProps
    } = this.props;

    const inputStyles = createInputStyles(theme, this.props.size, {
      variant: this.props.variant,
      error: this.props.error,
      disabled,
      focused: this.state.isFocused,
      multiline
    });

    if (multiline) {
      return (
        <textarea
          {...inputProps}
          className={inputStyles}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder}
          name={name}
          id={id}
          required={required}
          readOnly={readOnly}
          maxLength={maxLength}
          minLength={minLength}
          rows={rows}
          disabled={disabled}
          autoFocus={autoFocus}
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          onKeyDown={this.handleKeyDown}
          style={{ minHeight }}
        />
      );
    }

    return (
      <input
        {...inputProps}
        className={inputStyles}
        type={type}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        name={name}
        id={id}
        required={required}
        readOnly={readOnly}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        disabled={disabled}
        onChange={this.handleChange}
        onFocus={this.handleFocus}
        onBlur={this.handleBlur}
        onKeyDown={this.handleKeyDown}
      />
    );
  };

  /**
   * Renders character count if enabled
   * @param {ThemeTokens} theme - Theme tokens
   * @returns {ReactNode} Character count element
   */
  private renderCharacterCount = (theme: ThemeTokens): ReactNode => {
    const { showCharacterCount = false, maxLength } = this.props;
    const { characterCount } = this.state;

    if (!showCharacterCount || !maxLength) return null;

    return (
      <div className="input-character-count" style={{
        fontSize: theme.typography.fontSize.xs,
        color: theme.colors.text.secondary,
        marginTop: theme.spacing.xs
      }}>
        {characterCount}/{maxLength}
      </div>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered input component
   */
  render(): ReactNode {
    const {
      label,
      helperText,
      errorText,
      startAdornment,
      endAdornment,
      loading = false,
      fullWidth = false,
      className = '',
      testId = 'input',
      theme,
      // Filter out input-specific props that shouldn't go on the container div
      type,
      value,
      defaultValue,
      placeholder,
      name,
      id,
      required,
      readOnly,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      autoFocus,
      disabled,
      multiline,
      rows,
      minHeight,
      inputProps,
      onChange,
      handleChange,
      onFocus,
      onBlur,
      onKeyDown,
      onCtrlEnter,
      ...containerProps
    } = this.props;

    // Get theme for styling
    const inputTheme = this.getTheme();

    // Generate container styles
    const containerStyles = createInputStyles(inputTheme, this.props.size, {
      variant: this.props.variant,
      error: this.props.error,
      disabled: this.props.disabled,
      focused: this.state.isFocused,
      fullWidth,
      container: true
    });

    return (
      <div
        className={[containerStyles, className].filter(Boolean).join(' ')}
        data-testid={testId}
        {...containerProps}
      >
        {label && (
          <label
            htmlFor={this.props.id}
            className="input-label"
            style={{
              display: 'block',
              marginBottom: inputTheme.spacing.xs,
              fontSize: inputTheme.typography.fontSize.sm,
              fontWeight: inputTheme.typography.fontWeight.medium,
              color: inputTheme.colors.text.primary
            }}
          >
            {label}
            {this.props.required && (
              <span style={{ color: inputTheme.colors.semantic.error }}> *</span>
            )}
          </label>
        )}

        <div className="input-wrapper" style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center'
        }}>
          {startAdornment && (
            <span className="input-adornment input-adornment-start" style={{
              marginRight: inputTheme.spacing.sm
            }}>
              {startAdornment}
            </span>
          )}

          {this.renderInputElement(inputTheme)}

          {endAdornment && (
            <span className="input-adornment input-adornment-end" style={{
              marginLeft: inputTheme.spacing.sm
            }}>
              {endAdornment}
            </span>
          )}

          {loading && (
            <span className="input-loading" style={{
              position: 'absolute',
              right: inputTheme.spacing.sm,
              animation: 'spin 1s linear infinite'
            }}>
              ⟳
            </span>
          )}
        </div>

        {(helperText || errorText) && (
          <div
            className="input-helper-text"
            style={{
              fontSize: inputTheme.typography.fontSize.xs,
              marginTop: inputTheme.spacing.xs,
              color: this.props.error ? inputTheme.colors.semantic.error : inputTheme.colors.text.secondary
            }}
          >
            {errorText || helperText}
          </div>
        )}

        {this.renderCharacterCount(inputTheme)}
      </div>
    );
  }
}

export default Input;

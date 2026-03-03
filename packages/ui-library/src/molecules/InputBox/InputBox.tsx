import { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IInputBoxProps, IInputBoxState, ValidationRule } from './interfaces/IInputBox';
import {
  createInputBoxStyles,
  createInputContainerStyles,
  createInputLabelStyles,
  createInputFieldStyles,
  createLeftSectionStyles,
  createRightSectionStyles,
  createClearButtonStyles,
  createPasswordToggleStyles,
  createHelperTextStyles,
  createErrorTextStyles,
  createCharCountStyles,
  createResponsiveStyles
} from './styles/InputBox.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Input from '../../atoms/Input';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Input Box Component
 * 
 * Enterprise-grade input box component with atomic composition.
 * Refactored to use Input and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
class InputBox extends PureComponent<IInputBoxProps, IInputBoxState> {
  static defaultProps: Partial<IInputBoxProps> = {
    type: 'text',
    size: 'md',
    variant: 'default',
    state: 'default',
    disabled: false,
    readonly: false,
    required: false,
    hasError: false,
    showCharCount: false,
    showClearButton: false,
    showPasswordToggle: false,
    autoFocus: false,
    autoComplete: 'off'
  };

  private inputRef = createRef<HTMLInputElement>();

  /**
   * Component did mount - set up initial state
   */
  public override componentDidMount(): void {
    if (this.props.autoFocus && this.inputRef.current) {
      this.inputRef.current.focus();
    }

    // Initial validation if value is provided
    if (this.props.value) {
      this.validateValue(this.props.value);
    }
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IInputBoxProps): void {
    if (prevProps.value !== this.props.value) {
      const newValue = this.props.value || '';
      this.setState({ value: newValue }, () => {
        if (this.state.isTouched) {
          this.validateValue(newValue);
        }
      });
    }

    if (prevProps.validationRules !== this.props.validationRules) {
      this.validateValue(this.state.value);
    }
  }

  /**
   * Handle input change
   */
  private handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const newValue = event.target.value;
    this.setState({
      value: newValue,
      isTouched: true
    }, () => {
      this.validateValue(newValue);
      if (this.props.onChange) {
        this.props.onChange(newValue, event);
      }
    });
  };

  /**
   * Handle input focus
   */
  private handleFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({ isFocused: true });
    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    this.setState({
      isFocused: false,
      isTouched: true
    }, () => {
      this.validateValue(this.state.value);
      if (this.props.onBlur) {
        this.props.onBlur(event);
      }
    });
  };

  /**
   * Handle key press
   */
  private handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (this.props.onKeyPress) {
      this.props.onKeyPress(event);
    }
  };

  /**
   * Handle key down
   */
  private handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (this.props.onKeyDown) {
      this.props.onKeyDown(event);
    }
  };

  /**
   * Handle clear button click
   */
  private handleClear = (): void => {
    this.setState({
      value: '',
      isTouched: true,
      errors: [],
      isValid: true
    }, () => {
      if (this.props.onClear) {
        this.props.onClear();
      }
      if (this.props.onChange) {
        this.props.onChange('', null as any);
      }
    });
  };

  /**
   * Handle password toggle
   */
  private handlePasswordToggle = (): void => {
    this.setState(prevState => ({
      showPassword: !prevState.showPassword
    }));
  };

  /**
   * Validate input value
   */
  private validateValue = (value: string): void => {
    const { validationRules, onValidation } = this.props;
    const errors: string[] = [];
    let isValid = true;

    if (validationRules && validationRules.length > 0) {
      for (const rule of validationRules) {
        const result = rule.validate(value);
        if (result !== true) {
          errors.push(typeof result === 'string' ? result : rule.message);
          isValid = false;
        }
      }
    }

    this.setState({ errors, isValid }, () => {
      if (onValidation) {
        onValidation(isValid, errors);
      }
    });
  };

  /**
   * Built-in validation rules
   */
  public static validationRules = {
    required: (message: string = 'This field is required'): ValidationRule => ({
      validate: (value: string) => value.trim().length > 0 || message,
      message,
      type: 'required'
    }),
    email: (message: string = 'Please enter a valid email address'): ValidationRule => ({
      validate: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || message,
      message,
      type: 'email'
    }),
    minLength: (min: number, message?: string): ValidationRule => ({
      validate: (value: string) => value.length >= min || (message || `Minimum length is ${min} characters`),
      message: message || `Minimum length is ${min} characters`,
      type: 'minLength'
    }),
    maxLength: (max: number, message?: string): ValidationRule => ({
      validate: (value: string) => value.length <= max || (message || `Maximum length is ${max} characters`),
      message: message || `Maximum length is ${max} characters`,
      type: 'maxLength'
    }),
    pattern: (pattern: RegExp, message: string): ValidationRule => ({
      validate: (value: string) => pattern.test(value) || message,
      message,
      type: 'pattern'
    })
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Input Box Error
        </Text>

        <Text variant="body2" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    if (this.state.errors.length > 0 && this.props.hasError) {
      return this.renderError(new Error(this.state.errors.join(', ')));
    }

    const {
      theme,
      placeholder,
      label,
      type = 'text',
      size = 'md',
      variant = 'default',
      state = 'default',
      disabled = false,
      readonly = false,
      required = false,
      hasError = false,
      errorMessage,
      helperText,
      maxLength,
      minLength,
      pattern,
      showCharCount = false,
      showClearButton = false,
      showPasswordToggle = false,
      leftIcon,
      rightIcon,
      leftSection,
      rightSection,
      width,
      height,
      autoComplete = 'off',
      inputMode,
      className,
      testId,
      name,
      id
    } = this.props;

    const { value, isFocused, showPassword, errors } = this.state;

    const containerStyles = createInputContainerStyles(theme);
    const labelStyles = createInputLabelStyles(theme);
    const inputBoxStyles = createInputBoxStyles(theme, {
      size,
      variant,
      state: hasError || errors.length > 0 ? 'error' : state,
      disabled,
      readonly,
      hasError: hasError || errors.length > 0,
      isFocused,
      hasValue: value.length > 0,
      showLeftSection: !!(leftIcon || leftSection),
      showRightSection: !!(rightIcon || rightSection || showClearButton || showPasswordToggle),
      showClearButton: showClearButton && value.length > 0,
      showPasswordToggle
    });
    const inputFieldStyles = createInputFieldStyles(theme, {
      size,
      variant,
      state: hasError || errors.length > 0 ? 'error' : state,
      disabled,
      readonly,
      hasError: hasError || errors.length > 0,
      isFocused,
      hasValue: value.length > 0,
      showLeftSection: !!(leftIcon || leftSection),
      showRightSection: !!(rightIcon || rightSection || showClearButton || showPasswordToggle),
      showClearButton: showClearButton && value.length > 0,
      showPasswordToggle
    });
    const leftSectionStyles = createLeftSectionStyles(theme);
    const rightSectionStyles = createRightSectionStyles(theme);
    const clearButtonStyles = createClearButtonStyles(theme);
    const passwordToggleStyles = createPasswordToggleStyles(theme);
    const helperTextStyles = createHelperTextStyles(theme);
    const errorTextStyles = createErrorTextStyles(theme);
    const charCountStyles = createCharCountStyles(theme);
    const responsiveStyles = createResponsiveStyles(theme);

    const inputType = type === 'password' && showPassword ? 'text' : type;
    const shouldShowClearButton = showClearButton && value.length > 0 && !disabled && !readonly;
    const shouldShowPasswordToggle = showPasswordToggle && type === 'password' && !disabled && !readonly;

    return (
      <Container variant="default"
        className={css`
          ${containerStyles}
          ${responsiveStyles}
          ${className || ''}
        `}
        data-testid={testId}
        style={{ width }}
      >
        {label && (
          <Container variant="default" className={labelStyles}>
            <Text variant="body1" weight="medium" htmlFor={id} as="label">
              {label}
              {required && (
                <Text variant="body2" className={css`color: ${theme.colors.semantic.error}; margin-left: ${theme.spacing.xs};`}>
                  *
                </Text>
              )}
            </Text>
          </Container>
        )}

        <Container variant="default" className={inputBoxStyles}>
          {(leftIcon || leftSection) && (
            <Container variant="default" className={leftSectionStyles}>
              {leftIcon || leftSection}
            </Container>
          )}

          <Input
            theme={theme}
            ref={this.inputRef}
            id={id}
            name={name}
            type={inputType}
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            readonly={readonly}
            required={required}
            maxLength={maxLength}
            minLength={minLength}
            pattern={pattern}
            autoComplete={autoComplete}
            inputMode={inputMode}
            className={inputFieldStyles}
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            onKeyPress={this.handleKeyPress}
            onKeyDown={this.handleKeyDown}
            style={{ height }}
            aria-invalid={hasError || errors.length > 0}
            aria-describedby={helperText || errorMessage ? `${id}-helper` : undefined}
          />

          {(rightIcon || rightSection || shouldShowClearButton || shouldShowPasswordToggle) && (
            <Container variant="default" className={rightSectionStyles}>
              {rightIcon || rightSection}

              {shouldShowClearButton && (
                <Button
                  variant="ghost"
                  size="xs"
                  theme={theme}
                  className={clearButtonStyles}
                  onClick={this.handleClear}
                  aria-label="Clear input"
                >
                  <Text variant="body2">✕</Text>
                </Button>
              )}

              {shouldShowPasswordToggle && (
                <Button
                  variant="ghost"
                  size="xs"
                  theme={theme}
                  className={passwordToggleStyles}
                  onClick={this.handlePasswordToggle}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Text variant="body2">{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                </Button>
              )}
            </Container>
          )}
        </Container>

        {(helperText || errorMessage || errors.length > 0) && (
          <Container variant="default" id={`${id}-helper`}>
            {errors.length > 0 && (
              <StatusIndicator
                theme={theme}
                status="error"
                text={errors[0]}
                position="inline"
                size="sm"
                variant="subtle"
                className={errorTextStyles}
              />
            )}

            {errorMessage && errors.length === 0 && (
              <StatusIndicator
                theme={theme}
                status="error"
                text={errorMessage}
                position="inline"
                size="sm"
                variant="subtle"
                className={errorTextStyles}
              />
            )}

            {helperText && errors.length === 0 && !errorMessage && (
              <Text variant="caption" color="secondary" className={helperTextStyles}>
                {helperText}
              </Text>
            )}
          </Container>
        )}

        {showCharCount && maxLength && (
          <Text variant="caption" className={charCountStyles}>
            {value.length} / {maxLength}
          </Text>
        )}
      </Container>
    );
  }
}

export default InputBox;

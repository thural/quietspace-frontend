import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../../utils';
import FormFieldGroup from '../FormFieldGroup';
import type { IFormFieldGroupProps } from '../FormFieldGroup/interfaces/IFormFieldGroup';

/**
 * Validation rule interface
 */
export interface IValidationRule {
  /** Rule type */
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  /** Rule value (for minLength, maxLength, pattern) */
  value?: any;
  /** Custom validation function */
  validator?: (value: string) => Promise<string | null> | string | null;
  /** Error message for this rule */
  message: string;
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
}

/**
 * Interface for InputWithValidation component props
 */
export interface IInputWithValidationProps {
  /** Input value */
  value?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Change handler */
  onChange?: (value: string, isValid: boolean) => void;
  /** Focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** Input placeholder */
  placeholder?: string;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is required */
  required?: boolean;
  /** Whether input is in error state */
  hasError?: boolean;
  /** Custom error message */
  errorMessage?: string;
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  /** Input size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Input name */
  name?: string;
  /** Input ID */
  id?: string;
  /** Maximum length */
  maxLength?: number;
  /** Minimum length */
  minLength?: number;
  /** Validation rules */
  validationRules?: IValidationRule[];
  /** Whether to validate on change */
  validateOnChange?: boolean;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Custom validation function */
  customValidator?: (value: string) => Promise<string | null> | string | null;
  /** Whether to show loading state */
  loading?: boolean;
  /** Loading indicator component */
  loadingIndicator?: ReactNode;
  /** Custom input component */
  customInput?: ReactNode;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Interface for InputWithValidation component state
 */
export interface IInputWithValidationState {
  isFocused: boolean;
  isHovered: boolean;
  isValidating: boolean;
  validationError: string | null;
  isValid: boolean;
  hasBeenValidated: boolean;
}

/**
 * InputWithValidation - Input + real-time validation + error display
 * 
 * This molecule component combines an input field with real-time validation,
 * error display, and comprehensive accessibility support.
 */
class InputWithValidation extends PureComponent<IInputWithValidationProps, IInputWithValidationState> {
  private inputRef = React.createRef<HTMLInputElement>();
  private validationTimeout: NodeJS.Timeout | null = null;

  constructor(props: IInputWithValidationProps) {
    super(props);
    this.state = {
      isFocused: false,
      isHovered: false,
      isValidating: false,
      validationError: null,
      isValid: true,
      hasBeenValidated: false
    };
  }

  /**
   * Validate input value
   */
  private validateInput = async (value: string, trigger: 'change' | 'blur' | 'mount'): Promise<string | null> => {
    const { validationRules = [], customValidator, validateOnChange = true, validateOnBlur = true } = this.props;

    // Skip validation if conditions don't match
    if ((trigger === 'change' && !validateOnChange) || (trigger === 'blur' && !validateOnBlur)) {
      return null;
    }

    this.setState({ isValidating: true });

    try {
      // Check built-in validation rules
      for (const rule of validationRules) {
        if ((trigger === 'change' && rule.validateOnChange === false) ||
          (trigger === 'blur' && rule.validateOnBlur === false)) {
          continue;
        }

        const error = await this.validateRule(value, rule);
        if (error) {
          this.setState({
            validationError: error,
            isValid: false,
            isValidating: false,
            hasBeenValidated: true
          });
          return error;
        }
      }

      // Check custom validator
      if (customValidator) {
        const customError = await customValidator(value);
        if (customError) {
          this.setState({
            validationError: customError,
            isValid: false,
            isValidating: false,
            hasBeenValidated: true
          });
          return customError;
        }
      }

      // No errors found
      this.setState({
        validationError: null,
        isValid: true,
        isValidating: false,
        hasBeenValidated: true
      });
      return null;

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Validation failed';
      this.setState({
        validationError: errorMessage,
        isValid: false,
        isValidating: false,
        hasBeenValidated: true
      });
      return errorMessage;
    }
  };

  /**
   * Validate a single rule
   */
  private validateRule = async (value: string, rule: IValidationRule): Promise<string | null> => {
    const { type, value: ruleValue, validator, message } = rule;

    switch (type) {
      case 'required':
        return !value || value.trim() === '' ? message : null;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return value && !emailRegex.test(value) ? message : null;

      case 'minLength':
        return value && value.length < (ruleValue || 0) ? message : null;

      case 'maxLength':
        return value && value.length > (ruleValue || 0) ? message : null;

      case 'pattern':
        const pattern = new RegExp(ruleValue);
        return value && !pattern.test(value) ? message : null;

      case 'custom':
        if (validator) {
          return await validator(value);
        }
        return null;

      default:
        return null;
    }
  };

  /**
   * Handle input change
   */
  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const { onChange, validateOnChange = true } = this.props;
    const value = event.target.value;

    // Clear any pending validation
    if (this.validationTimeout) {
      clearTimeout(this.validationTimeout);
    }

    // Call onChange immediately
    if (onChange) {
      onChange(value, this.state.isValid);
    }

    // Debounce validation
    if (validateOnChange) {
      this.validationTimeout = setTimeout(() => {
        this.validateInput(value, 'change');
      }, 300);
    }
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onFocus } = this.props;

    this.setState({ isFocused: true });

    if (onFocus) {
      onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur, validateOnBlur = true } = this.props;
    const value = event.target.value;

    this.setState({ isFocused: false });

    if (onBlur) {
      onBlur(event);
    }

    if (validateOnBlur) {
      this.validateInput(value, 'blur');
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  /**
    if (isFocused) {
      styles.boxShadow = `0 0 0 2px ${theme ? getColor(theme, 'error.200') : '#ffcdd2'}`;
    }
  }

  if (disabled) {
    styles.backgroundColor = theme ? getColor(theme, 'neutral.100') : '#f5f5f5';
    styles.borderColor = theme ? getColor(theme, 'neutral.200') : '#e0e0e0';
    styles.color = theme ? getColor(theme, 'text.tertiary') : '#999999';
    styles.cursor = 'not-allowed';
    styles.opacity = '0.6';
  }

  return styles;
};

/**
 * Get the CSS styles for the loading indicator
  private getLoadingIndicatorStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      position: 'absolute',
      right: '0.75rem',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '1rem',
      height: '1rem',
      color: theme ? getColor(theme, 'text.secondary') : '#666666',
      animation: 'spin 1s linear infinite'
    };
  };

  /**
   * Get the accessibility label
   */
  private getAriaLabel = (): string => {
    const { ariaLabel, placeholder, required } = this.props;

    if (ariaLabel) return ariaLabel;

    let label = placeholder || 'Input field';
    if (required) label += ' (required)';

    return label;
  };

  /**
   * Get the error message to display
   */
  private getErrorMessage = (): string | null => {
    const { errorMessage, hasError } = this.props;
    const { validationError, hasBeenValidated } = this.state;

    if (hasError && errorMessage) return errorMessage;
    if (validationError && hasBeenValidated) return validationError;
    return null;
  };

  /**
   * Render the component
   */
  render(): ReactNode {
    const {
      value = '',
      theme,
      className,
      placeholder,
      disabled,
      required,
      hasError,
      type = 'text',
      name,
      id,
      maxLength,
      minLength,
      validationRules,
      showErrors = true,
      loading,
      loadingIndicator,
      customInput,
      ariaLabel,
      testId,
      size
    } = this.props;
    const { isValidating } = this.state;
    const errorMessage = this.getErrorMessage();

    const defaultLoadingIndicator = (
      <svg
        style={this.getLoadingIndicatorStyles()}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        <path d="M9 12a3 3 0 106 0 3 3 0 00-6 0z"></path>

        return (
        <FormFieldGroup
          required={required}
          disabled={disabled}
          error={errorMessage}
          showError={showErrors && this.state.hasBeenValidated}
          theme={theme || undefined}
          size={size}
          ariaLabel={ariaLabel}
          testId={testId}
          fieldId={id}
        >
          <div style={{ position: 'relative' }}>
            {customInput || (
              <input
                ref={this.inputRef}
                type={type}
                value={value}
                placeholder={placeholder}
                disabled={disabled}
                required={required}
                name={name}
                id={id}
                maxLength={maxLength}
                minLength={minLength}
                onChange={this.handleInputChange}
                onFocus={this.handleInputFocus}
                onBlur={this.handleInputBlur}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                style={this.getInputStyles()}
                className={className}
                aria-label={this.getAriaLabel()}
                aria-invalid={!this.state.isValid || hasError}
                aria-describedby={errorMessage ? `${id}-error` : undefined}
                data-testid={testId || 'input-with-validation'}
              />
            )}

            {(loading || isValidating) && (
              <div style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)' }}>
                {loadingIndicator || defaultLoadingIndicator}
              </div>
            )}
          </div>
        </FormFieldGroup>
        );
}
}

        export default InputWithValidation;

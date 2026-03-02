/**
 * InputWithValidation Molecule - Input with real-time validation
 *
 * Composes Input atom with validation service integration for
 * real-time validation feedback and error display.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode, ChangeEvent, FocusEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import FormField from '../../atoms/form/FormField';
import FormError from '../../atoms/form/FormError';
import FormHelp from '../../atoms/form/FormHelp';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Validation rule interface
 */
export interface IValidationRule {
  /** Rule type */
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  /** Rule value (for minLength, maxLength, pattern, etc.) */
  value?: any;
  /** Error message */
  message: string;
  /** Custom validation function */
  validator?: (value: string) => boolean;
}

/**
 * Input with validation props interface
 */
export interface IInputWithValidationProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Field identifier */
  id: string;

  /** Field label */
  label?: string;

  /** Field value */
  value?: string;

  /** Default value */
  defaultValue?: string;

  /** Placeholder text */
  placeholder?: string;

  /** Input type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

  /** Component size */
  size?: ComponentSize;

  /** Whether field is disabled */
  disabled?: boolean;

  /** Whether field is readonly */
  readonly?: boolean;

  /** Whether field is required */
  required?: boolean;

  /** Validation rules */
  validationRules?: IValidationRule[];

  /** Debounce delay for validation (ms) */
  validationDelay?: number;

  /** Help text */
  helpText?: string;

  /** Left adornment */
  leftAdornment?: ReactNode;

  /** Right adornment */
  rightAdornment?: ReactNode;

  /** Change handler */
  onChange?: (value: string, isValid: boolean, errors: string[]) => void;

  /** Focus handler */
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;

  /** Blur handler */
  onBlur?: (event: FocusEvent<HTMLInputElement>, isValid: boolean, errors: string[]) => void;

  /** Validation start handler */
  onValidationStart?: () => void;

  /** Validation end handler */
  onValidationEnd?: (isValid: boolean, errors: string[]) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Input with validation state interface
 */
export interface IInputWithValidationState {
  /** Current value */
  value: string;

  /** Whether field is touched */
  touched: boolean;

  /** Whether field is currently validating */
  isValidating: boolean;

  /** Validation errors */
  errors: string[];

  /** Whether field is focused */
  focused: boolean;
}

/**
 * Input With Validation Component - Molecule for validated input fields
 */
class InputWithValidation extends PureComponent<IInputWithValidationProps, IInputWithValidationState> {
  private validationTimeout: number | null = null;

  constructor(props: IInputWithValidationProps) {
    super(props);

    this.state = {
      value: props.value || props.defaultValue || '',
      touched: false,
      isValidating: false,
      errors: [],
      focused: false
    };
  }

  componentDidUpdate(prevProps: IInputWithValidationProps) {
    // Update internal value if prop value changes
    if (prevProps.value !== this.props.value && this.props.value !== undefined) {
      this.setState({ value: this.props.value }, () => {
        this.validateInput();
      });
    }
  }

  componentWillUnmount() {
    // Clear any pending validation
    if (this.validationTimeout) {
      clearTimeout(this.validationTimeout);
    }
  }

  /**
   * Handle input change
   */
  private handleChange = (value: string | number) => {
    const stringValue = String(value);

    this.setState({
      value: stringValue,
      touched: true
    });

    // Debounced validation
    this.scheduleValidation(stringValue);

    // Call onChange prop
    if (this.props.onChange) {
      this.props.onChange(stringValue, this.state.errors.length === 0, this.state.errors);
    }
  };

  /**
   * Handle input focus
   */
  private handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    this.setState({ focused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  /**
   * Handle input blur
   */
  private handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    this.setState({ focused: false, touched: true });

    // Validate immediately on blur
    this.validateInput();

    if (this.props.onBlur) {
      this.props.onBlur(event, this.state.errors.length === 0, this.state.errors);
    }
  };

  /**
   * Schedule debounced validation
   */
  private scheduleValidation = (value: string) => {
    if (this.validationTimeout) {
      clearTimeout(this.validationTimeout);
    }

    const delay = this.props.validationDelay || 300;

    this.validationTimeout = window.setTimeout(() => {
      this.validateInput(value);
    }, delay);
  };

  /**
   * Validate input value
   */
  private validateInput = async (value?: string) => {
    const inputValue = value !== undefined ? value : this.state.value;
    const { validationRules = [] } = this.props;

    this.setState({ isValidating: true });

    if (this.props.onValidationStart) {
      this.props.onValidationStart();
    }

    const errors: string[] = [];

    // Run all validation rules
    for (const rule of validationRules) {
      const error = this.applyValidationRule(inputValue, rule);
      if (error) {
        errors.push(error);
      }
    }

    this.setState({
      errors,
      isValidating: false
    });

    if (this.props.onValidationEnd) {
      this.props.onValidationEnd(errors.length === 0, errors);
    }
  };

  /**
   * Apply a single validation rule
   */
  private applyValidationRule = (value: string, rule: IValidationRule): string | null => {
    switch (rule.type) {
      case 'required':
        if (!value || value.trim() === '') {
          return rule.message || 'This field is required';
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value && !emailRegex.test(value)) {
          return rule.message || 'Please enter a valid email address';
        }
        break;

      case 'minLength':
        if (value && value.length < (rule.value || 0)) {
          return rule.message || `Minimum length is ${rule.value}`;
        }
        break;

      case 'maxLength':
        if (value && value.length > (rule.value || 0)) {
          return rule.message || `Maximum length is ${rule.value}`;
        }
        break;

      case 'pattern':
        if (value && rule.value && !rule.value.test(value)) {
          return rule.message || 'Invalid format';
        }
        break;

      case 'custom':
        if (rule.validator && !rule.validator(value)) {
          return rule.message || 'Validation failed';
        }
        break;
    }

    return null;
  };

  /**
   * Get current error message
   */
  private getErrorMessage = (): string | undefined => {
    const { touched, errors } = this.state;
    return touched && errors.length > 0 ? errors[0] : undefined;
  };

  public override render(): ReactNode {
    const {
      id,
      label,
      placeholder,
      type = 'text',
      size,
      disabled,
      readonly,
      required,
      helpText,
      leftAdornment,
      rightAdornment,
      className = '',
      testId
    } = this.props;

    const { value, touched, isValidating } = this.state;
    const error = this.getErrorMessage();

    return (
      <Container
        variant="default"
        className={cx('input-with-validation', className)}
        data-testid={testId}
      >
        <FormField
          id={id}
          label={label}
          value={value}
          placeholder={placeholder}
          type={type}
          size={size}
          disabled={disabled}
          readonly={readonly}
          required={required}
          error={error}
          helpText={helpText}
          leftAdornment={leftAdornment}
          rightAdornment={
            rightAdornment || (isValidating ? (
              <div className="validation-spinner" style={{
                width: '1rem',
                height: '1rem',
                border: '2px solid #e5e7eb',
                borderTop: '2px solid #3b82f6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
            ) : null)
          }
          onChange={this.handleChange}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
          theme={this.props.theme}
        />

        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </Container>
    );
  }
}

export default InputWithValidation;

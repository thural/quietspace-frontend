/**
 * FormField Component - Pure UI Component
 * 
 * A comprehensive form field component that provides label, input,
 * validation, and error handling with enterprise-grade styling.
 * Refactored to use React.PureComponent directly instead of BaseClassComponent.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import * as React from 'react';
import { ChangeEvent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { BaseComponentProps } from '../../utils/types';
import {
  createFormFieldContainerStyles,
  createFormFieldLabelStyles,
  createFormFieldInputStyles,
  createFormFieldErrorStyles,
  createFormFieldHelpTextStyles
} from './styles/FormField.styles';
import {
  IFormFieldProps,
  IFormFieldState,
  IFormFieldValidationRule
} from './interfaces';

/**
 * Extended props interface for FormField component
 */
interface IFormFieldExtendedProps extends IFormFieldProps, BaseComponentProps {
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Extended state interface for FormField component
 */
interface IFormFieldExtendedState extends IFormFieldState {
  /** Additional internal state */
  isTouched: boolean;
  isValid: boolean;
  validationMessage?: string;
}

/**
 * FormField class component with enterprise patterns
 */
export class FormField extends React.PureComponent<IFormFieldExtendedProps, IFormFieldExtendedState> {

  constructor(props: IFormFieldExtendedProps) {
    super(props);

    this.state = {
      value: props.value || '',
      errorMessage: '',
      touched: false,
      focused: false,
      isValid: true,
      isTouched: false,
      validationMessage: undefined
    };
  }

  componentDidMount(): void {
    if (this.props.value) {
      this.validateField(this.props.value);
    }
  }

  componentDidUpdate(prevProps: IFormFieldExtendedProps): void {
    if (prevProps.value !== this.props.value) {
      this.setState({ value: this.props.value || '' });
      if (this.props.value) {
        this.validateField(this.props.value);
      }
    }
  }

  private handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const value = event.target.value;

    this.setState({
      value,
      isTouched: true
    });

    if (this.props.validateOnChange) {
      this.validateField(value);
    }

    if (this.props.onChange) {
      this.props.onChange(event);
    }
  };

  private handleInputFocus = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({ focused: true });

    if (this.props.onFocus) {
      this.props.onFocus(event);
    }
  };

  private handleInputBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    this.setState({
      focused: false,
      touched: true
    });

    this.validateField(this.state.value);

    if (this.props.onBlur) {
      this.props.onBlur(event);
    }
  };

  private validateField = (value: string): void => {
    const { validationRules, required } = this.props;
    let isValid = true;
    let validationMessage: string | undefined;

    if (required && !value.trim()) {
      isValid = false;
      validationMessage = 'This field is required';
    }

    if (validationRules && isValid) {
      for (const rule of validationRules) {
        const result = rule.validate(value);
        if (!result.isValid) {
          isValid = false;
          validationMessage = result.message;
          break;
        }
      }
    }

    this.setState({
      isValid,
      validationMessage
    });

    if (this.props.onValidation) {
      this.props.onValidation({
        isValid,
        message: validationMessage,
        value
      });
    }
  };

  private renderLabel(): ReactNode {
    const { label, required, theme, id } = this.props;

    if (!label) return null;

    const labelStyles = createFormFieldLabelStyles(theme, required);

    return (
      <label
        htmlFor={id}
        className={labelStyles}
      >
        {label}
        {required && <span aria-label="required">*</span>}
      </label>
    );
  };

  private renderInput(): ReactNode {
    const {
      type = 'text',
      id,
      placeholder,
      disabled,
      theme,
      size = 'medium',
      maxLength,
      autoComplete,
      autoFocus
    } = this.props;

    const { value } = this.state;

    const inputStyles = createFormFieldInputStyles(theme, size, !this.state.isValid);

    const inputProps = {
      id,
      type,
      value,
      placeholder,
      disabled,
      maxLength,
      autoComplete,
      autoFocus,
      className: inputStyles,
      onChange: this.handleInputChange,
      onFocus: this.handleInputFocus,
      onBlur: this.handleInputBlur,
      'aria-invalid': !this.state.isValid,
      'aria-describedby': this.state.validationMessage ? `${id}-error` : undefined
    };

    return type === 'textarea' ? (
      <textarea {...inputProps} rows={4} />
    ) : (
      <input {...inputProps} />
    );
  };

  private renderErrorMessage(): ReactNode {
    const { validationMessage, isValid, isTouched } = this.state;
    const { theme, id } = this.props;

    if (!validationMessage || isValid || !isTouched) return null;

    const errorStyles = createFormFieldErrorStyles(theme);

    return (
      <div
        id={`${id}-error`}
        className={errorStyles}
        role="alert"
        aria-live="polite"
      >
        {validationMessage}
      </div>
    );
  };

  private renderHelpText(): ReactNode {
    const { helpText, theme, id } = this.props;

    if (!helpText) return null;

    const helpTextStyles = createFormFieldHelpTextStyles(theme);

    return (
      <div
        id={`${id}-help`}
        className={helpTextStyles}
      >
        {helpText}
      </div>
    );
  };

  public render(): ReactNode {
    const {
      theme,
      layout = 'vertical',
      className,
      testId
    } = this.props;

    const containerStyles = createFormFieldContainerStyles(theme, layout);
    const combinedClassName = cx(containerStyles, className);

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
      >
        {this.renderLabel()}
        {this.renderInput()}
        {this.renderErrorMessage()}
        {this.renderHelpText()}
      </div>
    );
  }
}

export default FormField;

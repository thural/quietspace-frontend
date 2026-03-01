/** @jsx jsx */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../utils/types';
import type { IFormProps, IFormState, IFormField, IFormValidation, IFormSubmission } from './interfaces/IForm';
import {
  createFormStyles,
  createFormFieldStyles,
  createFormLabelStyles,
  createFormInputStyles,
  createFormErrorStyles,
  createFormHelperTextStyles,
  createFormSubmitButtonStyles,
  createFormResponsiveStyles
} from './styles/Form.styles';

/**
 * Form Component
 * 
 * Enterprise-grade form component with validation, layout,
 * and comprehensive field management.
 * Follows class-based architecture with proper error boundaries
 * and theme integration.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Form extends PureComponent<IFormProps, IFormState> {

  constructor(props: IFormProps) {
    super(props);
    this.state = {
      values: props.initialValues || {},
      validation: {
        isValid: false,
        errors: {},
        isTouched: false,
        isValidating: false,
      },
      submission: {
        isSubmitting: false,
        error: undefined,
        isSuccess: false,
        result: undefined,
      },
      isMounted: false,
      interactionState: {
        isFocused: false,
        isDirty: false,
        touchedFields: new Set(),
      },
    };
  }

  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    this.validateForm();
  }

  public override componentWillUnmount(): void {
    this.setState({ isMounted: false });
  }

  public override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Form caught an error:', error, errorInfo);
  }

  /**
   * Validate a single field
   */
  private validateField = (field: IFormField, value: any): string | null => {
    if (!field.validation) return null;

    const { min, max, minLength, maxLength, pattern, custom } = field.validation;

    // Required validation
    if (field.required && (!value || value === '')) {
      return `${field.label || field.name} is required`;
    }

    // Skip other validations if empty and not required
    if (!value && !field.required) return null;

    // Min validation
    if (min !== undefined && typeof value === 'number' && value < min) {
      return `${field.label || field.name} must be at least ${min}`;
    }

    // Max validation
    if (max !== undefined && typeof value === 'number' && value > max) {
      return `${field.label || field.name} must be at most ${max}`;
    }

    // Min length validation
    if (minLength !== undefined && typeof value === 'string' && value.length < minLength) {
      return `${field.label || field.name} must be at least ${minLength} characters`;
    }

    // Max length validation
    if (maxLength !== undefined && typeof value === 'string' && value.length > maxLength) {
      return `${field.label || field.name} must be at most ${maxLength} characters`;
    }

    // Pattern validation
    if (pattern && typeof value === 'string' && !pattern.test(value)) {
      return `${field.label || field.name} format is invalid`;
    }

    // Custom validation
    if (custom) {
      return custom(value);
    }

    return null;
  };

  /**
   * Validate entire form
   */
  private validateForm = (): void => {
    const { fields } = this.props;
    const { values } = this.state;
    const errors: Record<string, string> = {};
    let isValid = true;

    // Validate each field
    fields.forEach(field => {
      const error = this.validateField(field, values[field.name]);
      if (error) {
        errors[field.name] = error;
        isValid = false;
      }
    });

    this.setState(prevState => ({
      validation: {
        ...prevState.validation,
        isValid,
        errors,
        isTouched: true,
      },
    }));
  };

  /**
   * Handle field value change
   */
  private handleFieldChange = (fieldName: string, value: any): void => {
    const { onChange, fields } = this.props;
    const { values, interactionState } = this.state;

    const newValues = { ...values, [fieldName]: value };
    const newTouchedFields = new Set(interactionState.touchedFields).add(fieldName);

    this.setState(prevState => ({
      values: newValues,
      interactionState: {
        ...prevState.interactionState,
        isDirty: true,
        touchedFields: newTouchedFields,
      },
    }));

    // Validate field on change
    const field = fields.find(f => f.name === fieldName);
    if (field) {
      const error = this.validateField(field, value);
      this.setState(prevState => ({
        validation: {
          ...prevState.validation,
          errors: {
            ...prevState.validation.errors,
            [fieldName]: error,
          },
        },
      }));
    }

    // Call onChange handler
    if (onChange) {
      onChange(newValues, fieldName, value);
    }
  };

  /**
   * Handle form submission
   */
  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { onSubmit } = this.props;
    const { values, validation } = this.state;

    // Validate form before submission
    this.validateForm();

    if (!validation.isValid) {
      return;
    }

    // Set submission state
    this.setState(prevState => ({
      submission: {
        ...prevState.submission,
        isSubmitting: true,
        error: undefined,
        isSuccess: false,
      },
    }));

    try {
      // Call onSubmit handler
      if (onSubmit) {
        await onSubmit(values);
      }

      // Success state
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          isSuccess: true,
        },
      }));

      // Reset form if configured
      if (this.props.resetOnSubmit) {
        this.resetForm();
      }
    } catch (error) {
      // Error state
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          error: error instanceof Error ? error.message : 'Submission failed',
        },
      }));
    }
  };

  /**
   * Reset form to initial state
   */
  private resetForm = (): void => {
    const { initialValues } = this.props;

    this.setState({
      values: initialValues || {},
      validation: {
        isValid: false,
        errors: {},
        isTouched: false,
        isValidating: false,
      },
      submission: {
        isSubmitting: false,
        error: undefined,
        isSuccess: false,
        result: undefined,
      },
      interactionState: {
        isFocused: false,
        isDirty: false,
        touchedFields: new Set(),
      },
    });
  };

  /**
   * Render form field
   */
  private renderField = (field: IFormField): ReactNode => {
    const { values, validation } = this.state;
    const { theme, renderProps } = this.props;
    const value = values[field.name];
    const error = validation.errors[field.name];

    // Use custom field renderer if provided
    if (renderProps?.field) {
      return renderProps.field(field, value, (newValue: any) => this.handleFieldChange(field.name, newValue), error);
    }

    // Default field rendering based on type
    const fieldStyles = createFormFieldStyles(theme, this.props.size, !!error);
    const labelStyles = createFormLabelStyles(theme, this.props.size, field.required);
    const inputStyles = createFormInputStyles(theme, this.props.size, !!error, field.disabled);
    const errorStyles = createFormErrorStyles(theme, this.props.size);
    const helperStyles = createFormHelperTextStyles(theme, this.props.size);

    return (
      <div key={field.name} className={fieldStyles}>
        {field.label && (
          <label className={labelStyles}>
            {field.label}
          </label>
        )}

        {/* Render input based on type */}
        {field.type === 'textarea' ? (
          <textarea
            name={field.name}
            value={value || ''}
            placeholder={field.placeholder}
            disabled={field.disabled}
            readOnly={field.readOnly}
            className={inputStyles}
            onChange={(e) => this.handleFieldChange(field.name, e.target.value)}
          />
        ) : field.type === 'select' ? (
          <select
            name={field.name}
            value={value || ''}
            disabled={field.disabled}
            className={inputStyles}
            onChange={(e) => this.handleFieldChange(field.name, e.target.value)}
          >
            <option value="">{field.placeholder || 'Select...'}</option>
            {field.options?.map(option => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
        ) : field.type === 'checkbox' ? (
          <input
            type="checkbox"
            name={field.name}
            checked={!!value}
            disabled={field.disabled}
            className={inputStyles}
            onChange={(e) => this.handleFieldChange(field.name, e.target.checked)}
          />
        ) : field.type === 'radio' ? (
          <div>
            {field.options?.map(option => (
              <label key={option.value}>
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  checked={value === option.value}
                  disabled={option.disabled}
                  onChange={(e) => this.handleFieldChange(field.name, e.target.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        ) : field.type === 'file' ? (
          <input
            type="file"
            name={field.name}
            disabled={field.disabled}
            className={inputStyles}
            onChange={(e) => this.handleFieldChange(field.name, e.target.files)}
          />
        ) : (
          <input
            type={field.type || 'text'}
            name={field.name}
            value={value || ''}
            placeholder={field.placeholder}
            disabled={field.disabled}
            readOnly={field.readOnly}
            className={inputStyles}
            onChange={(e) => this.handleFieldChange(field.name, e.target.value)}
          />
        )}

        {error && (
          <div className={errorStyles}>
            {error}
          </div>
        )}

        {field.helperText && !error && (
          <div className={helperStyles}>
            {field.helperText}
          </div>
        )}
      </div>
    );
  };

  /**
   * Get CSS classes for the form
   */
  private getFormClasses = (): string => {
    const { theme, variant, size, className, disabled } = this.props;
    const { submission } = this.state;

    const baseClasses = createFormStyles(theme, variant, size);
    const responsiveClasses = createFormResponsiveStyles(theme);
    const stateClasses = css`
      ${disabled ? 'disabled' : ''};
      ${submission.isSubmitting ? 'submitting' : ''};
      ${submission.isSuccess ? 'success' : ''};
      ${submission.error ? 'error' : ''};
    `;

    return css`
      ${baseClasses};
      ${responsiveClasses};
      ${stateClasses};
      ${className || ''};
    `;
  };

  /**
   * Render submit button
   */
  private renderSubmitButton = (): ReactNode => {
    const { theme, showSubmitButton, submitButtonText, submitButtonVariant, renderProps } = this.props;
    const { submission } = this.state;

    if (!showSubmitButton) return null;

    // Use custom submit button renderer if provided
    if (renderProps?.submitButton) {
      return renderProps.submitButton(this.props);
    }

    const buttonStyles = createFormSubmitButtonStyles(
      theme,
      submitButtonVariant || 'primary',
      this.props.size,
      submission.isSubmitting
    );

    return (
      <button
        type="submit"
        disabled={submission.isSubmitting}
        className={buttonStyles}
      >
        {submission.isSubmitting ? 'Submitting...' : (submitButtonText || 'Submit')}
      </button>
    );
  };

  public override render(): ReactNode {
    const { fields, renderProps, testId, id, style } = this.props;

    // Render custom header if provided
    if (renderProps?.header) {
      return renderProps.header(this.props);
    }

    return (
      <form
        id={id}
        style={style}
        test-id={testId}
        className={this.getFormClasses()}
        onSubmit={this.handleSubmit}
      >
        {fields.map(field => this.renderField(field))}

        {this.renderSubmitButton()}
      </form>
    );
  }
}

export default Form;

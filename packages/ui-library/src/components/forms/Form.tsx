/**
 * Form Component - Pure UI Component
 * 
 * A pure form component that renders form fields and layout without
 * internal state management. All business logic is handled by FormContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Form validation rule interface
 */
export interface IFormValidationRule {
  /** Rule name */
  name: string;
  /** Validation function */
  validate: (value: any) => boolean | string;
  /** Error message */
  message: string;
  /** Required field */
  required?: boolean;
}

/**
 * Form field configuration interface
 */
export interface IFormField {
  /** Field name */
  name: string;
  /** Field label */
  label?: string;
  /** Field type */
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'checkbox' | 'radio' | 'textarea' | 'date';
  /** Field value */
  value?: any;
  /** Default value */
  defaultValue?: any;
  /** Placeholder */
  placeholder?: string;
  /** Validation rules */
  rules?: IFormValidationRule[];
  /** Field is disabled */
  disabled?: boolean;
  /** Field is readonly */
  readonly?: boolean;
  /** Field is required */
  required?: boolean;
  /** Field options for select/radio */
  options?: Array<{ label: string; value: any }>;
  /** Field help text */
  helpText?: string;
  /** Field error message */
  error?: string;
  /** Field touched state */
  touched?: boolean;
  /** Field dirty state */
  dirty?: boolean;
  /** Custom render function */
  render?: (field: IFormField, onChange: (value: any) => void, onBlur: () => void) => React.ReactNode;
  /** Additional field properties */
  [key: string]: any;
}

/**
 * Form configuration interface
 */
export interface IFormConfig {
  /** Form fields */
  fields: IFormField[];
  /** Initial values */
  initialValues?: Record<string, any>;
  /** Form layout */
  layout?: 'vertical' | 'horizontal' | 'inline';
  /** Form size */
  size?: 'small' | 'medium' | 'large';
  /** Submit button text */
  submitText?: string;
  /** Reset button text */
  resetText?: string;
  /** Show reset button */
  showReset?: boolean;
  /** Show submit button */
  showSubmit?: boolean;
  /** Form validation mode */
  validationMode?: 'onChange' | 'onBlur' | 'onSubmit';
  /** Form CSS class */
  className?: string;
  /** Submit handler */
  onSubmit?: (values: Record<string, any>) => void | Promise<void>;
  /** Reset handler */
  onReset?: (values: Record<string, any>) => void;
}

/**
 * Form props interface for pure component
 */
export interface IFormProps extends Omit<IFormConfig, 'onSubmit' | 'onReset'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Current form values - managed by container */
  values: Record<string, any>;
  /** Current form errors - managed by container */
  errors: Record<string, string>;
  /** Current form touched state - managed by container */
  touched: Record<string, boolean>;
  /** Current form dirty state - managed by container */
  dirty: Record<string, boolean>;
  /** Form is submitting - managed by container */
  isSubmitting: boolean;
  /** Form is valid - managed by container */
  isValid: boolean;
  /** Field change handler - managed by container */
  onFieldChange: (fieldName: string, value: any) => void;
  /** Field blur handler - managed by container */
  onFieldBlur: (fieldName: string) => void;
  /** Submit handler - managed by container */
  onSubmit: (values: Record<string, any>) => void;
  /** Reset handler - managed by container */
  onReset: (values: Record<string, any>) => void;
}

/**
 * Pure Form Component
 * 
 * Renders form fields and layout without internal state management.
 * All business logic is handled by FormContainer.
 */
export class Form extends PureComponent<IFormProps> {
  static defaultProps: Partial<IFormProps> = {
    layout: 'vertical',
    size: 'medium',
    submitText: 'Submit',
    resetText: 'Reset',
    showReset: false,
    showSubmit: true,
    validationMode: 'onChange',
  };

  /**
   * Render field based on type
   */
  private renderField = (field: IFormField): ReactNode => {
    const { values, errors, touched, dirty, onFieldChange, onFieldBlur } = this.props;
    const fieldValue = values[field.name] || field.defaultValue || '';
    const fieldError = errors[field.name] || field.error || '';
    const fieldTouched = touched[field.name] || field.touched || false;
    const fieldDirty = dirty[field.name] || field.dirty || false;

    // Use custom render if provided
    if (field.render) {
      return field.render(field, (value) => onFieldChange(field.name, value), () => onFieldBlur(field.name));
    }

    // Render based on field type
    switch (field.type) {
      case 'select':
        return (
          <select
            value={fieldValue}
            onChange={(e) => onFieldChange(field.name, e.target.value)}
            onBlur={() => onFieldBlur(field.name)}
            disabled={field.disabled}
            required={field.required}
          >
            <option value="">{field.placeholder || `Select ${field.label}`}</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'textarea':
        return (
          <textarea
            value={fieldValue}
            onChange={(e) => onFieldChange(field.name, e.target.value)}
            onBlur={() => onFieldBlur(field.name)}
            placeholder={field.placeholder}
            disabled={field.disabled}
            readOnly={field.readonly}
            required={field.required}
            rows={4}
          />
        );

      case 'checkbox':
        return (
          <input
            type="checkbox"
            checked={fieldValue}
            onChange={(e) => onFieldChange(field.name, e.target.checked)}
            onBlur={() => onFieldBlur(field.name)}
            disabled={field.disabled}
            required={field.required}
          />
        );

      case 'radio':
        return (
          <div>
            {field.options?.map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  checked={fieldValue === option.value}
                  onChange={(e) => onFieldChange(field.name, e.target.value)}
                  onBlur={() => onFieldBlur(field.name)}
                  disabled={field.disabled}
                  required={field.required}
                />
                {option.label}
              </label>
            ))}
          </div>
        );

      default:
        return (
          <input
            type={field.type}
            value={fieldValue}
            onChange={(e) => onFieldChange(field.name, e.target.value)}
            onBlur={() => onFieldBlur(field.name)}
            placeholder={field.placeholder}
            disabled={field.disabled}
            readOnly={field.readonly}
            required={field.required}
            maxLength={field.maxLength}
            minLength={field.minLength}
          />
        );
    }
  };

  /**
   * Handle form submission
   */
  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const { values, onSubmit } = this.props;
    onSubmit(values);
  };

  /**
   * Handle form reset
   */
  private handleReset = (): void => {
    const { onReset, initialValues } = this.props;
    onReset(initialValues || {});
  };

  /**
   * Render form content
   */
  override render(): ReactNode {
    const {
      fields,
      layout = 'vertical',
      size = 'medium',
      submitText = 'Submit',
      resetText = 'Reset',
      showReset = false,
      showSubmit = true,
      className,
      theme,
      isSubmitting,
      isValid
    } = this.props;

    if (!theme) {
      throw new Error('Form component requires a theme prop');
    }

    return (
      <form
        className={`form form--${layout} form--${size} ${className || ''}`}
        onSubmit={this.handleSubmit}
        noValidate
      >
        {fields.map((field) => (
          <div key={field.name} className="form-field">
            {field.label && (
              <label className="form-label">
                {field.label}
                {field.required && ' *'}
              </label>
            )}

            <div className="form-input">
              {this.renderField(field)}
            </div>

            {field.helpText && (
              <div className="form-help-text">
                {field.helpText}
              </div>
            )}

            {this.props.errors[field.name] && (
              <div className="form-error">
                {this.props.errors[field.name]}
              </div>
            )}
          </div>
        ))}

        {(showSubmit || showReset) && (
          <div className="form-actions">
            {showReset && (
              <button
                type="button"
                onClick={this.handleReset}
                disabled={isSubmitting}
                className="form-button form-button--reset"
              >
                {resetText}
              </button>
            )}

            {showSubmit && (
              <button
                type="submit"
                disabled={isSubmitting || !isValid}
                className="form-button form-button--submit"
              >
                {isSubmitting ? 'Submitting...' : submitText}
              </button>
            )}
          </div>
        )}
      </form>
    );
  }
}

export default Form;

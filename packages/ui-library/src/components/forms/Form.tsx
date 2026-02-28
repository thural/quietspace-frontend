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
import { PureComponent, ReactNode, ChangeEvent, FocusEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';

// Import atomic components and molecules for composition
import FormField from '../../atoms/form/FormField';
import FormLabel from '../../atoms/form/FormLabel';
import FormError from '../../atoms/form/FormError';
import FormHelp from '../../atoms/form/FormHelp';
import FormGroup from '../../atoms/form/FormGroup';
import FormActions from '../../atoms/form/FormActions';
import InputWithValidation from '../../molecules/form/InputWithValidation';
import SelectWithSearch from '../../molecules/form/SelectWithSearch';
import CheckboxGroup from '../../molecules/form/CheckboxGroup';
import RadioGroup from '../../molecules/form/RadioGroup';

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
   * Render field using atomic design composition
   */
  private renderField = (field: IFormField): ReactNode => {
    const { values, errors, touched, onFieldChange, onFieldBlur, theme } = this.props;
    const fieldValue = values[field.name] || field.defaultValue || '';
    const fieldError = errors[field.name] || field.error || '';
    const fieldTouched = touched[field.name] || field.touched || false;

    // Convert validation rules to the format expected by molecules
    const validationRules = field.rules?.map(rule => ({
      type: rule.name as any,
      message: rule.message,
      validator: (value: string) => {
        const result = rule.validate(value);
        return typeof result === 'boolean' ? result : false;
      }
    })) || [];

    // Render based on field type using atomic components and molecules
    switch (field.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'number':
        return (
          <InputWithValidation
            id={field.name}
            label={field.label}
            value={fieldValue}
            type={field.type}
            placeholder={field.placeholder}
            validationRules={validationRules}
            helpText={field.helpText}
            disabled={field.disabled}
            required={field.required}
            onChange={(value) => onFieldChange(field.name, value)}
            onBlur={() => onFieldBlur(field.name)}
            theme={theme}
          />
        );

      case 'select':
        return (
          <SelectWithSearch
            id={field.name}
            label={field.label}
            value={fieldValue}
            options={field.options?.map(opt => ({
              value: opt.value,
              label: opt.label
            })) || []}
            placeholder={field.placeholder || `Select ${field.label}`}
            error={fieldTouched && fieldError ? fieldError : undefined}
            helpText={field.helpText}
            disabled={field.disabled}
            required={field.required}
            onChange={(value) => onFieldChange(field.name, value)}
            theme={theme}
          />
        );

      case 'textarea':
        return (
          <FormField
            id={field.name}
            label={field.label}
            value={fieldValue}
            placeholder={field.placeholder}
            error={fieldTouched && fieldError ? fieldError : undefined}
            helpText={field.helpText}
            disabled={field.disabled}
            readonly={field.readonly}
            required={field.required}
            onChange={(value) => onFieldChange(field.name, value)}
            onBlur={() => onFieldBlur(field.name)}
            theme={theme}
          >
            <textarea
              value={fieldValue}
              onChange={(e) => onFieldChange(field.name, e.target.value)}
              onBlur={() => onFieldBlur(field.name)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              readOnly={field.readonly}
              required={field.required}
              rows={4}
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.375rem',
                fontSize: '0.875rem',
                lineHeight: '1.25rem'
              }}
            />
          </FormField>
        );

      case 'checkbox':
        // For single checkbox, use FormField with checkbox input
        return (
          <FormField
            id={field.name}
            label={field.label}
            error={fieldTouched && fieldError ? fieldError : undefined}
            helpText={field.helpText}
            disabled={field.disabled}
            required={field.required}
            theme={theme}
          >
            <input
              type="checkbox"
              checked={fieldValue}
              onChange={(e) => onFieldChange(field.name, e.target.checked)}
              onBlur={() => onFieldBlur(field.name)}
              disabled={field.disabled}
              required={field.required}
              style={{
                marginRight: '0.5rem'
              }}
            />
            {field.label}
          </FormField>
        );

      case 'radio':
        return (
          <RadioGroup
            name={field.name}
            label={field.label}
            value={fieldValue}
            options={field.options?.map(opt => ({
              value: opt.value,
              label: opt.label
            })) || []}
            error={fieldTouched && fieldError ? fieldError : undefined}
            helpText={field.helpText}
            disabled={field.disabled}
            required={field.required}
            onChange={(value) => onFieldChange(field.name, value)}
            theme={theme}
          />
        );

      default:
        // Fallback to basic FormField for unsupported types
        return (
          <FormField
            id={field.name}
            label={field.label}
            value={fieldValue}
            placeholder={field.placeholder}
            error={fieldTouched && fieldError ? fieldError : undefined}
            helpText={field.helpText}
            disabled={field.disabled}
            readonly={field.readonly}
            required={field.required}
            onChange={(value) => onFieldChange(field.name, value)}
            onBlur={() => onFieldBlur(field.name)}
            theme={theme}
          >
            <input
              type={field.type || 'text'}
              value={fieldValue}
              onChange={(e) => onFieldChange(field.name, e.target.value)}
              onBlur={() => onFieldBlur(field.name)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              readOnly={field.readonly}
              required={field.required}
              style={{
                width: '100%',
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.375rem',
                fontSize: '0.875rem'
              }}
            />
          </FormField>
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

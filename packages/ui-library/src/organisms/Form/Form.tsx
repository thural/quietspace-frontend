/** @jsxImportSource @emotion/react */
import { BaseClassComponent, IBaseComponentProps, IBaseComponentState } from '../../components/base/BaseClassComponent';
import { ReactNode, createRef } from 'react';
import { IFormProps, IFormState, IFormField, IFormAction } from './interfaces/IForm';
import {
  formContainerStyles,
  formFieldContainerStyles,
  formFieldLabelStyles,
  formFieldInputStyles,
  formFieldTextareaStyles,
  formFieldSelectStyles,
  formFieldCheckboxStyles,
  formFieldRadioStyles,
  formFieldErrorStyles,
  formFieldHelpTextStyles,
  formActionsContainerStyles,
  formActionStyles
} from './styles/Form.styles';

/**
 * Extended props interface for Form component
 */
interface IFormExtendedProps extends IFormProps {
  /** Additional className for styling */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Extended state interface for Form component
 */
interface IFormExtendedState extends IFormState, IBaseComponentState {
  /** Additional state properties if needed */
}

/**
 * Enterprise Form Component
 * 
 * A comprehensive form component that provides dynamic field rendering,
 * validation, and submission handling. Built using enterprise
 * BaseClassComponent pattern with proper lifecycle management.
 */
export class Form extends BaseClassComponent<IFormExtendedProps, IFormExtendedState> {
  private formRef = createRef<HTMLFormElement>();

  static defaultProps: Partial<IFormExtendedProps> = {
    layout: 'vertical',
    size: 'md',
    showLabels: true,
    showErrors: true,
    showHelpText: true,
    disabled: false,
    readonly: false,
    loading: false
  };

  protected getInitialState(): Partial<IFormExtendedState> {
    const { initialValues = {} } = this.props;

    // Initialize values from initial values or field defaults
    const values: Record<string, any> = {};
    const touched: Record<string, boolean> = {};

    this.props.fields.forEach(field => {
      values[field.key] = initialValues[field.key] ?? field.defaultValue ?? '';
      touched[field.key] = false;
    });

    return {
      values,
      errors: {},
      touched,
      isValid: true,
      isLoading: false,
      isSubmitted: false
    };
  }

  private validateField = (field: IFormField, value: any): string | null => {
    if (field.required && (!value || value.toString().trim() === '')) {
      return `${field.label || field.name} is required`;
    }

    if (!value) return null;

    // Built-in validations
    if (field.validation) {
      const { minLength, maxLength, min, max, pattern, validator } = field.validation;

      if (minLength && value.toString().length < minLength) {
        return `${field.label || field.name} must be at least ${minLength} characters`;
      }

      if (maxLength && value.toString().length > maxLength) {
        return `${field.label || field.name} must not exceed ${maxLength} characters`;
      }

      if (field.type === 'number' || field.type === 'text') {
        const numValue = Number(value);
        if (min !== undefined && numValue < min) {
          return `${field.label || field.name} must be at least ${min}`;
        }
        if (max !== undefined && numValue > max) {
          return `${field.label || field.name} must not exceed ${max}`;
        }
      }

      if (pattern && !new RegExp(pattern).test(value.toString())) {
        return `${field.label || field.name} format is invalid`;
      }

      if (validator) {
        return validator(value);
      }
    }

    return null;
  };

  private validateForm = (): Record<string, string> => {
    const errors: Record<string, string> = {};

    this.props.fields.forEach(field => {
      const value = this.state.values[field.key];
      const error = this.validateField(field, value);
      if (error) {
        errors[field.key] = error;
      }
    });

    return errors;
  };

  private handleFieldChange = (fieldName: string, value: any): void => {
    const { values, touched } = this.state;
    const newValues = { ...values, [fieldName]: value };
    const newTouched = { ...touched, [fieldName]: true };

    // Validate the field
    const field = this.props.fields.find(f => f.key === fieldName);
    const error = field ? this.validateField(field, value) : null;

    const newErrors = { ...this.state.errors };
    if (error) {
      newErrors[fieldName] = error;
    } else {
      delete newErrors[fieldName];
    }

    const isValid = Object.keys(newErrors).length === 0;

    this.safeSetState({
      values: newValues,
      touched: newTouched,
      errors: newErrors,
      isValid
    });

    // Call callbacks
    if (this.props.onFieldChange) {
      this.props.onFieldChange(fieldName, value, newValues);
    }
    if (this.props.onChange) {
      this.props.onChange(newValues);
    }
    if (this.props.onValidation) {
      this.props.onValidation(newValues, newErrors);
    }
  };

  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    if (this.props.disabled || this.props.loading || this.state.isLoading) {
      return;
    }

    this.safeSetState({ isLoading: true, isSubmitted: true });

    // Validate all fields
    const errors = this.validateForm();
    const isValid = Object.keys(errors).length === 0;

    this.safeSetState({ errors, isValid });

    if (isValid && this.props.onSubmit) {
      try {
        await this.props.onSubmit(this.state.values);
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }

    this.safeSetState({ isLoading: false });
  };

  private handleReset = (): void => {
    const { initialValues = {} } = this.props;

    const values: Record<string, any> = {};
    const touched: Record<string, boolean> = {};

    this.props.fields.forEach(field => {
      values[field.key] = initialValues[field.key] ?? field.defaultValue ?? '';
      touched[field.key] = false;
    });

    this.safeSetState({
      values,
      touched,
      errors: {},
      isValid: true,
      isSubmitted: false
    });
  };

  private renderField = (field: IFormField): ReactNode => {
    const { values, errors, touched, isSubmitted } = this.state;
    const { layout = 'vertical', size = 'md', disabled = false, readonly = false, showLabels = true, showErrors = true, showHelpText = true } = this.props;

    const value = values[field.key];
    const error = errors[field.key];
    const hasError = (touched[field.key] || isSubmitted) && !!error;
    const isDisabled = disabled || field.disabled;
    const isReadonly = readonly || field.readonly;

    return (
      <div key={field.key} css={formFieldContainerStyles(this.props.theme, layout, size, hasError)}>
        {showLabels && field.label && (
          <label css={formFieldLabelStyles(this.props.theme, size, field.required)}>
            {field.label}
          </label>
        )}

        <div className="field-input">
          {field.type === 'textarea' && (
            <textarea
              css={formFieldTextareaStyles(this.props.theme, size, hasError, isDisabled)}
              name={field.name}
              value={value || ''}
              placeholder={field.placeholder}
              disabled={isDisabled}
              readOnly={isReadonly}
              required={field.required}
              onChange={(e) => this.handleFieldChange(field.key, e.target.value)}
              {...field.props}
            />
          )}

          {field.type === 'select' && (
            <select
              css={formFieldSelectStyles(this.props.theme, size, hasError, isDisabled)}
              name={field.name}
              value={value || ''}
              disabled={isDisabled}
              required={field.required}
              onChange={(e) => this.handleFieldChange(field.key, e.target.value)}
              {...field.props}
            >
              {field.placeholder && (
                <option value="">{field.placeholder}</option>
              )}
              {field.options?.map(option => (
                <option key={option.value} value={option.value} disabled={option.disabled}>
                  {option.label}
                </option>
              ))}
            </select>
          )}

          {field.type === 'checkbox' && (
            <input
              css={formFieldCheckboxStyles(this.props.theme, size, hasError)}
              type="checkbox"
              name={field.name}
              checked={Boolean(value)}
              disabled={isDisabled}
              required={field.required}
              onChange={(e) => this.handleFieldChange(field.key, e.target.checked)}
              {...field.props}
            />
          )}

          {field.type === 'radio' && (
            <div className="radio-group">
              {field.options?.map(option => (
                <label key={option.value} className="radio-option">
                  <input
                    css={formFieldRadioStyles(this.props.theme, size, hasError)}
                    type="radio"
                    name={field.name}
                    value={option.value}
                    checked={value === option.value}
                    disabled={isDisabled || option.disabled}
                    onChange={(e) => this.handleFieldChange(field.key, e.target.value)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          )}

          {field.type === 'file' && (
            <input
              css={formFieldInputStyles(this.props.theme, size, hasError, isDisabled)}
              type="file"
              name={field.name}
              disabled={isDisabled}
              required={field.required}
              onChange={(e) => this.handleFieldChange(field.key, e.target.files?.[0])}
              {...field.props}
            />
          )}

          {(field.type === 'text' || field.type === 'email' || field.type === 'password' || field.type === 'number') && (
            <input
              css={formFieldInputStyles(this.props.theme, size, hasError, isDisabled)}
              type={field.type}
              name={field.name}
              value={value || ''}
              placeholder={field.placeholder}
              disabled={isDisabled}
              readOnly={isReadonly}
              required={field.required}
              min={field.validation?.min}
              max={field.validation?.max}
              minLength={field.validation?.minLength}
              maxLength={field.validation?.maxLength}
              pattern={field.validation?.pattern}
              onChange={(e) => this.handleFieldChange(field.key, e.target.value)}
              {...field.props}
            />
          )}
        </div>

        {showErrors && hasError && (
          <div css={formFieldErrorStyles(this.props.theme, size)}>
            {error}
          </div>
        )}

        {showHelpText && field.helpText && (
          <div css={formFieldHelpTextStyles(this.props.theme, size)}>
            {field.helpText}
          </div>
        )}
      </div>
    );
  };

  private renderActions = (): ReactNode => {
    const { actions = [], layout = 'vertical', size = 'md', disabled = false, loading = false } = this.props;
    const { isLoading } = this.state;

    if (actions.length === 0) return null;

    return (
      <div css={formActionsContainerStyles(this.props.theme, layout)}>
        {actions.map(action => (
          <button
            key={action.key}
            css={formActionStyles(this.props.theme, action.variant, size, disabled || action.disabled, loading || action.loading)}
            type={action.type || 'button'}
            disabled={disabled || action.disabled || loading || action.loading}
            onClick={() => {
              if (action.type === 'reset') {
                this.handleReset();
              } else if (action.onClick) {
                action.onClick();
              }
            }}
          >
            {action.loading && <span className="loading-spinner" />}
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
    );
  };

  protected renderContent(): ReactNode {
    const {
      fields,
      layout = 'vertical',
      size = 'md',
      disabled = false,
      readonly = false,
      loading = false,
      formClassName,
      fieldClassName,
      className,
      testId = 'form',
      theme,
      ...rest
    } = this.props;

    const { isLoading } = this.state;

    return (
      <form
        ref={this.formRef}
        css={formContainerStyles(theme, layout, size)}
        className={`${formClassName || ''} ${className || ''}`}
        data-testid={testId}
        onSubmit={this.handleSubmit}
        noValidate
        {...rest}
      >
        {fields.map(field => this.renderField(field))}
        {this.renderActions()}
      </form>
    );
  }
}

export default Form;

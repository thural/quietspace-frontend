/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IFormProps, IFormState, IFormField, IFormRule, IFormValidationResult, IFormAction } from './interfaces/IForm';
import {
  createUnifiedFormStyles,
  createFormStyles,
  createResponsiveStyles,
  createFormAnimations,
  createFormActionStyles,
  createFormFieldInputStyles,
  createFormFieldLabelStyles,
  createFormFieldErrorStyles,
  createFormFieldHelpTextStyles,
  createFormActionsContainerStyles
} from './styles/Form.styles';

/**
 * Form Component
 * 
 * Enterprise-grade form component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Form extends React.PureComponent<IFormProps, IFormState> {
  static defaultProps: Partial<IFormProps> = {
    variant: 'default',
    size: 'md',
    layout: 'vertical',
    bordered: false,
    disabled: false,
    loading: false,
    loadingMessage: 'Submitting form...',
    showSubmit: true,
    showReset: false,
    submitText: 'Submit',
    resetText: 'Reset',
    gridColumns: 1,
    gridGap: '16px',
    ariaLive: 'polite',
    actions: [],
    showLabels: true,
    showErrors: true,
    showHelpText: true
  };

  constructor(props: IFormProps) {
    super(props);

    this.state = {
      isMounted: false,
      values: props.values || props.initialValues || {},
      errors: {},
      touched: new Set(),
      submitting: false,
      validationResults: [],
      isValid: false,
      isSubmitted: false,
      mounted: false,
      isLoading: false,
      error: null,
      errorInfo: null
    };
  }

  /**
   * Component did mount - set up form
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IFormProps): void {
    const { values, initialValues } = this.props;
    const { values: stateValues } = this.state;

    if (prevProps.values !== values) {
      this.setState({ values: values || {} });
    }

    if (prevProps.initialValues !== initialValues && !values) {
      this.setState({ values: initialValues || {} });
    }
  }

  /**
   * Component will unmount - clean up form
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Handle field value change
   */
  private handleFieldChange = (fieldName: string, value: unknown): void => {
    const { disabled, onChange } = this.props;
    const { values, touched } = this.state;

    if (disabled) return;

    const newValues = { ...values, [fieldName]: value };
    const newTouched = new Set(touched).add(fieldName);

    this.setState({
      values: newValues,
      touched: newTouched,
      errors: { ...this.state.errors, [fieldName]: undefined }
    });

    onChange?.(newValues);
  };

  /**
   * Handle field blur
   */
  private handleFieldBlur = (fieldName: string): void => {
    const { disabled } = this.props;
    const { touched } = this.state;

    if (disabled) return;

    const newTouched = new Set(touched).add(fieldName);
    this.setState({ touched: newTouched });

    // Validate field on blur
    this.validateField(fieldName);
  };

  /**
   * Validate field
   */
  private validateField = (fieldName: string): IFormValidationResult => {
    const { fields } = this.props;
    const { values } = this.state;

    const field = fields.find(f => f.name === fieldName);
    if (!field) return { field: fieldName, valid: true };

    const value = values[fieldName];
    const errors: string[] = [];

    // Validate rules
    if (field.rules) {
      for (const rule of field.rules) {
        const result = this.validateRule(value, rule);
        if (!result.valid) {
          errors.push(result.error || rule.message);
        }
      }
    }

    const isValid = errors.length === 0;
    const error = isValid ? undefined : errors[0];

    // Update state
    this.setState(prevState => ({
      errors: {
        ...prevState.errors,
        [fieldName]: error
      }
    }));

    return { field: fieldName, valid: isValid, error };
  };

  /**
   * Validate rule
   */
  private validateRule = (value: unknown, rule: IFormRule): { valid: boolean; error?: string } => {
    switch (rule.type) {
      case 'required':
        return {
          valid: value !== undefined && value !== null && value !== '',
          error: value === undefined || value === null || value === '' ? rule.message : undefined
        };

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return {
          valid: !value || emailRegex.test(value as string),
          error: value && !emailRegex.test(value as string) ? rule.message : undefined
        };

      case 'url':
        const urlRegex = /^https?:\/\/.+/;
        return {
          valid: !value || urlRegex.test(value as string),
          error: value && !urlRegex.test(value as string) ? rule.message : undefined
        };

      case 'min':
        return {
          valid: !value || Number(value) >= Number(rule.value),
          error: value && Number(value) < Number(rule.value) ? rule.message : undefined
        };

      case 'max':
        return {
          valid: !value || Number(value) <= Number(rule.value),
          error: value && Number(value) > Number(rule.value) ? rule.message : undefined
        };

      case 'minLength':
        return {
          valid: !value || String(value).length >= Number(rule.value),
          error: value && String(value).length < Number(rule.value) ? rule.message : undefined
        };

      case 'maxLength':
        return {
          valid: !value || String(value).length <= Number(rule.value),
          error: value && String(value).length > Number(rule.value) ? rule.message : undefined
        };

      case 'pattern':
        const regex = new RegExp(rule.value as string);
        return {
          valid: !value || regex.test(value as string),
          error: value && !regex.test(value as string) ? rule.message : undefined
        };

      case 'custom':
        if (rule.validator) {
          const result = rule.validator(value);
          if (typeof result === 'boolean') {
            return { valid: result, error: result ? undefined : rule.message };
          }
          return { valid: false, error: result };
        }
        return { valid: true };

      default:
        return { valid: true };
    }
  };

  /**
   * Validate all fields
   */
  private validateAllFields = (): IFormValidationResult[] => {
    const { fields, onValidate } = this.props;
    const results: IFormValidationResult[] = [];

    fields.forEach(field => {
      const result = this.validateField(field.name);
      results.push(result);
    });

    this.setState({ validationResults: results });
    onValidate?.(results);

    return results;
  };

  /**
   * Handle form submit
   */
  private handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();

    const { disabled, onSubmit } = this.props;
    const { submitting } = this.state;

    if (disabled || submitting) return;

    // Validate all fields
    const results = this.validateAllFields();
    const isValid = results.every(result => result.valid);

    if (isValid) {
      this.setState({ submitting: true });
      onSubmit?.(this.state.values);

      // Reset submitting state after a delay
      setTimeout(() => {
        this.setState({ submitting: false });
      }, 2000);
    }
  };

  /**
   * Handle form reset
   */
  private handleReset = (): void => {
    const { disabled, onReset, initialValues } = this.props;

    if (disabled) return;

    this.setState({
      values: initialValues || {},
      errors: {},
      touched: new Set(),
      submitting: false
    });

    onReset?.();
  };

  /**
   * Render label
   */
  private renderLabel = (field: IFormField): ReactNode => {
    const { labelRender } = this.props;

    if (!field.label) return null;

    if (labelRender) {
      return labelRender(field.label, field);
    }

    return (
      <label className="form-field-label">
        {field.label}
        {field.required && <span className="required-indicator">*</span>}
      </label>
    );
  };

  /**
   * Render input
   */
  private renderInput = (field: IFormField): ReactNode => {
    const { inputRender, disabled } = this.props;
    const { values, errors } = this.state;
    const value = values[field.name];
    const error = errors[field.name];
    const isDisabled = disabled || field.disabled;

    if (inputRender) {
      return inputRender(field, value, (newValue) => this.handleFieldChange(field.name, newValue));
    }

    if (field.render) {
      return field.render(field, value, (newValue) => this.handleFieldChange(field.name, newValue));
    }

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            className={`form-field-input form-field-textarea ${error ? 'error' : ''}`}
            placeholder={field.placeholder}
            value={value as string || ''}
            onChange={(e) => this.handleFieldChange(field.name, e.target.value)}
            onBlur={() => this.handleFieldBlur(field.name)}
            disabled={isDisabled}
            readOnly={field.readonly}
            required={field.required}
          />
        );

      case 'select':
        return (
          <select
            className={`form-field-input form-field-select ${error ? 'error' : ''}`}
            value={value as string || ''}
            onChange={(e) => this.handleFieldChange(field.name, e.target.value)}
            onBlur={() => this.handleFieldBlur(field.name)}
            disabled={isDisabled}
            required={field.required}
          >
            <option value="">{field.placeholder || 'Select...'}</option>
            {field.options?.map(option => (
              <option key={String(option.value)} value={String(option.value)} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <input
            type="checkbox"
            className={`form-field-input form-field-checkbox ${error ? 'error' : ''}`}
            checked={Boolean(value)}
            onChange={(e) => this.handleFieldChange(field.name, e.target.checked)}
            onBlur={() => this.handleFieldBlur(field.name)}
            disabled={isDisabled}
            required={field.required}
          />
        );

      case 'radio':
        return (
          <div className="form-field-radio-group">
            {field.options?.map(option => (
              <label key={String(option.value)} className="form-field-radio-label">
                <input
                  type="radio"
                  className={`form-field-input form-field-radio ${error ? 'error' : ''}`}
                  name={field.name}
                  value={String(option.value)}
                  checked={value === option.value}
                  onChange={(e) => this.handleFieldChange(field.name, option.value)}
                  onBlur={() => this.handleFieldBlur(field.name)}
                  disabled={isDisabled || option.disabled}
                />
                {option.label}
              </label>
            ))}
          </div>
        );

      case 'file':
        return (
          <input
            type="file"
            className={`form-field-input ${error ? 'error' : ''}`}
            onChange={(e) => this.handleFieldChange(field.name, e.target.files?.[0])}
            onBlur={() => this.handleFieldBlur(field.name)}
            disabled={isDisabled}
            required={field.required}
          />
        );

      default:
        return (
          <input
            type={field.type || 'text'}
            className={`form-field-input ${error ? 'error' : ''}`}
            placeholder={field.placeholder}
            value={value as string || ''}
            onChange={(e) => this.handleFieldChange(field.name, e.target.value)}
            onBlur={() => this.handleFieldBlur(field.name)}
            disabled={isDisabled}
            readOnly={field.readonly}
            required={field.required}
            min={field.type === 'number' ? (field.rules?.find(r => r.type === 'min')?.value as number) : undefined}
            max={field.type === 'number' ? (field.rules?.find(r => r.type === 'max')?.value as number) : undefined}
            minLength={field.rules?.find(r => r.type === 'minLength')?.value as number}
            maxLength={field.rules?.find(r => r.type === 'maxLength')?.value as number}
            pattern={field.rules?.find(r => r.type === 'pattern')?.value as string}
          />
        );
    }
  };

  /**
   * Render field
   */
  private renderField = (field: IFormField, index: number): ReactNode => {
    const { fieldRender, disabled } = this.props;
    const { errors } = this.state;
    const error = errors[field.name];
    const isDisabled = disabled || field.disabled;

    if (fieldRender) {
      return fieldRender(field, index);
    }

    return (
      <div key={field.name} className={`form-field ${field.className || ''}`}>
        {this.renderLabel(field)}

        <div className="form-field-input-wrapper">
          {field.prefix && <span className="form-field-prefix">{field.prefix}</span>}
          {field.icon && <span className="form-field-icon">{field.icon}</span>}
          {this.renderInput(field)}
          {field.suffix && <span className="form-field-suffix">{field.suffix}</span>}
        </div>

        {field.helpText && (
          <div className="form-field-help">
            {field.helpText}
          </div>
        )}

        {(error || field.error) && (
          <div className="form-field-error">
            {error || field.error}
          </div>
        )}

        {field.extra && (
          <div className="form-field-extra">
            {field.extra}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <div className="form-loading">
        <div className="form-spinner">⏳</div>
        {loadingMessage}
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <div className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <div className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Form Error
        </div>

        <p className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </p>

        <button
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          🔄 Reload
        </button>
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      fields,
      variant = 'default',
      size = 'md',
      layout = 'vertical',
      bordered = false,
      disabled = false,
      loading = false,
      showSubmit = true,
      showReset = false,
      submitText = 'Submit',
      resetText = 'Reset',
      gridColumns = 1,
      gridGap = '16px',
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, submitting } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const formStyles = createFormStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      gridColumns,
      gridGap,
      showSubmit,
      showReset
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createFormAnimations();

    return (
      <form
        className={css`${formStyles} ${responsiveStyles} ${animations}`}
        onSubmit={this.handleSubmit}
        aria-label={ariaLabel || 'Form'}
        aria-live={ariaLive}
      >
        <div className={`form-container ${className || ''}`}>
          {fields.map((field, index) => this.renderField(field, index))}
        </div>

        {(showSubmit || showReset) && (
          <div className="form-actions">
            {showSubmit && (
              <button
                type="submit"
                className="form-button"
                disabled={submitting || disabled}
              >
                {submitText}
              </button>
            )}

            {showReset && (
              <button
                type="button"
                className="form-button secondary"
                onClick={this.handleReset}
                disabled={submitting || disabled}
              >
                {resetText}
              </button>
            )}
          </div>
        )}
      </form>
    );
  }
}

export default Form;

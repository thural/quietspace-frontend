/**
 * Unified Form Component - Consolidated Implementation
 * 
 * Consolidates all form implementations into a single enterprise-grade
 * class-based component with comprehensive features and theme integration.
 * 
 * Features consolidated from:
 * - Form.tsx (components/forms/Form) - Pure component implementation
 * - Form.tsx (organisms/Form) - BaseClassComponent implementation with enhanced features
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Consolidated
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, FormEvent, createRef } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import Input from '../Input/Input.unified';
import CheckBox from '../CheckBox/CheckBox.unified';
import Button from '../Button/Button.unified';
import Select from '../Select/Select';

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
 * Form field validation configuration
 */
export interface IFormFieldValidation {
  /** Minimum length */
  minLength?: number;
  /** Maximum length */
  maxLength?: number;
  /** Minimum value (for numbers) */
  min?: number;
  /** Maximum value (for numbers) */
  max?: number;
  /** Regular expression pattern */
  pattern?: string;
  /** Custom validator function */
  validator?: (value: any) => string | null;
}

/**
 * Form field configuration interface
 */
export interface IFormField {
  /** Field key/name */
  key: string;
  /** Field name */
  name?: string;
  /** Field label */
  label?: string;
  /** Field type */
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'checkbox' | 'radio' | 'textarea' | 'date' | 'file';
  /** Field value */
  value?: any;
  /** Default value */
  defaultValue?: any;
  /** Placeholder */
  placeholder?: string;
  /** Validation rules */
  rules?: IFormValidationRule[];
  /** Validation configuration */
  validation?: IFormFieldValidation;
  /** Field is disabled */
  disabled?: boolean;
  /** Field is readonly */
  readonly?: boolean;
  /** Field is required */
  required?: boolean;
  /** Field options for select/radio */
  options?: Array<{ label: string; value: any; disabled?: boolean }>;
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
  props?: Record<string, any>;
}

/**
 * Form action interface
 */
export interface IFormAction {
  /** Action key */
  key: string;
  /** Action label */
  label: string;
  /** Action type */
  type?: 'submit' | 'reset' | 'button';
  /** Action is disabled */
  disabled?: boolean;
  /** Action is loading */
  loading?: boolean;
  /** Action icon */
  icon?: ReactNode;
  /** Click handler */
  onClick?: () => void;
}

/**
 * Form layout type
 */
export type FormLayout = 'vertical' | 'horizontal' | 'inline';

/**
 * Form variant type
 */
export type FormVariant = 'default' | 'outlined' | 'filled' | 'minimal';

/**
 * Enhanced Form component props interface
 * Consolidated from all implementations
 */
export interface IFormProps extends Omit<BaseComponentProps, 'ref' | 'id' | 'onClick'> {
  /** Form fields */
  fields: IFormField[];

  /** Initial values */
  initialValues?: Record<string, any>;

  /** Form layout */
  layout?: FormLayout;

  /** Form variant */
  variant?: FormVariant;

  /** Form size */
  size?: ComponentSize;

  /** Submit button text */
  submitText?: string;

  /** Reset button text */
  resetText?: string;

  /** Show reset button */
  showReset?: boolean;

  /** Show submit button */
  showSubmit?: boolean;

  /** Show labels */
  showLabels?: boolean;

  /** Show errors */
  showErrors?: boolean;

  /** Show help text */
  showHelpText?: boolean;

  /** Form validation mode */
  validationMode?: 'onChange' | 'onBlur' | 'onSubmit';

  /** Form actions */
  actions?: IFormAction[];

  /** Whether form is disabled */
  disabled?: boolean;

  /** Whether form is readonly */
  readonly?: boolean;

  /** Whether form is loading */
  loading?: boolean;

  /** Ref for component */
  ref?: RefObject<HTMLFormElement>;

  /** Theme object for token access (required) */
  theme: ThemeTokens;

  /** Submit handler */
  onSubmit?: (values: Record<string, any>) => void | Promise<void>;

  /** Reset handler */
  onReset?: (values: Record<string, any>) => void;

  /** Field change handler */
  onFieldChange?: (fieldName: string, value: any, allValues: Record<string, any>) => void;

  /** Form change handler */
  onChange?: (values: Record<string, any>) => void;

  /** Validation change handler */
  onValidation?: (values: Record<string, any>, errors: Record<string, string>) => void;

  /** Focus handlers */
  onFocus?: (event: React.FocusEvent<HTMLFormElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLFormElement>) => void;

  /** Accessibility attributes */
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Form component state interface
 */
export interface IFormState {
  /** Current form values */
  values: Record<string, any>;

  /** Current form errors */
  errors: Record<string, string>;

  /** Current form touched state */
  touched: Record<string, boolean>;

  /** Current form dirty state */
  dirty: Record<string, boolean>;

  /** Whether form is valid */
  isValid: boolean;

  /** Whether form is loading */
  isLoading: boolean;

  /** Whether form has been submitted */
  isSubmitted: boolean;

  /** Whether component has error */
  hasError: boolean;

  /** Error details if any */
  error?: Error | null;
}

/**
 * Unified Form Component - Forward Ref Wrapper
 */
const UnifiedForm = React.forwardRef<HTMLFormElement, IFormProps>(
  (
    {
      fields,
      initialValues,
      layout = 'vertical',
      variant = 'default',
      size = 'md',
      submitText = 'Submit',
      resetText = 'Reset',
      showReset = false,
      showSubmit = true,
      showLabels = true,
      showErrors = true,
      showHelpText = true,
      validationMode = 'onChange',
      actions = [],
      disabled = false,
      readonly = false,
      loading = false,
      className = '',
      testId = 'form',
      onSubmit,
      onReset,
      onFieldChange,
      onChange,
      onValidation,
      onFocus,
      onBlur,
      ariaLabel,
      ariaDescribedBy,
      theme,
      ...rest
    },
    ref
  ) => {
    return (
      <FormComponent
        ref={ref as any}
        fields={fields}
        initialValues={initialValues}
        layout={layout as FormLayout}
        variant={variant as FormVariant}
        size={size as ComponentSize}
        validationMode={validationMode as 'onChange' | 'onBlur' | 'onSubmit'}
        submitText={submitText}
        resetText={resetText}
        showReset={showReset}
        showSubmit={showSubmit}
        showLabels={showLabels}
        showErrors={showErrors}
        showHelpText={showHelpText}
        actions={actions}
        disabled={disabled}
        readonly={readonly}
        loading={loading}
        className={className}
        testId={testId}
        onSubmit={onSubmit}
        onReset={onReset}
        onFieldChange={onFieldChange}
        onChange={onChange}
        onValidation={onValidation}
        onFocus={onFocus}
        onBlur={onBlur}
        ariaLabel={ariaLabel}
        ariaDescribedBy={ariaDescribedBy}
        theme={theme}
        {...rest}
      />
    );
  }
);

/**
 * Unified Form Component Class
 * 
 * Enterprise-grade form component that consolidates all features
 * from multiple implementations with comprehensive state management.
 */
class FormComponent extends PureComponent<IFormProps, IFormState> {
  private formRef = createRef<HTMLFormElement>();

  static displayName = 'Form';

  static defaultProps: Partial<IFormProps> = {
    layout: 'vertical',
    variant: 'default',
    size: 'md',
    submitText: 'Submit',
    resetText: 'Reset',
    showReset: false,
    showSubmit: true,
    showLabels: true,
    showErrors: true,
    showHelpText: true,
    validationMode: 'onChange',
    actions: [],
    disabled: false,
    readonly: false,
    loading: false,
    className: '',
    testId: 'form'
  };

  constructor(props: IFormProps) {
    super(props);

    // Initialize form state
    const { initialValues = {} } = props;
    const values: Record<string, any> = {};
    const touched: Record<string, boolean> = {};
    const dirty: Record<string, boolean> = {};

    props.fields.forEach(field => {
      values[field.key] = initialValues[field.key] ?? field.defaultValue ?? '';
      touched[field.key] = false;
      dirty[field.key] = false;
    });

    this.state = {
      values,
      errors: {},
      touched,
      dirty,
      isValid: true,
      isLoading: props.loading || false,
      isSubmitted: false,
      hasError: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle with validation
   */
  componentDidMount(): void {
    this.validateProps();
    this.validateForm();
  }

  /**
   * Component did update lifecycle
   */
  componentDidUpdate(prevProps: IFormProps): void {
    // Update loading state if prop changed
    if (prevProps.loading !== this.props.loading) {
      this.setState({ isLoading: this.props.loading || false });
    }

    // Revalidate if validation mode changed
    if (prevProps.validationMode !== this.props.validationMode) {
      this.validateForm();
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps = (): void => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Form component requires a theme prop for enterprise consistency');
    }
  };

  /**
   * Gets the theme for styling with validation
   * @returns {ThemeTokens} Theme tokens object
   */
  private getTheme = (): ThemeTokens => {
    const { theme } = this.props;
    if (!theme) {
      throw new Error('Form component requires a theme prop');
    }
    return theme;
  };

  /**
   * Gets size value from ComponentSize
   * @param {ComponentSize} size - Size input
   * @returns {string} Size mapping
   */
  private getSizeValue = (size?: ComponentSize): string => {
    const sizeMap: Record<ComponentSize, string> = {
      xs: '16px',
      sm: '20px',
      md: '24px',
      lg: '28px',
      xl: '32px'
    };
    return sizeMap[size || 'md'] || sizeMap.md;
  };

  /**
   * Validates a single field
   * @param {IFormField} field - Field to validate
   * @param {any} value - Field value
   * @returns {string | null} Error message or null
   */
  private validateField = (field: IFormField, value: any): string | null => {
    // Required validation
    if (field.required && (!value || value.toString().trim() === '')) {
      return `${field.label || field.name || field.key} is required`;
    }

    if (!value) return null;

    // Built-in validations
    if (field.validation) {
      const { minLength, maxLength, min, max, pattern, validator } = field.validation;

      if (minLength && value.toString().length < minLength) {
        return `${field.label || field.name || field.key} must be at least ${minLength} characters`;
      }

      if (maxLength && value.toString().length > maxLength) {
        return `${field.label || field.name || field.key} must not exceed ${maxLength} characters`;
      }

      if (field.type === 'number' || field.type === 'text') {
        const numValue = Number(value);
        if (min !== undefined && numValue < min) {
          return `${field.label || field.name || field.key} must be at least ${min}`;
        }
        if (max !== undefined && numValue > max) {
          return `${field.label || field.name || field.key} must not exceed ${max}`;
        }
      }

      if (pattern && !new RegExp(pattern).test(value.toString())) {
        return `${field.label || field.name || field.key} format is invalid`;
      }

      if (validator) {
        return validator(value);
      }
    }

    // Custom validation rules
    if (field.rules) {
      for (const rule of field.rules) {
        if (rule.required && (!value || value.toString().trim() === '')) {
          return rule.message;
        }

        if (value && !rule.validate(value)) {
          return typeof rule.validate(value) === 'string' ? rule.validate(value) as string : rule.message;
        }
      }
    }

    return null;
  };

  /**
   * Validates the entire form
   * @returns {Record<string, string>} Form errors
   */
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

  /**
   * Gets container styles
   * @returns {string} CSS styles for container
   */
  private getContainerStyles = (): string => {
    const theme = this.getTheme();
    const { layout = 'vertical', variant = 'default', size = 'md', disabled } = this.props;

    const layoutMap: Record<FormLayout, string> = {
      vertical: css`
        display: flex;
        flex-direction: column;
        gap: ${theme.spacing.md};
      `,

      horizontal: css`
        display: flex;
        flex-direction: row;
        gap: ${theme.spacing.lg};
        align-items: flex-end;
        flex-wrap: wrap;
      `,

      inline: css`
        display: flex;
        flex-direction: row;
        gap: ${theme.spacing.sm};
        align-items: center;
        flex-wrap: wrap;
      `
    };

    const variantMap: Record<FormVariant, string> = {
      default: css`
        background-color: ${theme.colors.background.primary};
        border: 1px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        padding: ${theme.spacing.lg};
      `,

      outlined: css`
        background-color: transparent;
        border: 2px solid ${theme.colors.border.medium};
        border-radius: ${theme.radius.md};
        padding: ${theme.spacing.lg};
      `,

      filled: css`
        background-color: ${theme.colors.background.secondary};
        border: 1px solid transparent;
        border-radius: ${theme.radius.md};
        padding: ${theme.spacing.lg};
      `,

      minimal: css`
        background-color: transparent;
        border: none;
        padding: ${theme.spacing.md};
      `
    };

    return css`
      ${layoutMap[layout]}
      ${variantMap[variant]}
      opacity: ${disabled ? 0.6 : 1};
      pointer-events: ${disabled ? 'none' : 'auto'};
      
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      /* High contrast mode support */
      @media (prefers-contrast: high) {
        border: 2px solid currentColor;
      }
    `;
  };

  /**
   * Gets field container styles
   * @returns {string} CSS styles for field container
   */
  private getFieldContainerStyles = (): string => {
    const theme = this.getTheme();
    const { layout = 'vertical', size = 'md' } = this.props;

    return css`
      display: flex;
      flex-direction: ${layout === 'horizontal' ? 'row' : 'column'};
      gap: ${layout === 'horizontal' ? theme.spacing.md : theme.spacing.sm};
      align-items: ${layout === 'horizontal' ? 'flex-end' : 'flex-start'};
      
      ${layout === 'horizontal' && css`
        flex: 1;
        min-width: 200px;
      `}
    `;
  };

  /**
   * Gets label styles
   * @returns {string} CSS styles for labels
   */
  private getLabelStyles = (required?: boolean): string => {
    const theme = this.getTheme();
    const { size = 'md', disabled } = this.props;

    const fontSizeMap: Record<ComponentSize, string> = {
      xs: theme.typography.fontSize.xs,
      sm: theme.typography.fontSize.sm,
      md: theme.typography.fontSize.sm,
      lg: theme.typography.fontSize.base,
      xl: theme.typography.fontSize.base
    };

    return css`
      font-size: ${fontSizeMap[size || 'md']};
      font-weight: ${theme.typography.fontWeight.medium};
      color: ${disabled ? theme.colors.text.secondary : theme.colors.text.primary};
      margin-bottom: ${theme.spacing.xs};
      
      ${required && css`
        &::after {
          content: ' *';
          color: ${theme.colors.semantic.error};
        }
      `}
    `;
  };

  /**
   * Gets input styles
   * @param {boolean} hasError - Whether field has error
   * @returns {string} CSS styles for inputs
   */
  private getInputStyles = (hasError: boolean): string => {
    const theme = this.getTheme();
    const { size = 'md', disabled, readonly } = this.props;

    const sizeMap: Record<ComponentSize, string> = {
      xs: '16px',
      sm: '20px',
      md: '24px',
      lg: '28px',
      xl: '32px'
    };

    return css`
      width: 100%;
      padding: ${theme.spacing.sm} ${theme.spacing.md};
      border: 1px solid ${hasError ? theme.colors.semantic.error : theme.colors.border.medium};
      border-radius: ${theme.radius.sm};
      background-color: ${theme.colors.background.primary};
      color: ${theme.colors.text.primary};
      font-size: ${theme.typography.fontSize.base};
      min-height: ${sizeMap[size || 'md']};
      
      &:focus {
        outline: none;
        border-color: ${hasError ? theme.colors.semantic.error : theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${hasError ? theme.colors.semantic.error + '20' : theme.colors.brand[100]};
      }
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
        background-color: ${theme.colors.background.secondary};
      }
      
      &:readonly {
        background-color: ${theme.colors.background.secondary};
        cursor: default;
      }
      
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
    `;
  };

  /**
   * Gets error styles
   * @returns {string} CSS styles for error messages
   */
  private getErrorStyles = (): string => {
    const theme = this.getTheme();

    return css`
      color: ${theme.colors.semantic.error};
      font-size: ${theme.typography.fontSize.sm};
      margin-top: ${theme.spacing.xs};
      display: flex;
      align-items: center;
      gap: ${theme.spacing.xs};
      
      &::before {
        content: '⚠';
        font-size: ${theme.typography.fontSize.base};
      }
    `;
  };

  /**
   * Gets help text styles
   * @returns {string} CSS styles for help text
   */
  private getHelpTextStyles = (): string => {
    const theme = this.getTheme();

    return css`
      color: ${theme.colors.text.secondary};
      font-size: ${theme.typography.fontSize.sm};
      margin-top: ${theme.spacing.xs};
      font-style: italic;
    `;
  };

  /**
   * Gets actions container styles
   * @returns {string} CSS styles for actions container
   */
  private getActionsContainerStyles = (): string => {
    const theme = this.getTheme();
    const { layout = 'vertical' } = this.props;

    return css`
      display: flex;
      gap: ${theme.spacing.sm};
      margin-top: ${theme.spacing.lg};
      justify-content: ${layout === 'horizontal' ? 'flex-start' : 'flex-end'};
      flex-wrap: wrap;
    `;
  };

  /**
   * Gets button styles
   * @param {string} type - Button type
   * @returns {string} CSS styles for buttons
   */
  private getButtonStyles = (type: 'submit' | 'reset' | 'button'): string => {
    const theme = this.getTheme();
    const { size = 'md', disabled } = this.props;

    const typeMap: Record<string, string> = {
      submit: css`
        background-color: ${theme.colors.brand[500]};
        color: ${theme.colors.text.inverse};
        border-color: ${theme.colors.brand[500]};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.brand[600]};
        }
      `,

      reset: css`
        background-color: ${theme.colors.background.secondary};
        color: ${theme.colors.text.primary};
        border-color: ${theme.colors.border.medium};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.background.tertiary};
        }
      `,

      button: css`
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        border-color: ${theme.colors.border.medium};
        
        &:hover:not(:disabled) {
          background-color: ${theme.colors.background.secondary};
        }
      `
    };

    return css`
      padding: ${theme.spacing.sm} ${theme.spacing.lg};
      border: 1px solid;
      border-radius: ${theme.radius.sm};
      font-size: ${theme.typography.fontSize.base};
      font-weight: ${theme.typography.fontWeight.medium};
      cursor: ${disabled ? 'not-allowed' : 'pointer'};
      transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
      
      ${typeMap[type]}
      
      &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
      
      &:active:not(:disabled) {
        transform: translateY(1px);
      }
    `;
  };

  /**
   * Handles field change
   * @param {string} fieldName - Field name
   * @param {any} value - New value
   */
  private handleFieldChange = (fieldName: string, value: any): void => {
    const { onFieldChange, onChange, onValidation, validationMode = 'onChange' } = this.props;
    const { values, touched, dirty } = this.state;

    const newValues = { ...values, [fieldName]: value };
    const newTouched = { ...touched, [fieldName]: true };
    const newDirty = { ...dirty, [fieldName]: true };

    // Validate the field if validation mode is onChange
    let newErrors = { ...this.state.errors };
    let isValid = true;

    if (validationMode === 'onChange') {
      const field = this.props.fields.find(f => f.key === fieldName);
      const error = field ? this.validateField(field, value) : null;

      if (error) {
        newErrors[fieldName] = error;
      } else {
        delete newErrors[fieldName];
      }

      isValid = Object.keys(newErrors).length === 0;
    }

    this.setState({
      values: newValues,
      touched: newTouched,
      dirty: newDirty,
      errors: newErrors,
      isValid
    });

    // Call callbacks
    onFieldChange?.(fieldName, value, newValues);
    onChange?.(newValues);
    onValidation?.(newValues, newErrors);
  };

  /**
   * Handles field blur
   * @param {string} fieldName - Field name
   */
  private handleFieldBlur = (fieldName: string): void => {
    const { onValidation, validationMode = 'onBlur' } = this.props;
    const { values, touched } = this.state;

    const newTouched = { ...touched, [fieldName]: true };

    // Validate the field if validation mode is onBlur
    let newErrors = { ...this.state.errors };
    let isValid = true;

    if (validationMode === 'onBlur') {
      const field = this.props.fields.find(f => f.key === fieldName);
      const value = values[fieldName];
      const error = field ? this.validateField(field, value) : null;

      if (error) {
        newErrors[fieldName] = error;
      } else {
        delete newErrors[fieldName];
      }

      isValid = Object.keys(newErrors).length === 0;
    }

    this.setState({
      touched: newTouched,
      errors: newErrors,
      isValid
    });

    onValidation?.(values, newErrors);
  };

  /**
   * Handles form submission
   * @param {FormEvent} event - Form event
   */
  private handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();

    const { onSubmit, disabled, loading } = this.props;
    const { isLoading } = this.state;

    if (disabled || loading || isLoading) {
      return;
    }

    this.setState({ isLoading: true, isSubmitted: true });

    // Validate all fields
    const errors = this.validateForm();
    const isValid = Object.keys(errors).length === 0;

    this.setState({ errors, isValid });

    if (isValid && onSubmit) {
      try {
        await onSubmit(this.state.values);
      } catch (error) {
        console.error('Form submission error:', error);
        this.setState({ error: error as Error, hasError: true });
      }
    }

    this.setState({ isLoading: false });
  };

  /**
   * Handles form reset
   */
  private handleReset = (): void => {
    const { onReset, initialValues = {} } = this.props;

    const values: Record<string, any> = {};
    const touched: Record<string, boolean> = {};
    const dirty: Record<string, boolean> = {};

    this.props.fields.forEach(field => {
      values[field.key] = initialValues[field.key] ?? field.defaultValue ?? '';
      touched[field.key] = false;
      dirty[field.key] = false;
    });

    this.setState({
      values,
      touched,
      dirty,
      errors: {},
      isValid: true,
      isSubmitted: false
    });

    onReset?.(values);
  };

  /**
   * Renders a field based on its type
   * @param {IFormField} field - Field to render
   * @returns {ReactNode} Rendered field
   */
  private renderField = (field: IFormField): ReactNode => {
    const { values, errors, touched, isSubmitted } = this.state;
    const { showLabels = true, showErrors = true, showHelpText = true, disabled, readonly } = this.props;

    const value = values[field.key];
    const error = errors[field.key];
    const hasError = (touched[field.key] || isSubmitted) && !!error;
    const isDisabled = disabled || field.disabled;
    const isReadonly = readonly || field.readonly;

    // Use custom render if provided
    if (field.render) {
      return field.render(field, (val) => this.handleFieldChange(field.key, val), () => this.handleFieldBlur(field.key));
    }

    // Render based on field type
    switch (field.type) {
      case 'select':
        return (
          <Select
            value={value || ''}
            options={field.options || []}
            placeholder={field.placeholder || `Select ${field.label}`}
            onChange={(e) => this.handleFieldChange(field.key, e.target.value)}
            onBlur={() => this.handleFieldBlur(field.key)}
            disabled={isDisabled}
            required={field.required}
            error={hasError}
            theme={this.props.theme}
            {...field.props}
          />
        );

      case 'textarea':
        return (
          <Input
            multiline
            value={value || ''}
            onChange={(e) => this.handleFieldChange(field.key, e.target.value)}
            onBlur={() => this.handleFieldBlur(field.key)}
            placeholder={field.placeholder}
            disabled={isDisabled}
            readOnly={isReadonly}
            required={field.required}
            error={hasError}
            theme={this.props.theme}
            {...field.props}
          />
        );

      case 'checkbox':
        return (
          <CheckBox
            checked={Boolean(value)}
            onChange={(checked) => this.handleFieldChange(field.key, checked)}
            onBlur={() => this.handleFieldBlur(field.key)}
            disabled={isDisabled}
            required={field.required}
            error={hasError}
            theme={this.props.theme}
            {...field.props}
          />
        );

      case 'radio':
        return (
          <div>
            {field.options?.map((option) => (
              <label key={option.value} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: '16px' }}>
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  checked={value === option.value}
                  onChange={(e) => this.handleFieldChange(field.key, e.target.value)}
                  onBlur={() => this.handleFieldBlur(field.key)}
                  disabled={isDisabled || option.disabled}
                  required={field.required}
                  {...field.props}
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
            className={this.getInputStyles(hasError)}
            onChange={(e) => this.handleFieldChange(field.key, e.target.files?.[0])}
            onBlur={() => this.handleFieldBlur(field.key)}
            disabled={isDisabled}
            required={field.required}
            {...field.props}
          />
        );

      default:
        return (
          <Input
            type={field.type}
            value={value || ''}
            onChange={(e) => this.handleFieldChange(field.key, e.target.value)}
            onBlur={() => this.handleFieldBlur(field.key)}
            placeholder={field.placeholder}
            disabled={isDisabled}
            readOnly={isReadonly}
            required={field.required}
            error={hasError}
            theme={this.props.theme}
            {...field.props}
          />
        );
    }
  };

  /**
   * Renders form actions
   * @returns {ReactNode} Rendered actions
   */
  private renderActions = (): ReactNode => {
    const {
      actions = [],
      showSubmit = true,
      showReset = true,
      submitText = 'Submit',
      resetText = 'Reset',
      disabled,
      loading
    } = this.props;
    const { isLoading, isValid } = this.state;

    const allActions = [...actions];

    // Add default submit button
    if (showSubmit) {
      allActions.push({
        key: 'submit',
        label: isLoading ? 'Submitting...' : submitText,
        type: 'submit',
        disabled: !isValid || disabled || loading || isLoading
      });
    }

    // Add default reset button
    if (showReset) {
      allActions.push({
        key: 'reset',
        label: resetText,
        type: 'reset',
        disabled: disabled || loading || isLoading
      });
    }

    if (allActions.length === 0) return null;

    return (
      <div className={this.getActionsContainerStyles()}>
        {allActions.map((action) => (
          <button
            key={action.key}
            className={this.getButtonStyles(action.type || 'button')}
            type={action.type || 'button'}
            disabled={action.disabled || disabled || loading || isLoading}
            onClick={() => {
              if (action.type === 'reset') {
                this.handleReset();
              } else if (action.onClick) {
                action.onClick();
              }
            }}
          >
            {action.loading && <span style={{ marginRight: '8px' }}>⟳</span>}
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Main render method
   * @returns {ReactNode} Rendered form element
   */
  render(): React.ReactNode {
    const {
      fields,
      className = '',
      testId = 'form',
      showLabels = true,
      showErrors = true,
      showHelpText = true,
      onFocus,
      onBlur,
      ariaLabel,
      theme,
      ...rest
    } = this.props;

    // Get theme for styling
    const formTheme = this.getTheme();

    // Generate styles
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      containerStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <form
        ref={this.formRef}
        className={combinedClassName}
        data-testid={testId}
        onSubmit={this.handleSubmit}
        onFocus={onFocus}
        onBlur={onBlur}
        aria-label={ariaLabel}
        noValidate
        {...rest}
      >
        {fields.map((field: IFormField) => (
          <div key={field.key} className={this.getFieldContainerStyles()}>
            {showLabels && field.label && (
              <label className={this.getLabelStyles(field.required)}>
                {field.label}
              </label>
            )}

            <div>
              {this.renderField(field)}
            </div>

            {showErrors && this.state.errors[field.key] && (
              <div className={this.getErrorStyles()}>
                {this.state.errors[field.key]}
              </div>
            )}

            {showHelpText && field.helpText && (
              <div className={this.getHelpTextStyles()}>
                {field.helpText}
              </div>
            )}
          </div>
        ))}

        {this.renderActions()}
      </form>
    );
  }
}

// Set display names for debugging
UnifiedForm.displayName = 'Form';
FormComponent.displayName = 'Form';

export default UnifiedForm;
export { UnifiedForm as Form };

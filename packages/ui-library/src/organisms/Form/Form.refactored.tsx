import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { getSpacing, getColor, getTypography, getRadius, getTransition, getBorderWidth } from '../../utils/utils';
import FormFieldGroup from '../../molecules/form/FormFieldGroup';
import InputWithValidation from '../../molecules/form/InputWithValidation';
import SelectWithValidation from '../../molecules/form/SelectWithSearch';
import CheckboxGroup from '../../molecules/form/CheckboxGroup';
import RadioGroup from '../../molecules/form/RadioGroup';
import { DateRangePicker } from '../../molecules/form/DateRangePicker';
import { TimePicker } from '../../molecules/form/TimePicker';
import { DateTimePicker } from '../../molecules/form/DateTimePicker';
import { DatePicker } from '../../molecules/form/DatePicker';
import type { IValidationRule as IInputValidationRule } from '../../molecules/form/InputWithValidation/interfaces/IInputWithValidation';
import type { IFormFieldGroupProps } from '../../molecules/form/FormFieldGroup/interfaces/IFormFieldGroup';
import type { ISelectWithSearchProps } from '../../molecules/form/SelectWithSearch/interfaces/ISelectWithSearch';
import type { ICheckboxGroupProps } from '../../molecules/form/CheckboxGroup/interfaces/ICheckboxGroup';
import type { IRadioGroupProps } from '../../molecules/form/RadioGroup/interfaces/IRadioGroup';
import type { IDateRangePickerProps } from '../../molecules/form/DateRangePicker/interfaces/IDateRangePicker';
import type { ITimePickerProps } from '../../molecules/form/TimePicker/interfaces/ITimePicker';
import type { IDateTimePickerProps } from '../../molecules/form/DateTimePicker/interfaces/IDateTimePicker';
import type { IDatePickerProps } from '../../molecules/form/DatePicker/interfaces/IDatePicker';

/**
 * Form field configuration interface
 */
export interface IFormFieldConfig {
  /** Field name/key */
  name: string;
  /** Field label */
  label?: string;
  /** Field type */
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'multiselect' | 'checkbox' | 'radio' | 'textarea' | 'date' | 'daterange' | 'time' | 'datetime' | 'file';
  /** Field value */
  value?: any;
  /** Default value */
  defaultValue?: any;
  /** Placeholder */
  placeholder?: string;
  /** Validation rules */
  validation?: IValidationRule[];
  /** Field is disabled */
  disabled?: boolean;
  /** Field is readonly */
  readonly?: boolean;
  /** Field is required */
  required?: boolean;
  /** Options for select/radio/checkbox */
  options?: Array<{ label: string; value: any; disabled?: boolean }>;
  /** Field help text */
  help?: string;
  /** Field description */
  description?: string;
  /** Additional field properties */
  props?: Record<string, any>;
  /** Custom field renderer */
  renderer?: (field: IFormFieldConfig, value: any, onChange: (value: any) => void, onBlur: () => void) => ReactNode;
}

/**
 * Validation rule interface
 */
export interface IValidationRule {
  /** Rule type */
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'email' | 'custom';
  /** Rule value */
  value?: any;
  /** Custom validator function */
  validator?: (value: string) => Promise<boolean> | boolean;
  /** Error message */
  message: string;
}

/**
 * Interface for Form component props
 */
export interface IFormProps {
  /** Form fields configuration */
  fields: IFormFieldConfig[];
  /** Initial form values */
  initialValues?: Record<string, any>;
  /** Theme tokens object */
  theme?: ThemeTokens;
  /** Custom CSS class name */
  className?: string;
  /** Form layout */
  layout?: 'vertical' | 'horizontal' | 'inline' | 'grid';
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
  /** Submit button text */
  submitText?: string;
  /** Reset button text */
  resetText?: string;
  /** Whether to show reset button */
  showReset?: boolean;
  /** Whether to show submit button */
  showSubmit?: boolean;
  /** Whether to show field labels */
  showLabels?: boolean;
  /** Whether to show validation errors */
  showErrors?: boolean;
  /** Whether to show help text */
  showHelp?: boolean;
  /** Validation mode */
  validationMode?: 'onChange' | 'onBlur' | 'onSubmit';
  /** Custom action buttons */
  actions?: Array<{
    key: string;
    label: string;
    type: 'submit' | 'reset' | 'button';
    variant?: 'primary' | 'secondary' | 'danger';
    onClick?: () => void;
    disabled?: boolean;
  }>;
  /** Whether form is disabled */
  disabled?: boolean;
  /** Whether form is readonly */
  readonly?: boolean;
  /** Whether form is loading */
  loading?: boolean;
  /** Accessibility label */
  ariaLabel?: string;
  /** Test ID for testing */
  testId?: string;
  /** Custom form renderer */
  renderer?: (props: IFormProps) => ReactNode;
}

/**
 * Interface for Form component state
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
 * Form - Enterprise-grade form organism with molecular composition
 * 
 * This organism component orchestrates form molecules to create a comprehensive
 * form system with validation, state management, and accessibility support.
 */
class Form extends PureComponent<IFormProps, IFormState> {
  private formRef = React.createRef<HTMLFormElement>();

  constructor(props: IFormProps) {
    super(props);

    // Initialize form state
    const { initialValues = {} } = props;
    const values: Record<string, any> = {};
    const touched: Record<string, boolean> = {};
    const dirty: Record<string, boolean> = {};

    props.fields.forEach(field => {
      values[field.name] = initialValues[field.name] ?? field.defaultValue ?? '';
      touched[field.name] = false;
      dirty[field.name] = false;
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
   * Validate a single field
   */
  private validateField = async (fieldName: string, value: any): Promise<string | null> => {
    const { fields } = this.props;
    const field = fields.find(f => f.name === fieldName);

    if (!field || !field.validation) return null;

    for (const rule of field.validation) {
      const error = await this.applyValidationRule(value, rule);
      if (error) return error;
    }

    return null;
  };

  /**
   * Apply a validation rule
   */
  private applyValidationRule = async (value: any, rule: IValidationRule): Promise<string | null> => {
    const { type, validator, message } = rule;

    switch (type) {
      case 'required':
        return (!value || value.toString().trim() === '') ? message : null;

      case 'minLength':
        return value && value.toString().length < rule.value ? message : null;

      case 'maxLength':
        return value && value.toString().length > rule.value ? message : null;

      case 'pattern':
        return value && !new RegExp(rule.value).test(value.toString()) ? message : null;

      case 'email':
        return value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.toString()) ? message : null;

      case 'custom':
        return validator ? (await validator(value)) ? null : message : null;

      default:
        return null;
    }
  };

  /**
   * Validate entire form
   */
  private validateForm = async (): Promise<Record<string, string>> => {
    const { fields, validationMode = 'onChange' } = this.props;
    const errors: Record<string, string> = {};

    if (validationMode === 'onSubmit') {
      // Only validate on submit
      return errors;
    }

    for (const field of fields) {
      const value = this.state.values[field.name];
      const error = await this.validateField(field.name, value);
      if (error) {
        errors[field.name] = error;
      }
    }

    return errors;
  };

  /**
   * Handle field change
   */
  private handleFieldChange = async (fieldName: string, value: any): Promise<void> => {
    const { onFieldChange, onChange, validationMode = 'onChange' } = this.props;
    const { values, touched, dirty } = this.state;

    const newValues = { ...values, [fieldName]: value };
    const newTouched = { ...touched, [fieldName]: true };
    const newDirty = { ...dirty, [fieldName]: values[fieldName] !== value };

    // Validate field if validation mode is onChange
    let newErrors = { ...this.state.errors };
    if (validationMode === 'onChange') {
      const error = await this.validateField(fieldName, value);
      if (error) {
        newErrors[fieldName] = error;
      } else {
        delete newErrors[fieldName];
      }
    }

    this.setState({
      values: newValues,
      touched: newTouched,
      dirty: newDirty,
      errors: newErrors,
      isValid: Object.keys(newErrors).length === 0
    });

    onFieldChange?.(fieldName, value, newValues);
    onChange?.(newValues);
  };

  /**
   * Handle field blur
   */
  private handleFieldBlur = async (fieldName: string): Promise<void> => {
    const { validationMode = 'onBlur', onValidation } = this.props;
    const { values, touched } = this.state;

    const newTouched = { ...touched, [fieldName]: true };

    // Validate field if validation mode is onBlur
    let newErrors = { ...this.state.errors };
    if (validationMode === 'onBlur') {
      const value = values[fieldName];
      const error = await this.validateField(fieldName, value);
      if (error) {
        newErrors[fieldName] = error;
      } else {
        delete newErrors[fieldName];
      }
    }

    this.setState({
      touched: newTouched,
      errors: newErrors,
      isValid: Object.keys(newErrors).length === 0
    });

    onValidation?.(values, newErrors);
  };

  /**
   * Handle form submission
   */
  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { onSubmit, validationMode = 'onSubmit', disabled, loading } = this.props;
    const { values, isSubmitted } = this.state;

    if (disabled || loading || isSubmitted) return;

    this.setState({ isLoading: true, isSubmitted: true });

    try {
      // Validate all fields if validation mode is onSubmit
      const errors = validationMode === 'onSubmit' ? await this.validateForm() : this.state.errors;
      const isValid = Object.keys(errors).length === 0;

      this.setState({ errors, isValid });

      if (isValid && onSubmit) {
        await onSubmit(values);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      this.setState({ error: error as Error, hasError: true });
    } finally {
      this.setState({ isLoading: false });
    }
  };

  /**
   * Handle form reset
   */
  private handleReset = (): void => {
    const { onReset, initialValues = {} } = this.props;

    const values: Record<string, any> = {};
    const touched: Record<string, boolean> = {};
    const dirty: Record<string, boolean> = {};

    this.props.fields.forEach(field => {
      values[field.name] = initialValues[field.name] ?? field.defaultValue ?? '';
      touched[field.name] = false;
      dirty[field.name] = false;
    });

    this.setState({
      values,
      errors: {},
      touched,
      dirty,
      isValid: true,
      isSubmitted: false,
      hasError: false,
      error: null
    });

    onReset?.(values);
  };

  /**
   * Get CSS styles for form container
   */
  private getFormStyles = (): React.CSSProperties => {
    const { theme, layout = 'vertical', disabled } = this.props;

    const layoutStyles: Record<string, React.CSSProperties> = {
      vertical: {
        display: 'flex',
        flexDirection: 'column' as const,
        gap: theme ? getSpacing(theme, 'md') : '1rem'
      },
      horizontal: {
        display: 'flex',
        flexDirection: 'row' as const,
        gap: theme ? getSpacing(theme, 'lg') : '1.5rem',
        alignItems: 'flex-end',
        flexWrap: 'wrap'
      },
      inline: {
        display: 'flex',
        flexDirection: 'row' as const,
        gap: theme ? getSpacing(theme, 'sm') : '0.5rem',
        alignItems: 'center',
        flexWrap: 'wrap'
      },
      grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: theme ? getSpacing(theme, 'md') : '1rem'
      }
    };

    return {
      ...layoutStyles[layout],
      opacity: disabled ? 0.6 : 1,
      pointerEvents: disabled ? 'none' : 'auto',
      transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
    };
  };

  /**
   * Get CSS styles for actions container
   */
  private getActionsStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'flex',
      gap: theme ? getSpacing(theme, 'sm') : '0.5rem',
      marginTop: theme ? getSpacing(theme, 'lg') : '1rem',
      justifyContent: 'flex-end'
    };
  };

  /**
   * Render a field based on its type
   */
  private renderField = (field: IFormFieldConfig): ReactNode => {
    const { values, errors } = this.state;
    const { showLabels = true, showErrors = true, showHelp = true, theme } = this.props;
    const value = values[field.name];
    const error = errors[field.name];

    // Use custom renderer if provided
    if (field.renderer) {
      return field.renderer(field, value, (val) => this.handleFieldChange(field.name, val), () => this.handleFieldBlur(field.name));
    }

    // Render based on field type
    switch (field.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'number':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <InputWithValidation
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onBlur={() => this.handleFieldBlur(field.name)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              readonly={field.readonly}
              required={field.required}
              validationRules={(field.validation || []) as IInputValidationRule[]}
              error={error ? error : undefined}
              theme={theme ? theme : undefined}
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'select':
      case 'multiselect':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <SelectWithValidation
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onBlur={() => this.handleFieldBlur(field.name)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              required={field.required}
              options={field.options || []}
              multiple={field.type === 'multiselect'}
              validationRules={(field.validation || []) as IInputValidationRule[]}
              error={error ? error : undefined}
              theme={theme ? theme : undefined}
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'checkbox':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <CheckboxGroup
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onFocus={() => { }}
              onBlur={() => this.handleFieldBlur(field.name)}
              disabled={field.disabled}
              required={field.required}
              hasError={!!error}
              options={field.options || []}
              validationRules={(field.validation || []) as IInputValidationRule[]}
              theme={theme ? theme : undefined}
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'radio':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <RadioGroup
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onFocus={() => { }}
              onBlur={() => this.handleFieldBlur(field.name)}
              disabled={field.disabled}
              required={field.required}
              hasError={!!error}
              options={field.options || []}
              validationRules={(field.validation || []) as IInputValidationRule[]}
              theme={theme ? theme : undefined}
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'date':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <DatePicker
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onFocus={() => { }}
              onBlur={() => this.handleFieldBlur(field.name)}
              disabled={field.disabled}
              required={field.required}
              hasError={!!error}
              theme={theme ? theme : undefined}
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'daterange':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <DateRangePicker
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onFocus={() => { }}
              onBlur={() => this.handleFieldBlur(field.name)}
              startDatePlaceholder={field.placeholder}
              endDatePlaceholder={field.placeholder}
              disabled={field.disabled}
              required={field.required}
              hasError={!!error}
              theme={theme ? theme : undefined}
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'time':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <TimePicker
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onFocus={() => { }}
              onBlur={() => this.handleFieldBlur(field.name)}
              disabled={field.disabled}
              required={field.required}
              hasError={!!error}
              theme={theme ? theme : undefined}
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'datetime':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <DateTimePicker
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onFocus={() => { }}
              onBlur={() => this.handleFieldBlur(field.name)}
              disabled={field.disabled}
              required={field.required}
              hasError={!!error}
              theme={theme ? theme : undefined}
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'textarea':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <InputWithValidation
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onBlur={() => this.handleFieldBlur(field.name)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              readonly={field.readonly}
              required={field.required}
              validationRules={(field.validation || []) as IInputValidationRule[]}
              error={error ? error : undefined}
              theme={theme ? theme : undefined}
              multiline
              {...field.props}
            />
          </FormFieldGroup>
        );

      case 'file':
        return (
          <FormFieldGroup
            key={field.name}
            label={showLabels ? field.label : undefined}
            description={field.description}
            required={field.required}
            disabled={field.disabled}
            hasError={showErrors ? !!error : false}
            helpText={showHelp ? field.help : undefined}
            theme={theme}
          >
            <InputWithValidation
              value={value}
              onChange={(val) => this.handleFieldChange(field.name, val)}
              onBlur={() => this.handleFieldBlur(field.name)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              readonly={field.readonly}
              required={field.required}
              validationRules={(field.validation || []) as IInputValidationRule[]}
              error={error ? error : undefined}
              theme={theme ? theme : undefined}
              type="text"
              {...field.props}
            />
          </FormFieldGroup>
        );

      default:
        return null;
    }
  };

  /**
   * Render form actions
   */
  private renderActions = (): ReactNode => {
    const { actions = [], submitText = 'Submit', resetText = 'Reset', showSubmit = true, showReset = false, disabled, loading, theme } = this.props;
    const { isValid, isSubmitted } = this.state;

    const allActions = [...actions];

    // Add default submit button
    if (showSubmit) {
      allActions.push({
        key: 'submit',
        label: isSubmitted ? 'Submitting...' : submitText,
        type: 'submit',
        variant: 'primary',
        disabled: !isValid || disabled || loading || isSubmitted
      });
    }

    // Add default reset button
    if (showReset) {
      allActions.push({
        key: 'reset',
        label: resetText,
        type: 'reset',
        variant: 'secondary',
        disabled: disabled || loading || isSubmitted
      });
    }

    if (allActions.length === 0) return null;

    return (
      <div style={this.getActionsStyles()}>
        {allActions.map((action) => (
          <button
            key={action.key}
            type={action.type}
            disabled={action.disabled || disabled || loading || isSubmitted}
            onClick={() => {
              if (action.type === 'reset') {
                this.handleReset();
              } else if (action.onClick) {
                action.onClick();
              }
            }}
            style={{
              padding: theme ? `${getSpacing(theme, 'sm')} ${getSpacing(theme, 'md')}` : '0.5rem 1rem',
              borderRadius: theme ? getRadius(theme, 'md') : '0.375rem',
              border: theme ? `${getBorderWidth(theme, 'medium')} solid ${getColor(theme, 'neutral.200')}` : '1px solid #e0e0e0',
              backgroundColor: action.variant === 'primary' ? (theme ? getColor(theme, 'primary.500') : '#2196f3') : 'transparent',
              color: action.variant === 'primary' ? (theme ? getColor(theme, 'neutral.white') : '#ffffff') : (theme ? getColor(theme, 'text.primary') : '#1a1a1a'),
              fontSize: theme ? getTypography(theme, 'fontSize.md') : '1rem',
              fontWeight: theme ? getTypography(theme, 'fontWeight.medium') : '500',
              cursor: action.disabled ? 'not-allowed' : 'pointer',
              opacity: action.disabled ? 0.6 : 1,
              transition: theme ? getTransition(theme, 'fast') : 'all 0.15s ease-in-out'
            }}
          >
            {action.label}
          </button>
        ))}
      </div>
    );
  };

  /**
   * Render component
   */
  render(): ReactNode {
    const { fields, className, renderer, ariaLabel, testId } = this.props;

    // Use custom renderer if provided
    if (renderer) {
      return renderer(this.props);
    }

    return (
      <form
        ref={this.formRef}
        className={className}
        style={this.getFormStyles()}
        onSubmit={this.handleSubmit}
        noValidate
        aria-label={ariaLabel}
        data-testid={testId || 'form'}
      >
        {fields.map(field => this.renderField(field))}
        {this.renderActions()}
      </form>
    );
  }
}

export default Form;

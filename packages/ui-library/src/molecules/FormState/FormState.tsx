/**
 * FormState Molecule Component
 * 
 * Enterprise-grade form state management molecule that provides
 * unified form state handling, validation, and submission logic
 * for consistent form patterns across the UI library.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { PureComponent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Text from '../../atoms/Text/Text';
import Container from '../../atoms/Container/Container';
import Button from '../../atoms/Button/Button';
import FormField from '../form/FormField/FormField';
import type { 
  IFormStateProps, 
  IFormStateState,
  IFormData,
  IFormField,
  IFormFieldState,
  IFormValidationResult,
  IFormSubmissionResult,
  DEFAULT_FORM_STATE_PROPS,
  BUILTIN_VALIDATION_RULES,
  FORM_VALIDATION_STATES,
  FORM_SUBMISSION_STATES
} from './interfaces/IFormState';

/**
 * FormState Molecule Component
 */
export class FormState extends PureComponent<IFormStateProps, IFormStateState> {
  static displayName = 'FormState';
  
  static defaultProps: Partial<IFormStateProps> = DEFAULT_FORM_STATE_PROPS;

  private autoSaveTimer?: NodeJS.Timeout;

  constructor(props: IFormStateProps) {
    super(props);

    // Initialize form data
    const initialFormData = this.initializeFormData();
    
    this.state = {
      formData: initialFormData,
      submissionState: {
        isSubmitting: false,
        isSubmitted: false,
      },
      isValid: this.validateForm(initialFormData).isValid,
      isDirty: false,
    };
  }

  /**
   * Initialize form data from fields and initial data
   */
  private initializeFormData = (): IFormData => {
    const { fields, initialData } = this.props;
    
    const values: Record<string, any> = {};
    const errors: Record<string, string> = {};
    const touched: Record<string, boolean> = {};
    const dirty: Record<string, boolean> = {};
    const valid: Record<string, boolean> = {};

    fields.forEach(field => {
      values[field.name] = initialData?.[field.name] || field.defaultValue || '';
      errors[field.name] = '';
      touched[field.name] = false;
      dirty[field.name] = false;
      valid[field.name] = true;
    });

    return { values, errors, touched, dirty, valid };
  };

  /**
   * Handle field value change
   */
  private handleFieldChange = (fieldName: string, value: any): void => {
    const { validateOnChange, onChange, autoSave } = this.props;
    
    this.setState(prevState => {
      const newFormData = {
        ...prevState.formData,
        values: {
          ...prevState.formData.values,
          [fieldName]: value,
        },
        dirty: {
          ...prevState.formData.dirty,
          [fieldName]: true,
        },
        touched: {
          ...prevState.formData.touched,
          [fieldName]: true,
        },
      };

      // Validate field if validateOnChange is enabled
      if (validateOnChange) {
        const fieldErrors = this.validateField(fieldName, value, newFormData.values);
        newFormData.errors = {
          ...newFormData.errors,
          [fieldName]: fieldErrors,
        };
        newFormData.valid = {
          ...newFormData.valid,
          [fieldName]: !fieldErrors,
        };
      }

      const isValid = this.validateForm(newFormData).isValid;
      const isDirty = Object.values(newFormData.dirty).some(dirty => dirty);

      // Call onChange handler
      if (onChange) {
        onChange(newFormData);
      }

      // Handle auto-save
      if (autoSave?.enabled && isDirty) {
        this.scheduleAutoSave(newFormData);
      }

      return {
        formData: newFormData,
        isValid,
        isDirty,
      };
    });
  };

  /**
   * Handle field blur
   */
  private handleFieldBlur = (fieldName: string): void => {
    const { validateOnBlur } = this.props;
    
    if (validateOnBlur) {
      this.setState(prevState => {
        const fieldValue = prevState.formData.values[fieldName];
        const fieldErrors = this.validateField(fieldName, fieldValue, prevState.formData.values);
        
        const newFormData = {
          ...prevState.formData,
          errors: {
            ...prevState.formData.errors,
            [fieldName]: fieldErrors,
          },
          valid: {
            ...prevState.formData.valid,
            [fieldName]: !fieldErrors,
          },
        };

        const isValid = this.validateForm(newFormData).isValid;

        return {
          formData: newFormData,
          isValid,
        };
      });
    }
  };

  /**
   * Validate single field
   */
  private validateField = (fieldName: string, value: any, formData: Record<string, any>): string => {
    const { fields, customValidation } = this.props;
    
    const field = fields.find(f => f.name === fieldName);
    if (!field) return '';

    const errors: string[] = [];

    // Run field validation rules
    if (field.validation) {
      field.validation.forEach(rule => {
        const error = this.runValidationRule(rule, value, formData);
        if (error) errors.push(error);
      });
    }

    // Run custom validation rules
    if (customValidation?.[fieldName]) {
      customValidation[fieldName].forEach(rule => {
        const error = this.runValidationRule(rule, value, formData);
        if (error) errors.push(error);
      });
    }

    return errors[0] || '';
  };

  /**
   * Run validation rule
   */
  private runValidationRule = (rule: any, value: any, formData: Record<string, any>): string => {
    const { type, params, message, validator } = rule;

    // Custom validator
    if (validator && typeof validator === 'function') {
      const result = validator(value, formData);
      if (result === false) return message;
      if (typeof result === 'string') return result;
      return '';
    }

    // Built-in validators
    switch (type) {
      case 'required':
        return !value || value === '' ? message : '';
      
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return value && !emailRegex.test(value) ? message : '';
      
      case 'minLength':
        return value && value.length < params?.min ? message : '';
      
      case 'maxLength':
        return value && value.length > params?.max ? message : '';
      
      case 'pattern':
        return value && !params?.pattern.test(value) ? message : '';
      
      default:
        return '';
    }
  };

  /**
   * Validate entire form
   */
  private validateForm = (formData?: IFormData): IFormValidationResult => {
    const { fields, customValidation, onValidate } = this.props;
    const formDataToValidate = formData || this.state.formData;
    
    const errors: Record<string, string> = {};
    let isValid = true;

    // Validate all fields
    fields.forEach(field => {
      const fieldValue = formDataToValidate.values[field.name];
      const fieldErrors = this.validateField(field.name, fieldValue, formDataToValidate.values);
      
      if (fieldErrors) {
        errors[field.name] = fieldErrors;
        isValid = false;
      }
    });

    // Run custom validation if provided
    if (onValidate) {
      const customErrors = onValidate(formDataToValidate);
      Object.assign(errors, customErrors);
      if (Object.keys(customErrors).length > 0) {
        isValid = false;
      }
    }

    return {
      isValid,
      errors,
    };
  };

  /**
   * Handle form submission
   */
  private handleSubmit = async (event?: React.FormEvent): Promise<void> => {
    if (event) {
      event.preventDefault();
    }

    const { onSubmit } = this.props;
    const { formData, isValid } = this.state;

    // Validate form before submission
    const validationResult = this.validateForm();
    
    if (!validationResult.isValid) {
      // Update form with validation errors
      this.setState(prevState => ({
        formData: {
          ...prevState.formData,
          errors: validationResult.errors,
        },
        isValid: false,
      }));
      return;
    }

    // Set submission state
    this.setState({
      submissionState: {
        isSubmitting: true,
        isSubmitted: false,
      },
    });

    try {
      // Call submit handler
      if (onSubmit) {
        const result = await onSubmit(formData);
        
        // Handle successful submission
        this.setState({
          submissionState: {
            isSubmitting: false,
            isSubmitted: true,
            submissionResult: result,
            submissionTimestamp: Date.now(),
          },
        });
      }
    } catch (error) {
      // Handle submission error
      this.setState({
        submissionState: {
          isSubmitting: false,
          isSubmitted: false,
          submissionError: error instanceof Error ? error.message : 'Submission failed',
        },
      });
    }
  };

  /**
   * Handle form reset
   */
  private handleReset = (): void => {
    const { onReset } = this.props;
    
    const initialFormData = this.initializeFormData();
    
    this.setState({
      formData: initialFormData,
      submissionState: {
        isSubmitting: false,
        isSubmitted: false,
        submissionError: undefined,
        submissionResult: undefined,
      },
      isValid: this.validateForm(initialFormData).isValid,
      isDirty: false,
    });

    // Clear auto-save timer
    if (this.autoSaveTimer) {
      clearTimeout(this.autoSaveTimer);
      this.autoSaveTimer = undefined;
    }

    if (onReset) {
      onReset();
    }
  };

  /**
   * Schedule auto-save
   */
  private scheduleAutoSave = (formData: IFormData): void => {
    const { autoSave } = this.props;
    
    if (!autoSave?.enabled) return;

    // Clear existing timer
    if (this.autoSaveTimer) {
      clearTimeout(this.autoSaveTimer);
    }

    // Schedule new auto-save
    this.autoSaveTimer = setTimeout(async () => {
      try {
        await autoSave.onSave(formData);
      } catch (error) {
        console.error('Auto-save failed:', error);
      }
    }, autoSave.delay);
  };

  /**
   * Render form fields
   */
  private renderFormFields = (): React.ReactNode => {
    const { fields, disabled, readonly, showErrors } = this.props;
    const { formData } = this.state;

    return fields.map(field => (
      <FormField
        key={field.name}
        label={field.label}
        name={field.name}
        value={formData.values[field.name]}
        type={field.type}
        placeholder={field.placeholder}
        required={field.required}
        disabled={disabled || field.disabled}
        readonly={readonly || field.readonly}
        error={showErrors ? formData.errors[field.name] : ''}
        touched={formData.touched[field.name]}
        options={field.options}
        onChange={(value) => this.handleFieldChange(field.name, value)}
        onBlur={() => this.handleFieldBlur(field.name)}
        theme={this.props.theme}
      />
    ));
  };

  /**
   * Render form actions
   */
  private renderFormActions = (): React.ReactNode => {
    const { disabled, readonly } = this.props;
    const { isValid, isDirty, submissionState } = this.state;

    return (
      <Container variant="default" className="form-actions">
        <Button
          variant="primary"
          type="submit"
          disabled={disabled || readonly || !isValid || submissionState.isSubmitting}
          loading={submissionState.isSubmitting}
          text={submissionState.isSubmitting ? 'Submitting...' : 'Submit'}
          onClick={() => this.handleSubmit()}
          theme={this.props.theme}
        />
        
        {(isDirty || submissionState.isSubmitted) && !disabled && !readonly && (
          <Button
            variant="ghost"
            text="Reset"
            disabled={submissionState.isSubmitting}
            onClick={this.handleReset}
            theme={this.props.theme}
          />
        )}
      </Container>
    );
  };

  /**
   * Render submission error
   */
  private renderSubmissionError = (): React.ReactNode => {
    const { submissionState } = this.state;
    
    if (!submissionState.submissionError) return null;

    return (
      <Container variant="default" className="form-error">
        <Text variant="body2" color="error">
          {submissionState.submissionError}
        </Text>
      </Container>
    );
  };

  /**
   * Render submission success
   */
  private renderSubmissionSuccess = (): React.ReactNode => {
    const { submissionState } = this.state;
    
    if (!submissionState.isSubmitted) return null;

    return (
      <Container variant="default" className="form-success">
        <Text variant="body2" color="success">
          Form submitted successfully!
        </Text>
      </Container>
    );
  };

  public override render(): React.ReactNode {
    const { className, testId, ariaLabel, disabled } = this.props;
    const { isValid } = this.state;

    const formClassName = css`
      display: flex;
      flex-direction: column;
      gap: ${this.props.theme.spacing.md};
      width: 100%;
      
      ${disabled && css`
        opacity: 0.6;
        pointer-events: none;
      `}
    `;

    return (
      <form
        className={cx(formClassName, className)}
        onSubmit={this.handleSubmit}
        noValidate
        aria-label={ariaLabel}
        data-testid={testId}
        aria-invalid={!isValid}
      >
        {this.renderFormFields()}
        {this.renderFormActions()}
        {this.renderSubmissionError()}
        {this.renderSubmissionSuccess()}
      </form>
    );
  }

  public override componentWillUnmount(): void {
    // Clear auto-save timer
    if (this.autoSaveTimer) {
      clearTimeout(this.autoSaveTimer);
      this.autoSaveTimer = undefined;
    }
  }
}

export default FormState;

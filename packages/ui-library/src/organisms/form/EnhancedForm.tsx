/**
 * Enhanced Form Organism - Complete form system composed of FormFieldGroup molecules
 * 
 * Composes FormFieldGroup molecules into a complete form system with
 * validation state management, submission handling, and comprehensive
 * form lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject, FormEvent, SubmitEvent } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
import FormFieldGroup from '../../molecules/form/FormFieldGroup';
import type { IFormFieldGroupProps, IValidationRule } from '../../molecules/form/FormFieldGroup';

/**
 * Form field configuration interface
 */
export interface IFormFieldConfig extends Omit<IFormFieldGroupProps, 'theme' | 'onChange' | 'onBlur'> {
  /** Field unique identifier */
  name: string;

  /** Field type */
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

  /** Validation rules */
  rules?: IValidationRule[];

  /** Whether field should be validated on blur */
  validateOnBlur?: boolean;

  /** Whether field should be validated on change */
  validateOnChange?: boolean;

  /** Maximum length */
  maxLength?: number;

  /** Show character count */
  showCharacterCount?: boolean;
}

/**
 * Form submission state
 */
export type FormSubmissionState = 'idle' | 'validating' | 'submitting' | 'success' | 'error';

/**
 * Enhanced form props interface
 */
export interface IEnhancedFormProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Form identifier */
  id: string;

  /** Form fields configuration */
  fields: IFormFieldConfig[];

  /** Initial form values */
  initialValues?: Record<string, string | number>;

  /** Component size */
  size?: ComponentSize;

  /** Whether form is disabled */
  disabled?: boolean;

  /** Whether to show validation summary */
  showValidationSummary?: boolean;

  /** Whether to auto-focus first field */
  autoFocus?: boolean;

  /** Submit button text */
  submitText?: string;

  /** Cancel button text */
  cancelText?: string;

  /** Show cancel button */
  showCancelButton?: boolean;

  /** Form submission state */
  submissionState?: FormSubmissionState;

  /** Error message */
  errorMessage?: string;

  /** Success message */
  successMessage?: string;

  /** Form footer content */
  footer?: ReactNode;

  /** Submit handler */
  onSubmit?: (values: Record<string, string | number>, isValid: boolean) => Promise<void> | void;

  /** Cancel handler */
  onCancel?: () => void;

  /** Field change handler */
  onFieldChange?: (fieldName: string, value: string | number, isValid: boolean, errors: string[]) => void;

  /** Form validation handler */
  onValidationChange?: (isValid: boolean, errors: Record<string, string[]>) => void;

  /** Whether to validate on change */
  validateOnChange?: boolean;

  /** Whether to validate on blur */
  validateOnBlur?: boolean;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Enhanced form state interface
 */
export interface IEnhancedFormState {
  /** Form field values */
  values: Record<string, string | number>;

  /** Form field validation states */
  fieldValidation: Record<string, { isValid: boolean; errors: string[] }>;

  /** Overall form validity */
  isValid: boolean;

  /** Touched fields */
  touchedFields: Set<string>;

  /** Submission state */
  submissionState: FormSubmissionState;

  /** Submit attempt count */
  submitAttempts: number;
}

/**
 * Enhanced Form Component - Organism for complete form systems
 */
class EnhancedForm extends PureComponent<IEnhancedFormProps, IEnhancedFormState> {
  private formRef = React.createRef<HTMLFormElement>();

  constructor(props: IEnhancedFormProps) {
    super(props);

    // Initialize form state
    const initialValues = props.initialValues || {};
    const initialValidation: Record<string, { isValid: boolean; errors: string[] }> = {};

    // Initialize validation state for all fields
    props.fields.forEach(field => {
      initialValidation[field.name] = { isValid: true, errors: [] };
    });

    this.state = {
      values: initialValues,
      fieldValidation: initialValidation,
      isValid: true,
      touchedFields: new Set<string>(),
      submissionState: props.submissionState || 'idle',
      submitAttempts: 0
    };
  }

  /**
   * Validate a single field
   */
  private validateField = (fieldName: string, value: string | number): { isValid: boolean; errors: string[] } => {
    const field = this.props.fields.find(f => f.name === fieldName);
    if (!field || !field.rules) {
      return { isValid: true, errors: [] };
    }

    const errors: string[] = [];

    for (const rule of field.rules) {
      if (rule.required && (!value || value === '')) {
        errors.push(rule.message);
        continue;
      }

      if (value && value !== '') {
        const result = rule.validate(value);
        if (result === false || typeof result === 'string') {
          errors.push(typeof result === 'string' ? result : rule.message);
        }
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  };

  /**
   * Validate all fields
   */
  private validateAllFields = (): { isValid: boolean; errors: Record<string, string[]> } => {
    const allErrors: Record<string, string[]> = {};
    let isValid = true;

    this.props.fields.forEach(field => {
      const value = this.state.values[field.name] || '';
      const validation = this.validateField(field.name, value);

      allErrors[field.name] = validation.errors;

      if (!validation.isValid) {
        isValid = false;
      }
    });

    return { isValid, errors: allErrors };
  };

  /**
   * Handle field change
   */
  private handleFieldChange = (fieldName: string, value: string | number, isValid: boolean, errors: string[]) => {
    const { validateOnChange = true, onFieldChange, onValidationChange } = this.props;

    this.setState(prevState => ({
      values: {
        ...prevState.values,
        [fieldName]: value
      },
      touchedFields: new Set(Array.from(prevState.touchedFields).concat([fieldName]))
    }));

    // Validate field if configured to do so
    if (validateOnChange) {
      const validation = this.validateField(fieldName, value);

      this.setState(prevState => ({
        fieldValidation: {
          ...prevState.fieldValidation,
          [fieldName]: validation
        }
      }));

      // Update overall form validity
      const { isValid: overallValid } = this.validateAllFields();
      this.setState({ isValid: overallValid });

      if (onValidationChange) {
        const allErrors = this.validateAllFields();
        onValidationChange(overallValid, allErrors.errors);
      }
    }

    if (onFieldChange) {
      onFieldChange(fieldName, value, isValid, errors);
    }
  };

  /**
   * Handle field blur
   */
  private handleFieldBlur = (fieldName: string, isValid: boolean, errors: string[]) => {
    const { validateOnBlur = true, onValidationChange } = this.props;

    // Validate field if configured to do so
    if (validateOnBlur) {
      const value = this.state.values[fieldName] || '';
      const validation = this.validateField(fieldName, value);

      this.setState(prevState => ({
        fieldValidation: {
          ...prevState.fieldValidation,
          [fieldName]: validation
        }
      }));

      // Update overall form validity
      const { isValid: overallValid } = this.validateAllFields();
      this.setState({ isValid: overallValid });

      if (onValidationChange) {
        const allErrors = this.validateAllFields();
        onValidationChange(overallValid, allErrors.errors);
      }
    }
  };

  /**
   * Handle form submission
   */
  private handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const { onSubmit, submissionState = 'idle' } = this.props;

    if (submissionState === 'submitting' || submissionState === 'validating') {
      return;
    }

    // Mark all fields as touched
    this.setState(prevState => ({
      touchedFields: new Set(this.props.fields.map(f => f.name)),
      submitAttempts: prevState.submitAttempts + 1,
      submissionState: 'validating'
    }));

    // Validate all fields
    const { isValid, errors } = this.validateAllFields();

    this.setState({
      isValid,
      fieldValidation: this.props.fields.reduce((acc, field) => {
        acc[field.name] = {
          isValid: !errors[field.name] || errors[field.name].length === 0,
          errors: errors[field.name] || []
        };
        return acc;
      }, {} as Record<string, { isValid: boolean; errors: string[] }>)
    });

    if (this.props.onValidationChange) {
      this.props.onValidationChange(isValid, errors);
    }

    if (!isValid) {
      this.setState({ submissionState: 'idle' });
      return;
    }

    // Submit form
    this.setState({ submissionState: 'submitting' });

    try {
      if (onSubmit) {
        await onSubmit(this.state.values, true);
      }
      this.setState({ submissionState: 'success' });
    } catch (error) {
      this.setState({ submissionState: 'error' });
    }
  };

  /**
   * Handle cancel
   */
  private handleCancel = () => {
    if (this.props.onCancel) {
      this.props.onCancel();
    }
  };

  /**
   * Get all form errors
   */
  private getAllErrors = (): string[] => {
    const errors: string[] = [];

    Object.values(this.state.fieldValidation).forEach(validation => {
      errors.push(...validation.errors);
    });

    return errors;
  };

  /**
   * Create enhanced form styles
   */
  private createEnhancedFormStyles = (): string => {
    const { theme, size = 'md', disabled, className = '' } = this.props;
    const { submissionState, isValid } = this.state;

    return css`
      .enhanced-form {
        display: flex;
        flex-direction: column;
        gap: ${theme.spacing.lg};
        
        /* Form header */
        .form-header {
          margin-bottom: ${theme.spacing.md};
        }
        
        .form-title {
          font-size: ${theme.typography.fontSize.xl};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${theme.colors.text.primary};
          margin-bottom: ${theme.spacing.sm};
        }
        
        .form-description {
          font-size: ${theme.typography.fontSize.base};
          color: ${theme.colors.neutral[600]};
          line-height: ${theme.typography.lineHeight.normal};
        }
        
        /* Form fields */
        .form-fields {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
        }
        
        /* Validation summary */
        .form-validation-summary {
          padding: ${theme.spacing.md};
          background-color: ${theme.colors.semantic.error}10;
          border: 1px solid ${theme.colors.semantic.error}30;
          border-radius: ${theme.radius.md};
          margin-bottom: ${theme.spacing.md};
          
          .validation-summary-title {
            font-size: ${theme.typography.fontSize.sm};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.semantic.error};
            margin-bottom: ${theme.spacing.xs};
          }
          
          .validation-summary-list {
            list-style: none;
            padding: 0;
            margin: 0;
            
            .validation-summary-item {
              font-size: ${theme.typography.fontSize.sm};
              color: ${theme.colors.semantic.error};
              margin-bottom: ${theme.spacing.xs};
              
              &:last-child {
                margin-bottom: 0;
              }
            }
          }
        }
        
        /* Form actions */
        .form-actions {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          padding-top: ${theme.spacing.md};
          border-top: 1px solid ${theme.colors.border.light};
          
          .form-submit-button {
            background-color: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            padding: ${theme.spacing.sm} ${theme.spacing.lg};
            border-radius: ${theme.radius.md};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            &:hover:not(:disabled) {
              background-color: ${theme.colors.brand[600]};
            }
            
            &:disabled {
              background-color: ${theme.colors.neutral[300]};
              cursor: not-allowed;
            }
          }
          
          .form-cancel-button {
            background-color: transparent;
            color: ${theme.colors.neutral[600]};
            border: 1px solid ${theme.colors.border.medium};
            padding: ${theme.spacing.sm} ${theme.spacing.lg};
            border-radius: ${theme.radius.md};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
            
            &:hover:not(:disabled) {
              background-color: ${theme.colors.background.secondary};
              border-color: ${theme.colors.border.dark};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
        
        /* Form messages */
        .form-message {
          padding: ${theme.spacing.md};
          border-radius: ${theme.radius.md};
          margin-bottom: ${theme.spacing.md};
          
          &.form-message-success {
            background-color: ${theme.colors.semantic.success}10;
            border: 1px solid ${theme.colors.semantic.success}30;
            color: ${theme.colors.semantic.success};
          }
          
          &.form-message-error {
            background-color: ${theme.colors.semantic.error}10;
            border: 1px solid ${theme.colors.semantic.error}30;
            color: ${theme.colors.semantic.error};
          }
        }
        
        /* Loading state */
        ${submissionState === 'submitting' && css`
          .form-submit-button {
            position: relative;
            color: transparent;
            
            &::after {
              content: '';
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 16px;
              height: 16px;
              border: 2px solid ${theme.colors.text.inverse};
              border-radius: 50%;
              border-top-color: transparent;
              animation: form-spinner 1s linear infinite;
            }
          }
          
          @keyframes form-spinner {
            to { transform: translate(-50%, -50%) rotate(360deg); }
          }
        `}
        
        /* Disabled state */
        ${disabled && css`
          opacity: 0.6;
          pointer-events: none;
        `}
        
        /* Responsive design */
        @media (max-width: 768px) {
          .form-actions {
            flex-direction: column;
            
            .form-submit-button,
            .form-cancel-button {
              width: 100%;
            }
          }
        }
      }
    `;
  };

  public override render(): ReactNode {
    const {
      id,
      fields,
      size = 'md',
      disabled = false,
      showValidationSummary = false,
      autoFocus = false,
      submitText = 'Submit',
      cancelText = 'Cancel',
      showCancelButton = false,
      errorMessage,
      successMessage,
      footer,
      className = '',
      testId
    } = this.props;

    const { values, fieldValidation, isValid, submissionState } = this.state;
    const allErrors = this.getAllErrors();

    return (
      <form
        ref={this.formRef}
        id={id}
        className={cx('enhanced-form', this.createEnhancedFormStyles(), className)}
        data-testid={testId}
        onSubmit={this.handleSubmit}
        noValidate
      >
        {/* Validation summary */}
        {showValidationSummary && !isValid && this.state.submitAttempts > 0 && (
          <div className="form-validation-summary" role="alert" aria-live="polite">
            <div className="validation-summary-title">
              Please fix the following errors:
            </div>
            <ul className="validation-summary-list">
              {allErrors.map((error, index) => (
                <li key={index} className="validation-summary-item">
                  {error}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Form message */}
        {submissionState === 'success' && successMessage && (
          <div className="form-message form-message-success" role="alert">
            {successMessage}
          </div>
        )}

        {submissionState === 'error' && (errorMessage || allErrors.length > 0) && (
          <div className="form-message form-message-error" role="alert">
            {errorMessage || 'An error occurred. Please try again.'}
          </div>
        )}

        {/* Form fields */}
        <div className="form-fields">
          {fields.map((field) => (
            <FormFieldGroup
              key={field.name}
              id={`${id}-${field.name}`}
              label={field.label}
              value={values[field.name]}
              defaultValue={field.defaultValue}
              placeholder={field.placeholder}
              type={field.type}
              size={size}
              disabled={disabled || field.disabled}
              readonly={field.readonly}
              required={field.required}
              rules={field.rules}
              helpText={field.helpText}
              leftAdornment={field.leftAdornment}
              rightAdornment={field.rightAdornment}
              // maxLength={field.maxLength}
              // showCharacterCount={field.showCharacterCount}
              onChange={(value) => this.handleFieldChange(field.name, value, fieldValidation[field.name]?.isValid || true, fieldValidation[field.name]?.errors || [])}
              onBlur={(event, isValid, errors) => this.handleFieldBlur(field.name, isValid, errors)}
              theme={this.props.theme}
            />
          ))}
        </div>

        {/* Form actions */}
        <div className="form-actions">
          <button
            type="submit"
            className="form-submit-button"
            disabled={disabled || submissionState === 'submitting' || submissionState === 'validating'}
          >
            {submissionState === 'submitting' ? 'Submitting...' : submitText}
          </button>

          {showCancelButton && (
            <button
              type="button"
              className="form-cancel-button"
              onClick={this.handleCancel}
              disabled={disabled || submissionState === 'submitting'}
            >
              {cancelText}
            </button>
          )}
        </div>

        {/* Custom footer */}
        {footer && (
          <div className="form-footer">
            {footer}
          </div>
        )}
      </form>
    );
  }
}

/**
 * Forward ref wrapper for EnhancedForm
 */
const EnhancedFormWithRef = forwardRef<HTMLFormElement, IEnhancedFormProps>(
  (props, ref) => {
    return <EnhancedForm {...props} ref={ref as any} />;
  }
);

EnhancedFormWithRef.displayName = 'EnhancedForm';

export default EnhancedFormWithRef;

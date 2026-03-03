/**
 * Password Reset Form Component
 * 
 * Enterprise-grade password reset form with validation,
 * confirmation steps, and resend functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IPasswordResetFormProps, IAuthFormState } from './interfaces/AuthenticationForms.types';
import {
  createAuthFormStyles,
  createFormHeaderStyles,
  createFormFieldStyles,
  createFormActionsStyles,
  createConfirmationStyles
} from './styles/AuthenticationForms.styles';

/**
 * Password Reset Form Component
 * 
 * A comprehensive password reset form that provides password
 * recovery with email validation, confirmation steps,
 * and resend functionality.
 */
export class PasswordResetForm extends React.PureComponent<IPasswordResetFormProps, IAuthFormState> {
  static defaultProps: Partial<IPasswordResetFormProps> = {
    title: 'Reset Password',
    subtitle: 'Enter your email address and we\'ll send you a link to reset your password.',
    submitText: 'Send Reset Link',
    loadingText: 'Sending...',
    showConfirmation: true,
    confirmationTitle: 'Check Your Email',
    confirmationMessage: 'We\'ve sent a password reset link to your email address. Please check your inbox and follow the instructions.',
    testId: 'password-reset-form'
  };

  private resendTimeout: NodeJS.Timeout | null = null;

  constructor(props: IPasswordResetFormProps) {
    super(props);
    
    // Initialize form state
    const initialValues: Record<string, any> = {};
    props.fields.forEach(field => {
      initialValues[field.name] = field.defaultValue || '';
    });

    this.state = {
      values: initialValues,
      validation: {
        errors: {},
        isValid: false,
        isTouched: false
      },
      submission: {
        isSubmitting: false,
        submissionError: null,
        submissionSuccess: null
      },
      rememberMe: false,
      termsAccepted: false,
      privacyAccepted: false,
      currentStep: 0,
      showPassword: {}
    };
  }

  /**
   * Component will unmount - cleanup timeouts
   */
  public componentWillUnmount(): void {
    if (this.resendTimeout) {
      clearTimeout(this.resendTimeout);
    }
  }

  /**
   * Handle field value change
   */
  private handleFieldChange = (name: string, value: string): void => {
    this.setState(prevState => ({
      values: {
        ...prevState.values,
        [name]: value
      }
    }), () => {
      this.validateField(name, value);
    });
  };

  /**
   * Handle field blur
   */
  private handleFieldBlur = (name: string): void => {
    this.validateField(name, this.state.values[name]);
    this.setState(prevState => ({
      validation: {
        ...prevState.validation,
        isTouched: true
      }
    }));
  };

  /**
   * Validate a single field
   */
  private validateField = (name: string, value: string): void => {
    const { fields } = this.props;
    const field = fields.find(f => f.name === name);
    
    if (!field || !field.validation) return;

    const errors: string[] = [];
    
    field.validation.forEach(rule => {
      if (!rule.validate(value)) {
        errors.push(rule.message);
      }
    });

    this.setState(prevState => ({
      validation: {
        ...prevState.validation,
        errors: {
          ...prevState.validation.errors,
          [name]: errors[0] || ''
        }
      }
    }), () => {
      this.validateForm();
    });
  };

  /**
   * Validate entire form
   */
  private validateForm = (): void => {
    const { fields } = this.props;
    const { values, validation } = this.state;
    
    let isValid = true;
    const errors: Record<string, string> = {};

    fields.forEach(field => {
      const value = values[field.name] || '';
      
      // Check required fields
      if (field.required && !value.trim()) {
        errors[field.name] = `${field.label} is required`;
        isValid = false;
      }
      
      // Check validation rules
      if (field.validation && value.trim()) {
        field.validation.forEach(rule => {
          if (!rule.validate(value)) {
            errors[field.name] = rule.message;
            isValid = false;
          }
        });
      }
    });

    this.setState(prevState => ({
      validation: {
        ...prevState.validation,
        errors: {
          ...prevState.validation.errors,
          ...errors
        },
        isValid
      }
    }));
  };

  /**
   * Handle form submission
   */
  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();
    
    const { onSubmit, showConfirmation } = this.props;
    const { values, validation } = this.state;

    // Validate form before submission
    this.validateForm();
    
    if (!validation.isValid) {
      this.setState(prevState => ({
        validation: {
          ...prevState.validation,
          isTouched: true
        }
      }));
      return;
    }

    // Start submission
    this.setState(prevState => ({
      submission: {
        ...prevState.submission,
        isSubmitting: true,
        submissionError: null,
        submissionSuccess: null
      }
    }));

    try {
      await onSubmit(values);
      
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          submissionSuccess: 'Reset link sent successfully!'
        },
        currentStep: showConfirmation ? 1 : 0
      }));
    } catch (error) {
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          submissionError: error instanceof Error ? error.message : 'Failed to send reset link'
        }
      }));
    }
  };

  /**
   * Handle resend confirmation
   */
  private handleResendConfirmation = async (): Promise<void> => {
    const { onResendConfirmation, onSubmit } = this.props;
    const { values } = this.state;

    // Disable resend button temporarily
    this.setState(prevState => ({
      submission: {
        ...prevState.submission,
        isSubmitting: true
      }
    }));

    try {
      if (onResendConfirmation) {
        await onResendConfirmation();
      } else {
        await onSubmit(values);
      }
      
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          submissionSuccess: 'Reset link resent successfully!'
        }
      }));
    } catch (error) {
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          submissionError: error instanceof Error ? error.message : 'Failed to resend reset link'
        }
      }));
    }

    // Re-enable resend button after 30 seconds
    this.resendTimeout = setTimeout(() => {
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false
        }
      }));
    }, 30000);
  };

  /**
   * Reset form to initial state
   */
  private resetForm = (): void => {
    const initialValues: Record<string, any> = {};
    this.props.fields.forEach(field => {
      initialValues[field.name] = field.defaultValue || '';
    });

    this.setState({
      values: initialValues,
      validation: {
        errors: {},
        isValid: false,
        isTouched: false
      },
      submission: {
        isSubmitting: false,
        submissionError: null,
        submissionSuccess: null
      },
      currentStep: 0
    });
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IPasswordResetFormProps): boolean => {
    const { fields } = props;
    
    if (!fields || fields.length === 0) {
      console.warn('PasswordResetForm: No fields provided');
      return false;
    }

    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('PasswordResetForm component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      fields,
      title,
      subtitle,
      submitText,
      loadingText,
      showConfirmation,
      confirmationTitle,
      confirmationMessage,
      className = '',
      testId = 'password-reset-form'
    } = this.props;

    const {
      values,
      validation,
      submission,
      currentStep
    } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const formTheme = this.getTheme();

    // Generate styles
    const formStyles = createAuthFormStyles(formTheme);
    const headerStyles = createFormHeaderStyles(formTheme);
    const fieldStyles = createFormFieldStyles(formTheme);
    const actionsStyles = createFormActionsStyles(formTheme);
    const confirmationStyles = createConfirmationStyles(formTheme);

    // Combine class names
    const combinedClassName = [
      formStyles,
      className
    ].filter(Boolean).join(' ');

    // Show confirmation step if enabled and submission was successful
    if (showConfirmation && currentStep === 1 && submission.submissionSuccess) {
      return (
        <div className={`${combinedClassName} ${confirmationStyles}`}>
          <div className="success-icon">
            ✓
          </div>
          
          {confirmationTitle && (
            <h2 className="confirmation-title">
              {confirmationTitle}
            </h2>
          )}
          
          {confirmationMessage && (
            <p className="confirmation-message">
              {confirmationMessage}
            </p>
          )}
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button
              type="button"
              className="resend-button"
              onClick={this.handleResendConfirmation}
              disabled={submission.isSubmitting}
            >
              {submission.isSubmitting ? 'Sending...' : 'Resend Email'}
            </button>
            
            <button
              type="button"
              className="resend-button"
              onClick={this.resetForm}
              disabled={submission.isSubmitting}
            >
              Try Different Email
            </button>
          </div>
        </div>
      );
    }

    return (
      <form 
        className={combinedClassName}
        data-testid={testId}
        onSubmit={this.handleSubmit}
        noValidate
      >
        {/* Form Header */}
        <div className={headerStyles}>
          {title && <h2 className="auth-form-title">{title}</h2>}
          {subtitle && <p className="auth-form-subtitle">{subtitle}</p>}
        </div>

        {/* Submission Error */}
        {submission.submissionError && (
          <div className="field-error">
            {submission.submissionError}
          </div>
        )}

        {/* Submission Success */}
        {submission.submissionSuccess && !showConfirmation && (
          <div style={{ 
            padding: '1rem', 
            backgroundColor: formTheme.colors.semantic?.success || '#10b981',
            color: 'white',
            borderRadius: formTheme.radius.md,
            marginBottom: formTheme.spacing.md
          }}>
            ✓ {submission.submissionSuccess}
          </div>
        )}

        {/* Form Fields */}
        {fields.map(field => (
          <div key={field.name} className={fieldStyles}>
            <label 
              htmlFor={field.name}
              className={`field-label ${field.required ? 'required' : ''}`}
            >
              {field.label}
            </label>
            
            <input
              id={field.name}
              type={field.type}
              name={field.name}
              value={values[field.name] || ''}
              placeholder={field.placeholder}
              required={field.required}
              disabled={submission.isSubmitting}
              className={`field-input ${validation.errors[field.name] ? 'error' : ''}`}
              autoComplete={field.autoComplete}
              onChange={(e) => this.handleFieldChange(field.name, e.target.value)}
              onBlur={() => this.handleFieldBlur(field.name)}
              {...field.attributes}
            />
            
            {validation.errors[field.name] && validation.isTouched && (
              <div className="field-error">
                ⚠️ {validation.errors[field.name]}
              </div>
            )}
          </div>
        ))}

        {/* Form Actions */}
        <div className={actionsStyles}>
          <button
            type="submit"
            className="submit-button"
            disabled={submission.isSubmitting || !validation.isValid}
          >
            {submission.isSubmitting && <span className="loading-spinner" />}
            {submission.isSubmitting ? (loadingText || 'Sending...') : (submitText || 'Send Reset Link')}
          </button>
        </div>

        {/* Back to Login */}
        <div style={{ textAlign: 'center', marginTop: formTheme.spacing.lg }}>
          <button
            type="button"
            style={{
              background: 'none',
              border: 'none',
              color: formTheme.colors.brand?.['500'] || '#3b82f6',
              fontSize: formTheme.typography.fontSize.sm,
              cursor: 'pointer'
            }}
            onClick={() => {/* Handle back to login */}}
            disabled={submission.isSubmitting}
          >
            ← Back to Login
          </button>
        </div>
      </form>
    );
  }
}

export default PasswordResetForm;

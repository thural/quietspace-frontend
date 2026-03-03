/**
 * Registration Form Component
 * 
 * Enterprise-grade registration form with validation, social login,
 * terms and conditions, and privacy policy acceptance.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IRegistrationFormProps, IAuthFormState } from './interfaces/AuthenticationForms.types';
import {
  createAuthFormStyles,
  createFormHeaderStyles,
  createFormFieldStyles,
  createFormActionsStyles,
  createSocialLoginStyles,
  createTermsPrivacyStyles,
  createFormFooterStyles
} from './styles/AuthenticationForms.styles';

/**
 * Registration Form Component
 * 
 * A comprehensive registration form that provides user account creation
 * with validation, social login options, terms and conditions,
 * and privacy policy acceptance.
 */
export class RegistrationForm extends React.PureComponent<IRegistrationFormProps, IAuthFormState> {
  static defaultProps: Partial<IRegistrationFormProps> = {
    title: 'Create Account',
    subtitle: 'Join us today! Create your account to get started.',
    submitText: 'Create Account',
    loadingText: 'Creating Account...',
    showTerms: true,
    termsText: 'Terms of Service',
    showPrivacy: true,
    privacyText: 'Privacy Policy',
    socialProviders: [],
    testId: 'registration-form'
  };

  constructor(props: IRegistrationFormProps) {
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
    const { fields, showTerms, showPrivacy } = this.props;
    const { values, validation, termsAccepted, privacyAccepted } = this.state;
    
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

    // Check terms acceptance
    if (showTerms && !termsAccepted) {
      errors.terms = 'You must accept the terms and conditions';
      isValid = false;
    }

    // Check privacy acceptance
    if (showPrivacy && !privacyAccepted) {
      errors.privacy = 'You must accept the privacy policy';
      isValid = false;
    }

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
    
    const { onSubmit } = this.props;
    const { values, validation, termsAccepted, privacyAccepted } = this.state;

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
      await onSubmit(values, termsAccepted, privacyAccepted);
      
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          submissionSuccess: 'Account created successfully!'
        }
      }));
    } catch (error) {
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          submissionError: error instanceof Error ? error.message : 'Registration failed'
        }
      }));
    }
  };

  /**
   * Handle terms acceptance change
   */
  private handleTermsChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({
      termsAccepted: event.target.checked
    }, () => {
      this.validateForm();
    });
  };

  /**
   * Handle privacy acceptance change
   */
  private handlePrivacyChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({
      privacyAccepted: event.target.checked
    }, () => {
      this.validateForm();
    });
  };

  /**
   * Handle social login
   */
  private handleSocialLogin = async (provider: string): Promise<void> => {
    const { onSocialLogin } = this.props;
    
    if (!onSocialLogin) return;

    try {
      await onSocialLogin(provider);
    } catch (error) {
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          submissionError: error instanceof Error ? error.message : 'Social login failed'
        }
      }));
    }
  };

  /**
   * Toggle password visibility
   */
  private togglePasswordVisibility = (fieldName: string): void => {
    this.setState(prevState => ({
      showPassword: {
        ...prevState.showPassword,
        [fieldName]: !prevState.showPassword[fieldName]
      }
    }));
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IRegistrationFormProps): boolean => {
    const { fields } = props;
    
    if (!fields || fields.length === 0) {
      console.warn('RegistrationForm: No fields provided');
      return false;
    }

    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('RegistrationForm component requires a theme prop');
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
      showTerms,
      termsText,
      termsUrl,
      showPrivacy,
      privacyText,
      privacyUrl,
      socialProviders,
      className = '',
      testId = 'registration-form',
      onSocialLogin,
      onTermsClick,
      onPrivacyClick
    } = this.props;

    const {
      values,
      validation,
      submission,
      termsAccepted,
      privacyAccepted,
      showPassword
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
    const socialStyles = createSocialLoginStyles(formTheme);
    const termsStyles = createTermsPrivacyStyles(formTheme);
    const footerStyles = createFormFooterStyles(formTheme);

    // Combine class names
    const combinedClassName = [
      formStyles,
      className
    ].filter(Boolean).join(' ');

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

        {/* Form Fields */}
        {fields.map(field => (
          <div key={field.name} className={fieldStyles}>
            <label 
              htmlFor={field.name}
              className={`field-label ${field.required ? 'required' : ''}`}
            >
              {field.label}
            </label>
            
            <div style={{ position: 'relative' }}>
              <input
                id={field.name}
                type={field.type === 'password' && showPassword[field.name] ? 'text' : field.type}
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
              
              {field.type === 'password' && (
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => this.togglePasswordVisibility(field.name)}
                  disabled={submission.isSubmitting}
                >
                  {showPassword[field.name] ? '👁️' : '👁️‍🗨️'}
                </button>
              )}
            </div>
            
            {validation.errors[field.name] && validation.isTouched && (
              <div className="field-error">
                ⚠️ {validation.errors[field.name]}
              </div>
            )}
          </div>
        ))}

        {/* Terms and Privacy */}
        {(showTerms || showPrivacy) && (
          <div className={termsStyles}>
            {showTerms && (
              <label className="terms-checkbox">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={termsAccepted}
                  onChange={this.handleTermsChange}
                  disabled={submission.isSubmitting}
                />
                <span className="label">
                  I accept the{' '}
                  {termsUrl ? (
                    <button
                      type="button"
                      className="link"
                      onClick={onTermsClick}
                      disabled={submission.isSubmitting}
                    >
                      {termsText || 'Terms of Service'}
                    </button>
                  ) : (
                    <span className="link">{termsText || 'Terms of Service'}</span>
                  )}
                </span>
              </label>
            )}
            
            {showPrivacy && (
              <label className="terms-checkbox">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={privacyAccepted}
                  onChange={this.handlePrivacyChange}
                  disabled={submission.isSubmitting}
                />
                <span className="label">
                  I accept the{' '}
                  {privacyUrl ? (
                    <button
                      type="button"
                      className="link"
                      onClick={onPrivacyClick}
                      disabled={submission.isSubmitting}
                    >
                      {privacyText || 'Privacy Policy'}
                    </button>
                  ) : (
                    <span className="link">{privacyText || 'Privacy Policy'}</span>
                  )}
                </span>
              </label>
            )}
            
            {validation.errors.terms && validation.isTouched && (
              <div className="field-error">
                ⚠️ {validation.errors.terms}
              </div>
            )}
            
            {validation.errors.privacy && validation.isTouched && (
              <div className="field-error">
                ⚠️ {validation.errors.privacy}
              </div>
            )}
          </div>
        )}

        {/* Form Actions */}
        <div className={actionsStyles}>
          <button
            type="submit"
            className="submit-button"
            disabled={submission.isSubmitting || !validation.isValid}
          >
            {submission.isSubmitting && <span className="loading-spinner" />}
            {submission.isSubmitting ? (loadingText || 'Creating Account...') : (submitText || 'Create Account')}
          </button>
        </div>

        {/* Social Login */}
        {socialProviders && socialProviders.length > 0 && (
          <div className={socialStyles}>
            <div className="social-divider">
              <span className="divider-text">Or sign up with</span>
            </div>
            
            <div className="social-buttons">
              {socialProviders.map(provider => (
                <button
                  key={provider.id}
                  type="button"
                  className="social-button"
                  onClick={() => this.handleSocialLogin(provider.id)}
                  disabled={provider.disabled || provider.loading || submission.isSubmitting}
                  style={{
                    backgroundColor: provider.color,
                    color: 'white',
                    borderColor: provider.color
                  }}
                >
                  <span className="social-icon">{provider.icon}</span>
                  {provider.loading ? 'Connecting...' : `Sign up with ${provider.name}`}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form Footer */}
        <div className={footerStyles}>
          <p className="footer-text">
            Already have an account?{' '}
            <button
              type="button"
              className="footer-link"
              onClick={() => {/* Handle sign in navigation */}}
              disabled={submission.isSubmitting}
            >
              Sign in
            </button>
          </p>
        </div>
      </form>
    );
  }
}

export default RegistrationForm;

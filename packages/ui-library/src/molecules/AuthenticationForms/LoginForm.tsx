/**
 * Login Form Component
 * 
 * Enterprise-grade login form with validation, social login,
 * remember me, and forgot password functionality.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ILoginFormProps, IAuthFormState } from './interfaces/AuthenticationForms.types';
import {
  createAuthFormStyles,
  createFormHeaderStyles,
  createFormFieldStyles,
  createFormActionsStyles,
  createFormLinksStyles,
  createSocialLoginStyles,
  createFormFooterStyles
} from './styles/AuthenticationForms.styles';

/**
 * Login Form Component
 * 
 * A comprehensive login form that provides user authentication
 * with email/password fields, social login options, remember me
 * functionality, and forgot password access.
 */
export class LoginForm extends React.PureComponent<ILoginFormProps, IAuthFormState> {
  static defaultProps: Partial<ILoginFormProps> = {
    title: 'Sign In',
    subtitle: 'Welcome back! Please sign in to your account.',
    submitText: 'Sign In',
    loadingText: 'Signing In...',
    showRememberMe: true,
    rememberMeDefault: false,
    showForgotPassword: true,
    showSignUp: true,
    socialProviders: [],
    testId: 'login-form'
  };

  constructor(props: ILoginFormProps) {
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
      rememberMe: props.rememberMeDefault || false,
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
    
    const { onSubmit } = this.props;
    const { values, validation, rememberMe } = this.state;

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
      await onSubmit(values, rememberMe);
      
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          submissionSuccess: 'Login successful!'
        }
      }));
    } catch (error) {
      this.setState(prevState => ({
        submission: {
          ...prevState.submission,
          isSubmitting: false,
          submissionError: error instanceof Error ? error.message : 'Login failed'
        }
      }));
    }
  };

  /**
   * Handle remember me change
   */
  private handleRememberMeChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({
      rememberMe: event.target.checked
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
  private validateProps = (props: ILoginFormProps): boolean => {
    const { fields } = props;
    
    if (!fields || fields.length === 0) {
      console.warn('LoginForm: No fields provided');
      return false;
    }

    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('LoginForm component requires a theme prop');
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
      showRememberMe,
      showForgotPassword,
      forgotPasswordUrl,
      showSignUp,
      signUpUrl,
      socialProviders,
      className = '',
      testId = 'login-form',
      onForgotPassword,
      onSignUp
    } = this.props;

    const {
      values,
      validation,
      submission,
      rememberMe,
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
    const linksStyles = createFormLinksStyles(formTheme);
    const socialStyles = createSocialLoginStyles(formTheme);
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

        {/* Form Links */}
        <div className={linksStyles}>
          {showRememberMe && (
            <label className="remember-me">
              <input
                type="checkbox"
                className="checkbox"
                checked={rememberMe}
                onChange={this.handleRememberMeChange}
                disabled={submission.isSubmitting}
              />
              <span className="label">Remember me</span>
            </label>
          )}
          
          {showForgotPassword && (
            <button
              type="button"
              className="form-link"
              onClick={onForgotPassword}
              disabled={submission.isSubmitting}
            >
              Forgot password?
            </button>
          )}
        </div>

        {/* Form Actions */}
        <div className={actionsStyles}>
          <button
            type="submit"
            className="submit-button"
            disabled={submission.isSubmitting || !validation.isValid}
          >
            {submission.isSubmitting && <span className="loading-spinner" />}
            {submission.isSubmitting ? (loadingText || 'Signing In...') : (submitText || 'Sign In')}
          </button>
        </div>

        {/* Social Login */}
        {socialProviders && socialProviders.length > 0 && (
          <div className={socialStyles}>
            <div className="social-divider">
              <span className="divider-text">Or continue with</span>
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
                  {provider.loading ? 'Connecting...' : `Continue with ${provider.name}`}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form Footer */}
        {showSignUp && (
          <div className={footerStyles}>
            <p className="footer-text">
              Don't have an account?{' '}
              <button
                type="button"
                className="footer-link"
                onClick={onSignUp}
                disabled={submission.isSubmitting}
              >
                Sign up
              </button>
            </p>
          </div>
        )}
      </form>
    );
  }
}

export default LoginForm;

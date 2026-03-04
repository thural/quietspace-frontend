/**
 * Registration Form Component
 * 
 * Enterprise-grade registration form with validation, social login,
 * terms and conditions, and privacy policy acceptance.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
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

// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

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
      <Container 
        variant="default"
        as="form"
        className={combinedClassName}
        testId={testId}
        onSubmit={this.handleSubmit}
        noValidate
      >
        {/* Form Header */}
        <Container variant="default" className={headerStyles}>
          {title && <Text variant="h2" className="auth-form-title">{title}</Text>}
          {subtitle && <Text variant="body1" className="auth-form-subtitle">{subtitle}</Text>}
        </Container>

        {/* Submission Error */}
        {submission.submissionError && (
          <Container variant="default" className="field-error">
            <Text variant="body2">{submission.submissionError}</Text>
          </Container>
        )}

        {/* Form Fields */}
        {fields.map(field => (
          <Container key={field.name} variant="default" className={fieldStyles}>
            <Container 
              variant="default"
              as="label"
              htmlFor={field.name}
              className={`field-label ${field.required ? 'required' : ''}`}
            >
              <Text variant="body2">{field.label}</Text>
            </Container>
            
            <Container variant="default" style={{ position: 'relative' }}>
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
                <Button
                  variant="ghost"
                  size="xs"
                  type="button"
                  className="password-toggle"
                  onClick={() => this.togglePasswordVisibility(field.name)}
                  disabled={submission.isSubmitting}
                  theme={formTheme}
                >
                  <Text variant="body2">{showPassword[field.name] ? '👁️' : '👁️‍🗨️'}</Text>
                </Button>
              )}
            </Container>
            
            {validation.errors[field.name] && validation.isTouched && (
              <Container variant="default" className="field-error">
                <Text variant="body2">⚠️ {validation.errors[field.name]}</Text>
              </Container>
            )}
          </Container>
        ))}

        {/* Terms and Privacy */}
        {(showTerms || showPrivacy) && (
          <Container variant="default" className={termsStyles}>
            {showTerms && (
              <Container variant="default" as="label" className="terms-checkbox">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={termsAccepted}
                  onChange={this.handleTermsChange}
                  disabled={submission.isSubmitting}
                />
                <Text variant="body2" className="label">
                  I accept the{' '}
                  {termsUrl ? (
                    <Button
                      variant="link"
                      size="sm"
                      type="button"
                      className="link"
                      onClick={onTermsClick}
                      disabled={submission.isSubmitting}
                      theme={formTheme}
                    >
                      <Text variant="body2">{termsText || 'Terms of Service'}</Text>
                    </Button>
                  ) : (
                    <Text variant="body2" className="link">{termsText || 'Terms of Service'}</Text>
                  )}
                </Text>
              </Container>
            )}
            
            {showPrivacy && (
              <Container variant="default" as="label" className="terms-checkbox">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={privacyAccepted}
                  onChange={this.handlePrivacyChange}
                  disabled={submission.isSubmitting}
                />
                <Text variant="body2" className="label">
                  I accept the{' '}
                  {privacyUrl ? (
                    <Button
                      variant="link"
                      size="sm"
                      type="button"
                      className="link"
                      onClick={onPrivacyClick}
                      disabled={submission.isSubmitting}
                      theme={formTheme}
                    >
                      <Text variant="body2">{privacyText || 'Privacy Policy'}</Text>
                    </Button>
                  ) : (
                    <Text variant="body2" className="link">{privacyText || 'Privacy Policy'}</Text>
                  )}
                </Text>
              </Container>
            )}
            
            {validation.errors.terms && validation.isTouched && (
              <Container variant="default" className="field-error">
                <Text variant="body2">⚠️ {validation.errors.terms}</Text>
              </Container>
            )}
            
            {validation.errors.privacy && validation.isTouched && (
              <Container variant="default" className="field-error">
                <Text variant="body2">⚠️ {validation.errors.privacy}</Text>
              </Container>
            )}
          </Container>
        )}

        {/* Form Actions */}
        <Container variant="default" className={actionsStyles}>
          <Button
            variant="primary"
            size="md"
            type="submit"
            className="submit-button"
            disabled={submission.isSubmitting || !validation.isValid}
            theme={formTheme}
          >
            {submission.isSubmitting && <StatusIndicator theme={formTheme} status="loading" size="sm" variant="subtle" />}
            <Text variant="body2">
              {submission.isSubmitting ? (loadingText || 'Creating Account...') : (submitText || 'Create Account')}
            </Text>
          </Button>
        </Container>

        {/* Social Login */}
        {socialProviders && socialProviders.length > 0 && (
          <Container variant="default" className={socialStyles}>
            <Container variant="default" className="social-divider">
              <Text variant="body2" className="divider-text">Or sign up with</Text>
            </Container>
            
            <Container variant="default" className="social-buttons">
              {socialProviders.map(provider => (
                <Button
                  key={provider.id}
                  variant="social"
                  size="md"
                  type="button"
                  className="social-button"
                  onClick={() => this.handleSocialLogin(provider.id)}
                  disabled={provider.disabled || provider.loading || submission.isSubmitting}
                  style={{
                    backgroundColor: provider.color,
                    color: 'white',
                    borderColor: provider.color
                  }}
                  theme={formTheme}
                >
                  <Text variant="body2" className="social-icon">{provider.icon}</Text>
                  <Text variant="body2">
                    {provider.loading ? 'Connecting...' : `Sign up with ${provider.name}`}
                  </Text>
                </Button>
              ))}
            </Container>
          </Container>
        )}

        {/* Form Footer */}
        <Container variant="default" className={footerStyles}>
          <Text variant="body2" className="footer-text">
            Already have an account?{' '}
            <Button
              variant="link"
              size="sm"
              type="button"
              className="footer-link"
              onClick={() => {/* Handle sign in navigation */}}
              disabled={submission.isSubmitting}
              theme={formTheme}
            >
              <Text variant="body2">Sign in</Text>
            </Button>
          </Text>
        </Container>
      </Container>
    );
  }
}

export default RegistrationForm;

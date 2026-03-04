/**
 * Registration Layout Component
 * 
 * Enterprise-grade user registration layout with form validation,
 * social signup options, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createAuthLayoutStyles,
  createResponsiveStyles,
  createAuthLayoutAnimations
} from './styles/AuthLayout.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Input from '../../atoms/Input';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Form Field
 */
export interface IRegistrationFormField {
  /** Field ID */
  id: string;
  /** Field label */
  label: string;
  /** Field type */
  type: 'text' | 'email' | 'password' | 'tel' | 'url';
  /** Field placeholder */
  placeholder?: string;
  /** Field required */
  required?: boolean;
  /** Field validation rules */
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    custom?: (value: string) => string | null;
  };
  /** Field error message */
  error?: string;
  /** Field value */
  value?: string;
  /** On change handler */
  onChange?: (value: string) => void;
}

/**
 * Social Provider
 */
export interface ISocialProvider {
  /** Provider ID */
  id: string;
  /** Provider name */
  name: string;
  /** Provider icon */
  icon: React.ReactNode;
  /** Provider color */
  color?: string;
  /** On click handler */
  onClick?: () => void;
}

/**
 * Registration Layout Props
 */
export interface IRegistrationLayoutProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Company logo */
  logo?: React.ReactNode;
  
  /** Registration title */
  title?: string;
  
  /** Registration subtitle */
  subtitle?: string;
  
  /** Form fields */
  fields: IRegistrationFormField[];
  
  /** Social providers */
  socialProviders?: ISocialProvider[];
  
  /** Submit button text */
  submitText?: string;
  
  /** Show social signup */
  showSocialSignup?: boolean;
  
  /** Show terms checkbox */
  showTermsCheckbox?: boolean;
  
  /** Terms text */
  termsText?: string;
  
  /** Terms link */
  termsLink?: string;
  
  /** Privacy link */
  privacyLink?: string;
  
  /** Login link */
  loginLink?: string;
  
  /** Login text */
  loginText?: string;
  
  /** Layout variant */
  variant?: 'centered' | 'split' | 'card' | 'minimal';
  
  /** Background pattern */
  background?: React.ReactNode;
  
  /** Loading state */
  loading?: boolean;
  
  /** Form errors */
  formErrors?: Record<string, string>;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On submit */
  onSubmit?: (formData: Record<string, string>) => void;
  
  /** On field change */
  onFieldChange?: (fieldId: string, value: string) => void;
  
  /** On social signup */
  onSocialSignup?: (provider: ISocialProvider) => void;
  
  /** On terms change */
  onTermsChange?: (accepted: boolean) => void;
}

/**
 * Registration Layout Component
 * 
 * A comprehensive registration layout that provides form validation,
 * social signup options, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class RegistrationLayout extends React.PureComponent<IRegistrationLayoutProps, { 
  formData: Record<string, string>;
  fieldErrors: Record<string, string>;
  termsAccepted: boolean;
  showPassword: Record<string, boolean>;
}> {
  static defaultProps: Partial<IRegistrationLayoutProps> = {
    title: 'Create Account',
    subtitle: 'Join our community today',
    submitText: 'Sign Up',
    showSocialSignup: true,
    showTermsCheckbox: true,
    termsText: 'I agree to the Terms of Service and Privacy Policy',
    loginText: 'Already have an account? Sign in',
    variant: 'centered',
    loading: false
  };

  /**
   * Component state
   */
  public state = {
    formData: {},
    fieldErrors: {},
    termsAccepted: false,
    showPassword: {}
  };

  /**
   * Initialize form data
   */
  public componentDidMount(): void {
    const initialFormData: Record<string, string> = {};
    const initialShowPassword: Record<string, boolean> = {};
    
    this.props.fields.forEach(field => {
      initialFormData[field.id] = field.value || '';
      if (field.type === 'password') {
        initialShowPassword[field.id] = false;
      }
    });
    
    this.setState({ 
      formData: initialFormData,
      showPassword: initialShowPassword
    });
  }

  /**
   * Handle field change
   */
  private handleFieldChange = (fieldId: string, value: string): void => {
    const { onFieldChange } = this.props;
    
    this.setState(prevState => ({
      formData: {
        ...prevState.formData,
        [fieldId]: value
      },
      fieldErrors: {
        ...prevState.fieldErrors,
        [fieldId]: ''
      }
    }));
    
    if (onFieldChange) {
      onFieldChange(fieldId, value);
    }
  };

  /**
   * Handle field blur (validation)
   */
  private handleFieldBlur = (field: IRegistrationFormField): void => {
    const value = this.state.formData[field.id] || '';
    const error = this.validateField(field, value);
    
    this.setState(prevState => ({
      fieldErrors: {
        ...prevState.fieldErrors,
        [field.id]: error || ''
      }
    }));
  };

  /**
   * Validate field
   */
  private validateField = (field: IRegistrationFormField, value: string): string | null => {
    if (field.required && !value.trim()) {
      return `${field.label} is required`;
    }
    
    if (field.validation) {
      const { minLength, maxLength, pattern, custom } = field.validation;
      
      if (minLength && value.length < minLength) {
        return `${field.label} must be at least ${minLength} characters`;
      }
      
      if (maxLength && value.length > maxLength) {
        return `${field.label} must not exceed ${maxLength} characters`;
      }
      
      if (pattern && !new RegExp(pattern).test(value)) {
        return `${field.label} format is invalid`;
      }
      
      if (custom) {
        return custom(value);
      }
    }
    
    return null;
  };

  /**
   * Toggle password visibility
   */
  private togglePasswordVisibility = (fieldId: string): void => {
    this.setState(prevState => ({
      showPassword: {
        ...prevState.showPassword,
        [fieldId]: !prevState.showPassword[fieldId]
      }
    }));
  };

  /**
   * Handle terms change
   */
  private handleTermsChange = (): void => {
    const { onTermsChange } = this.props;
    
    this.setState(prevState => ({
      termsAccepted: !prevState.termsAccepted
    }));
    
    if (onTermsChange) {
      onTermsChange(!this.state.termsAccepted);
    }
  };

  /**
   * Handle submit
   */
  private handleSubmit = (event: React.FormEvent): void => {
    event.preventDefault();
    
    const { onSubmit, fields, showTermsCheckbox } = this.props;
    const { formData, termsAccepted } = this.state;
    
    // Validate all fields
    const fieldErrors: Record<string, string> = {};
    let isValid = true;
    
    fields.forEach(field => {
      const error = this.validateField(field, formData[field.id] || '');
      if (error) {
        fieldErrors[field.id] = error;
        isValid = false;
      }
    });
    
    // Check terms acceptance
    if (showTermsCheckbox && !termsAccepted) {
      isValid = false;
    }
    
    this.setState({ fieldErrors });
    
    if (isValid && onSubmit) {
      onSubmit(formData);
    }
  };

  /**
   * Handle social signup
   */
  private handleSocialSignup = (provider: ISocialProvider): void => {
    const { onSocialSignup } = this.props;
    
    if (onSocialSignup) {
      onSocialSignup(provider);
    }
    
    if (provider.onClick) {
      provider.onClick();
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IRegistrationLayoutProps): boolean => {
    if (!props.theme) {
      console.warn('RegistrationLayout: theme prop is required');
      return false;
    }
    
    if (!props.fields || props.fields.length === 0) {
      console.warn('RegistrationLayout: fields prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Get layout styles
   */
  private getLayoutStyles = (): React.CSSProperties => {
    const { theme, variant, background } = this.props;
    
    const baseStyles = createAuthLayoutStyles(theme, {
      variant: variant || 'centered'
    });
    
    return {
      ...baseStyles,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    };
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme, variant } = this.props;
    
    const variantStyles: Record<string, React.CSSProperties> = {
      centered: {
        width: '100%',
        maxWidth: '480px',
        padding: theme.spacing.lg
      },
      split: {
        width: '50%',
        maxWidth: '600px',
        padding: theme.spacing.xl
      },
      card: {
        width: '100%',
        maxWidth: '520px',
        backgroundColor: theme.colors.background.primary,
        borderRadius: theme.radius.xl,
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        padding: theme.spacing.xl
      },
      minimal: {
        width: '100%',
        maxWidth: '400px',
        padding: theme.spacing.lg
      }
    };
    
    return variantStyles[variant || 'centered'] || variantStyles.centered;
  };

  /**
   * Render logo
   */
  private renderLogo = (): React.ReactNode => {
    const { theme, logo } = this.props;
    
    if (!logo) return null;
    
    return (
      <Container variant="default" style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: theme.spacing.xl
      }}>
        {logo}
      </Container>
    );
  };

  /**
   * Render header
   */
  private renderHeader = (): React.ReactNode => {
    const { theme, title, subtitle } = this.props;
    
    return (
      <Container variant="default" style={{
        textAlign: 'center',
        marginBottom: theme.spacing.xl
      }}>
        {title && (
          <Text
            theme={theme}
            variant="h3"
            weight="bold"
            color="primary"
            style={{ marginBottom: theme.spacing.sm }}
          >
            {title}
          </Text>
        )}
        {subtitle && (
          <Text
            theme={theme}
            variant="body1"
            color="secondary"
            style={{ lineHeight: 1.6 }}
          >
            {subtitle}
          </Text>
        )}
      </Container>
    );
  };

  /**
   * Render form field
   */
  private renderFormField = (field: IRegistrationFormField): React.ReactNode => {
    const { theme } = this.props;
    const { formData, fieldErrors, showPassword } = this.state;
    const value = formData[field.id] || '';
    const error = fieldErrors[field.id] || this.props.formErrors?.[field.id];
    
    return (
      <div key={field.id} style={{ marginBottom: theme.spacing.lg }}>
        {/* Label */}
        <Text
          theme={theme}
          variant="body2"
          weight="medium"
          color="primary"
          style={{ marginBottom: theme.spacing.sm }}
        >
          {field.label}
          {field.required && (
            <span style={{ color: theme.colors.semantic?.error || '#ef4444' }}> *</span>
          )}
        </Text>
        
        {/* Input */}
        <div style={{ position: 'relative' }}>
          <Input
            theme={theme}
            type={field.type === 'password' && showPassword[field.id] ? 'text' : field.type}
            value={value}
            placeholder={field.placeholder}
            onChange={(e) => this.handleFieldChange(field.id, e.target.value)}
            onBlur={() => this.handleFieldBlur(field)}
            style={{
              width: '100%',
              borderColor: error ? theme.colors.semantic?.error || '#ef4444' : undefined
            }}
          />
          
          {/* Password toggle */}
          {field.type === 'password' && (
            <Button
              theme={theme}
              variant="ghost"
              size="sm"
              onClick={() => this.togglePasswordVisibility(field.id)}
              style={{
                position: 'absolute',
                right: theme.spacing.sm,
                top: '50%',
                transform: 'translateY(-50%)',
                padding: theme.spacing.xs,
                minWidth: 'auto'
              }}
            >
              {showPassword[field.id] ? '👁️' : '👁️‍🗨️'}
            </Button>
          )}
        </div>
        
        {/* Error */}
        {error && (
          <Text
            theme={theme}
            variant="caption"
            color="error"
            style={{ marginTop: theme.spacing.xs }}
          >
            {error}
          </Text>
        )}
      </div>
    );
  };

  /**
   * Render social signup
   */
  private renderSocialSignup = (): React.ReactNode => {
    const { theme, socialProviders, showSocialSignup } = this.props;
    
    if (!showSocialSignup || !socialProviders || socialProviders.length === 0) {
      return null;
    }
    
    return (
      <div style={{ marginBottom: theme.spacing.lg }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: theme.spacing.md
        }}>
          <div style={{
            flex: 1,
            height: '1px',
            backgroundColor: theme.colors.border.primary
          }} />
          <Text
            theme={theme}
            variant="body2"
            color="tertiary"
            style={{ margin: `0 ${theme.spacing.md}` }}
          >
            OR
          </Text>
          <div style={{
            flex: 1,
            height: '1px',
            backgroundColor: theme.colors.border.primary
          }} />
        </div>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing.sm
        }}>
          {socialProviders.map(provider => (
            <Button
              key={provider.id}
              theme={theme}
              variant="outline"
              size="md"
              onClick={() => this.handleSocialSignup(provider)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: theme.spacing.sm,
                borderColor: theme.colors.border.primary,
                backgroundColor: theme.colors.background.primary
              }}
            >
              <span style={{ fontSize: theme.typography.fontSize.md }}>
                {provider.icon}
              </span>
              <Text
                theme={theme}
                variant="body2"
                color="primary"
              >
                Continue with {provider.name}
              </Text>
            </Button>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render terms checkbox
   */
  private renderTermsCheckbox = (): React.ReactNode => {
    const { theme, showTermsCheckbox, termsText, termsLink, privacyLink } = this.props;
    const { termsAccepted } = this.state;
    
    if (!showTermsCheckbox) return null;
    
    return (
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.lg
      }}>
        <input
          type="checkbox"
          checked={termsAccepted}
          onChange={this.handleTermsChange}
          style={{
            marginTop: '2px'
          }}
        />
        <Text
          theme={theme}
          variant="body2"
          color="secondary"
          style={{ lineHeight: 1.5 }}
        >
          {termsText}
          {termsLink && (
            <a
              href={termsLink}
              style={{
                color: theme.colors.brand?.['500'] || '#3b82f6',
                textDecoration: 'none',
                marginLeft: theme.spacing.xs
              }}
            >
              Terms of Service
            </a>
          )}
          {privacyLink && (
            <>
              <span> and </span>
              <a
                href={privacyLink}
                style={{
                  color: theme.colors.brand?.['500'] || '#3b82f6',
                  textDecoration: 'none',
                  marginLeft: theme.spacing.xs
                }}
              >
                Privacy Policy
              </a>
            </>
          )}
        </Text>
      </div>
    );
  };

  /**
   * Render footer
   */
  private renderFooter = (): React.ReactNode => {
    const { theme, loginText, loginLink } = this.props;
    
    if (!loginText) return null;
    
    return (
      <div style={{
        textAlign: 'center',
        marginTop: theme.spacing.lg
      }}>
        <Text
          theme={theme}
          variant="body2"
          color="secondary"
        >
          {loginText}
          {loginLink && (
            <a
              href={loginLink}
              style={{
                color: theme.colors.brand?.['500'] || '#3b82f6',
                textDecoration: 'none',
                marginLeft: theme.spacing.xs,
                fontWeight: theme.typography.fontWeight.semibold
              }}
            >
              Sign in
            </a>
          )}
        </Text>
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      submitText,
      loading,
      background,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const layoutTheme = this.getTheme();

    // Generate styles
    const layoutStyles = this.getLayoutStyles();
    const containerStyles = this.getContainerStyles();

    // Combine class names
    const combinedClassName = [
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        className={combinedClassName}
        testId={testId}
        style={layoutStyles}
      >
        {/* Background */}
        {background}
        
        {/* Container */}
        <Container variant="default" style={containerStyles}>
          {/* Logo */}
          {this.renderLogo()}
          
          {/* Header */}
          {this.renderHeader()}
          
          {/* Form */}
          <Container variant="default" as="form" onSubmit={this.handleSubmit}>
            {/* Form Fields */}
            {this.props.fields.map(field => 
              this.renderFormField(field)
            )}
            
            {/* Terms Checkbox */}
            {this.renderTermsCheckbox()}
            
            {/* Submit Button */}
            <Button
              theme={theme}
              variant="primary"
              size="lg"
              type="submit"
              loading={loading}
              disabled={loading}
              style={{
                width: '100%',
                marginBottom: theme.spacing.lg
              }}
            >
              <Text variant="body2">{submitText}</Text>
            </Button>
          </Container>
          
          {/* Social Signup */}
          {this.renderSocialSignup()}
          
          {/* Footer */}
          {this.renderFooter()}
        </Container>
      </Container>
    );
  }
}

export default RegistrationLayout;

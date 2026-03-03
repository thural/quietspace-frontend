/**
 * Authentication Forms Interfaces
 * 
 * TypeScript interfaces for authentication form components
 * following enterprise patterns with comprehensive type safety.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Form validation rule types
 */
export interface ValidationRule {
  /** Validation function */
  validate: (value: string) => boolean;
  /** Error message to display */
  message: string;
  /** Whether to validate on blur */
  validateOnBlur?: boolean;
  /** Whether to validate on change */
  validateOnChange?: boolean;
}

/**
 * Form field configuration
 */
export interface FormField {
  /** Field name */
  name: string;
  /** Field label */
  label: string;
  /** Field type */
  type: 'text' | 'email' | 'password' | 'tel' | 'url';
  /** Placeholder text */
  placeholder?: string;
  /** Whether field is required */
  required?: boolean;
  /** Validation rules */
  validation?: ValidationRule[];
  /** Default value */
  defaultValue?: string;
  /** Auto-complete attribute */
  autoComplete?: string;
  /** Additional HTML attributes */
  attributes?: Record<string, any>;
}

/**
 * Form submission state
 */
export interface FormSubmissionState {
  /** Whether form is currently submitting */
  isSubmitting: boolean;
  /** Submission error message */
  submissionError: string | null;
  /** Submission success message */
  submissionSuccess: string | null;
  /** Last submission timestamp */
  lastSubmitted?: number;
}

/**
 * Form validation state
 */
export interface FormValidationState {
  /** Field validation errors */
  errors: Record<string, string>;
  /** Whether form is valid */
  isValid: boolean;
  /** Whether form has been touched */
  isTouched: boolean;
}

/**
 * Login form props
 */
export interface ILoginFormProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Form fields configuration */
  fields: FormField[];
  
  /** Form title */
  title?: string;
  
  /** Form subtitle */
  subtitle?: string;
  
  /** Submit button text */
  submitText?: string;
  
  /** Loading submit text */
  loadingText?: string;
  
  /** Show remember me checkbox */
  showRememberMe?: boolean;
  
  /** Remember me default state */
  rememberMeDefault?: boolean;
  
  /** Show forgot password link */
  showForgotPassword?: boolean;
  
  /** Forgot password link URL */
  forgotPasswordUrl?: string;
  
  /** Show sign up link */
  showSignUp?: boolean;
  
  /** Sign up link URL */
  signUpUrl?: string;
  
  /** Social login providers */
  socialProviders?: SocialLoginProvider[];
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Form submission handler */
  onSubmit: (data: Record<string, any>, rememberMe?: boolean) => Promise<void>;
  
  /** Social login handler */
  onSocialLogin?: (provider: string) => Promise<void>;
  
  /** Forgot password handler */
  onForgotPassword?: () => void;
  
  /** Sign up handler */
  onSignUp?: () => void;
}

/**
 * Registration form props
 */
export interface IRegistrationFormProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Form fields configuration */
  fields: FormField[];
  
  /** Form title */
  title?: string;
  
  /** Form subtitle */
  subtitle?: string;
  
  /** Submit button text */
  submitText?: string;
  
  /** Loading submit text */
  loadingText?: string;
  
  /** Show terms and conditions */
  showTerms?: boolean;
  
  /** Terms and conditions text */
  termsText?: string;
  
  /** Terms and conditions URL */
  termsUrl?: string;
  
  /** Show privacy policy */
  showPrivacy?: boolean;
  
  /** Privacy policy text */
  privacyText?: string;
  
  /** Privacy policy URL */
  privacyUrl?: string;
  
  /** Social login providers */
  socialProviders?: SocialLoginProvider[];
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Form submission handler */
  onSubmit: (data: Record<string, any>, termsAccepted?: boolean, privacyAccepted?: boolean) => Promise<void>;
  
  /** Social login handler */
  onSocialLogin?: (provider: string) => Promise<void>;
  
  /** Terms and conditions handler */
  onTermsClick?: () => void;
  
  /** Privacy policy handler */
  onPrivacyClick?: () => void;
}

/**
 * Password reset form props
 */
export interface IPasswordResetFormProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Form fields configuration */
  fields: FormField[];
  
  /** Form title */
  title?: string;
  
  /** Form subtitle */
  subtitle?: string;
  
  /** Submit button text */
  submitText?: string;
  
  /** Loading submit text */
  loadingText?: string;
  
  /** Show confirmation step */
  showConfirmation?: boolean;
  
  /** Confirmation title */
  confirmationTitle?: string;
  
  /** Confirmation message */
  confirmationMessage?: string;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Form submission handler */
  onSubmit: (data: Record<string, any>) => Promise<void>;
  
  /** Resend confirmation handler */
  onResendConfirmation?: () => Promise<void>;
}

/**
 * Social login provider configuration
 */
export interface SocialLoginProvider {
  /** Provider ID */
  id: string;
  /** Provider name */
  name: string;
  /** Provider icon */
  icon: ReactNode;
  /** Provider color */
  color: string;
  /** Provider hover color */
  hoverColor: string;
  /** Provider disabled state */
  disabled?: boolean;
  /** Provider loading state */
  loading?: boolean;
}

/**
 * Authentication form state
 */
export interface IAuthFormState {
  /** Form field values */
  values: Record<string, any>;
  /** Form validation state */
  validation: FormValidationState;
  /** Form submission state */
  submission: FormSubmissionState;
  /** Remember me state */
  rememberMe: boolean;
  /** Terms accepted state */
  termsAccepted: boolean;
  /** Privacy accepted state */
  privacyAccepted: boolean;
  /** Current form step */
  currentStep: number;
  /** Show password visibility */
  showPassword: Record<string, boolean>;
}

/**
 * Form field component props
 */
export interface IFormFieldProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Field configuration */
  field: FormField;
  
  /** Field value */
  value: string;
  
  /** Field error */
  error?: string;
  
  /** Whether field is disabled */
  disabled?: boolean;
  
  /** Whether field is touched */
  touched?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Value change handler */
  onChange: (name: string, value: string) => void;
  
  /** Blur handler */
  onBlur?: (name: string) => void;
  
  /** Focus handler */
  onFocus?: (name: string) => void;
}

/**
 * Social login button props
 */
export interface ISocialLoginButtonProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Provider configuration */
  provider: SocialLoginProvider;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Click handler */
  onClick: (provider: string) => void;
}

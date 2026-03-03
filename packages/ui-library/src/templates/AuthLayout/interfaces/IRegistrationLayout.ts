import { ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Registration Form Field Interface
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
 * Social Provider Interface
 */
export interface ISocialProvider {
  /** Provider ID */
  id: string;
  /** Provider name */
  name: string;
  /** Provider icon */
  icon: ReactNode;
  /** Provider color */
  color?: string;
  /** On click handler */
  onClick?: () => void;
}

/**
 * Registration Layout Props Interface
 */
export interface IRegistrationLayoutProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Company logo */
  logo?: ReactNode;
  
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
  background?: ReactNode;
  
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
 * Registration Layout State Interface
 */
export interface IRegistrationLayoutState {
  /** Current loading state */
  isLoading: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}

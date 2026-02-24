/**
 * Interface for SignupForm component
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * Props interface for SignupForm component
 */
export interface ISignupFormProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
  
  /** Form submission handler */
  onSubmit?: (formData: ISignupFormFormData) => Promise<void> | void;
  
  /** Input change handler */
  onChange?: (formData: ISignupFormFormData) => void;
  
  /** Navigation to login handler */
  onLoginClick?: () => void;
  
  /** Loading state */
  isLoading?: boolean;
  
  /** Error state */
  error?: string | null;
  
  /** Initial form data */
  initialData?: Partial<ISignupFormFormData>;
  
  /** Form validation errors */
  validationErrors?: Partial<ISignupFormValidationErrors>;
  
  /** Additional CSS classes */
  className?: string;
  
  /** Test ID for testing infrastructure */
  testId?: string;
  
  /** Children elements */
  children?: ReactNode;
}

/**
 * Form data interface for signup form
 */
export interface ISignupFormFormData {
  /** User username */
  username: string;
  
  /** User first name */
  firstname: string;
  
  /** User last name */
  lastname: string;
  
  /** User email */
  email: string;
  
  /** User password */
  password: string;
  
  /** Password confirmation */
  confirmPassword: string;
}

/**
 * Validation errors interface
 */
export interface ISignupFormValidationErrors {
  /** Username validation error */
  username?: string;
  
  /** First name validation error */
  firstname?: string;
  
  /** Last name validation error */
  lastname?: string;
  
  /** Email validation error */
  email?: string;
  
  /** Password validation error */
  password?: string;
  
  /** Confirm password validation error */
  confirmPassword?: string;
}

/**
 * State interface for SignupForm component
 */
export interface ISignupFormState {
  /** Current form data */
  formData: ISignupFormFormData;
  
  /** Loading state */
  isLoading: boolean;
  
  /** Error state */
  error: string | null;
  
  /** Validation errors */
  validationErrors: Partial<ISignupFormValidationErrors>;
  
  /** Form submitted state */
  isSubmitted: boolean;
  
  /** Component mounted state */
  isMounted: boolean;
}

/**
 * Interface for LoginForm component
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming/src/tokens';

/**
 * Props interface for LoginForm component
 */
export interface ILoginFormProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
  
  /** Form submission handler */
  onSubmit?: (formData: ILoginFormFormData) => Promise<void> | void;
  
  /** Input change handler */
  onChange?: (formData: ILoginFormFormData) => void;
  
  /** Navigation to signup handler */
  onSignupClick?: () => void;
  
  /** Loading state */
  isLoading?: boolean;
  
  /** Error state */
  error?: string | null;
  
  /** Initial form data */
  initialData?: Partial<ILoginFormFormData>;
  
  /** Form validation errors */
  validationErrors?: Partial<ILoginFormValidationErrors>;
  
  /** Additional CSS classes */
  className?: string;
  
  /** Test ID for testing infrastructure */
  testId?: string;
  
  /** Children elements */
  children?: ReactNode;
}

/**
 * Form data interface for login form
 */
export interface ILoginFormFormData {
  /** User email or username */
  email: string;
  
  /** User password */
  password: string;
}

/**
 * Validation errors interface
 */
export interface ILoginFormValidationErrors {
  /** Email validation error */
  email?: string;
  
  /** Password validation error */
  password?: string;
}

/**
 * State interface for LoginForm component
 */
export interface ILoginFormState {
  /** Current form data */
  formData: ILoginFormFormData;
  
  /** Loading state */
  isLoading: boolean;
  
  /** Error state */
  error: string | null;
  
  /** Validation errors */
  validationErrors: Partial<ILoginFormValidationErrors>;
  
  /** Form submitted state */
  isSubmitted: boolean;
  
  /** Component mounted state */
  isMounted: boolean;
}

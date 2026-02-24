/**
 * Interface for SignupForm component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for signup form props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * 
 * @author QuietSpace Team
 * @version 3.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Registration data interface
 * 
 * Defines the structure for user registration data
 * with explicit typing for enterprise validation.
 */
export interface IRegistrationData {
  /** User username for registration */
  username: string;
  
  /** User first name for registration */
  firstname: string;
  
  /** User last name for registration */
  lastname: string;
  
  /** User email address for registration */
  email: string;
  
  /** User password for registration */
  password: string;
  
  /** User password confirmation for registration */
  confirmPassword: string;
}

/**
 * Authentication service interface
 * 
 * Defines the contract for authentication services
 * following dependency inversion principle.
 */
export interface IAuthService {
  /**
   * Registers user with provided credentials
   * 
   * @param {IRegistrationData} userData - User registration data
   * @returns {Promise<void>} Promise that resolves on successful registration
   * @throws {Error} When registration fails
   */
  register(userData: IRegistrationData): Promise<void>;
  
  /**
   * Checks if user is currently authenticated
   * 
   * @returns {boolean} True if user is authenticated, false otherwise
   */
  isAuthenticated(): boolean;
  
  /**
   * Gets current authenticated user data
   * 
   * @returns {any} Current user object or null if not authenticated
   */
  getCurrentUser(): any;
}

/**
 * Props interface for SignupForm component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 */
export interface ISignupFormProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;
  
  /** Authentication service instance - optional for dependency injection */
  authService?: IAuthService;
  
  /** Additional CSS classes for custom styling */
  className?: string;
  
  /** Test ID for testing infrastructure */
  testId?: string;
  
  /** On successful registration callback */
  onSignupSuccess?: (user: any) => void;
  
  /** On registration error callback */
  onSignupError?: (error: Error) => void;
  
  /** Show login link in form */
  showLoginLink?: boolean;
  
  /** On login click callback */
  onLoginClick?: () => void;
  
  /** Initial form data for pre-filling */
  initialData?: Partial<IRegistrationData>;
  
  /** Form submission handler */
  onSubmit?: (formData: IRegistrationData) => Promise<void> | void;
  
  /** Input change handler */
  onChange?: (formData: IRegistrationData) => void;
  
  /** Loading state override */
  isLoading?: boolean;
  
  /** Error state override */
  error?: string | null;
  
  /** Form validation errors */
  validationErrors?: Partial<ISignupFormValidationErrors>;
  
  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * Form data interface for signup form
 * 
 * Defines the structure of form data managed
 * by the SignupForm component state.
 */
export interface ISignupFormData {
  /** User username for registration */
  username: string;
  
  /** User first name for registration */
  firstname: string;
  
  /** User last name for registration */
  lastname: string;
  
  /** User email address for registration */
  email: string;
  
  /** User password for registration */
  password: string;
  
  /** User password confirmation for registration */
  confirmPassword: string;
}

/**
 * Validation errors interface
 * 
 * Defines the structure for field validation errors
 * with optional properties for flexible error handling.
 */
export interface ISignupFormValidationErrors {
  /** Username validation error message */
  username?: string;
  
  /** First name validation error message */
  firstname?: string;
  
  /** Last name validation error message */
  lastname?: string;
  
  /** Email validation error message */
  email?: string;
  
  /** Password validation error message */
  password?: string;
  
  /** Confirm password validation error message */
  confirmPassword?: string;
}

/**
 * State interface for SignupForm component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for registration flow.
 */
export interface ISignupFormState {
  /** Current form data */
  formData: ISignupFormData;
  
  /** Registration in progress state */
  isLoading: boolean;
  
  /** Registration error state */
  isError: boolean;
  
  /** Error message for display */
  error: string | null;
  
  /** Field-specific validation errors */
  fieldErrors: Partial<ISignupFormValidationErrors>;
  
  /** Form submitted state for validation tracking */
  isSubmitted: boolean;
  
  /** Component mounted state for safety */
  isMounted: boolean;
}

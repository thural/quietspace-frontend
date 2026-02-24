/**
 * Interface for LoginContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for login container props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - Business logic integration patterns
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Authentication credentials interface
 * 
 * Defines the structure for user authentication data
 * with explicit typing for enterprise validation.
 */
export interface IAuthCredentials {
  /** User email address for authentication */
  email: string;

  /** User password for authentication */
  password: string;
}

/**
 * Authentication service interface
 * 
 * Defines the contract for authentication services
 * following dependency inversion principle.
 */
export interface IAuthService {
  /**
   * Authenticates user with provided credentials
   * 
   * @param {IAuthCredentials} credentials - User authentication data
   * @returns {Promise<void>} Promise that resolves on successful authentication
   * @throws {Error} When authentication fails
   */
  authenticate(credentials: IAuthCredentials): Promise<void>;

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
 * Form data interface for login container
 * 
 * Defines the structure of form data managed
 * by the LoginContainer component state.
 */
export interface IFormData {
  /** User email or username */
  email: string;

  /** User password */
  password: string;
}

/**
 * Validation errors interface
 * 
 * Defines the structure for field validation errors
 * with optional properties for flexible error handling.
 */
export interface IValidationErrors {
  /** Email validation error message */
  email?: string;

  /** Password validation error message */
  password?: string;
}

/**
 * Props interface for LoginContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for authentication.
 */
export interface ILoginContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Authentication service instance - optional for dependency injection */
  authService?: IAuthService;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** On successful login callback */
  onLoginSuccess?: (user: any) => void;

  /** On login error callback */
  onLoginError?: (error: Error) => void;

  /** Show signup link in form */
  showSignupLink?: boolean;

  /** On signup click callback */
  onSignupClick?: () => void;

  /** Form data change handler */
  onChange?: (formData: IFormData) => void;

  /** Initial form data for pre-filling */
  initialData?: Partial<IFormData>;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for LoginContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for authentication flow.
 */
export interface ILoginContainerState {
  /** Current form data */
  formData: IFormData;

  /** Authentication in progress state */
  isAuthenticating: boolean;

  /** Authentication error state */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Field-specific validation errors */
  validationErrors: Partial<IValidationErrors>;
}

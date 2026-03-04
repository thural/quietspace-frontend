/**
 * Interface for PureSignupForm component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure signup form props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - No business logic dependencies
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Form data interface for pure signup form
 * 
 * Defines the structure of form data passed to parent
 * for business logic processing.
 */
export interface IFormData {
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
export interface IValidationErrors {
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
 * Props interface for PureSignupForm component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureSignupFormProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Form submission handler - REQUIRED for business logic */
  onSignupSubmit: (formData: IFormData) => Promise<void>;

  /** Input change handler for parent state management */
  onInputChange?: (formData: IFormData) => void;

  /** Validation error handler */
  onValidationError?: (errors: IValidationErrors) => void;

  /** Show login link in form */
  showLoginLink?: boolean;

  /** On login click callback */
  onLoginClick?: () => void;

  /** Loading state from parent */
  isLoading?: boolean;

  /** Error state from parent */
  error?: string | null;

  /** Error state flag from parent */
  isError?: boolean;

  /** Validation errors from parent */
  validationErrors?: Partial<IValidationErrors>;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PureSignupForm component
 * 
 * Pure UI component state - only manages UI-specific state
 * like validation errors that are generated locally.
 */
export interface IPureSignupFormState {
  /** Field-specific validation errors generated locally */
  fieldErrors: Partial<IValidationErrors>;
}

/**
 * Interface for PureCommentForm component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure comment form props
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
 * Form data interface for pure comment form
 * 
 * Defines the structure of form data passed to parent
 * for business logic processing.
 */
export interface IFormData {
  /** Comment text content */
  text: string;
}

/**
 * Validation errors interface
 * 
 * Defines the structure for field validation errors
 * with optional properties for flexible error handling.
 */
export interface IValidationErrors {
  /** Comment text validation error message */
  text?: string;
}

/**
 * Props interface for PureCommentForm component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureCommentFormProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Form submission handler - REQUIRED for business logic */
  onSubmit: (formData: IFormData) => Promise<void>;

  /** Input change handler for parent state management */
  onInputChange?: (formData: IFormData) => void;

  /** Validation error handler */
  onValidationError?: (errors: IValidationErrors) => void;

  /** Show cancel button in form */
  showCancelButton?: boolean;

  /** Cancel button handler */
  onCancel?: () => void;

  /** Loading state from parent */
  isLoading?: boolean;

  /** Error state from parent */
  error?: string | null;

  /** Error state flag from parent */
  isError?: boolean;

  /** Form validation errors from parent */
  validationErrors?: Partial<IValidationErrors>;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PureCommentForm component
 * 
 * Pure UI component state - only manages UI-specific state
 * like validation errors that are generated locally.
 */
export interface IPureCommentFormState {
  /** Field-specific validation errors generated locally */
  fieldErrors: Partial<IValidationErrors>;
}

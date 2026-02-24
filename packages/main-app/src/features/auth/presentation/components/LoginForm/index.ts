/**
 * LoginForm Component - Enterprise Class-Based Implementation
 * 
 * Enterprise-grade login form component with class-based architecture,
 * @emotion/css styling, and comprehensive theme integration.
 * 
 * Refactored to follow 2025-2026 style standards with:
 * - Composable style functions (base + variants + sizes)
 * - Direct theme access pattern (zero utility function overhead)
 * - Proper directory structure with interfaces/styles separation
 * - Java-style documentation and explicit typing
 * 
 * @author QuietSpace Frontend Team
 * @version 3.0.0
 * @since 2026-02-24
 */

import LoginForm from './LoginForm';

export default LoginForm;
export type {
  ILoginFormProps,
  ILoginFormState,
  ILoginFormFormData,
  ILoginFormValidationErrors,
  IAuthCredentials,
  IAuthService
} from './interfaces.ts';
export {
  base,
  variants,
  sizes,
  createLoginFormStyles,
  title,
  formField,
  buttonContainer,
  primaryButton,
  secondaryButton,
  secondaryText,
  errorMessage,
  validationError,
  createButtonStyles,
  createTextStyles
} from './styles/index.ts';

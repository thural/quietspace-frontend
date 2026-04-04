/**
 * Interfaces barrel export for LoginForm component
 * 
 * Provides clean public API exports for LoginForm interfaces
 * following revolutionary atomic architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Base interface - display-only functionality
export type {
  IBaseLoginFormProps,
  IAuthCredentials,
  ILoginFormFormData,
  ILoginFormValidationErrors
} from './ILoginForm.base';

// Interactive interface - adds interaction handlers
export type {
  IInteractiveLoginFormProps
} from './ILoginForm.interactive';

// Unified interface - complete functionality
export type {
  ILoginFormProps
} from './ILoginForm.ts';

// Legacy exports for backward compatibility
export type {
  ILoginFormState,
  IAuthService
} from './ILoginForm.backup';

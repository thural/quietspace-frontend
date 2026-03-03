/**
 * Authentication Forms - Molecule Components
 * 
 * Enterprise-grade authentication form components with validation,
 * social login, and comprehensive user experience features.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Authentication form components
export { default as LoginForm } from './LoginForm';
export { default as RegistrationForm } from './RegistrationForm';
export { default as PasswordResetForm } from './PasswordResetForm';

// Type exports
export type {
  ILoginFormProps,
  IRegistrationFormProps,
  IPasswordResetFormProps,
  IAuthFormState,
  FormField,
  ValidationRule,
  FormSubmissionState,
  FormValidationState,
  SocialLoginProvider,
  IFormFieldProps,
  ISocialLoginButtonProps
} from './interfaces/AuthenticationForms.types';

// Style exports
export {
  createAuthFormStyles,
  createFormHeaderStyles,
  createFormFieldStyles,
  createFormActionsStyles,
  createFormLinksStyles,
  createSocialLoginStyles,
  createFormFooterStyles,
  createTermsPrivacyStyles,
  createConfirmationStyles
} from './styles/AuthenticationForms.styles';

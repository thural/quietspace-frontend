/**
 * SignupForm Component Export
 * 
 * Barrel export for SignupForm component with enterprise architecture
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import SignupForm from './SignupForm';

// Export component as default
export default SignupForm;

// Export types for consumers
export type { ISignupFormProps, ISignupFormState, ISignupFormFormData, ISignupFormValidationErrors } from './interfaces';

// Export styles for advanced customization
export * from './styles';

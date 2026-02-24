/**
 * LoginForm Component Export
 * 
 * Barrel export for LoginForm component with enterprise architecture
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2026-02-20
 */

import LoginForm from './LoginForm';

// Export component as default
export default LoginForm;

// Export types for consumers
export type { ILoginFormProps, ILoginFormState, ILoginFormFormData, ILoginFormValidationErrors } from './interfaces';

// Export styles for advanced customization
export * from './styles';

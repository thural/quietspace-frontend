/**
 * LoginForm Component - Revolutionary Atomic Architecture
 * 
 * Complete LoginForm component with atomic architecture patterns.
 * Provides backward compatibility while using new unified implementation.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Import unified component for complete functionality
import LoginForm from './LoginForm.unified';

// Import legacy types for backward compatibility
import type {
    ILoginFormProps as LegacyLoginFormProps,
    ILoginFormState as LegacyLoginFormState,
    ILoginFormFormData as LegacyLoginFormFormData,
    ILoginFormValidationErrors as LegacyLoginFormValidationErrors,
    IAuthCredentials as LegacyAuthCredentials,
    IAuthService as LegacyAuthService
} from './interfaces';

// Re-export unified component as default
export default LoginForm;

// Re-export all types for backward compatibility
export type {
    LegacyLoginFormProps as ILoginFormProps,
    LegacyLoginFormState as ILoginFormState,
    LegacyLoginFormFormData as ILoginFormFormData,
    LegacyLoginFormValidationErrors as ILoginFormValidationErrors,
    LegacyAuthCredentials as IAuthCredentials,
    LegacyAuthService as IAuthService
};

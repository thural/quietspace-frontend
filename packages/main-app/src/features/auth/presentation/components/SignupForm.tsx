/**
 * SignupForm Component - Revolutionary Atomic Architecture
 * 
 * Complete SignupForm component with atomic architecture patterns.
 * Provides backward compatibility while using new unified implementation.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Import unified component for complete functionality
import SignupForm from './SignupForm.unified';

// Import legacy types for backward compatibility
import type {
    ISignupFormProps as LegacySignupFormProps,
    ISignupFormState as LegacySignupFormState,
    IRegistrationData as LegacyRegistrationData,
    ISignupFormValidationErrors as LegacySignupFormValidationErrors,
    IAuthService as LegacyAuthService
} from './interfaces';

// Re-export unified component as default
export default SignupForm;

// Re-export all types for backward compatibility
export type {
    LegacySignupFormProps as ISignupFormProps,
    LegacySignupFormState as ISignupFormState,
    LegacyRegistrationData as IRegistrationData,
    LegacySignupFormValidationErrors as ISignupFormValidationErrors,
    LegacyAuthService as IAuthService
};

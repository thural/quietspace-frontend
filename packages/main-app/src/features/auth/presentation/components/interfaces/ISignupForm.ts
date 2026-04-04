/**
 * Unified SignupForm Component Interface
 * 
 * Complete SignupForm interface combining base and interactive patterns
 * for full registration functionality with maximum reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IBaseSignupFormProps,
    IRegistrationData,
    ISignupFormFormData,
    ISignupFormValidationErrors
} from './ISignupForm.base';
import type {
    IInteractiveSignupFormProps
} from './ISignupForm.interactive';

/**
 * Unified SignupForm component interface
 * Combines base and interactive interfaces for complete functionality
 */
export interface ISignupFormProps extends
    IBaseSignupFormProps,
    IInteractiveSignupFormProps {
    /** Additional state overrides for external control */
    isLoading?: boolean;
    error?: string | null;
    validationErrors?: Partial<ISignupFormValidationErrors>;
}

// Re-export all types for convenience
export type {
    IBaseSignupFormProps,
    IInteractiveSignupFormProps,
    IRegistrationData,
    ISignupFormFormData,
    ISignupFormValidationErrors
};

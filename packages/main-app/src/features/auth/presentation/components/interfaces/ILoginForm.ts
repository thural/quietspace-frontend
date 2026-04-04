/**
 * Unified LoginForm Component Interface
 * 
 * Complete LoginForm interface combining base and interactive patterns
 * for full authentication functionality with maximum reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IBaseLoginFormProps,
    IAuthCredentials,
    ILoginFormFormData,
    ILoginFormValidationErrors
} from './ILoginForm.base';
import type {
    IInteractiveLoginFormProps
} from './ILoginForm.interactive';

/**
 * Unified LoginForm component interface
 * Combines base and interactive interfaces for complete functionality
 */
export interface ILoginFormProps extends
    IBaseLoginFormProps,
    IInteractiveLoginFormProps {
    /** Additional state overrides for external control */
    isLoading?: boolean;
    error?: string | null;
    validationErrors?: Partial<ILoginFormValidationErrors>;
}

// Re-export all types for convenience
export type {
    IBaseLoginFormProps,
    IInteractiveLoginFormProps,
    IAuthCredentials,
    ILoginFormFormData,
    ILoginFormValidationErrors
};

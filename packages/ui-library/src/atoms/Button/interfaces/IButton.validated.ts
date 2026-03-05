/**
 * Validated Button Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IValidationConfig,
    IStateConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseButtonProps } from './IButton.base';

/**
 * Validated Button Component Props - Single Responsibility: Validated Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseButtonProps with validation capabilities
 * - IBaseButtonProps: All display functionality including state and accessibility
 * - IValidationConfig: enabled, required, rules, validator, validateOnChange, validateOnBlur, showErrors, errorMessage, onValidationSuccess, onValidationError
 * - IStateConfig: Additional state management for validation
 * - Component-specific: validated, validationState, validationMessage, showValidationMessage
 */
export interface IValidatedButtonProps extends
    IBaseButtonProps,
    IValidationConfig,
    IStateConfig {
    // Inherits ALL validation functionality from generalized interfaces
    // Inherits ALL state functionality from IStateConfig

    // Component-specific validation extensions
    /** Whether button validation is active */
    validated?: boolean;

    /** Validation state override */
    validationState?: 'valid' | 'invalid' | 'pending' | 'warning';

    /** Validation message override */
    validationMessage?: string;

    /** Whether to show validation message */
    showValidationMessage?: boolean;

    /** Validation debounce in milliseconds */
    validationDebounce?: number;

    /** Validation trigger */
    validateOn?: 'change' | 'blur' | 'submit' | 'manual' | 'click';

    /** Custom validation icon */
    validationIcon?: React.ReactNode;

    /** Whether to prevent click when invalid */
    preventClickWhenInvalid?: boolean;

    /** Validation callback before click */
    onBeforeValidate?: () => Promise<boolean> | boolean;

    /** Validation failure callback */
    onValidationFailure?: (error: string) => void;
}

/**
 * Validated Input Component Interface
 * 
 * Revolutionary atomic interface with generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IValidationConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseInputProps } from './IInput.base';

/**
 * Validated Input Component Props - Single Responsibility: Validation Display
 * Uses generalized interfaces for maximum code reuse
 * 
 * PERFECT: Extends BaseInputProps with validation capabilities
 * - IBaseInputProps: All display functionality including event handlers
 * - IValidationConfig: validation rules, error messages, validation state
 * - Component-specific: error, errorText, helperText, showCharacterCount
 */
export interface IValidatedInputProps extends
    IBaseInputProps,
    IValidationConfig {
    // Inherits ALL validation functionality from generalized interfaces
    // Inherits ALL display functionality from IBaseInputProps (including event handlers)

    // Component-specific validation extensions
    /** Whether input has error */
    error?: boolean;

    /** Error message to display */
    errorText?: string;

    /** Helper text to display */
    helperText?: string;

    /** Whether to show character count */
    showCharacterCount?: boolean;

    /** Maximum character count for display */
    maxCharacterCount?: number;

    /** Current character count for display */
    currentCharacterCount?: number;

    // Additional event handlers for validation
    /** Focus handler */
    onFocus?: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Blur handler */
    onBlur?: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Change handler */
    onChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Input handler */
    onInput?: (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

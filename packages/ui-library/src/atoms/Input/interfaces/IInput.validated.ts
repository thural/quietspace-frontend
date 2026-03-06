/**
 * Validated Input Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type {
    IValidationConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseInputProps } from './IInput.base';

/**
 * Validated Input Component Props - Single Responsibility: Validated Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseInputProps with validation capabilities
 * - IBaseInputProps: All display functionality including state, accessibility, and icon config
 * - IValidationConfig: enabled, required, rules, validator, validateOnChange, validateOnBlur, showErrors, errorMessage, onValidationSuccess, onValidationError
 * - Component-specific: Input-specific validation extensions
 */
export interface IValidatedInputProps extends
    IBaseInputProps,
    IValidationConfig {
    // Inherits ALL display functionality from IBaseInputProps
    // Inherits ALL validation functionality from IValidationConfig

    // Input-specific validation extensions
    /** Whether to show character count */
    showCharacterCount?: boolean;

    /** Maximum character count */
    maxCharacters?: number;

    /** Minimum character count */
    minCharacters?: number;

    /** Whether to show validation status icon */
    showValidationIcon?: boolean;

    /** Custom validation icon for valid state */
    validIcon?: ReactNode;

    /** Custom validation icon for invalid state */
    invalidIcon?: ReactNode;

    /** Whether to show helper text */
    showHelperText?: boolean;

    /** Helper text content */
    helperText?: string;

    /** Whether to show error text */
    showErrorText?: boolean;

    /** Custom error text */
    errorText?: string;

    /** Whether to validate on input (real-time) */
    validateOnInput?: boolean;

    /** Whether to validate on focus */
    validateOnFocus?: boolean;

    /** Whether to validate on blur */
    validateOnBlur?: boolean;

    /** Whether to validate on change */
    validateOnChange?: boolean;

    /** Validation start callback */
    onValidationStart?: () => void;

    /** Character count change callback */
    onCharacterCountChange?: (count: number) => void;

    /** Input event callback */
    onInput?: (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => void;

    /** Validation complete callback */
    onValidationComplete?: (isValid: boolean, message: string, value: string | number) => void;

    /** Whether to validate on paste */
    validateOnPaste?: boolean;

    /** Whether to show validation border */
    showValidationBorder?: boolean;

    /** Whether to show validation background */
    showValidationBackground?: boolean;

    /** Validation debounce time in milliseconds */
    validationDebounce?: number;

    /** Whether to prevent invalid input */
    preventInvalidInput?: boolean;

    /** Whether to auto-correct common errors */
    autoCorrect?: boolean;

    /** Whether to show suggestion for corrections */
    showSuggestions?: boolean;

    /** Validation suggestions array */
    suggestions?: string[];

    /** Custom validation message formatter */
    formatValidationMessage?: (message: string, value: string | number) => string;

    /** Whether to validate asynchronously */
    asyncValidation?: boolean;

    /** Async validation function */
    asyncValidator?: (value: string | number) => Promise<boolean | string>;

    /** Async validation timeout in milliseconds */
    asyncValidationTimeout?: number;

    /** Whether to show async validation loading */
    showAsyncValidationLoading?: boolean;

    /** Async validation loading indicator */
    asyncValidationIndicator?: ReactNode;
}

/**
 * Unified Input Component Interfaces
 * 
 * Consolidates interfaces from all input implementations to provide
 * comprehensive enterprise-grade TypeScript definitions.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import { ReactNode, ChangeEvent, FocusEvent, KeyboardEvent } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Input variant options for different visual styles
 * Consolidated from all input implementations
 */
export type InputVariant = 'default' | 'outlined' | 'filled' | 'underlined';

/**
 * Input state options for validation states
 * Consolidated from all input implementations
 */
export type InputState = 'default' | 'error' | 'success' | 'warning';

/**
 * Input type for HTML input element
 * Consolidated from all input implementations
 */
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'textarea';

/**
 * Input component state interface
 * Consolidated from all input implementations
 */
export interface IInputState {
    /** Whether input is focused */
    isFocused?: boolean;
    /** Current character count for character count display */
    characterCount?: number;
    /** Loading state */
    isLoading?: boolean;
    /** Error state */
    hasError?: boolean;
    /** Error details */
    error?: Error | null;
    /** Component mounted state */
    mounted?: boolean;
}

/**
 * Input style configuration options
 * Consolidated from all input implementations
 */
export interface IInputStyleConfig {
    /** Input variant */
    variant?: InputVariant;
    /** Error state */
    error?: boolean;
    /** Disabled state */
    disabled?: boolean;
    /** Focused state */
    focused?: boolean;
    /** Multiline state */
    multiline?: boolean;
    /** Full width state */
    fullWidth?: boolean;
    /** Container style flag */
    container?: boolean;
}

/**
 * Unified Input component props interface
 * 
 * Consolidates all features from various input implementations with
 * enterprise-grade TypeScript support and comprehensive documentation.
 */
export interface IInputProps {
    /** Theme tokens for styling */
    theme: ThemeTokens;

    /** Basic input props */
    type?: InputType;
    placeholder?: string;
    value?: string | number;
    defaultValue?: string | number;
    name?: string;
    id?: string;

    /** Validation and constraints */
    required?: boolean;
    readOnly?: boolean;
    disabled?: boolean;
    maxLength?: number;
    minLength?: number;
    pattern?: string;
    autoComplete?: string;
    autoFocus?: boolean;

    /** Visual options */
    variant?: InputVariant;
    size?: ComponentSize;
    fullWidth?: boolean;
    multiline?: boolean;
    rows?: number;
    minHeight?: string;

    /** State and validation */
    error?: boolean;
    errorText?: string;
    helperText?: string;
    loading?: boolean;
    showCharacterCount?: boolean;

    /** Content and adornments */
    label?: ReactNode;
    startAdornment?: ReactNode;
    endAdornment?: ReactNode;

    /** Theme and styling */
    className?: string;
    testId?: string;
    inputProps?: Record<string, any>;

    /** Event handlers */
    onChange?: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    handleChange?: (value: string) => void;
    onFocus?: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onBlur?: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onCtrlEnter?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
    onMouseEnter?: (event: React.MouseEvent<HTMLInputElement>) => void;
    onMouseLeave?: (event: React.MouseEvent<HTMLInputElement>) => void;
    onClick?: (event: React.MouseEvent<Element, MouseEvent>) => void;

    /** Additional HTML attributes */
    [key: string]: any;
}

/**
 * Legacy InputProps for backward compatibility
 * @deprecated Use IInputProps instead
 */
export interface InputProps extends Omit<IInputProps, 'theme'> {
    theme?: ThemeTokens;
}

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
 */
export type InputVariant = 'default' | 'outlined' | 'filled';

/**
 * Input state options for validation states
 */
export type InputState = 'default' | 'error' | 'success' | 'warning';

/**
 * Input component state interface
 */
export interface IInputState {
    /** Whether the input is focused */
    isFocused?: boolean;
    /** Current character count for character count display */
    characterCount?: number;
    /** Loading state */
    isLoading?: boolean;
    /** Error state */
    hasError?: boolean;
}

/**
 * Input style configuration options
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
    /** Basic input props */
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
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
    theme: ThemeTokens;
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

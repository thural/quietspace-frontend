/**
 * TextInput Component Index
 * 
 * Clean exports for TextInput component following enterprise patterns.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Props for TextInput component
 */
export interface ITextInputProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;

    /** Current value of the text input */
    value?: string;

    /** Change handler callback */
    handleChange?: (value: string) => void;

    /** Minimum height of the textarea */
    minHeight?: number;

    /** Maximum character count */
    maxLength?: number;

    /** Minimum character count */
    minLength?: number;

    /** Placeholder text */
    placeholder?: string;

    /** Disabled state */
    disabled?: boolean;

    /** Additional CSS class name */
    className?: string;

    /** Input variant type */
    variant?: 'textarea' | 'input';

    /** Input name attribute */
    name?: string;

    /** Test ID for testing */
    testId?: string;
}

export { default as TextInput } from './TextInput';

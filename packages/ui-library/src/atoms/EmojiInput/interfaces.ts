/**
 * EmojiInput Component Interfaces
 * 
 * Defines interfaces for the EmojiInput component with proper
 * theme prop pattern and comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode } from 'react';
import { BaseComponentProps } from '../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * EmojiInput variant type
 */
export type EmojiInputVariant = 'default' | 'outlined' | 'filled';

/**
 * EmojiInput size type
 */
export type EmojiInputSize = 'sm' | 'md' | 'lg';

/**
 * EmojiInput component props interface
 */
export interface IEmojiInputProps extends BaseComponentProps {
    /** Whether emoji input is enabled */
    isEnabled?: boolean;
    /** Input value */
    value?: string;
    /** Change handler */
    onChange?: (value: string) => void;
    /** Maximum character length */
    maxLength?: number;
    /** Font size for input */
    fontSize?: number;
    /** Enter key handler */
    onEnter?: () => void;
    /** Input variant */
    variant?: EmojiInputVariant;
    /** Input size */
    size?: EmojiInputSize;
    /** Placeholder text */
    placeholder?: string;
    /** Disabled state */
    disabled?: boolean;
    /** Forwarded ref */
    forwardedRef?: React.Ref<any>;
}

export default IEmojiInputProps;

import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ReactNode, RefObject } from 'react';

/**
 * Size variants for EmojiInput component
 */
export type EmojiInputSize = 'sm' | 'md' | 'lg';

/**
 * Variant types for EmojiInput component
 */
export type EmojiInputVariant = 'default' | 'outlined' | 'filled';

/**
 * Props for EmojiInput component
 * 
 * Enterprise input component with emoji support and comprehensive theme integration.
 * Provides seamless emoji input experience with proper accessibility and validation.
 * 
 * @author QuietSpace UI Library Team
 * @version 2.0.0
 * @since 2023-01-01
 * @example
 * ```tsx
 * <EmojiInput 
 *   value={message}
 *   onChange={setMessage}
 *   placeholder="Type a message..."
 *   size="md"
 *   variant="outlined"
 *   theme={theme}
 *   maxLength={255}
 * />
 * ```
 */
export interface IEmojiInputEnterpriseProps {
    /** Current input value */
    value?: string;
    
    /** Change event handler */
    onChange?: (value: string) => void;
    
    /** Maximum character length */
    maxLength?: number;
    
    /** Font size for input text */
    fontSize?: number;
    
    /** Enter key press handler */
    onEnter?: () => void;
    
    /** Input variant style */
    variant?: EmojiInputVariant;
    
    /** Input size variant */
    size?: EmojiInputSize;
    
    /** Placeholder text */
    placeholder?: string;
    
    /** Disabled state */
    disabled?: boolean;
    
    /** Enable/disable emoji functionality */
    isEnabled?: boolean;
    
    /** Forwarded ref for DOM access */
    forwardedRef?: RefObject<HTMLInputElement>;
    
    /** Custom CSS class name */
    className?: string;
    
    /** Test ID for testing infrastructure */
    testId?: string;
    
    /** HTML element ID */
    id?: string;
    
    /** Click event handler */
    onClick?: (event: React.MouseEvent) => void;
    
    /** Custom inline styles */
    style?: React.CSSProperties;
    
    /** Theme tokens injection - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    
    /** Child elements for additional content */
    children?: ReactNode;
}

/**
 * State interface for EmojiInput component
 */
export interface IEmojiInputEnterpriseState {
    /** Component mounted state */
    mounted: boolean;
    
    /** Internal focus state */
    isFocused: boolean;
    
    /** Internal error state */
    error?: Error | null;
}

/**
 * Default props for EmojiInput component
 */
export interface IEmojiInputEnterpriseDefaultProps {
    isEnabled: boolean;
    maxLength: number;
    fontSize: number;
    size: EmojiInputSize;
    variant: EmojiInputVariant;
    placeholder: string;
}

/**
 * Unified Button Component Interfaces
 * 
 * Consolidates interfaces from all button implementations
 * to provide comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode, Ref, RefObject } from 'react';
import { BaseComponentProps } from '../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Component size type
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Button variant type
 */
export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark';

/**
 * Button type for HTML button element
 */
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Unified Button component props interface
 * Combines features from all button implementations
 */
export interface IButtonProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
    /** Button content */
    children?: ReactNode;
    /** Button variant for different styles */
    variant?: ButtonVariant;
    /** Button size */
    size?: ComponentSize;
    /** Make button full width */
    fullWidth?: boolean;
    /** HTML button type */
    type?: ButtonType;
    /** Disable button */
    disabled?: boolean;
    /** Show loading state */
    loading?: boolean;
    /** Use outlined style */
    outlined?: boolean;
    /** Use gradient style */
    gradient?: boolean;
    /** Use rounded corners */
    rounded?: boolean;
    /** Ref for DOM access */
    ref?: RefObject<HTMLButtonElement>;
    /** Unique identifier */
    id?: string;
    /** Theme object for token access */
    theme?: ThemeTokens;
    /** Click handler */
    onClick?: (event: React.MouseEvent) => void;
    /** Focus handler */
    onFocus?: (event: React.FocusEvent) => void;
    /** Blur handler */
    onBlur?: (event: React.FocusEvent) => void;
    /** Mouse enter handler */
    onMouseEnter?: (event: MouseEvent) => void;
    /** Mouse leave handler */
    onMouseLeave?: (event: MouseEvent) => void;
}

/**
 * Button component state interface
 */
export interface IButtonState {
    isPressed?: boolean;
    hasFocus?: boolean;
}

export default IButtonProps;

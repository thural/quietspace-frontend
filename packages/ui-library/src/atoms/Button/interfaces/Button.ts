/**
 * Consolidated Button Component Interfaces
 * 
 * Unified TypeScript interfaces for the Button component that consolidates
 * all features from atoms/Button, components/Button, and components/interactive/Button
 * implementations with comprehensive JSDoc documentation.
 * 
 * @author QuietSpace UI Library
 * @version 3.0.0
 */

import { ThemeTokens } from "@quiet-space/core-theming";
import { BaseComponentProps } from "../../../types";
import type { ComponentSize, ComponentVariant } from "../../../utils/types";
import type { RefObject, ReactNode } from 'react';

/**
 * Button variant options for different visual styles
 */
export type ButtonVariant = ComponentVariant | 'primary' | 'secondary' | 'tertiary' | 'danger' | 'warning' | 'success' | 'info' | 'outline' | 'ghost';

/**
 * Button size options using standardized component sizes
 */
export type ButtonSize = ComponentSize;

/**
 * Button state interface for component lifecycle management
 */
export interface IButtonState {
    /** Internal loading state for async operations */
    isInternalLoading?: boolean;
    /** Error information if button action fails */
    error?: Error | null;
    /** Additional error details from React error boundary */
    errorInfo?: any;
}

/**
 * Button style configuration options
 */
export interface IButtonStyleConfig {
    /** Custom background color override */
    backgroundColor?: string;
    /** Custom border color override */
    borderColor?: string;
    /** Custom text color override */
    textColor?: string;
    /** Custom border radius override */
    customRadius?: string;
    /** Whether to show hover effects */
    showHover?: boolean;
    /** Custom transition duration */
    transitionDuration?: string;
    /** Custom border width */
    borderWidth?: string;
    /** Custom shadow intensity */
    shadowIntensity?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * Button animation options
 */
export type ButtonAnimation = 'none' | 'scale' | 'slide' | 'fade' | 'bounce';

/**
 * Button shape options
 */
export type ButtonShape = 'default' | 'pill' | 'square' | 'rounded';

/**
 * Consolidated Button component props interface
 * 
 * Merges all features from atoms/Button, components/Button, and components/interactive/Button
 * implementations with enterprise-grade TypeScript support and comprehensive documentation.
 */
export interface IButtonProps extends Omit<BaseComponentProps, 'ref' | 'id'> {
    /** Button variant for visual styling */
    variant?: ButtonVariant;
    /** Button size using ComponentSize enum */
    size?: ButtonSize;
    /** Whether button takes full width of container */
    fullWidth?: boolean;
    /** Whether button has rounded corners */
    rounded?: boolean;
    /** Whether button has outlined style */
    outlined?: boolean;
    /** Whether button has gradient background */
    gradient?: boolean;
    /** Whether button is in loading state */
    loading?: boolean;
    /** Whether button is disabled */
    disabled?: boolean;
    /** Button type for form submission */
    type?: 'button' | 'submit' | 'reset';
    /** URL for link buttons (renders as anchor) */
    href?: string;
    /** Link target for anchor buttons */
    target?: '_blank' | '_self' | '_parent' | '_top';
    /** Link relationship for anchor buttons */
    rel?: string;
    /** React ref for DOM element access */
    ref?: RefObject<HTMLButtonElement | HTMLAnchorElement>;
    /** Unique identifier for the button */
    id?: string;
    /** Theme tokens object for styling */
    theme?: ThemeTokens;
    /** Click handler for button */
    onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /** Focus handler for button */
    onFocus?: (event: React.FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /** Blur handler for button */
    onBlur?: (event: React.FocusEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /** Keyboard handler for button */
    onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /** Mouse enter handler */
    onMouseEnter?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /** Mouse leave handler */
    onMouseLeave?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /** Style configuration options */
    styleConfig?: IButtonStyleConfig;
    /** Custom CSS class names */
    className?: string;
    /** Test ID for testing purposes */
    testId?: string;
    /** Button content */
    children?: ReactNode;
    /** Button text content (alternative to children) */
    text?: string;
    /** Text variant for button text */
    textVariant?: 'caption' | 'body2' | 'body1' | 'h6' | 'h5' | 'h4' | 'h3' | 'h2' | 'h1';
    /** Text color override */
    textColor?: 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info' | 'inherit';
    /** ARIA label for accessibility */
    ariaLabel?: string;
    /** ARIA describedby for accessibility */
    ariaDescribedBy?: string;
    /** Whether button is pressed (for toggle buttons) */
    pressed?: boolean;
    /** Auto focus on mount */
    autoFocus?: boolean;
    /** Form association */
    form?: string;
    /** Form action */
    formAction?: string;
    /** Form method */
    formMethod?: string;
    /** Form no validate */
    formNoValidate?: boolean;
    /** Form target */
    formTarget?: string;

    // Interactive Button features
    /** Button animation type */
    animation?: ButtonAnimation;
    /** Button shape variant */
    shape?: ButtonShape;
    /** Whether button shows loading spinner */
    showSpinner?: boolean;
    /** Custom loading text */
    loadingText?: string;
    /** Button icon position */
    iconPosition?: 'left' | 'right' | 'only';
    /** Button elevation/shadow */
    elevation?: 'none' | 'sm' | 'md' | 'lg';
    /** Whether button has active state */
    active?: boolean;
    /** Button group association */
    buttonGroup?: string;
    /** Submit handler for form buttons */
    onSubmit?: (event: React.FormEvent<HTMLButtonElement>) => void;
}

/**
 * Legacy ButtonProps interface for backward compatibility
 * @deprecated Use IButtonProps instead
 */
export interface ButtonProps extends IButtonProps { }

/**
 * Button component theme tokens interface
 */
export interface IButtonThemeTokens {
    /** Button size mappings */
    sizes: {
        xs: { height: string; padding: string; fontSize: string };
        sm: { height: string; padding: string; fontSize: string };
        md: { height: string; padding: string; fontSize: string };
        lg: { height: string; padding: string; fontSize: string };
        xl: { height: string; padding: string; fontSize: string };
    };
    /** Button variant colors */
    variants: {
        primary: { background: string; text: string; border: string };
        secondary: { background: string; text: string; border: string };
        tertiary: { background: string; text: string; border: string };
        danger: { background: string; text: string; border: string };
        warning: { background: string; text: string; border: string };
        success: { background: string; text: string; border: string };
        info: { background: string; text: string; border: string };
    };
    /** Default colors */
    colors: {
        primary: string;
        text: string;
        background: string;
        border: string;
        disabled: string;
        loading: string;
    };
}

/**
 * Button Component Interfaces - Revolutionary Atomic Architecture
 * 
 * Consolidated interfaces using revolutionary atomic patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Export all interfaces for backward compatibility
export type {
    IBaseButtonProps,
    IInteractiveButtonProps,
    IAnimatedButtonProps,
    IDataButtonProps,
    IButtonProps
} from './index';

export type {
    ButtonVariant,
    ButtonType,
    ButtonShape
} from './IButton.base';

/**
 * Legacy Button component state interface
 * @deprecated Use atomic component states instead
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
 * Legacy Button style configuration interface
 * @deprecated Use atomic component configs instead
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
 * Legacy Button animation options
 * @deprecated Use IAnimationConfig from component-patterns instead
 */
export type ButtonAnimation = 'none' | 'scale' | 'slide' | 'fade' | 'bounce';

/**
 * Legacy Button shape options
 * @deprecated Use ButtonShape from IButton.base instead
 */
export type ButtonShapeLegacy = 'default' | 'pill' | 'square' | 'rounded';

/**
 * Button component theme tokens interface
 * @deprecated Use theme system with atomic components instead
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

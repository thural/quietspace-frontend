/**
 * Button Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for Button component following
 * enterprise patterns with responsive design and accessibility.
 * 
 * Refactored to use clean theme access without fallbacks and
 * framework-agnostic @emotion/css dependency.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { BaseComponentProps, ComponentVariant } from '../../../utils/types';
import type { ButtonAnimation, ButtonShape } from '../interfaces/Button';

/**
 * Component size type
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Get transition value from theme
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} properties - CSS properties to transition
 * @param {string} duration - Optional duration override
 * @param {string} easing - Optional easing override
 * @returns {string} Transition string
 */
const getTransition = (theme: ThemeTokens, properties: string, duration?: string, easing?: string): string => {
    const durationValue = duration || theme.animation.duration.fast;
    const easingValue = easing || theme.animation.easing.ease;
    return `${properties} ${durationValue} ${easingValue}`;
};

/**
 * Get focus styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} color - Focus color
 * @returns {string} Focus styles
 */
const getFocusStyles = (theme: ThemeTokens, color: string): string => css`
    outline: 2px solid ${color};
    outline-offset: 2px;
`;

/**
 * Get button variant styles
 * @param {ComponentVariant} variant - Button variant
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} Variant styles
 */
const getButtonVariantStyles = (variant: ComponentVariant, theme: ThemeTokens): string => {
    const variantStyles = {
        primary: css`
            background-color: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
        `,
        secondary: css`
            background-color: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
        `,
        success: css`
            background-color: ${theme.colors.semantic.success};
            color: ${theme.colors.text.inverse};
        `,
        warning: css`
            background-color: ${theme.colors.semantic.warning};
            color: ${theme.colors.text.inverse};
        `,
        danger: css`
            background-color: ${theme.colors.semantic.error};
            color: ${theme.colors.text.inverse};
        `,
        info: css`
            background-color: ${theme.colors.semantic.info};
            color: ${theme.colors.text.inverse};
        `,
        light: css`
            background-color: ${theme.colors.background.tertiary};
            color: ${theme.colors.text.primary};
        `,
        dark: css`
            background-color: ${theme.colors.text.primary};
            color: ${theme.colors.text.inverse};
        `
    };

    return variantStyles[variant] || variantStyles.primary;
};

/**
 * Get size styles
 * @param {ComponentSize} size - Component size
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} Size styles
 */
const getSizeStyles = (size: ComponentSize, theme: ThemeTokens): string => {
    const sizeStyles = {
        xs: css`
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.xs};
        `,
        sm: css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.sm};
        `,
        md: css`
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
        `,
        lg: css`
            padding: ${theme.spacing.lg} ${theme.spacing.xl};
            font-size: ${theme.typography.fontSize.lg};
        `,
        xl: css`
            padding: ${theme.spacing.xl} ${theme.spacing['3xl']};
            font-size: ${theme.typography.fontSize.xl};
        `
    };

    return sizeStyles[size] || sizeStyles.md;
};

/**
 * Create button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Button variant
 * @param {ComponentSize} size - Button size
 * @param {Object} options - Additional options
 * @returns {string} CSS string for button styling
 */
export const createButtonStyles = (
    theme: ThemeTokens,
    variant: ComponentVariant = 'primary',
    size: ComponentSize = 'md',
    options?: {
        fullWidth?: boolean;
        rounded?: boolean;
        outlined?: boolean;
        gradient?: boolean;
        disabled?: boolean;
    }
): string => {
    const baseStyles = css`
        box-sizing: border-box;
        border: none;
        cursor: pointer;
        font-family: inherit;
        ${getTransition(theme, 'all', 'fast', 'ease')};
        outline: none;
        border-radius: ${theme.radius.md};
        
        ${options?.disabled && css`
            opacity: 0.6;
            cursor: not-allowed;
        `}
        
        &:focus:not(:disabled) {
            ${getFocusStyles(theme, theme.colors.brand[500])}
        }
        
        ${getButtonVariantStyles(variant, theme)}
        ${getSizeStyles(size, theme)}
        
        ${options?.fullWidth && css`
            width: 100%;
        `}
        
        ${options?.rounded && css`
            border-radius: 9999px;
        `}
        
        ${options?.outlined && css`
            background: transparent;
            border: ${theme.border.sm} solid ${theme.colors.brand[500]};
            color: ${theme.colors.brand[500]};
        `}
        
        ${options?.gradient && css`
            background: linear-gradient(45deg, ${theme.colors.brand[500]}, ${theme.colors.brand[600]});
            color: ${theme.colors.text.inverse};
            border: none;
        `}
        
        &:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: ${theme.shadows.sm};
        }
        
        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `;

    return baseStyles;
};

/**
 * Get button animation styles
 * @param {ButtonAnimation} animation - Animation type
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} Animation styles
 */
export const getButtonAnimationStyles = (animation: ButtonAnimation, theme: ThemeTokens): string => {
    const animationStyles = {
        none: '',
        scale: css`
            &:hover:not(:disabled) {
                transform: scale(1.05);
            }
            &:active:not(:disabled) {
                transform: scale(0.95);
            }
        `,
        slide: css`
            &:hover:not(:disabled) {
                transform: translateY(-2px);
            }
            &:active:not(:disabled) {
                transform: translateY(0);
            }
        `,
        fade: css`
            &:hover:not(:disabled) {
                opacity: 0.8;
            }
            &:active:not(:disabled) {
                opacity: 0.6;
            }
        `,
        bounce: css`
            &:hover:not(:disabled) {
                animation: bounce 0.6s ease-in-out;
            }
            @keyframes bounce {
                0%, 20%, 53%, 80%, 100% {
                    transform: translateY(0);
                }
                40%, 43% {
                    transform: translateY(-8px);
                }
                70% {
                    transform: translateY(-4px);
                }
                90% {
                    transform: translateY(-2px);
                }
            }
        `
    };

    return animationStyles[animation] || animationStyles.none;
};

/**
 * Get button shape styles
 * @param {ButtonShape} shape - Button shape
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} Shape styles
 */
export const getButtonShapeStyles = (shape: ButtonShape, theme: ThemeTokens): string => {
    const shapeStyles = {
        default: css`
            border-radius: ${theme.radius.md};
        `,
        pill: css`
            border-radius: 9999px;
        `,
        square: css`
            border-radius: 0;
        `,
        rounded: css`
            border-radius: ${theme.radius.lg};
        `
    };

    return shapeStyles[shape] || shapeStyles.default;
};

/**
 * Get button elevation styles
 * @param {'none' | 'sm' | 'md' | 'lg'} elevation - Elevation level
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} Elevation styles
 */
export const getButtonElevationStyles = (elevation: 'none' | 'sm' | 'md' | 'lg', theme: ThemeTokens): string => {
    const elevationStyles = {
        none: '',
        sm: css`box-shadow: ${theme.shadows.sm};`,
        md: css`box-shadow: ${theme.shadows.md};`,
        lg: css`box-shadow: ${theme.shadows.lg};`
    };

    return elevationStyles[elevation] || elevationStyles.none;
};

/**
 * Get loading spinner styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} Loading spinner styles
 */
export const getLoadingSpinnerStyles = (theme: ThemeTokens): string => css`
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid ${theme.colors.text.inverse};
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;

/**
 * Create comprehensive button styles with all interactive features
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Button variant
 * @param {ComponentSize} size - Button size
 * @param {Object} options - Style options
 * @returns {string} Complete button styles
 */
export const createInteractiveButtonStyles = (
    theme: ThemeTokens,
    variant: ComponentVariant = 'primary',
    size: ComponentSize = 'md',
    options: {
        fullWidth?: boolean;
        rounded?: boolean;
        outlined?: boolean;
        gradient?: boolean;
        disabled?: boolean;
        loading?: boolean;
        animation?: ButtonAnimation;
        shape?: ButtonShape;
        elevation?: 'none' | 'sm' | 'md' | 'lg';
        active?: boolean;
    } = {}
): string => {
    const baseStyles = createButtonStyles(theme, variant, size, options);
    const animationStyles = options.animation ? getButtonAnimationStyles(options.animation, theme) : '';
    const shapeStyles = options.shape ? getButtonShapeStyles(options.shape, theme) : '';
    const elevationStyles = options.elevation ? getButtonElevationStyles(options.elevation, theme) : '';
    const activeStyles = options.active ? css`
        transform: scale(0.98);
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
    ` : '';

    return css`
        ${baseStyles}
        ${animationStyles}
        ${shapeStyles}
        ${elevationStyles}
        ${activeStyles}
        
        ${options.loading && css`
            pointer-events: none;
            opacity: 0.7;
            
            .button-loading-spinner {
                ${getLoadingSpinnerStyles(theme)}
                margin-right: 8px;
            }
        `}
    `;
};


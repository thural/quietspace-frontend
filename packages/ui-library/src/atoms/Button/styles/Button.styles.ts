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

// Legacy export for backward compatibility
/** @deprecated Use createButtonStyles instead */
export const createButtonStylesLegacy = (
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
    // This maintains the old SerializedStyles return type for compatibility
    return createButtonStyles(theme, variant, size, options);
};

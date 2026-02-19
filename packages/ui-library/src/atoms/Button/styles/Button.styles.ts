/**
 * Button Component Styles
 * 
 * Emotion CSS styles for Button component with multiple variants.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css, SerializedStyles } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';
import { BaseComponentProps, ComponentVariant } from '../../../utils/types';

/**
 * Component size type
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Get transition value from theme
 * 
 * @param theme - ThemeTokens object
 * @param properties - CSS properties to transition
 * @param duration - Optional duration override
 * @param easing - Optional easing override
 * @returns Transition string
 */
const getTransition = (theme: ThemeTokens, properties: string, duration?: string, easing?: string): string => {
    const durationValue = duration || theme.animation.duration.fast;
    const easingValue = easing || theme.animation.easing.ease;
    return `${properties} ${durationValue} ${easingValue}`;
};

/**
 * Get focus styles
 * 
 * @param theme - ThemeTokens object
 * @param color - Focus color
 * @returns Focus styles
 */
const getFocusStyles = (theme: ThemeTokens, color: string): SerializedStyles => {
    return css`
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
    `;
};

/**
 * Get button variant styles
 * 
 * @param variant - Button variant
 * @param theme - ThemeTokens object
 * @returns Variant styles
 */
const getButtonVariantStyles = (variant: ComponentVariant, theme: ThemeTokens): SerializedStyles => {
    const variantStyles = {
        primary: css`
            background-color: ${theme.colors.brand[500]};
            color: white;
        `,
        secondary: css`
            background-color: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
        `,
        success: css`
            background-color: ${theme.colors.semantic.success};
            color: white;
        `,
        warning: css`
            background-color: ${theme.colors.semantic.warning};
            color: white;
        `,
        danger: css`
            background-color: ${theme.colors.semantic.error};
            color: white;
        `,
        info: css`
            background-color: ${theme.colors.semantic.info};
            color: white;
        `,
        light: css`
            background-color: ${theme.colors.background.tertiary};
            color: ${theme.colors.text.primary};
        `,
        dark: css`
            background-color: ${theme.colors.text.primary};
            color: white;
        `
    };

    return variantStyles[variant] || variantStyles.primary;
};

/**
 * Get size styles
 * 
 * @param size - Component size
 * @param theme - ThemeTokens object
 * @returns Size styles
 */
const getSizeStyles = (size: ComponentSize, theme: ThemeTokens): SerializedStyles => {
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
): SerializedStyles => {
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
            ${getFocusStyles(theme, 'brand.500')}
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
            color: white;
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

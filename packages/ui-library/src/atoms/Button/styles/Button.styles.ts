/**
 * Button Component Styles
 * 
 * Emotion CSS styles for the Button component with multiple variants.
 */

import { css, SerializedStyles } from '@emotion/react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { BaseComponentProps, ComponentVariant } from '../../../utils/types';

/**
 * Component size type
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
import {
    getSpacing,
    getColor,
    getTypography,
    getRadius,
    getBorderWidth
} from '@quiet-space/core-theming';

/**
 * Get transition value from theme
 */
const getTransition = (theme: ThemeTokens, properties: string, duration?: string, easing?: string): string => {
    if (!theme) return `${properties} 0.2s ease`;
    const durationValue = duration || theme?.animation?.duration?.fast || '0.2s';
    const easingValue = easing || theme?.animation?.easing?.ease || 'ease';
    return `${properties} ${durationValue} ${easingValue}`;
};

/**
 * Get focus styles
 */
const getFocusStyles = (theme: ThemeTokens, color: string): SerializedStyles => {
    return css`
        outline: 2px solid ${getColor(theme, color)};
        outline-offset: 2px;
    `;
};

/**
 * Get button variant styles
 */
const getButtonVariantStyles = (variant: ComponentVariant, theme: ThemeTokens): SerializedStyles => {
    const variantStyles: Record<ComponentVariant, SerializedStyles> = {
        primary: css`
            background-color: ${getColor(theme, 'brand.500')};
            color: ${getColor(theme, 'white')};
        `,
        secondary: css`
            background-color: ${getColor(theme, 'gray.100')};
            color: ${getColor(theme, 'gray.900')};
        `,
        danger: css`
            background-color: ${getColor(theme, 'error.500')};
            color: ${getColor(theme, 'white')};
        `,
        success: css`
            background-color: ${getColor(theme, 'success.500')};
            color: ${getColor(theme, 'white')};
        `,
        warning: css`
            background-color: ${getColor(theme, 'warning.500')};
            color: ${getColor(theme, 'white')};
        `,
        info: css`
            background-color: ${getColor(theme, 'info.500')};
            color: ${getColor(theme, 'white')};
        `,
        light: css`
            background-color: ${getColor(theme, 'gray.50')};
            color: ${getColor(theme, 'gray.900')};
        `,
        dark: css`
            background-color: ${getColor(theme, 'gray.900')};
            color: ${getColor(theme, 'white')};
        `
    };

    return variantStyles[variant] || variantStyles.primary;
};

/**
 * Get size styles
 */
const getSizeStyles = (size: ComponentSize, theme: ThemeTokens): SerializedStyles => {
    const sizeStyles: Record<ComponentSize, SerializedStyles> = {
        xs: css`
            padding: ${getSpacing(theme, 'xs') as string} ${getSpacing(theme, 'sm') as string};
            font-size: ${getTypography(theme, 'xs') as string};
        `,
        sm: css`
            padding: ${getSpacing(theme, 'sm') as string} ${getSpacing(theme, 'md') as string};
            font-size: ${getTypography(theme, 'sm') as string};
        `,
        md: css`
            padding: ${getSpacing(theme, 'md') as string} ${getSpacing(theme, 'lg') as string};
            font-size: ${getTypography(theme, 'md') as string};
        `,
        lg: css`
            padding: ${getSpacing(theme, 'lg') as string} ${getSpacing(theme, 'xl') as string};
            font-size: ${getTypography(theme, 'lg') as string};
        `,
        xl: css`
            padding: ${getSpacing(theme, 'xl') as string} ${getSpacing(theme, '2xl') as string};
            font-size: ${getTypography(theme, 'xl') as string};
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
            border-radius: ${getRadius(theme, 'full')};
        `}
        
        ${options?.outlined && css`
            background: transparent;
            border: ${getBorderWidth(theme, 'sm')} solid;
        `}
        
        ${options?.gradient && css`
            background: linear-gradient(45deg, ${getColor(theme, 'brand.500')}, ${getColor(theme, 'brand.600')});
            color: white;
            border: none;
        `}
    `;

    return baseStyles;
};

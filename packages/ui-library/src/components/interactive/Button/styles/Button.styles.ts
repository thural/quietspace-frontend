/**
 * Button Component Styles
 * 
 * Emotion CSS styles for Button component with multiple variants.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentVariant, ComponentSize } from '../../../types';

/**
 * Creates button styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {ComponentVariant} variant - Button variant
 * @param {ComponentSize} size - Button size
 * @param {object} options - Additional button options
 * @param {boolean} options.fullWidth - Whether button should be full width
 * @param {boolean} options.rounded - Whether button should be rounded
 * @param {boolean} options.outlined - Whether button should be outlined
 * @param {boolean} options.gradient - Whether button should have gradient
 * @param {boolean} options.disabled - Whether button is disabled
 * @returns {string} CSS string for styling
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
    // Size styles
    const sizeStyles = {
        xs: css`padding: ${theme.spacing.xs} ${theme.spacing.xs}; font-size: ${theme.typography.fontSize.xs};`,
        sm: css`padding: ${theme.spacing.sm} ${theme.spacing.sm}; font-size: ${theme.typography.fontSize.sm};`,
        md: css`padding: ${theme.spacing.md} ${theme.spacing.md}; font-size: ${theme.typography.fontSize.base};`,
        lg: css`padding: ${theme.spacing.lg} ${theme.spacing.lg}; font-size: ${theme.typography.fontSize.lg};`,
        xl: css`padding: ${theme.spacing.xl} ${theme.spacing.xl}; font-size: ${theme.typography.fontSize.xl};`
    };

    // Variant styles
    const variantStyles = {
        primary: css`
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            &:hover:not(:disabled) {
                background: ${theme.colors.brand[600]};
            }
        `,
        secondary: css`
            background: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
            border: ${theme.border.sm} solid ${theme.colors.border.medium};
            &:hover:not(:disabled) {
                background: ${theme.colors.background.tertiary};
            }
        `,
        danger: css`
            background: ${theme.colors.semantic.error};
            color: ${theme.colors.text.inverse};
            &:hover:not(:disabled) {
                background: ${theme.colors.semantic.error};
                opacity: 0.8;
            }
        `,
        success: css`
            background: ${theme.colors.semantic.success};
            color: ${theme.colors.text.inverse};
            &:hover:not(:disabled) {
                background: ${theme.colors.semantic.success};
                opacity: 0.8;
            }
        `
    };

    const baseStyles = css`
        box-sizing: border-box;
        border: none;
        cursor: pointer;
        font-family: inherit;
        transition: all ${theme.animation.duration.fast} ${theme.animation.easing.ease};
        outline: none;
        
        ${options?.disabled && css`
            opacity: 0.6;
            cursor: not-allowed;
        `}
        
        &:focus:not(:disabled) {
            box-shadow: 0 0 0 3px ${theme.colors.brand[500]}40;
        }
        
        ${variantStyles[variant as keyof typeof variantStyles]}
        ${sizeStyles[size as keyof typeof sizeStyles]}
        
        ${options?.fullWidth && css`
            width: 100%;
        `}
        
        ${options?.rounded && css`
            border-radius: ${theme.radius.full};
        `}
        
        ${options?.outlined && css`
            background: transparent;
            border: ${theme.border.sm} solid;
            ${variantStyles[variant as keyof typeof variantStyles]}
        `}
        
        ${options?.gradient && css`
            background: linear-gradient(45deg, ${theme.colors.brand[500]}, ${theme.colors.brand[600]});
            color: white;
            border: none;
        `}
    `;

    return baseStyles;
};

/**
 * @deprecated Use createButtonStyles instead
 */
export const createButtonStyles_legacy = createButtonStyles;

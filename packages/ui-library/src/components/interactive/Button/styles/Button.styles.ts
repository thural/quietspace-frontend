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
import { ComponentVariant, ComponentSize } from '../../../types';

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
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            &:hover:not(:disabled) {
                background: ${theme.colors.brand[600]};
            }
        `,
        success: css`
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            &:hover:not(:disabled) {
                background: ${theme.colors.brand[600]};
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

/**
 * Skeleton Component Styles
 * 
 * Emotion CSS styles for Skeleton component with enterprise-grade
 * theming and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { css } from '@emotion/react';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Convert dimensions using theme tokens
 * 
 * @param theme - ThemeTokens object
 * @param value - Dimension value to convert
 * @returns Converted dimension string or undefined
 */
export const convertDimension = (theme: ThemeTokens, value: string | number | undefined): string | undefined => {
    if (typeof value === 'number') return `${value}px`;
    if (typeof value === 'string') return value;
    return undefined;
};

/**
 * Get default dimensions using theme tokens
 * 
 * @param theme - ThemeTokens object
 * @param variant - Skeleton variant
 * @returns Default dimensions object
 */
export const getDefaultDimensions = (theme: ThemeTokens, variant?: string): { width?: string; height?: string } => {
    switch (variant) {
        case 'text':
            return { width: '60%', height: theme.typography.fontSize.base };
        case 'circular':
            return { width: theme.spacing['3xl'], height: theme.spacing['3xl'] };
        case 'rectangular':
        default:
            return { width: '100%', height: theme.spacing.xl };
    }
};

/**
 * Size mapping using theme tokens
 * 
 * @param theme - ThemeTokens object
 * @returns Size mapping record
 */
export const sizeMap = (theme: ThemeTokens): Record<string, { width: string; height: string }> => ({
    xs: { width: theme.spacing.xs, height: theme.spacing.xs },
    sm: { width: theme.spacing.sm, height: theme.spacing.sm },
    md: { width: theme.spacing.md, height: theme.spacing.md },
    lg: { width: theme.spacing.lg, height: theme.spacing.lg },
    xl: { width: theme.spacing.xl, height: theme.spacing.xl }
});

/**
 * Create skeleton container styles using theme tokens
 */
export const createSkeletonContainerStyles = (
    theme: ThemeTokens,
    width?: string | number,
    height?: string | number,
    variant?: string,
    size?: string,
    radius?: string
) => {
    const widthValue = convertDimension(theme, width);
    const heightValue = convertDimension(theme, height);
    const defaultDimensions = getDefaultDimensions(theme, variant);

    // Size-based dimensions using theme tokens
    let sizeStyles = '';
    if (size) {
        const dimensions = sizeMap(theme)[size as keyof ReturnType<typeof sizeMap>];
        if (dimensions) {
            sizeStyles = `
                        width: ${dimensions.width};
                        height: ${dimensions.height};
                    `;
        }
    }

    // Text variant styles
    let textStyles = '';
    if (variant === 'text') {
        textStyles = `
                        height: ${theme.typography.fontSize.base};
                        width: 60%;
                        margin-bottom: ${theme.spacing.sm};
                    `;
    }

    // Border radius styles
    const getRadiusValue = (variant?: string, radius?: string): string => {
        if (radius) return radius;
        if (variant === 'circular') return '50%';
        if (variant === 'rounded') return theme.radius.md;
        return theme.radius.sm;
    };

    const radiusValue = getRadiusValue(variant, radius);

    return css`
            width: ${widthValue || defaultDimensions.width};
            height: ${heightValue || defaultDimensions.height};
            border-radius: ${radiusValue};
            
            ${sizeStyles}
            ${textStyles}
            
            /* Consistent skeleton appearance */
            background: ${theme.colors.background.tertiary};
            animation: skeleton-loading 1.5s ease-in-out infinite;
            
            /* Subtle animation on hover */
            &:hover {
                opacity: 0.8;
            }
            
            @keyframes skeleton-loading {
                0% {
                    opacity: 1;
                }
                50% {
                    opacity: 0.4;
                }
                100% {
                    opacity: 1;
                }
            }
        `;
};

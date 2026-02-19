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
 */
export const convertDimension = (theme: ThemeTokens, value: string | number | undefined): string | undefined => {
    if (typeof value === 'number') return theme.spacing.md;
    return value;
};

/**
 * Get default dimensions using theme tokens
 */
export const getDefaultDimensions = (theme: ThemeTokens, variant?: string): { width?: string; height?: string } => {
    switch (variant) {
        case 'text':
            return { width: '60%', height: theme.typography.fontSize.base };
        case 'circular':
            return { width: theme.spacing.xl, height: theme.spacing.xl };
        case 'rectangular':
        default:
            return { width: '100%', height: theme.spacing.lg };
    }
};

/**
 * Size mapping using theme tokens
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
    // Convert dimensions using theme tokens
    const convertDimension = (value: string | number | undefined): string | undefined => {
        if (typeof value === 'number') return theme.spacing.md;
        return value;
    };

    // Get default dimensions using theme tokens
    const getDefaultDimensions = (variant?: string): { width?: string; height?: string } => {
        switch (variant) {
            case 'text':
                return { width: '60%', height: theme.typography.fontSize.base };
            case 'circular':
                return { width: theme.spacing.xl, height: theme.spacing.xl };
            case 'rectangular':
            default:
                return { width: '100%', height: theme.spacing.lg };
        }
    };

    const widthValue = convertDimension(width);
    const heightValue = convertDimension(height);
    const defaultDimensions = getDefaultDimensions(variant);

    // Size-based dimensions using theme tokens
    let sizeStyles = '';
    if (size) {
        const sizeMap = {
            xs: { width: theme.spacing.xs, height: theme.spacing.xs },
            sm: { width: theme.spacing.sm, height: theme.spacing.sm },
            md: { width: theme.spacing.md, height: theme.spacing.md },
            lg: { width: theme.spacing.lg, height: theme.spacing.lg },
            xl: { width: theme.spacing.xl, height: theme.spacing.xl }
        };
        const dimensions = sizeMap[size];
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
    const getRadiusValue = () => {
        if (variant === 'circular') return theme.radius.round;
        if (variant === 'text') return theme.radius.sm;
        return theme.radius.md;
    };

    return css`
            width: ${widthValue || defaultDimensions.width};
            height: ${heightValue || defaultDimensions.height};
            border-radius: ${getRadiusValue()};
            
            ${sizeStyles}
            ${textStyles}
            
            /* Skeleton appearance styles */
            background: linear-gradient(
                90deg,
                ${theme.colors.background.secondary} 25%,
                ${theme.colors.background.tertiary} 50%,
                ${theme.colors.background.secondary} 75%
            );
            background-size: 200% 100%;
            animation: skeleton-loading 1.5s infinite;
            
            @keyframes skeleton-loading {
                0% {
                    background-position: 200% 0;
                }
                100% {
                    background-position: -200% 0;
                }
            }
            
            /* Subtle animation on hover */
            &:hover {
                opacity: 0.8;
            }
        `;
};

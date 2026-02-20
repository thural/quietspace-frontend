/**
 * Skeleton Component Styles - Enterprise Emotion CSS
 * 
 * Theme-integrated styling for Skeleton component following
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

/**
 * Skeleton variant type
 */
type SkeletonVariant = 'text' | 'circular' | 'rectangular';

/**
 * Skeleton size type
 */
type SkeletonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Creates size mapping using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {Record<SkeletonSize, { width: string; height: string }>} Size mapping object
 */
export const createSkeletonSizeMap = (theme: ThemeTokens): Record<SkeletonSize, { width: string; height: string }> => ({
    xs: { width: theme.spacing.xs, height: theme.spacing.xs },
    sm: { width: theme.spacing.sm, height: theme.spacing.sm },
    md: { width: theme.spacing.md, height: theme.spacing.md },
    lg: { width: theme.spacing.lg, height: theme.spacing.lg },
    xl: { width: theme.spacing.xl, height: theme.spacing.xl }
});

/**
 * Creates skeleton container styles using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string | number | undefined} width - Custom width
 * @param {string | number | undefined} height - Custom height
 * @param {SkeletonVariant} variant - Skeleton variant
 * @param {SkeletonSize} size - Skeleton size
 * @param {string} radius - Custom border radius
 * @returns {string} CSS string for skeleton styling
 */
export const createSkeletonContainerStyles = (
    theme: ThemeTokens,
    width?: string | number,
    height?: string | number,
    variant: SkeletonVariant = 'rectangular',
    size?: SkeletonSize,
    radius?: string
): string => {
    // Convert dimensions using theme tokens
    const convertDimension = (value: string | number | undefined): string | undefined => {
        if (typeof value === 'number') return theme.spacing.md;
        return value;
    };

    // Get default dimensions using theme tokens
    const getDefaultDimensions = (variantType: SkeletonVariant): { width?: string; height?: string } => {
        switch (variantType) {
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
        const sizeMap = createSkeletonSizeMap(theme);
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
    const getRadiusValue = (): string => {
        if (variant === 'circular') return theme.radius.round;
        if (variant === 'text') return theme.radius.sm;
        return radius ?? theme.radius.md;
    };

    return css`
        width: ${widthValue ?? defaultDimensions.width};
        height: ${heightValue ?? defaultDimensions.height};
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

// Legacy exports for backward compatibility
/** @deprecated Use createSkeletonSizeMap instead */
export const sizeMap = (theme: ThemeTokens): Record<string, { width: string; height: string }> => ({
    xs: { width: theme.spacing.xs, height: theme.spacing.xs },
    sm: { width: theme.spacing.sm, height: theme.spacing.sm },
    md: { width: theme.spacing.md, height: theme.spacing.md },
    lg: { width: theme.spacing.lg, height: theme.spacing.lg },
    xl: { width: theme.spacing.xl, height: theme.spacing.xl }
});

/** @deprecated Use createSkeletonContainerStyles instead */
export const createSkeletonContainerStylesLegacy = (
    theme: ThemeTokens,
    width?: string | number,
    height?: string | number,
    variant?: string,
    size?: string,
    radius?: string
) => {
    // Legacy implementation with fallbacks
    const convertDimension = (value: string | number | undefined): string | undefined => {
        if (typeof value === 'number') return theme.spacing.md;
        return value;
    };

    const getDefaultDimensions = (variantType?: string): { width?: string; height?: string } => {
        switch (variantType) {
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

    let sizeStyles = '';
    if (size) {
        const sizeMap = {
            xs: { width: theme.spacing.xs, height: theme.spacing.xs },
            sm: { width: theme.spacing.sm, height: theme.spacing.sm },
            md: { width: theme.spacing.md, height: theme.spacing.md },
            lg: { width: theme.spacing.lg, height: theme.spacing.lg },
            xl: { width: theme.spacing.xl, height: theme.spacing.xl }
        };
        const dimensions = sizeMap[size as keyof typeof sizeMap];
        if (dimensions) {
            sizeStyles = `
                width: ${dimensions.width};
                height: ${dimensions.height};
            `;
        }
    }

    let textStyles = '';
    if (variant === 'text') {
        textStyles = `
                height: ${theme.typography.fontSize.base};
                width: 60%;
                margin-bottom: ${theme.spacing.sm};
            `;
    }

    const getRadiusValue = () => {
        if (variant === 'circular') return theme.radius.round;
        if (variant === 'text') return theme.radius.sm;
        return theme.radius.md;
    };

    return css`
        width: ${widthValue ?? defaultDimensions.width};
        height: ${heightValue ?? defaultDimensions.height};
        border-radius: ${getRadiusValue()};
        
        ${sizeStyles}
        ${textStyles}
        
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
        
        &:hover {
            opacity: 0.8;
        }
    `;
};

/**
 * Enterprise Component Utilities
 * 
 * Modern utility functions for theme integration and component styling
 * that work directly with core-theming system.
 * All theme utilities now imported from @quiet-space/core-theming to eliminate duplication.
 */

import { getColor, getSpacing, getTypography, getRadius, getBorderWidth } from '@quiet-space/core-theming';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
    LayoutProps,
    FlexProps,
    TypographyProps,
    ComponentVariant,
    ComponentSize
} from './types';

// Re-export core-theming utilities for backward compatibility
export { getColor, getSpacing, getTypography, getRadius, getBorderWidth } from '@quiet-space/core-theming';
export type { ThemeTokens } from '@quiet-space/core-theming';

// Direct aliases for backward compatibility - eliminates wrapper overhead
export const getSpacingValue = getSpacing;
export const getColorValue = getColor;
export const getTypographyValue = getTypography;
export const getRadiusValue = getRadius;
export const getBorderWidthValue = getBorderWidth;

/**
 * Get shadow value from theme tokens - simplified utility
 */
export const getShadowValue = (theme: ThemeTokens | undefined, type?: string): string => {
    if (!type) return theme?.shadows.md || '0px 0px 0px rgba(0, 0, 0, 0)';
    if (!theme) return type;
    return theme.shadows[type as keyof typeof theme.shadows] || theme.shadows.md;
};

/**
 * Get transition value from theme tokens - simplified utility
 */
export const getTransitionValue = (
    theme: ThemeTokens | undefined,
    properties: string = 'all',
    duration?: string,
    easing?: string
): string => {
    if (!theme) return `${properties} 0.2s ease`;
    const durationValue = duration || theme?.animation?.duration?.fast || '0.2s';
    const easingValue = easing || theme?.animation?.easing?.ease || 'ease';
    return `${properties} ${durationValue} ${easingValue}`;
};

/**
 * Get breakpoint value from theme tokens - simplified utility
 */
export const getBreakpointValue = (theme: ThemeTokens | undefined, breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'): string => {
    if (!theme?.breakpoints) return '768px'; // fallback

    const breakpointMap = {
        xs: theme.breakpoints.xs || '480px',
        sm: theme.breakpoints.sm || '768px',
        md: theme.breakpoints.md || '1024px',
        lg: theme.breakpoints.lg || '1280px',
        xl: theme.breakpoints.xl || '1440px',
        '2xl': theme.breakpoints['2xl'] || '1920px'
    };

    return breakpointMap[breakpoint] || '768px';
};

/**
 * Get z-index value from theme tokens - simplified utility using fallback values
 */
export const getZIndexValue = (_theme: ThemeTokens | undefined, layer: 'overlay' | 'modal' | 'dropdown' | 'tooltip' | 'notification' | 'mobileOverlay' = 'overlay'): number => {
    const zIndexMap = {
        overlay: 999,
        modal: 1000,
        dropdown: 1001,
        tooltip: 1002,
        notification: 1003,
        mobileOverlay: 998
    };

    return zIndexMap[layer];
};

/**
 * Get radius value with variant support - specialized utility for components
 * Used by Skeleton and other components that need variant-specific radius values
 */
export const getRadiusValueWithVariant = (theme: ThemeTokens | undefined, variant?: string, radius?: string): string => {
    if (variant === 'circular') return theme ? getRadius(theme, 'full') : '50%';
    if (variant === 'text') return theme ? getRadius(theme, 'sm') : '0.25rem';
    return theme ? getRadius(theme, radius || 'md') : '0.5rem';
};

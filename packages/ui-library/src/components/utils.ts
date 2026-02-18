/**
 * Enterprise Component Utilities
 * 
 * Modern utility functions for theme integration and component styling
 * that work directly with core-theming system.
 * All theme utilities now imported from @quiet-space/core-theming to eliminate duplication.
 */

import { getColor, getSpacing, getTypography } from '@quiet-space/core-theming';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
    LayoutProps,
    FlexProps,
    TypographyProps,
    ComponentVariant,
    ComponentSize
} from './types';

// Re-export core-theming utilities for backward compatibility
export { getColor, getSpacing, getTypography } from '@quiet-space/core-theming';
export type { ThemeTokens } from '@quiet-space/core-theming';

// Use core-theming getSpacing directly - this is now an alias for backward compatibility
export const getSpacingValue = getSpacing;

// Use core-theming getColor directly - this is now an alias for backward compatibility
export const getColorValue = getColor;

// Use core-theming getTypography directly - this is now an alias for backward compatibility
export const getTypographyValue = getTypography;

/**
 * Get radius value from theme tokens - simplified utility
 */
export const getRadiusValue = (theme: ThemeTokens | undefined, size?: string): string => {
    if (!size) return theme?.radius.md || '8px';
    if (!theme) return size;
    return theme.radius[size as keyof typeof theme.radius] || size;
};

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
 * Get border width value from theme tokens - simplified utility
 */
export const getBorderWidthValue = (theme: ThemeTokens | undefined, size?: string): string => {
    if (!size) return theme?.border.md || '2px';
    if (!theme) return size;
    return theme.border[size as keyof typeof theme.border] || theme.border.md;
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

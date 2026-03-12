/**
 * Theme Accessor Utilities
 * 
 * Basic theme token accessor functions that provide direct access to
 * theme properties. These functions consolidate duplicated theme access
 * logic from UI library into the core theming module.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/../tokens';

/**
 * Get spacing value from theme tokens or fallback
 */
export const getSpacing = (theme: ThemeTokens, value?: string | number): string => {
    if (value === undefined || value === null) return '0';

    if (typeof value === 'string') {
        // Handle direct token references
        if (theme.spacing[value as keyof typeof theme.spacing]) {
            return theme.spacing[value as keyof typeof theme.spacing];
        }
        return value;
    }

    return `${value}px`;
};

/**
 * Get color value from theme tokens or fallback
 */
export const getColor = (theme: ThemeTokens, colorPath?: string): string => {
    if (!colorPath) return 'inherit';

    // Handle brand colors (e.g., "brand.500")
    if (colorPath.startsWith('brand.')) {
        const shade = colorPath.split('.')[1];
        const brandColors = theme.colors.brand;
        return brandColors[shade as unknown as keyof typeof brandColors] || colorPath;
    }

    // Handle semantic colors
    if (colorPath.startsWith('semantic.')) {
        const semanticType = colorPath.split('.')[1] as keyof typeof theme.colors.semantic;
        return theme.colors.semantic[semanticType] || colorPath;
    }

    // Handle direct color paths
    const parts = colorPath.split('.');
    let colorValue: any = theme.colors;

    for (const part of parts) {
        if (colorValue && typeof colorValue === 'object' && part in colorValue) {
            colorValue = colorValue[part];
        } else {
            return colorPath; // Return original if path not found
        }
    }

    return typeof colorValue === 'string' ? colorValue : colorPath;
};

/**
 * Get typography value from theme tokens
 */
export const getTypography = (theme: ThemeTokens, path?: string): any => {
    if (!path) return theme.typography;

    const parts = path.split('.');
    let typoValue: any = theme.typography;

    for (const part of parts) {
        if (typoValue && typeof typoValue === 'object' && part in typoValue) {
            typoValue = typoValue[part];
        } else {
            return path;
        }
    }

    return typoValue || path;
};

/**
 * Get radius value from theme tokens
 */
export const getRadius = (theme: ThemeTokens, size?: string): string => {
    if (!size) return theme.radius.md;

    if (theme.radius[size as keyof typeof theme.radius]) {
        return theme.radius[size as keyof typeof theme.radius];
    }

    return size;
};

/**
 * Get shadow value from theme tokens
 */
export const getShadow = (theme: ThemeTokens, type?: string): string => {
    if (!type) return theme.shadows.md;

    if (theme.shadows[type as keyof typeof theme.shadows]) {
        return theme.shadows[type as keyof typeof theme.shadows];
    }

    return theme.shadows.md;
};

/**
 * Get animation duration from theme tokens
 */
export const getAnimationDuration = (theme: ThemeTokens, duration?: string): string => {
    if (!duration) return theme.animation.duration.normal;

    if (theme.animation.duration[duration as keyof typeof theme.animation.duration]) {
        return theme.animation.duration[duration as keyof typeof theme.animation.duration];
    }

    return theme.animation.duration.normal;
};

/**
 * Get animation easing from theme tokens
 */
export const getAnimationEasing = (theme: ThemeTokens, easing?: string): string => {
    if (!easing) return theme.animation.easing.ease;

    if (theme.animation.easing[easing as keyof typeof theme.animation.easing]) {
        return theme.animation.easing[easing as keyof typeof theme.animation.easing];
    }

    return theme.animation.easing.ease;
};

/**
 * Get transition value from theme animation tokens
 */
export const getTransition = (
    theme: ThemeTokens,
    properties: string = 'all',
    duration?: string,
    easing?: string
): string => {
    const durationValue = getAnimationDuration(theme, duration);
    const easingValue = getAnimationEasing(theme, easing);
    return `${properties} ${durationValue} ${easingValue}`;
};

/**
 * Get border width value from theme tokens
 */
export const getBorderWidth = (theme: ThemeTokens, size?: string): string => {
    if (!size) return theme.border?.md || '2px';

    if (theme.border[size as keyof typeof theme.border]) {
        return theme.border[size as keyof typeof theme.border];
    }

    return theme.border?.md || '2px';
};

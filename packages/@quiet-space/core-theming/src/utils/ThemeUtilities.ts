/**
 * Theme Utilities
 * 
 * Utility functions for theme operations that should be used
 * across the application instead of duplicate implementations.
 */

import type { ThemeTokens } from '../tokens';
import { ThemeTokenHelper } from '../helpers/ThemeTokenHelper';

/**
 * Create a theme helper instance
 */
export function createThemeHelper(theme: ThemeTokens): ThemeTokenHelper {
    return new ThemeTokenHelper(theme);
}

/**
 * Get spacing value - wrapper for backward compatibility
 */
export function getSpacingValue(theme: ThemeTokens | undefined, key: string): string {
    if (!theme) return '0px';
    const helper = new ThemeTokenHelper(theme);

    // Map common spacing keys to actual theme structure
    const spacingMap: Record<string, keyof ThemeTokens['spacing']> = {
        'xs': 'xs',
        'sm': 'sm',
        'md': 'md',
        'lg': 'lg',
        'xl': 'xl'
    };

    const themeKey = spacingMap[key] ?? 'md';
    return helper.getSpacing(themeKey);
}

/**
 * Get color value - wrapper for backward compatibility
 */
export function getColorValue(theme: ThemeTokens | undefined, path: string): string {
    if (!theme) return '#000000';
    const helper = new ThemeTokenHelper(theme);
    return helper.getColor(path);
}

/**
 * Get typography value - wrapper for backward compatibility
 */
export function getTypographyValue(theme: ThemeTokens | undefined, path: string): string {
    if (!theme) return '16px';
    const helper = new ThemeTokenHelper(theme);
    return helper.getTypography(path);
}

/**
 * Get radius value - wrapper for backward compatibility
 */
export function getRadiusValue(theme: ThemeTokens | undefined, key: string): string {
    if (!theme) return '4px';
    const helper = new ThemeTokenHelper(theme);

    // Map common radius keys to actual theme structure
    const radiusMap: Record<string, keyof ThemeTokens['radius']> = {
        'xs': 'sm',
        'sm': 'md',
        'md': 'lg',
        'lg': 'xl',
        'xl': 'full'
    };

    const themeKey = radiusMap[key] ?? 'md';
    return helper.getRadius(themeKey);
}

/**
 * Get shadow value - wrapper for backward compatibility
 */
export function getShadowValue(theme: ThemeTokens | undefined, key: string): string {
    if (!theme) return 'none';
    const helper = new ThemeTokenHelper(theme);
    return helper.getShadow(key as keyof ThemeTokens['shadows']);
}

/**
 * Get transition value - wrapper for backward compatibility
 */
export function getTransitionValue(theme: ThemeTokens | undefined, properties: string, duration?: string, easing?: string): string {
    if (!theme) return `${properties} 200ms ease-in-out`;
    const helper = new ThemeTokenHelper(theme);
    return helper.getTransition(properties, duration, easing);
}

/**
 * Get border width value - wrapper for backward compatibility
 */
export function getBorderWidthValue(theme: ThemeTokens | undefined, key: string): string {
    if (!theme) return '1px';
    const helper = new ThemeTokenHelper(theme);

    // Map common border keys to actual theme structure
    const borderMap: Record<string, keyof ThemeTokens['border']> = {
        'xs': 'hairline',
        'sm': 'xs',
        'md': 'sm',
        'lg': 'md',
        'xl': 'lg'
    };

    const themeKey = borderMap[key] ?? 'sm';
    return helper.getBorderWidth(themeKey);
}

/**
 * Get z-index value - wrapper for backward compatibility
 */
export function getZIndexValue(theme: ThemeTokens | undefined, value: number): number {
    if (!theme) return value;
    const helper = new ThemeTokenHelper(theme);
    return helper.getZIndex(value);
}

/**
 * Theme validation utility
 */
export function validateTheme(theme: ThemeTokens): boolean {
    const helper = new ThemeTokenHelper(theme);
    return helper.isValid();
}

/**
 * Theme metadata utility
 */
export function getThemeMetadata(theme: ThemeTokens | undefined) {
    const helper = new ThemeTokenHelper(theme || {} as ThemeTokens);
    return helper.getMetadata();
}

/**
 * Theme Utilities
 * 
 * Utility functions for theme operations that should be used
 * across the application instead of duplicate implementations.
 */

import type { ThemeTokens } from '../public/tokens';
import { ThemeTokenHelper } from '../public/helpers/ThemeTokenHelper';
import { spacingKeyMapping, radiusKeyMapping, borderWidthKeyMapping, shadowKeyMapping, THEME_FALLBACKS } from './keyMappings';

// Memoized helper cache to prevent duplicate instantiations
const helperCache = new WeakMap<ThemeTokens, ThemeTokenHelper>();

/**
 * Get or create a memoized theme helper instance
 */
function getOrCreateHelper(theme: ThemeTokens): ThemeTokenHelper {
    let helper = helperCache.get(theme);
    if (!helper) {
        helper = new ThemeTokenHelper(theme);
        helperCache.set(theme, helper);
    }
    return helper;
}

/**
 * Create a theme helper instance
 */
export function createThemeHelper(theme: ThemeTokens): ThemeTokenHelper {
    return getOrCreateHelper(theme);
}

/**
 * Get spacing value - wrapper for backward compatibility
 */
export function getSpacingValue(theme: ThemeTokens | undefined, key: string): string {
    if (!theme) return THEME_FALLBACKS.spacing;
    const helper = getOrCreateHelper(theme);
    const themeKey = spacingKeyMapping(key);
    return helper.getSpacing(themeKey);
}

/**
 * Get color value - wrapper for backward compatibility
 */
export function getColorValue(theme: ThemeTokens | undefined, path: string): string {
    if (!theme) return THEME_FALLBACKS.color;
    const helper = getOrCreateHelper(theme);
    return helper.getColor(path);
}

/**
 * Get typography value - wrapper for backward compatibility
 */
export function getTypographyValue(theme: ThemeTokens | undefined, path: string): string {
    if (!theme) return THEME_FALLBACKS.typography;
    const helper = getOrCreateHelper(theme);
    return helper.getTypography(path);
}

/**
 * Get radius value - wrapper for backward compatibility
 */
export function getRadiusValue(theme: ThemeTokens | undefined, key: string): string {
    if (!theme) return THEME_FALLBACKS.radius;
    const helper = getOrCreateHelper(theme);
    const themeKey = radiusKeyMapping(key);
    return helper.getRadius(themeKey);
}

/**
 * Get shadow value - wrapper for backward compatibility
 */
export function getShadowValue(theme: ThemeTokens | undefined, key: string): string {
    if (!theme) return THEME_FALLBACKS.shadow;
    const helper = getOrCreateHelper(theme);
    const themeKey = shadowKeyMapping(key);
    return helper.getShadow(themeKey);
}

/**
 * Get transition value - wrapper for backward compatibility
 */
export function getTransitionValue(theme: ThemeTokens | undefined, properties: string, duration?: string, easing?: string): string {
    if (!theme) return THEME_FALLBACKS.transition;
    const helper = getOrCreateHelper(theme);
    return helper.getTransition(properties, duration, easing);
}

/**
 * Get border width value - wrapper for backward compatibility
 */
export function getBorderWidthValue(theme: ThemeTokens | undefined, key: string): string {
    if (!theme) return THEME_FALLBACKS.borderWidth;
    const helper = getOrCreateHelper(theme);
    const themeKey = borderWidthKeyMapping(key);
    return helper.getBorderWidth(themeKey);
}

/**
 * Get z-index value - wrapper for backward compatibility
 */
export function getZIndexValue(theme: ThemeTokens | undefined, value: number): number {
    if (!theme) return value;
    const helper = getOrCreateHelper(theme);
    return helper.getZIndex(value);
}

/**
 * Theme validation utility
 */
export function validateTheme(theme: ThemeTokens): boolean {
    const helper = getOrCreateHelper(theme);
    return helper.isValid();
}

/**
 * Theme metadata utility
 */
export function getThemeMetadata(theme: ThemeTokens | undefined) {
    const helper = getOrCreateHelper(theme || {} as ThemeTokens);
    return helper.getMetadata();
}

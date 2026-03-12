/**
 * Key Mapping Utilities
 *
 * Centralized key mapping utilities to eliminate duplication
 * across theme accessor functions. Provides type-safe mapping
 * for common theme token transformations.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';

/**
 * Create a type-safe key mapping utility
 */
export function createKeyMapping<T extends string>(
    mapping: Record<string, T>
): (key: string) => T {
    return (key: string): T => {
        return mapping[key] ?? mapping['md' as keyof typeof mapping] ?? mapping['md' as keyof typeof mapping];
    };
}

/**
 * Common spacing key mapping
 */
export const spacingKeyMapping = createKeyMapping<keyof ThemeTokens['spacing']>({
    'xs': 'xs',
    'sm': 'sm',
    'md': 'md',
    'lg': 'lg',
    'xl': 'xl',
    'xxl': 'xl', // Fallback for larger sizes
    '2xl': 'xl',
    '3xl': 'xl'
});

/**
 * Common radius key mapping
 */
export const radiusKeyMapping = createKeyMapping<keyof ThemeTokens['radius']>({
    'xs': 'sm',
    'sm': 'md',
    'md': 'lg',
    'lg': 'xl',
    'xl': 'full'
});

/**
 * Common border width key mapping
 */
export const borderWidthKeyMapping = createKeyMapping<keyof ThemeTokens['border']>({
    'xs': 'hairline',
    'sm': 'xs',
    'md': 'sm',
    'lg': 'md',
    'xl': 'lg',
    'xxl': 'lg',
    '2xl': 'lg',
    '3xl': 'lg'
});

/**
 * Common shadow key mapping
 */
export const shadowKeyMapping = createKeyMapping<keyof ThemeTokens['shadows']>({
    'xs': 'sm',
    'sm': 'sm',
    'md': 'md',
    'lg': 'lg',
    'xl': 'lg',
    'xxl': 'lg',
    '2xl': 'lg',
    '3xl': 'lg'
});

/**
 * Fallback values for theme tokens
 */
export const THEME_FALLBACKS = {
    spacing: '0px',
    color: '#000000',
    typography: '16px',
    radius: '4px',
    shadow: 'none',
    borderWidth: '1px',
    border: '1px',
    zIndex: 0,
    transition: 'all 200ms ease-in-out'
} as const;

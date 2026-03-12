/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Internal Type Definitions.
 *
 * Internal types for theme system modules.
 * Separated from public API types for better modularity.
 */

import type { ThemeTokens } from './tokens';

/**
 * Internal enhanced theme interface
 */
export interface EnhancedTheme extends ThemeTokens {
    // Computed values storage
    computed?: {
        spacing?: any;
        typography?: any;
        colors?: any;
        shadows?: any;
    };

    // Utility functions storage
    utilities?: {
        getSpacing: (key: keyof ThemeTokens['spacing']) => string;
        getColor: (path: string) => string;
        getTypography: (key: keyof ThemeTokens['typography']) => any;
        getBreakpoint: (key: keyof ThemeTokens['breakpoints']) => string;
        getShadow: (key: keyof ThemeTokens['shadows']) => string;
        getRadius: (key: keyof ThemeTokens['radius']) => string;
        getBorderWidth: (key: keyof ThemeTokens['border']) => string;
        getAnimation: (key: keyof ThemeTokens['animation']) => string;
        getTransition: (properties: string, duration?: string, easing?: string) => string;
        getContrastColor: (color: string) => string;
        lightenColor: (color: string, amount: number) => string;
        darkenColor: (color: string, amount: number) => string;
        validateColor: (color: string) => string;
    };

    // Accessibility features
    accessibility?: {
        contrast: any;
        ratios: any;
    };

    // Computed helper methods
    getSpacing: (key: keyof ThemeTokens['spacing']) => string;
    getColor: (path: string) => string;
    getTypography: (key: keyof ThemeTokens['typography']) => any;
    getBreakpoint: (key: keyof ThemeTokens['breakpoints']) => string;

    // Backward compatibility
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    error: string;
    info: string;
}

/**
 * Theme configuration interface
 */
export interface ThemeConfig {
    name: string;
    version: string;
    tokens: Partial<ThemeTokens>;
    extends?: string[];
    overrides?: Partial<ThemeTokens>;
}

/**
 * Composed theme interface
 */
export interface ComposedTheme {
    name: string;
    version: string;
    tokens: ThemeTokens;
    metadata: {
        createdAt: Date;
        updatedAt: Date;
        extends: string[];
    };
}

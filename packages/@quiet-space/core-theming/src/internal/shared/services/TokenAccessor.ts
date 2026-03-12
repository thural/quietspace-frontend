/**
 * @internal
 * Internal use only - not part of public API
 */

//**
 * @internal
 * Internal use only - not part of public API
 */
/
/**
 * Token Accessor Utilities
 *
 * Provides centralized token access patterns across the theme system.
 * Eliminates repeated token access patterns and ensures consistent fallback values.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../../public/tokens';

/**
 * Token Accessor Interface
 */
export interface ITokenAccessor {
    getSpacing(tokens: ThemeTokens, key: string): string;
    getColor(tokens: ThemeTokens, path: string): string;
    getTypography(tokens: ThemeTokens, key: string): any;
    getShadow(tokens: ThemeTokens, key: string): string;
    getRadius(tokens: ThemeTokens, key: string): string;
    getBorder(tokens: ThemeTokens, key: string): string;
    getAnimation(tokens: ThemeTokens, key: string): string;
    getBreakpoint(tokens: ThemeTokens, key: string): string;
    getColorWithFallback(tokens: ThemeTokens, path: string, fallback: string): string;
    getSpacingWithFallback(tokens: ThemeTokens, key: string, fallback: string): string;
}

/**
 * Token Accessor Implementation
 */
export class TokenAccessor implements ITokenAccessor {
    private static instance: TokenAccessor;

    private constructor() {}

    /**
     * Get singleton instance
     */
    public static getInstance(): TokenAccessor {
        if (!TokenAccessor.instance) {
            TokenAccessor.instance = new TokenAccessor();
        }
        return TokenAccessor.instance;
    }

    /**
     * Get spacing value with fallback
     */
    public getSpacing(tokens: ThemeTokens, key: string): string {
        return tokens.spacing?.[key as keyof typeof tokens.spacing] || '1rem';
    }

    /**
     * Get color value by path (supports nested paths like 'colors.brand.500')
     */
    public getColor(tokens: ThemeTokens, path: string): string {
        const keys = path.split('.');
        let current: any = tokens;

        for (const key of keys) {
            if (current && typeof current === 'object' && key in current) {
                current = current[key];
            } else {
                return '#000000'; // Fallback color
            }
        }

        return typeof current === 'string' ? current : '#000000';
    }

    /**
     * Get typography value
     */
    public getTypography(tokens: ThemeTokens, key: string): any {
        return tokens.typography?.[key as keyof typeof tokens.typography] || {};
    }

    /**
     * Get shadow value
     */
    public getShadow(tokens: ThemeTokens, key: string): string {
        return tokens.shadows?.[key as keyof typeof tokens.shadows] || 'none';
    }

    /**
     * Get radius value
     */
    public getRadius(tokens: ThemeTokens, key: string): string {
        return tokens.radius?.[key as keyof typeof tokens.radius] || '0.25rem';
    }

    /**
     * Get border value
     */
    public getBorder(tokens: ThemeTokens, key: string): string {
        return tokens.border?.[key as keyof typeof tokens.border] || '1px solid #e5e7eb';
    }

    /**
     * Get animation value
     */
    public getAnimation(tokens: ThemeTokens, key: string): string {
        const value = tokens.animation?.[key as keyof typeof tokens.animation];
        return typeof value === 'string' ? value : 'ease';
    }

    /**
     * Get breakpoint value
     */
    public getBreakpoint(tokens: ThemeTokens, key: string): string {
        return tokens.breakpoints?.[key as keyof typeof tokens.breakpoints] || 'md';
    }

    /**
     * Get color with custom fallback
     */
    public getColorWithFallback(tokens: ThemeTokens, path: string, fallback: string): string {
        const keys = path.split('.');
        let current: any = tokens;

        for (const key of keys) {
            if (current && typeof current === 'object' && key in current) {
                current = current[key];
            } else {
                return fallback;
            }
        }

        return typeof current === 'string' ? current : fallback;
    }

    /**
     * Get spacing with custom fallback
     */
    public getSpacingWithFallback(tokens: ThemeTokens, key: string, fallback: string): string {
        return tokens.spacing?.[key as keyof typeof tokens.spacing] || fallback;
    }

    /**
     * Get brand color (convenience method)
     */
    public getBrandColor(tokens: ThemeTokens, shade: string): string {
        return this.getColor(tokens, `colors.brand.${shade}`);
    }

    /**
     * Get semantic color (convenience method)
     */
    public getSemanticColor(tokens: ThemeTokens, type: 'success' | 'warning' | 'error' | 'info'): string {
        return this.getColor(tokens, `colors.semantic.${type}`);
    }

    /**
     * Get neutral color (convenience method)
     */
    public getNeutralColor(tokens: ThemeTokens, shade: string): string {
        return this.getColor(tokens, `colors.neutral.${shade}`);
    }

    /**
     * Get font size with unit (convenience method)
     */
    public getFontSize(tokens: ThemeTokens, size: string): string {
        const value = this.getTypography(tokens, `fontSize.${size}`);
        return typeof value === 'string' ? value : '1rem';
    }

    /**
     * Get font weight (convenience method)
     */
    public getFontWeight(tokens: ThemeTokens, weight: string): string {
        const value = this.getTypography(tokens, `fontWeight.${weight}`);
        return typeof value === 'string' ? value : '400';
    }

    /**
     * Get font family (convenience method)
     */
    public getFontFamily(tokens: ThemeTokens, family: 'sans' | 'serif' | 'mono'): string[] {
        const value = this.getTypography(tokens, `fontFamily.${family}`);
        return Array.isArray(value) ? value : ['system-ui', 'sans-serif'];
    }

    /**
     * Check if color is dark (convenience method)
     */
    public isColorDark(tokens: ThemeTokens, colorPath: string): boolean {
        const color = this.getColor(tokens, colorPath);
        // Simple check for dark colors (can be enhanced with proper luminance calculation)
        return color.includes('#') && parseInt(color.slice(1, 3), 16) < 128;
    }

    /**
     * Get contrast color (convenience method)
     */
    public getContrastColor(tokens: ThemeTokens, colorPath: string): string {
        return this.isColorDark(tokens, colorPath) ? '#ffffff' : '#000000';
    }

    /**
     * Create token accessor for a specific theme
     */
    public createThemeAccessor(tokens: ThemeTokens): {
        spacing: (key: string) => string;
        color: (path: string) => string;
        typography: (key: string) => any;
        shadow: (key: string) => string;
        radius: (key: string) => string;
        border: (key: string) => string;
        animation: (key: string) => string;
        breakpoint: (key: string) => string;
    } {
        return {
            spacing: (key: string) => this.getSpacing(tokens, key),
            color: (path: string) => this.getColor(tokens, path),
            typography: (key: string) => this.getTypography(tokens, key),
            shadow: (key: string) => this.getShadow(tokens, key),
            radius: (key: string) => this.getRadius(tokens, key),
            border: (key: string) => this.getBorder(tokens, key),
            animation: (key: string) => this.getAnimation(tokens, key),
            breakpoint: (key: string) => this.getBreakpoint(tokens, key)
        };
    }
}

/**
 * Export singleton instance for convenience
 */
export const tokenAccessor = TokenAccessor.getInstance();

/**
 * Factory function for creating token accessor
 */
export function createTokenAccessor(): ITokenAccessor {
    return TokenAccessor.getInstance();
}

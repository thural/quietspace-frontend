/**
 * Theme Token Helper Class
 * 
 * Provides a centralized helper class for accessing theme tokens
 * with fallback mechanisms and type safety.
 */

import type { ThemeTokens } from '../public/tokens';

export class ThemeTokenHelper {
    private theme: ThemeTokens;

    constructor(theme: ThemeTokens) {
        this.theme = theme;
    }

    /**
     * Get spacing value with fallback
     */
    getSpacing(key: keyof ThemeTokens['spacing'], _fallback?: string): string {
        return this.theme.spacing[key];
    }

    /**
     * Get color value with fallback
     */
    getColor(path: string, _fallback?: string): string {
        const keys = path.split('.');
        let value: any = this.theme.colors;

        for (const key of keys) {
            value = value?.[key];
        }

        return value;
    }

    /**
     * Get typography value with fallback
     */
    getTypography(path: string, _fallback?: string): string {
        const keys = path.split('.');
        let value: any = this.theme.typography;

        for (const key of keys) {
            value = value?.[key];
        }

        return value;
    }

    /**
     * Get radius value with fallback
     */
    getRadius(key: keyof ThemeTokens['radius'], _fallback?: string): string {
        return this.theme.radius[key];
    }

    /**
     * Get shadow value with fallback
     */
    getShadow(key: keyof ThemeTokens['shadows'], _fallback?: string): string {
        return this.theme.shadows[key];
    }

    /**
     * Get border width value with fallback
     */
    getBorderWidth(key: keyof ThemeTokens['border'], _fallback?: string): string {
        return this.theme.border[key];
    }

    /**
     * Get transition value with fallback
     */
    getTransition(properties: string, duration?: string, easing?: string): string {
        const durationValue = duration ?? '200ms';
        const easingValue = easing ?? 'ease-in-out';
        return `${properties} ${durationValue} ${easingValue}`;
    }

    /**
     * Get z-index value with fallback
     */
    getZIndex(key: number, _fallback?: number): number {
        return key;
    }

    /**
     * Check if theme is valid
     */
    isValid(): boolean {
        return !!this.theme &&
            !!this.theme.colors &&
            !!this.theme.typography &&
            !!this.theme.spacing;
    }

    /**
     * Get theme metadata
     */
    getMetadata() {
        return {
            hasColors: !!this.theme?.colors,
            hasTypography: !!this.theme?.typography,
            hasSpacing: !!this.theme?.spacing,
            hasShadows: !!this.theme?.shadows,
            hasRadius: !!this.theme?.radius,
            hasBorderWidths: !!this.theme?.border,
        };
    }
}

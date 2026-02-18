/**
 * Theme Token Helper Class
 * 
 * Provides a centralized helper class for accessing theme tokens
 * with fallback mechanisms and type safety.
 */

import type { ThemeTokens } from '../tokens';

export class ThemeTokenHelper {
    private theme: ThemeTokens;

    constructor(theme: ThemeTokens) {
        this.theme = theme;
    }

    /**
     * Get spacing value with fallback
     */
    getSpacing(key: keyof ThemeTokens['spacing'], fallback?: string): string {
        return this.theme?.spacing?.[key] || fallback || '0px';
    }

    /**
     * Get color value with fallback
     */
    getColor(path: string, fallback?: string): string {
        const keys = path.split('.');
        let value: any = this.theme?.colors;

        for (const key of keys) {
            value = value?.[key];
        }

        return value || fallback || '#000000';
    }

    /**
     * Get typography value with fallback
     */
    getTypography(path: string, fallback?: string): string {
        const keys = path.split('.');
        let value: any = this.theme?.typography;

        for (const key of keys) {
            value = value?.[key];
        }

        return value || fallback || '16px';
    }

    /**
     * Get radius value with fallback
     */
    getRadius(key: keyof ThemeTokens['radius'], fallback?: string): string {
        return this.theme?.radius?.[key] || fallback || '4px';
    }

    /**
     * Get shadow value with fallback
     */
    getShadow(key: keyof ThemeTokens['shadows'], fallback?: string): string {
        return this.theme?.shadows?.[key] || fallback || 'none';
    }

    /**
     * Get border width value with fallback
     */
    getBorderWidth(key: keyof ThemeTokens['border'], fallback?: string): string {
        return this.theme?.border?.[key] || fallback || '1px';
    }

    /**
     * Get transition value with fallback
     */
    getTransition(properties: string, duration?: string, easing?: string): string {
        const durationValue = duration || '200ms';
        const easingValue = easing || 'ease-in-out';
        return `${properties} ${durationValue} ${easingValue}`;
    }

    /**
     * Get z-index value with fallback
     */
    getZIndex(key: number, fallback?: number): number {
        return key || fallback || 0;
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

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
 * Color Utils Factory Interface
 *
 * Factory interface for creating color utilities.
 * Enables dependency injection and testability.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import { IColorUtils, HSLColor, RGBColor } from './ColorUtils';

/**
 * Color Utils Factory Interface
 * 
 * Single responsibility: Creating color utility instances
 */
export interface IColorUtilsFactory {
    createColorUtils(): IColorUtils;
    createColorUtilsWithConfig(config?: ColorUtilsConfig): IColorUtils;
}

/**
 * Color Utils Configuration
 */
export interface ColorUtilsConfig {
    enableCache?: boolean;
    cacheSize?: number;
    precision?: number;
}

/**
 * Color Utils Factory Implementation
 * 
 * Creates color utility instances with dependency injection support.
 */
export class ColorUtilsFactory implements IColorUtilsFactory {
    private defaultConfig: ColorUtilsConfig = {
        enableCache: true,
        cacheSize: 100,
        precision: 2
    };

    /**
     * Create a color utils instance
     */
    public createColorUtils(): IColorUtils {
        return this.createColorUtilsWithConfig(this.defaultConfig);
    }

    /**
     * Create a color utils instance with configuration
     */
    public createColorUtilsWithConfig(config?: ColorUtilsConfig): IColorUtils {
        const finalConfig = { ...this.defaultConfig, ...config };
        return new InjectableColorUtils(finalConfig);
    }

    /**
     * Set default configuration
     */
    public setDefaultConfig(config: Partial<ColorUtilsConfig>): void {
        this.defaultConfig = { ...this.defaultConfig, ...config };
    }
}

/**
 * Injectable Color Utils Implementation
 * 
 * Color utilities with dependency injection support.
 * Replaces the singleton pattern with injectable implementation.
 */
export class InjectableColorUtils implements IColorUtils {
    private readonly config: ColorUtilsConfig;
    private readonly cache: Map<string, any> = new Map();

    constructor(config: ColorUtilsConfig) {
        this.config = config;
    }

    /**
     * Lighten a color by amount using HSL
     */
    public lightenColor(color: string, amount: number): string {
        const cacheKey = `lighten_${color}_${amount}`;
        if (this.config.enableCache && this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        const hsl = this.hexToHsl(color);
        hsl.l = Math.min(100, hsl.l + amount);
        const result = this.hslToHex(hsl);

        if (this.config.enableCache) {
            this.cache.set(cacheKey, result);
        }

        return result;
    }

    /**
     * Darken a color by amount using HSL
     */
    public darkenColor(color: string, amount: number): string {
        const cacheKey = `darken_${color}_${amount}`;
        if (this.config.enableCache && this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        const hsl = this.hexToHsl(color);
        hsl.l = Math.max(0, hsl.l - amount);
        const result = this.hslToHex(hsl);

        if (this.config.enableCache) {
            this.cache.set(cacheKey, result);
        }

        return result;
    }

    /**
     * Get contrast color (black or white) for background using WCAG luminance
     */
    public getContrastColor(backgroundColor: string): string {
        const luminance = this.getRelativeLuminance(backgroundColor);
        return luminance > 0.5 ? '#000000' : '#ffffff';
    }

    /**
     * Validate color format
     */
    public validateColor(color: string): boolean {
        const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
        return hexRegex.test(color);
    }

    /**
     * Convert hex to HSL
     */
    public hexToHsl(color: string): HSLColor {
        // Remove # if present
        const hex = color.replace('#', '');

        // Convert to RGB
        let r: number, g: number, b: number;
        if (hex.length === 3) {
            r = parseInt(hex[0] + hex[0], 16);
            g = parseInt(hex[1] + hex[1], 16);
            b = parseInt(hex[2] + hex[2], 16);
        } else {
            r = parseInt(hex.substring(0, 2), 16);
            g = parseInt(hex.substring(2, 4), 16);
            b = parseInt(hex.substring(4, 6), 16);
        }

        // Convert RGB to HSL
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h = 0, s = 0, l = (max + min) / 2;

        if (max !== min) {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }

        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100)
        };
    }

    /**
     * Convert HSL to hex
     */
    public hslToHex(hsl: HSLColor): string {
        const h = hsl.h / 360;
        const s = hsl.s / 100;
        const l = hsl.l / 100;

        let r, g, b;

        if (s === 0) {
            r = g = b = l; // achromatic
        } else {
            const hue2rgb = (p: number, q: number, t: number) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1 / 6) return p + (q - p) * 6 * t;
                if (t < 1 / 2) return q;
                if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                return p;
            };

            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1 / 3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1 / 3);
        }

        const toHex = (x: number) => {
            const hex = Math.round(x * 255).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };

        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }

    /**
     * Convert hex to RGB
     */
    public hexToRgb(color: string): RGBColor {
        const hsl = this.hexToHsl(color);
        return this.hslToRgb(hsl);
    }

    /**
     * Convert RGB to hex
     */
    public rgbToHex(rgb: RGBColor): string {
        const toHex = (x: number) => {
            const hex = Math.round(x).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };

        return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
    }

    /**
     * Convert HSL to RGB
     */
    public hslToRgb(hsl: HSLColor): RGBColor {
        const h = hsl.h / 360;
        const s = hsl.s / 100;
        const l = hsl.l / 100;

        let r, g, b;

        if (s === 0) {
            r = g = b = l; // achromatic
        } else {
            const hue2rgb = (p: number, q: number, t: number) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1 / 6) return p + (q - p) * 6 * t;
                if (t < 1 / 2) return q;
                if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                return p;
            };

            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1 / 3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1 / 3);
        }

        return {
            r: Math.round(r * 255),
            g: Math.round(g * 255),
            b: Math.round(b * 255)
        };
    }

    /**
     * Get relative luminance of a color
     */
    public getRelativeLuminance(color: string): number {
        const rgb = this.hexToRgb(color);

        // Convert to linear RGB
        const r = this.toLinearRgb(rgb.r / 255);
        const g = this.toLinearRgb(rgb.g / 255);
        const b = this.toLinearRgb(rgb.b / 255);

        // Calculate luminance
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    /**
     * Get contrast ratio between two colors
     */
    public getContrastRatio(color1: string, color2: string): number {
        const lum1 = this.getRelativeLuminance(color1);
        const lum2 = this.getRelativeLuminance(color2);

        const lighter = Math.max(lum1, lum2);
        const darker = Math.min(lum1, lum2);

        return (lighter + 0.05) / (darker + 0.05);
    }

    /**
     * Convert to linear RGB for luminance calculation
     */
    private toLinearRgb(value: number): number {
        return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    }

    /**
     * Clear cache
     */
    public clearCache(): void {
        this.cache.clear();
    }

    /**
     * Get cache size
     */
    public getCacheSize(): number {
        return this.cache.size;
    }

    /**
     * Calculate contrast between two colors
     */
    public calculateContrast(color1: string, color2: string): number {
        return this.getContrastRatio(color1, color2);
    }
}

/**
 * Export singleton factory instance for convenience
 */
export const colorUtilsFactory = new ColorUtilsFactory();

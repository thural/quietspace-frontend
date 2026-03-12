/**
 * Theme Computation Utilities
 *
 * Pure computation functions for theme values.
 * Separated from enhancement services for better SoC compliance.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';

/**
 * Spacing computation utilities
 */
export class SpacingComputer {
    /**
     * Parse spacing value to ensure consistent format
     */
    private static parseSpacingValue(value: string | number): string {
        if (typeof value === 'number') {
            return `${value}px`;
        }
        if (typeof value === 'string' && !value.includes('px')) {
            return `${value}px`;
        }
        return value.toString();
    }

    /**
     * Compute spacing scale from theme tokens
     */
    static computeScale(spacing: ThemeTokens['spacing']): Record<string, string> {
        const scale: Record<string, string> = {};

        for (const [key, value] of Object.entries(spacing)) {
            scale[key] = this.parseSpacingValue(value);
        }

        return scale;
    }

    /**
     * Compute spacing ratios for responsive design
     */
    static computeRatios(spacing: ThemeTokens['spacing']): Record<string, number> {
        const base = spacing.md || '16px';
        const baseValue = parseInt(base.toString().replace('px', ''));
        const ratios: Record<string, number> = {};

        for (const [key, value] of Object.entries(spacing)) {
            const valueNum = parseInt(value.toString().replace('px', ''));
            ratios[key] = valueNum / baseValue;
        }

        return ratios;
    }
}

/**
 * Typography computation utilities
 */
export class TypographyComputer {
    /**
     * Compute typography scale from theme tokens
     */
    static computeScale(typography: ThemeTokens['typography']): Record<string, string> {
        const scale: Record<string, string> = {};

        if (typography.fontSize) {
            for (const [key, value] of Object.entries(typography.fontSize)) {
                scale[key] = value.toString();
            }
        }

        return scale;
    }

    /**
     * Compute typography line heights
     */
    static computeLineHeights(typography: ThemeTokens['typography']): Record<string, string> {
        const heights: Record<string, string> = {};

        if (typography.lineHeight) {
            for (const [key, value] of Object.entries(typography.lineHeight)) {
                heights[key] = value.toString();
            }
        }

        return heights;
    }

    /**
     * Compute typography scale ratios
     */
    static computeScaleRatios(typography: ThemeTokens['typography']): Record<string, number> {
        const scale: Record<string, number> = {};

        if (typography.fontSize) {
            const base = typography.fontSize.base || '16px';
            const baseValue = parseInt(base.replace('px', ''));

            for (const [key, value] of Object.entries(typography.fontSize)) {
                const valueNum = parseInt(value.toString().replace('px', ''));
                scale[key] = valueNum / baseValue;
            }
        }

        return scale;
    }
}

/**
 * Color computation utilities
 */
export class ColorComputer {
    /**
     * Compute color variations from base colors
     */
    static computeVariations(colors: ThemeTokens['colors']): Record<string, Record<string, string>> {
        const variations: Record<string, Record<string, string>> = {};

        // Generate variations for brand colors
        if (colors.brand) {
            variations.brand = this.generateColorVariations(colors.brand);
        }

        // Generate variations for semantic colors
        if (colors.semantic) {
            variations.semantic = this.generateColorVariations(colors.semantic);
        }

        return variations;
    }

    /**
     * Generate color variations (light/dark variants)
     */
    private static generateColorVariations(colorGroup: Record<string, unknown>): Record<string, string> {
        const variations: Record<string, string> = {};

        for (const [key, value] of Object.entries(colorGroup)) {
            const stringValue = value as string;
            variations[key] = stringValue;
            variations[`${key}Light`] = this.lightenColor(stringValue, 20);
            variations[`${key}Dark`] = this.darkenColor(stringValue, 20);
        }

        return variations;
    }

    /**
     * Lighten color value (simplified)
     */
    private static lightenColor(color: string, percent: number): string {
        // Simplified color lightening - in real implementation would use proper color math
        return `${color}Light${percent}`;
    }

    /**
     * Darken color value (simplified)
     */
    private static darkenColor(color: string, percent: number): string {
        // Simplified color darkening - in real implementation would use proper color math
        return `${color}Dark${percent}`;
    }
}

/**
 * Shadow computation utilities
 */
export class ShadowComputer {
    /**
     * Compute shadow variations from theme tokens
     */
    static computeVariations(shadows: ThemeTokens['shadows']): Record<string, string> {
        const variations: Record<string, string> = {};

        for (const [key, value] of Object.entries(shadows)) {
            const stringValue = value as string;
            variations[key] = stringValue;
            variations[`${key}Hover`] = this.enhanceShadow(stringValue, 1.2);
            variations[`${key}Active`] = this.enhanceShadow(stringValue, 1.5);
        }

        return variations;
    }

    /**
     * Enhance shadow intensity
     */
    private static enhanceShadow(shadow: string, multiplier: number): string {
        // Simplified shadow enhancement - in real implementation would parse and modify
        return `${shadow}Enhanced${multiplier}`;
    }
}

/**
 * Animation computation utilities
 */
export class AnimationComputer {
    /**
     * Compute animation durations from theme tokens
     */
    static computeDurations(animation: ThemeTokens['animation']): Record<string, string> {
        const durations: Record<string, string> = {};

        if (animation.duration) {
            for (const [key, value] of Object.entries(animation.duration)) {
                durations[key] = value.toString();
            }
        }

        return durations;
    }

    /**
     * Compute animation easing curves
     */
    static computeEasing(animation: ThemeTokens['animation']): Record<string, string> {
        const easing: Record<string, string> = {};

        if (animation.easing) {
            for (const [key, value] of Object.entries(animation.easing)) {
                easing[key] = value.toString();
            }
        }

        return easing;
    }

    /**
     * Compute animation transitions
     */
    static computeTransitions(animation: ThemeTokens['animation']): Record<string, string> {
        const transitions: Record<string, string> = {};

        if (animation.duration && animation.easing) {
            for (const [durationKey, durationValue] of Object.entries(animation.duration)) {
                const easingValue = animation.easing.ease || 'ease';
                transitions[durationKey] = `all ${durationValue} ${easingValue}`;
            }
        }

        return transitions;
    }
}

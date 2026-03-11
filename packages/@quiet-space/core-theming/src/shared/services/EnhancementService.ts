/**
 * Theme Enhancement Service
 *
 * Provides theme enhancement and computed value logic with dependency injection support.
 * Now uses separated computation utilities for better SoC compliance.
 */

import type { ThemeTokens } from '../../tokens';
import type { EnhancedTheme, ComposedTheme } from '../../internal/types';
import { IColorUtils, colorUtils } from './ColorUtils';
import { SpacingComputer, TypographyComputer, ColorComputer, ShadowComputer, AnimationComputer } from '../../computation/ThemeComputers';

/**
 * Theme Enhancement Service Interface
 */
export interface IEnhancementService {
    enhance(theme: ComposedTheme): EnhancedTheme;
    addUtilities(theme: EnhancedTheme): EnhancedTheme;
    addComputedValues(theme: EnhancedTheme): EnhancedTheme;
}

/**
 * Theme Enhancement Service Implementation
 * 
 * Handles theme enhancement with computed values and utility methods.
 * Uses dependency injection for better testability and flexibility.
 * Now delegates computation logic to dedicated computer classes.
 */
export class EnhancementService implements IEnhancementService {
    private readonly colorUtils: IColorUtils;

    constructor(colorUtilsInstance: IColorUtils = colorUtils) {
        this.colorUtils = colorUtilsInstance;
    }

    /**
     * Enhance theme with additional features
     */
    enhance(theme: ComposedTheme): EnhancedTheme {
        const enhanced = { ...theme } as EnhancedTheme;

        // Add computed values using dedicated computers
        enhanced.computed = {
            spacing: SpacingComputer.computeScale(theme.tokens.spacing || {}),
            typography: TypographyComputer.computeScale(theme.tokens.typography || {}),
            colors: ColorComputer.computeVariations(theme.tokens.colors || {}),
            shadows: ShadowComputer.computeVariations(theme.tokens.shadows || {}),
            animations: {
                durations: AnimationComputer.computeDurations(theme.tokens.animation || {}),
                transitions: AnimationComputer.computeTransitions(theme.tokens.animation || {})
            }
        };

        // Add accessibility features
        enhanced.accessibility = {
            contrastRatio: this.computeContrastRatios(theme.tokens.colors || {}),
            fontSizeScale: TypographyComputer.computeScaleRatios(theme.tokens.typography || {}),
            spacingScale: SpacingComputer.computeRatios(theme.tokens.spacing || {})
        };

        return enhanced;
    }

    /**
     * Add utility functions to theme
     */
    addUtilities(theme: EnhancedTheme): EnhancedTheme {
        const withUtilities = { ...theme };

        // Add utility functions
        withUtilities.utilities = {
            getColor: (path: string) => this.getColor(theme.tokens, path),
            getSpacing: (key: keyof ThemeTokens['spacing']) => theme.tokens.spacing?.[key] || '16px',
            getTypography: (path: string) => this.getTypography(theme.tokens, path),
            getShadow: (key: keyof ThemeTokens['shadows']) => theme.tokens.shadows?.[key] || 'none',
            getTransition: (properties: string, duration?: string, easing?: string) =>
                this.getTransition(theme.tokens, properties, duration, easing)
        };

        return withUtilities;
    }

    /**
     * Add computed values to theme
     */
    addComputedValues(theme: EnhancedTheme): EnhancedTheme {
        const withComputed = { ...theme };

        // Use computation utilities for computed values
        if (!withComputed.computed) {
            withComputed.computed = {};
        }

        withComputed.computed.spacing = SpacingComputer.computeScale(theme.tokens.spacing || {});
        withComputed.computed.typography = TypographyComputer.computeScale(theme.tokens.typography || {});
        withComputed.computed.colors = ColorComputer.computeVariations(theme.tokens.colors || {});
        withComputed.computed.shadows = ShadowComputer.computeVariations(theme.tokens.shadows || {});

        return withComputed;
    }

    /**
     * Get color value with fallback
     */
    private getColor(tokens: ThemeTokens, path: string): string {
        const parts = path.split('.');
        let current: any = tokens.colors;

        for (const part of parts) {
            if (current && typeof current === 'object' && part in current) {
                current = current[part];
            } else {
                return '#000000'; // Fallback
            }
        }

        return typeof current === 'string' ? current : '#000000';
    }

    /**
     * Get typography value with fallback
     */
    private getTypography(tokens: ThemeTokens, path: string): string {
        const parts = path.split('.');
        let current: any = tokens.typography;

        for (const part of parts) {
            if (current && typeof current === 'object' && part in current) {
                current = current[part];
            } else {
                return '16px'; // Fallback
            }
        }

        return typeof current === 'string' ? current : '16px';
    }

    /**
     * Get transition value with fallback
     */
    private getTransition(tokens: ThemeTokens, properties: string, duration?: string, easing?: string): string {
        const animDuration = duration || tokens.animation?.duration?.normal || '200ms';
        const animEasing = easing || tokens.animation?.easing?.ease || 'ease-in-out';
        return `${properties} ${animDuration} ${animEasing}`;
    }

    /**
     * Compute contrast ratios for accessibility
     */
    private computeContrastRatios(colors: ThemeTokens['colors']): Record<string, number> {
        const ratios: Record<string, number> = {};

        // Compute contrast between common color pairs
        if (colors.background && colors.text) {
            ratios.backgroundText = this.colorUtils.calculateContrast(
                colors.background as string,
                colors.text as string
            );
        }

        if (colors.primary && colors.background) {
            ratios.primaryBackground = this.colorUtils.calculateContrast(
                colors.primary as string,
                colors.background as string
            );
        }

        return ratios;
    }
}

/**
 * Export singleton instance for convenience
 */
export const enhancementService = new EnhancementService();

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
 * Theme Enhancement Service
 *
 * Provides theme enhancement with computed values and utility methods.
 * Uses dependency injection for better testability and flexibility.
 * Now delegates computation logic to dedicated computer classes.
 */

import type { ComposedTheme, EnhancedTheme } from '../../public/internal/types';
import type { ThemeTokens } from '../../public/tokens';
import { SpacingComputer, TypographyComputer, ColorComputer, ShadowComputer } from '../../public/computation/ThemeComputers';
import { IColorUtils } from './ColorUtils';
import { IColorUtilsFactory, colorUtilsFactory } from './ColorUtilsFactory';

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

    constructor(colorUtilsFactoryParam?: IColorUtilsFactory) {
        const factory = colorUtilsFactoryParam || colorUtilsFactory;
        this.colorUtils = factory.createColorUtils();
    }

    /**
     * Enhance theme with additional features
     */
    enhance(theme: ComposedTheme): EnhancedTheme {
        // Create enhanced theme by spreading tokens and adding methods
        const enhanced: EnhancedTheme = {
            ...theme.tokens,
            // Computed values using dedicated computers
            computed: {
                spacing: SpacingComputer.computeScale(theme.tokens.spacing || {}),
                typography: TypographyComputer.computeScale(theme.tokens.typography || {}),
                colors: ColorComputer.computeVariations(theme.tokens.colors || {}),
                shadows: ShadowComputer.computeVariations(theme.tokens.shadows || {})
            },
            // Accessibility features
            accessibility: {
                contrast: this.computeContrastRatios(theme.tokens.colors || {}),
                ratios: {}
            },
            // Computed helper methods
            getSpacing: (key: keyof ThemeTokens['spacing']) => theme.tokens.spacing?.[key] || '16px',
            getColor: (path: string) => this.getColor(theme.tokens, path),
            getTypography: (key: keyof ThemeTokens['typography']) => theme.tokens.typography?.[key] || {},
            getBreakpoint: (key: keyof ThemeTokens['breakpoints']) => theme.tokens.breakpoints?.[key] || 'md',
            // Backward compatibility
            primary: theme.tokens.colors?.brand?.[500] as string || '#000',
            secondary: theme.tokens.colors?.neutral?.[500] as string || '#666',
            success: theme.tokens.colors?.semantic?.success || '#10b981',
            warning: theme.tokens.colors?.semantic?.warning || '#f59e0b',
            error: theme.tokens.colors?.semantic?.error || '#ef4444',
            info: theme.tokens.colors?.semantic?.info || '#3b82f6'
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
            getColor: (path: string) => this.getColor(theme, path),
            getSpacing: (key: keyof ThemeTokens['spacing']) => theme.spacing?.[key] || '16px',
            getTypography: (path: string) => this.getTypography(theme, path),
            getShadow: (key: keyof ThemeTokens['shadows']) => theme.shadows?.[key] || 'none',
            getRadius: (key: keyof ThemeTokens['radius']) => theme.radius?.[key] || '4px',
            getBorderWidth: (key: keyof ThemeTokens['border']) => theme.border?.[key] || '1px',
            getAnimation: (key: keyof ThemeTokens['animation']) => {
                const value = theme.animation?.[key];
                return typeof value === 'string' ? value : 'ease';
            },
            getBreakpoint: (key: keyof ThemeTokens['breakpoints']) => theme.breakpoints?.[key] || 'md',
            getTransition: (properties: string, duration?: string, easing?: string) =>
                this.getTransition(theme, properties, duration, easing),
            getContrastColor: (color: string) => this.colorUtils.getContrastColor(color),
            lightenColor: (color: string, amount: number) => this.colorUtils.lightenColor(color, amount),
            darkenColor: (color: string, amount: number) => this.colorUtils.darkenColor(color, amount),
            validateColor: (color: string) => this.colorUtils.validateColor(color) ? 'valid' : 'invalid'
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

        withComputed.computed.spacing = SpacingComputer.computeScale(theme.spacing || {});
        withComputed.computed.typography = TypographyComputer.computeScale(theme.typography || {});
        withComputed.computed.colors = ColorComputer.computeVariations(theme.colors || {});
        withComputed.computed.shadows = ShadowComputer.computeVariations(theme.shadows || {});

        return withComputed;
    }

    /**
     * Get color value from theme tokens with fallback
     */
    private getColor(tokens: ThemeTokens, path: string): string {
        const keys = path.split('.');
        let current: any = tokens.colors;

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
     * Get typography value from theme tokens with fallback
     */
    private getTypography(tokens: ThemeTokens, path: string): string {
        const keys = path.split('.');
        let current: any = tokens.typography;

        for (const key of keys) {
            if (current && typeof current === 'object' && key in current) {
                current = current[key];
            } else {
                return '16px'; // Fallback typography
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
     * Compute contrast ratios for color pairs
     * Compute contrast ratios for accessibility
     */
    private computeContrastRatios(colors: ThemeTokens['colors']): Record<string, number> {
        const ratios: Record<string, number> = {};

        // Compute contrast between common color pairs
        if (colors.background && colors.text) {
            ratios.backgroundText = this.colorUtils.calculateContrast(
                (colors.background as any).primary || '#ffffff',
                (colors.text as any).primary || '#000000'
            );
        }

        if (colors.primary && colors.background) {
            ratios.primaryBackground = this.colorUtils.calculateContrast(
                colors.primary,
                (colors.background as any).primary || '#ffffff'
            );
        }

        return ratios;
    }
}

/**
 * Export singleton instance for convenience
 */
export const enhancementService = new EnhancementService();

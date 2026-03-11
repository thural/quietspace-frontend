/**
 * Theme Composer
 *
 * Composes themes from variants and overrides.
 * Single responsibility: Theme composition only.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import { colors } from '../appColors';
import { typography } from '../appTypography';
import {
    baseSpacing,
    baseShadows,
    baseBreakpoints,
    baseRadius,
    baseBorder,
    baseSize,
    baseAnimation
} from '../baseTokens';

import type { ThemeTokens } from '../tokens';
import type { ComposedTheme } from '../internal/types';
import { IThemeRegistry, themeRegistry } from '../registry/ThemeRegistry';
import { IThemeMerger, themeMerger } from '../merger/ThemeMerger';
import { IThemeValidator, themeValidator } from '../validation/ThemeValidator';
import { IThemeAccessibilityComputer, themeAccessibilityComputer } from '../accessibility/ThemeAccessibilityComputer';
import { ThemeErrorFactory } from '../errors/ThemeErrorFactory';

/**
 * Theme Composer Interface
 */
export interface IThemeComposer {
    compose(variant: string, overrides?: Partial<ThemeTokens>): ComposedTheme;
    setRegistry(registry: IThemeRegistry): void;
    setMerger(merger: IThemeMerger): void;
    setValidator(validator: IThemeValidator): void;
    setAccessibilityComputer(computer: IThemeAccessibilityComputer): void;
}

/**
 * Theme Composer Implementation
 * 
 * Composes themes with single responsibility.
 * Delegates other responsibilities to specialized classes.
 */
export class ThemeComposer implements IThemeComposer {
    private readonly registry: IThemeRegistry;
    private readonly merger: IThemeMerger;
    private readonly validator: IThemeValidator;
    private readonly accessibilityComputer: IThemeAccessibilityComputer;

    constructor(
        registry: IThemeRegistry = themeRegistry,
        merger: IThemeMerger = themeMerger,
        validator: IThemeValidator = themeValidator,
        accessibilityComputer: IThemeAccessibilityComputer = themeAccessibilityComputer
    ) {
        this.registry = registry;
        this.merger = merger;
        this.validator = validator;
        this.accessibilityComputer = accessibilityComputer;

        // Initialize with default themes
        this.initializeDefaultThemes();
    }

    /**
     * Compose a theme from variant and overrides
     */
    public compose(variant: string, overrides?: Partial<ThemeTokens>): ComposedTheme {
        try {
            // Get base theme
            const baseTheme = this.getBaseTheme(variant);
            
            // Apply overrides
            const mergedTheme = overrides 
                ? this.merger.merge(baseTheme, overrides)
                : baseTheme;

            // Validate composed theme
            const validation = this.validator.validateTheme(mergedTheme);
            if (!validation.isValid) {
                throw ThemeErrorFactory.createValidationError(
                    'ThemeComposer.compose',
                    'Theme composition failed validation',
                    validation.errors
                );
            }

            // Create composed theme object
            const composedTheme: ComposedTheme = {
                name: variant,
                version: '1.0.0',
                tokens: mergedTheme,
                metadata: {
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    extends: [variant],
                    overrides: overrides ? Object.keys(overrides) : []
                }
            };

            return composedTheme;

        } catch (error) {
            if (error instanceof Error && error.name.startsWith('Theme')) {
                throw error;
            }

            throw ThemeErrorFactory.createThemeCompositionError(
                `Failed to compose theme: ${error instanceof Error ? error.message : 'Unknown error'}`,
                variant,
                'compose',
                { originalError: error }
            );
        }
    }

    /**
     * Set custom registry
     */
    public setRegistry(registry: IThemeRegistry): void {
        (this as any).registry = registry;
    }

    /**
     * Set custom merger
     */
    public setMerger(merger: IThemeMerger): void {
        (this as any).merger = merger;
    }

    /**
     * Set custom validator
     */
    public setValidator(validator: IThemeValidator): void {
        (this as any).validator = validator;
    }

    /**
     * Set custom accessibility computer
     */
    public setAccessibilityComputer(computer: IThemeAccessibilityComputer): void {
        (this as any).accessibilityComputer = computer;
    }

    /**
     * Get base theme for variant
     */
    private getBaseTheme(variant: string): ThemeTokens {
        // Check registry first
        if (this.registry.has(variant)) {
            const registeredTheme = this.registry.get(variant);
            if (registeredTheme) {
                return this.createCompleteTheme(registeredTheme);
            }
        }

        // Fall back to built-in themes
        switch (variant) {
            case 'default':
                return this.getDefaultTheme();
            case 'dark':
                return this.getDarkTheme();
            case 'light':
                return this.getLightTheme();
            default:
                throw ThemeErrorFactory.createThemeCompositionError(
                    `Unknown theme variant: ${variant}`,
                    variant,
                    'getBaseTheme'
                );
        }
    }

    /**
     * Create complete theme from partial
     */
    private createCompleteTheme(partial: Partial<ThemeTokens>): ThemeTokens {
        const defaultTheme = this.getDefaultTheme();
        return this.merger.merge(defaultTheme, partial);
    }

    /**
     * Get default theme
     */
    private getDefaultTheme(): ThemeTokens {
        return {
            colors,
            typography,
            spacing: baseSpacing,
            shadows: baseShadows,
            breakpoints: baseBreakpoints,
            radius: baseRadius,
            border: baseBorder,
            size: baseSize,
            animation: baseAnimation
        };
    }

    /**
     * Get dark theme variant
     */
    private getDarkTheme(): ThemeTokens {
        const base = this.getDefaultTheme();
        
        // Simple dark theme overrides
        const darkOverrides: Partial<ThemeTokens> = {
            colors: {
                brand: base.colors.brand,
                semantic: {
                    ...base.colors.semantic,
                    background: '#1a1a1a',
                    surface: '#2a2a2a',
                    text: '#ffffff',
                    textSecondary: '#cccccc'
                },
                neutral: {
                    ...base.colors.neutral,
                    background: '#000000',
                    surface: '#1a1a1a',
                    text: '#ffffff',
                    textSecondary: '#999999'
                }
            }
        };

        return this.merger.merge(base, darkOverrides);
    }

    /**
     * Get light theme variant
     */
    private getLightTheme(): ThemeTokens {
        return this.getDefaultTheme(); // Default is light
    }

    /**
     * Initialize default themes in registry
     */
    private initializeDefaultThemes(): void {
        // Register built-in themes
        this.registry.register('default', this.getDefaultTheme());
        this.registry.register('dark', this.getDarkTheme());
        this.registry.register('light', this.getLightTheme());
    }

    /**
     * Get available variants
     */
    public getAvailableVariants(): string[] {
        return this.registry.list();
    }

    /**
     * Check if variant exists
     */
    public hasVariant(variant: string): boolean {
        return this.registry.has(variant);
    }

    /**
     * Get theme metadata without full composition
     */
    public getThemeMetadata(variant: string): { name: string; exists: boolean; isRegistered: boolean } {
        return {
            name: variant,
            exists: this.hasVariant(variant),
            isRegistered: this.registry.has(variant)
        };
    }
}

/**
 * Export singleton instance for convenience
 */
export const themeComposer = new ThemeComposer();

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
 * Theme System Factory with Dependency Injection.
 *
 * Factory for creating theme services with proper dependency injection.
 * Enables loose coupling and easier testing.
 */

import { themeContainer, THEME_TOKENS } from './ThemeContainer';

import type { ISimpleThemeComposer } from '../public/interfaces/ComposerInterfaces';
import type { ThemeTokens } from '../public/tokens';
import type { EnhancedTheme } from '../public/types/ProviderTypes';
import type { IThemeFactory } from './IThemeFactory';

/**
 * Theme factory implementation with dependency injection
 */
export class ThemeFactory implements IThemeFactory {
    /**
     * Create a theme with variant and optional overrides
     */
    public createTheme(variant: string, overrides?: Partial<ThemeTokens>): EnhancedTheme {
        const composer = themeContainer.resolve<ISimpleThemeComposer>(THEME_TOKENS.THEME_COMPOSER);
        const composedTheme = composer.compose(variant, overrides);

        // Apply enhancement manually since we don't have IThemeEnhancer
        return {
            ...composedTheme.tokens,
            getSpacing: (key: keyof typeof composedTheme.tokens.spacing) => composedTheme.tokens.spacing[key],
            getColor: (path: string) => {
                const keys = path.split('.');
                return keys.reduce((obj: unknown, key) => (obj as Record<string, unknown>)?.[key], composedTheme.tokens.colors);
            },
            getTypography: (key: keyof typeof composedTheme.tokens.typography) => composedTheme.tokens.typography[key],
            getBreakpoint: (key: keyof typeof composedTheme.tokens.breakpoints) => composedTheme.tokens.breakpoints[key],
        } as EnhancedTheme;
    }

    /**
     * Create a theme variant based on existing theme
     */
    public createVariant(name: string, base: EnhancedTheme, overrides?: Partial<ThemeTokens>): EnhancedTheme {
        const factory = themeContainer.resolve<IThemeFactory>(THEME_TOKENS.THEME_FACTORY);
        return factory.createVariant(name, base, overrides);
    }

    /**
     * Get available theme variants
     */
    public getAvailableVariants(): string[] {
        const composer = themeContainer.resolve<ISimpleThemeComposer>(THEME_TOKENS.THEME_COMPOSER);
        return composer.getAvailableVariants();
    }
}

/**
 * Theme factory provider
 */
export const themeFactoryProvider = {
    /**
     * Get theme factory instance
     */
    getFactory(): IThemeFactory {
        return new ThemeFactory();
    },

    /**
     * Register custom theme factory
     */
    registerFactory(factory: () => IThemeFactory): void {
        themeContainer.register(THEME_TOKENS.THEME_FACTORY, factory);
    }
};

/**
 * Theme Creation Service Implementation
 *
 * Handles theme creation operations with single responsibility.
 * Uses decorator pattern for cross-cutting concerns.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

import type { ThemeTokens } from '../tokens';
import type { EnhancedTheme } from '../internal/types';
import type { IThemeCreationService } from './ThemeServiceInterfaces';
import type { IThemeComposer } from '../composition/ThemeComposer';
import type { IThemeEnhancer } from '../internal/enhancement/ThemeEnhancer';
import type { IPluginManager } from '../plugins/ThemePluginArchitecture';
import type { IThemeRegistry } from '../registry/ThemeRegistry';


/**
 * Pure Theme Creation Service
 * 
 * Single responsibility: Theme creation only.
 * Cross-cutting concerns handled by decorators.
 */
export class ThemeCreationService implements IThemeCreationService {
    constructor(
        private readonly themeComposer: IThemeComposer,
        private readonly themeEnhancer: IThemeEnhancer,
        private readonly pluginManager: IPluginManager,
        private readonly themeRegistry: IThemeRegistry
    ) { }

    /**
     * Create theme with pure logic only
     * Performance and error handling handled by decorators
     */
    // @ServiceDecorators.themeService({
    //     operationName: 'ThemeCreationService.createTheme',
    //     context: 'ThemeCreationService.createTheme'
    // })
    // @withCaching({ ttl: 300000 }) // 5 minutes cache
    public createTheme(variant: string, overrides?: Partial<ThemeTokens>): EnhancedTheme | null {
        // Pure creation logic - no cross-cutting concerns
        const baseConfig = this.themeRegistry.get(variant);
        if (!baseConfig) {
            return null;
        }

        // Compose base theme
        const composed = this.themeComposer.compose(variant, overrides);

        // Enhance with utilities and computed values
        const enhanced = this.themeEnhancer.enhance(composed);

        // Apply plugin transformations
        const pluginEnhanced = this.pluginManager.applyPlugins(enhanced);

        return pluginEnhanced as EnhancedTheme;
    }

    /**
     * Create theme variant with pure logic only
     */
    // @withPerformance({ operationName: 'ThemeCreationService.createVariant' })
    // @withErrorHandling({ context: 'ThemeCreationService.createVariant' })
    // @withCaching({ ttl: 600000 }) // 10 minutes cache
    public createVariant(_name: string, _base: EnhancedTheme, _overrides?: Partial<ThemeTokens>): EnhancedTheme | null {
        // Pure variant creation logic
        const composed = this.themeComposer.compose(_name);
        const enhanced = this.themeEnhancer.enhance(composed);

        // Register variant
        this.themeRegistry.register(_name, enhanced);

        return enhanced;
    }

    /**
     * Get available theme variants
     */
    public getAvailableVariants(): string[] {
        return this.themeRegistry.list();
    }
}

/**
 * Pure Theme Creation Service
 *
 * Handles theme creation operations with single responsibility.
 * Uses direct service dependencies instead of legacy interfaces.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import type { EnhancedTheme } from '../public/internal/types';
import type { IThemeCreationService } from './ThemeServiceInterfaces';

// Import service implementations
import { PerformanceMonitoringService } from './PerformanceMonitoringService';
import { ErrorRecoveryService } from './ErrorRecoveryService';
import { EnhancedValidationService } from './EnhancedValidationService';

// Import constants
import { THEME_DEFAULTS } from '../public/constants/themeDefaults';

export class ThemeCreationService implements IThemeCreationService {
    constructor(
        private readonly performanceService: PerformanceMonitoringService,
        private readonly errorRecoveryService: ErrorRecoveryService,
        private readonly cachingService: EnhancedValidationService
    ) {
        this.performanceService = performanceService;
        this.errorRecoveryService = errorRecoveryService;
        this.cachingService = cachingService;
    }

    public createTheme(variant: string, overrides?: Partial<ThemeTokens>): EnhancedTheme | null {
        const startTime = performance.now();

        try {
            // Create base theme
            const baseConfig = {
                colors: THEME_DEFAULTS.colors,
                typography: THEME_DEFAULTS.typography,
                spacing: THEME_DEFAULTS.spacing,
                shadows: THEME_DEFAULTS.shadows,
                borderRadius: THEME_DEFAULTS.borderRadius,
                borderWidth: THEME_DEFAULTS.borderWidth
            };

            // Apply overrides
            const finalConfig = overrides ? this.mergeConfigs(baseConfig, overrides) : baseConfig;

            // Compose theme
            const composed = this.composeTheme(finalConfig);

            // Cache result
            const cacheKey = `theme:${variant}:${JSON.stringify(overrides)}`;
            this.cachingService?.set(cacheKey, composed);

            // Log performance
            const duration = performance.now() - startTime;
            if (duration > 100) {
                console.warn(`Slow theme creation: ${duration.toFixed(2)}ms for variant: ${variant}`);
            }

            return composed;
        } catch (error) {
            this.errorRecoveryService?.handleError(error as Error, { operation: 'createTheme', variant, overrides });
            return null;
        }
    }

    public createVariant(name: string, base: EnhancedTheme, overrides?: Partial<ThemeTokens>): EnhancedTheme | null {
        try {
            // Compose variant theme
            const composed = this.composeTheme(base, overrides);

            // Register variant
            this.cachingService?.set(`variant:${name}`, composed);

            return composed;
        } catch (error) {
            this.errorRecoveryService?.handleError(error as Error, { operation: 'createVariant', name, base, overrides });
            return null;
        }
    }

    public getAvailableVariants(): string[] {
        return ['light', 'dark', 'high-contrast'];
    }

    private mergeConfigs(base: Partial<ThemeTokens>, override: Partial<ThemeTokens>): Partial<ThemeTokens> {
        const result = { ...base };

        for (const key in override) {
            if (override[key] !== undefined) {
                result[key] = override[key];
            }
        }
        return result;
    }

    private composeTheme(config: Partial<ThemeTokens>): EnhancedTheme {
        // Create enhanced theme with computed values and utilities
        return {
            ...config,

            // Theme utility methods
            getSpacing: (scale: string) => this.getSpacingValue(config.spacing?.[scale] || 'md'),
            getColor: (path: string) => this.getColorValue(path, config.colors),
            getTypography: (scale: string) => this.getTypographyValue(config.typography?.[scale] || 'body'),
            getBreakpoint: (name: string) => this.getBreakpointValue(config.breakpoints?.[name]),
            getBorderWidth: (width: string) => this.getBorderWidthValue(config.borderWidth?.[width] || 'md'),
            getRadius: (size: string) => this.getRadiusValue(config.borderRadius?.[size] || 'md')
        };
    }

    private getSpacingValue(scale: string): any {
        // Implementation would go here
        return {};
    }

    private getColorValue(path: string, colors: any): any {
        // Implementation would go here
        return {};
    }

    private getTypographyValue(scale: string): any {
        // Implementation would go here
        return {};
    }

    private getBreakpointValue(name: string): any {
        // Implementation would go here
        return {};
    }

    private getBorderWidthValue(width: string): any {
        // Implementation would go here
        return {};
    }

    private getRadiusValue(size: string): any {
        // Implementation would go here
        return {};
    }
}

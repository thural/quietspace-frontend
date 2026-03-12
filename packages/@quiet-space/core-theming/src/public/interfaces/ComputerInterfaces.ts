/**
 * Theme Computer Interfaces
 *
 * Abstract interfaces for theme computation utilities.
 * Enables strategy pattern and extensibility for different computation approaches.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';

/**
 * Base Theme Computer Interface
 * 
 * Generic interface for all theme computation utilities.
 * Provides strategy pattern for extensibility.
 */
export interface IThemeComputer<TInput, TOutput> {
    /**
     * Compute output from input
     */
    compute(input: TInput): TOutput;
    
    /**
     * Get computer name for identification
     */
    getName(): string;
    
    /**
     * Get computer version for compatibility
     */
    getVersion(): string;
}

/**
 * Spacing Computer Interface
 */
export interface ISpacingComputer extends IThemeComputer<ThemeTokens['spacing'], Record<string, string>> {
    /**
     * Compute spacing scale from theme tokens
     */
    computeScale(spacing: ThemeTokens['spacing']): Record<string, string>;
    
    /**
     * Compute spacing ratios for responsive design
     */
    computeRatios(spacing: ThemeTokens['spacing']): Record<string, number>;
    
    /**
     * Parse spacing value to ensure consistent format
     */
    parseSpacingValue(value: string | number): string;
}

/**
 * Typography Computer Interface
 */
export interface ITypographyComputer extends IThemeComputer<ThemeTokens['typography'], Record<string, any>> {
    /**
     * Compute typography scale from theme tokens
     */
    computeScale(typography: ThemeTokens['typography']): Record<string, any>;
    
    /**
     * Compute font size ratios for accessibility
     */
    computeScaleRatios(typography: ThemeTokens['typography']): Record<string, number>;
    
    /**
     * Compute line height ratios
     */
    computeLineHeightRatios(typography: ThemeTokens['typography']): Record<string, number>;
}

/**
 * Color Computer Interface
 */
export interface IColorComputer extends IThemeComputer<ThemeTokens['colors'], Record<string, any>> {
    /**
     * Compute color variations from base colors
     */
    computeVariations(colors: ThemeTokens['colors']): Record<string, any>;
    
    /**
     * Compute color palette extensions
     */
    computePalette(colors: ThemeTokens['colors']): Record<string, string>;
    
    /**
     * Compute semantic color mappings
     */
    computeSemanticColors(colors: ThemeTokens['colors']): Record<string, string>;
}

/**
 * Shadow Computer Interface
 */
export interface IShadowComputer extends IThemeComputer<ThemeTokens['shadows'], Record<string, any>> {
    /**
     * Compute shadow variations
     */
    computeVariations(shadows: ThemeTokens['shadows']): Record<string, any>;
    
    /**
     * Compute elevation levels
     */
    computeElevations(shadows: ThemeTokens['shadows']): Record<string, any>;
}

/**
 * Animation Computer Interface
 */
export interface IAnimationComputer extends IThemeComputer<ThemeTokens['animation'], Record<string, any>> {
    /**
     * Compute animation durations
     */
    computeDurations(animation: ThemeTokens['animation']): Record<string, string>;
    
    /**
     * Compute animation transitions
     */
    computeTransitions(animation: ThemeTokens['animation']): Record<string, string>;
    
    /**
     * Compute easing functions
     */
    computeEasing(animation: ThemeTokens['animation']): Record<string, string>;
}

/**
 * Computer Factory Interface
 */
export interface IThemeComputerFactory {
    /**
     * Create spacing computer
     */
    createSpacingComputer(): ISpacingComputer;
    
    /**
     * Create typography computer
     */
    createTypographyComputer(): ITypographyComputer;
    
    /**
     * Create color computer
     */
    createColorComputer(): IColorComputer;
    
    /**
     * Create shadow computer
     */
    createShadowComputer(): IShadowComputer;
    
    /**
     * Create animation computer
     */
    createAnimationComputer(): IAnimationComputer;
    
    /**
     * Register custom computer implementation
     */
    registerComputer<T extends IThemeComputer<any, any>>(type: string, computerClass: new () => T): void;
}

/**
 * Computer Registry Interface
 */
export interface IThemeComputerRegistry {
    /**
     * Register a computer
     */
    register<T extends IThemeComputer<any, any>>(computer: T): void;
    
    /**
     * Get computer by name
     */
    getComputer<T extends IThemeComputer<any, any>>(name: string): T | undefined;
    
    /**
     * Get all computers
     */
    getAllComputers(): Map<string, IThemeComputer<any, any>>;
    
    /**
     * Remove computer
     */
    unregister(name: string): boolean;
}

/**
 * Computer Configuration Interface
 */
export interface IComputerConfiguration {
    /**
     * Enable/disable specific computers
     */
    enabledComputers: string[];
    
    /**
     * Custom computer configurations
     */
    customConfigs: Record<string, any>;
    
    /**
     * Performance settings
     */
    performance: {
        enableCaching: boolean;
        cacheSize: number;
        enableParallelProcessing: boolean;
    };
}

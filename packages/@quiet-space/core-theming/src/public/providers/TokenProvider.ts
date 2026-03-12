/**
 * Token Provider Interface
 *
 * Abstraction for providing theme tokens.
 * Enables dependency injection and testability for token management.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import { colors as appColors } from '../public/appColors';
import { typography } from '../public/appTypography';
import {
    baseSpacing,
    baseShadows,
    baseBreakpoints,
    baseRadius,
    baseBorder,
    baseSize,
    baseAnimation
} from '../public/baseTokens';

/**
 * Token Provider Interface
 * 
 * Single responsibility: Providing theme tokens
 */
export interface ITokenProvider {
    getDefaultTokens(): ThemeTokens;
    getBaseColors(): any;
    getBaseTypography(): any;
    getBaseSpacing(): any;
    getBaseShadows(): any;
    getBaseBreakpoints(): any;
    getBaseRadius(): any;
    getBaseBorder(): any;
    getBaseSize(): any;
    getBaseAnimation(): any;
}

/**
 * Default Token Provider Implementation
 * 
 * Provides default theme tokens from the core token definitions.
 */
export class DefaultTokenProvider implements ITokenProvider {
    /**
     * Get default theme tokens
     */
    public getDefaultTokens(): ThemeTokens {
        return {
            colors: this.getBaseColors(),
            typography: this.getBaseTypography(),
            spacing: this.getBaseSpacing(),
            shadows: this.getBaseShadows(),
            breakpoints: this.getBaseBreakpoints(),
            radius: this.getBaseRadius(),
            border: this.getBaseBorder(),
            size: this.getBaseSize(),
            animation: this.getBaseAnimation()
        };
    }

    /**
     * Get base colors
     */
    public getBaseColors(): any {
        return appColors;
    }

    /**
     * Get base typography
     */
    public getBaseTypography(): any {
        return typography;
    }

    /**
     * Get base spacing
     */
    public getBaseSpacing(): any {
        return baseSpacing;
    }

    /**
     * Get base shadows
     */
    public getBaseShadows(): any {
        return baseShadows;
    }

    /**
     * Get base breakpoints
     */
    public getBaseBreakpoints(): any {
        return baseBreakpoints;
    }

    /**
     * Get base radius
     */
    public getBaseRadius(): any {
        return baseRadius;
    }

    /**
     * Get base border
     */
    public getBaseBorder(): any {
        return baseBorder;
    }

    /**
     * Get base size
     */
    public getBaseSize(): any {
        return baseSize;
    }

    /**
     * Get base animation
     */
    public getBaseAnimation(): any {
        return baseAnimation;
    }
}

/**
 * Configurable Token Provider Implementation
 * 
 * Allows customization of token sources
 */
export class ConfigurableTokenProvider implements ITokenProvider {
    private readonly tokenSources: Partial<ThemeTokens>;

    constructor(tokenSources: Partial<ThemeTokens> = {}) {
        this.tokenSources = tokenSources;
    }

    /**
     * Get default theme tokens with custom sources
     */
    public getDefaultTokens(): ThemeTokens {
        return {
            colors: this.tokenSources.colors || this.getBaseColors(),
            typography: this.tokenSources.typography || this.getBaseTypography(),
            spacing: this.tokenSources.spacing || this.getBaseSpacing(),
            shadows: this.tokenSources.shadows || this.getBaseShadows(),
            breakpoints: this.tokenSources.breakpoints || this.getBaseBreakpoints(),
            radius: this.tokenSources.radius || this.getBaseRadius(),
            border: this.tokenSources.border || this.getBaseBorder(),
            size: this.tokenSources.size || this.getBaseSize(),
            animation: this.tokenSources.animation || this.getBaseAnimation()
        };
    }

    /**
     * Get base colors (with fallback to custom source)
     */
    public getBaseColors(): any {
        return this.tokenSources.colors || appColors;
    }

    /**
     * Get base typography (with fallback to custom source)
     */
    public getBaseTypography(): any {
        return this.tokenSources.typography || typography;
    }

    /**
     * Get base spacing (with fallback to custom source)
     */
    public getBaseSpacing(): any {
        return this.tokenSources.spacing || baseSpacing;
    }

    /**
     * Get base shadows (with fallback to custom source)
     */
    public getBaseShadows(): any {
        return this.tokenSources.shadows || baseShadows;
    }

    /**
     * Get base breakpoints (with fallback to custom source)
     */
    public getBaseBreakpoints(): any {
        return this.tokenSources.breakpoints || baseBreakpoints;
    }

    /**
     * Get base radius (with fallback to custom source)
     */
    public getBaseRadius(): any {
        return this.tokenSources.radius || baseRadius;
    }

    /**
     * Get base border (with fallback to custom source)
     */
    public getBaseBorder(): any {
        return this.tokenSources.border || baseBorder;
    }

    /**
     * Get base size (with fallback to custom source)
     */
    public getBaseSize(): any {
        return this.tokenSources.size || baseSize;
    }

    /**
     * Get base animation (with fallback to custom source)
     */
    public getBaseAnimation(): any {
        return this.tokenSources.animation || baseAnimation;
    }

    /**
     * Update token source
     */
    public updateTokenSource(tokenType: keyof ThemeTokens, source: any): void {
        (this.tokenSources as any)[tokenType] = source;
    }

    /**
     * Update multiple token sources
     */
    public updateTokenSources(sources: Partial<ThemeTokens>): void {
        Object.assign(this.tokenSources, sources);
    }
}

/**
 * Token Provider Factory Interface
 */
export interface ITokenProviderFactory {
    createDefaultProvider(): ITokenProvider;
    createConfigurableProvider(sources?: Partial<ThemeTokens>): ITokenProvider;
}

/**
 * Token Provider Factory Implementation
 */
export class TokenProviderFactory implements ITokenProviderFactory {
    /**
     * Create default token provider
     */
    public createDefaultProvider(): ITokenProvider {
        return new DefaultTokenProvider();
    }

    /**
     * Create configurable token provider
     */
    public createConfigurableProvider(sources?: Partial<ThemeTokens>): ITokenProvider {
        return new ConfigurableTokenProvider(sources);
    }
}

/**
 * Export singleton factory instance for convenience
 */
export const tokenProviderFactory = new TokenProviderFactory();

/**
 * Extensible Theme Enhancement Service
 *
 * Registry-based enhancement system with pluggable computers.
 * Enables adding enhancement computers without modifying core service.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ComposedTheme, EnhancedTheme } from '../internal/types';
import type { ThemeTokens } from '../tokens';
import { IColorUtils } from '../shared/services/ColorUtils';
import {
    ISpacingComputer,
    ITypographyComputer,
    IColorComputer,
    IShadowComputer,
    IAnimationComputer
} from '../interfaces/ComputerInterfaces';

/**
 * Enhancement Computer Interface
 */
export interface IEnhancementComputer {
    /**
     * Computer name for identification
     */
    name: string;

    /**
     * Computer version for compatibility
     */
    version: string;

    /**
     * Computer category for organization
     */
    category: 'spacing' | 'typography' | 'colors' | 'shadows' | 'animations' | 'accessibility' | 'custom';

    /**
     * Compute enhancement from theme tokens
     */
    compute(tokens: ThemeTokens): any;

    /**
     * Check if computer should run for given context
     */
    shouldRun(context: EnhancementContext): boolean;
}

/**
 * Enhancement Context Interface
 */
export interface EnhancementContext {
    /**
     * Theme variant being enhanced
     */
    variant?: string;

    /**
     * Enhancement mode
     */
    mode: 'basic' | 'full' | 'performance';

    /**
     * Enabled categories
     */
    enabledCategories: string[];

    /**
     * Custom enhancement options
     */
    options: Record<string, any>;
}

/**
 * Enhancement Computer Registry Interface
 */
export interface IEnhancementComputerRegistry {
    /**
     * Register an enhancement computer
     */
    register(computer: IEnhancementComputer): void;

    /**
     * Unregister an enhancement computer
     */
    unregister(name: string): boolean;

    /**
     * Get computer by name
     */
    getComputer(name: string): IEnhancementComputer | undefined;

    /**
     * Get all computers
     */
    getAllComputers(): IEnhancementComputer[];

    /**
     * Get computers by category
     */
    getComputersByCategory(category: string): IEnhancementComputer[];
}

/**
 * Enhancement Computer Registry Implementation
 */
export class EnhancementComputerRegistry implements IEnhancementComputerRegistry {
    private computers: Map<string, IEnhancementComputer> = new Map();

    public register(computer: IEnhancementComputer): void {
        this.computers.set(computer.name, computer);
    }

    public unregister(name: string): boolean {
        return this.computers.delete(name);
    }

    public getComputer(name: string): IEnhancementComputer | undefined {
        return this.computers.get(name);
    }

    public getAllComputers(): IEnhancementComputer[] {
        return Array.from(this.computers.values());
    }

    public getComputersByCategory(category: string): IEnhancementComputer[] {
        return this.getAllComputers().filter(computer => computer.category === category);
    }
}

/**
 * Base Enhancement Computer Implementation
 */
export abstract class BaseEnhancementComputer implements IEnhancementComputer {
    public abstract name: string;
    public abstract version: string;
    public abstract category: 'spacing' | 'typography' | 'colors' | 'shadows' | 'animations' | 'accessibility' | 'custom';

    public abstract compute(tokens: ThemeTokens): any;

    public shouldRun(context: EnhancementContext): boolean {
        return context.enabledCategories.includes(this.category);
    }
}

/**
 * Spacing Enhancement Computer
 */
export class SpacingEnhancementComputer extends BaseEnhancementComputer {
    public name = 'SpacingEnhancementComputer';
    public version = '1.0.0';
    public category = 'spacing' as const;

    constructor(private spacingComputer: ISpacingComputer) {
        super();
    }

    public compute(tokens: ThemeTokens): any {
        return {
            scale: this.spacingComputer.computeScale(tokens.spacing || {}),
            ratios: this.spacingComputer.computeRatios(tokens.spacing || {})
        };
    }
}

/**
 * Typography Enhancement Computer
 */
export class TypographyEnhancementComputer extends BaseEnhancementComputer {
    public name = 'TypographyEnhancementComputer';
    public version = '1.0.0';
    public category = 'typography' as const;

    constructor(private typographyComputer: ITypographyComputer) {
        super();
    }

    public compute(tokens: ThemeTokens): any {
        return {
            scale: this.typographyComputer.computeScale(tokens.typography || {}),
            scaleRatios: this.typographyComputer.computeScaleRatios(tokens.typography || {}),
            lineHeightRatios: this.typographyComputer.computeLineHeightRatios(tokens.typography || {})
        };
    }
}

/**
 * Color Enhancement Computer
 */
export class ColorEnhancementComputer extends BaseEnhancementComputer {
    public name = 'ColorEnhancementComputer';
    public version = '1.0.0';
    public category = 'colors' as const;

    constructor(private colorComputer: IColorComputer) {
        super();
    }

    public compute(tokens: ThemeTokens): any {
        return {
            variations: this.colorComputer.computeVariations(tokens.colors || {}),
            palette: this.colorComputer.computePalette(tokens.colors || {}),
            semantic: this.colorComputer.computeSemanticColors(tokens.colors || {})
        };
    }
}

/**
 * Shadow Enhancement Computer
 */
export class ShadowEnhancementComputer extends BaseEnhancementComputer {
    public name = 'ShadowEnhancementComputer';
    public version = '1.0.0';
    public category = 'shadows' as const;

    constructor(private shadowComputer: IShadowComputer) {
        super();
    }

    public compute(tokens: ThemeTokens): any {
        return {
            variations: this.shadowComputer.computeVariations(tokens.shadows || {}),
            elevations: this.shadowComputer.computeElevations(tokens.shadows || {})
        };
    }
}

/**
 * Animation Enhancement Computer
 */
export class AnimationEnhancementComputer extends BaseEnhancementComputer {
    public name = 'AnimationEnhancementComputer';
    public version = '1.0.0';
    public category = 'animations' as const;

    constructor(private animationComputer: IAnimationComputer) {
        super();
    }

    public compute(tokens: ThemeTokens): any {
        const animation = this.animationComputer.compute(tokens.animation || {});
        return {
            durations: animation.durations,
            transitions: animation.transitions,
            easing: animation.easing
        };
    }
}

/**
 * Accessibility Enhancement Computer
 */
export class AccessibilityEnhancementComputer extends BaseEnhancementComputer {
    public name = 'AccessibilityEnhancementComputer';
    public version = '1.0.0';
    public category = 'accessibility' as const;

    constructor(private colorUtils: IColorUtils) {
        super();
    }

    public compute(tokens: ThemeTokens): any {
        return {
            contrastRatio: this.computeContrastRatios(tokens.colors || {}),
            fontSizeScale: this.computeFontSizeScale(tokens.typography || {}),
            spacingScale: this.computeSpacingScale(tokens.spacing || {})
        };
    }

    private computeContrastRatios(colors: ThemeTokens['colors']): Record<string, number> {
        const ratios: Record<string, number> = {};

        // Compute contrast ratios for common color combinations
        if (colors.semantic) {
            if (colors.semantic.success && colors.semantic.error) {
                ratios.successError = this.colorUtils.getContrastRatio(
                    colors.semantic.success,
                    colors.semantic.error
                );
            }
            if (colors.semantic.warning && colors.semantic.error) {
                ratios.warningError = this.colorUtils.getContrastRatio(
                    colors.semantic.warning,
                    colors.semantic.error
                );
            }
        }

        return ratios;
    }

    private computeFontSizeScale(typography: ThemeTokens['typography']): Record<string, number> {
        const scale: Record<string, number> = {};

        if (typography.fontSize) {
            const base = typography.fontSize.base || '16px';
            const baseValue = parseInt(base.toString().replace('px', ''));

            for (const [key, value] of Object.entries(typography.fontSize)) {
                const valueNum = parseInt(value.toString().replace('px', ''));
                scale[key] = valueNum / baseValue;
            }
        }

        return scale;
    }

    private computeSpacingScale(spacing: ThemeTokens['spacing']): Record<string, number> {
        const scale: Record<string, number> = {};

        const base = spacing.md || '16px';
        const baseValue = parseInt(base.toString().replace('px', ''));

        for (const [key, value] of Object.entries(spacing)) {
            const valueNum = parseInt(value.toString().replace('px', ''));
            scale[key] = valueNum / baseValue;
        }

        return scale;
    }
}

/**
 * Extensible Enhancement Service Implementation
 */
export class ExtensibleEnhancementService {
    private computerRegistry: IEnhancementComputerRegistry;
    private colorUtils: IColorUtils;

    constructor(
        colorUtils: IColorUtils,
        computerRegistry?: IEnhancementComputerRegistry,
        spacingComputer?: ISpacingComputer,
        typographyComputer?: ITypographyComputer,
        colorComputer?: IColorComputer,
        shadowComputer?: IShadowComputer,
        animationComputer?: IAnimationComputer
    ) {
        this.colorUtils = colorUtils;
        this.computerRegistry = computerRegistry || new EnhancementComputerRegistry();
        this.registerDefaultComputers(spacingComputer, typographyComputer, colorComputer, shadowComputer, animationComputer);
    }

    /**
     * Enhance theme with extensible computers
     */
    public enhance(theme: ComposedTheme, context?: Partial<EnhancementContext>): EnhancedTheme {
        const enhancementContext: EnhancementContext = {
            variant: theme.name,
            mode: 'full',
            enabledCategories: ['spacing', 'typography', 'colors', 'shadows', 'animations', 'accessibility', 'custom'],
            options: {},
            ...context
        };

        try {
            const enhanced = { ...theme } as any;
            enhanced.computed = {};
            enhanced.accessibility = {};

            // Execute enhancement computers
            const computers = this.computerRegistry.getAllComputers();

            for (const computer of computers) {
                if (computer.shouldRun(enhancementContext)) {
                    const result = computer.compute(theme.tokens);

                    // Store result in appropriate section
                    if (computer.category === 'accessibility') {
                        enhanced.accessibility = { ...enhanced.accessibility, ...result };
                    } else {
                        enhanced.computed[computer.name] = result;
                    }
                }
            }

            return enhanced as EnhancedTheme;

        } catch (error) {
            throw new Error(`Failed to enhance theme: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    /**
     * Add enhancement computer
     */
    public addComputer(computer: IEnhancementComputer): void {
        this.computerRegistry.register(computer);
    }

    /**
     * Remove enhancement computer
     */
    public removeComputer(name: string): boolean {
        return this.computerRegistry.unregister(name);
    }

    /**
     * Get computer registry
     */
    public getComputerRegistry(): IEnhancementComputerRegistry {
        return this.computerRegistry;
    }

    /**
     * Register default enhancement computers
     */
    private registerDefaultComputers(
        spacingComputer?: ISpacingComputer,
        typographyComputer?: ITypographyComputer,
        colorComputer?: IColorComputer,
        shadowComputer?: IShadowComputer,
        animationComputer?: IAnimationComputer
    ): void {
        // Register computers only if dependencies are provided
        if (spacingComputer) {
            this.computerRegistry.register(new SpacingEnhancementComputer(spacingComputer));
        }

        if (typographyComputer) {
            this.computerRegistry.register(new TypographyEnhancementComputer(typographyComputer));
        }

        if (colorComputer) {
            this.computerRegistry.register(new ColorEnhancementComputer(colorComputer));
        }

        if (shadowComputer) {
            this.computerRegistry.register(new ShadowEnhancementComputer(shadowComputer));
        }

        if (animationComputer) {
            this.computerRegistry.register(new AnimationEnhancementComputer(animationComputer));
        }

        // Always register accessibility computer (has colorUtils dependency)
        this.computerRegistry.register(new AccessibilityEnhancementComputer(this.colorUtils));
    }
}

/**
 * Export factory function for convenience
 */
export function createExtensibleEnhancementService(
    colorUtils: IColorUtils,
    computers?: {
        spacing?: ISpacingComputer;
        typography?: ITypographyComputer;
        color?: IColorComputer;
        shadow?: IShadowComputer;
        animation?: IAnimationComputer;
    }
): ExtensibleEnhancementService {
    return new ExtensibleEnhancementService(
        colorUtils,
        undefined,
        computers?.spacing,
        computers?.typography,
        computers?.color,
        computers?.shadow,
        computers?.animation
    );
}

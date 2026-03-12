/**
 * Enhanced Theme Computers
 *
 * Extensible theme computation utilities with strategy pattern.
 * Replaces static methods with injectable, extensible implementations.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import {
    IThemeComputer,
    ISpacingComputer,
    ITypographyComputer,
    IColorComputer,
    IShadowComputer,
    IAnimationComputer,
    IThemeComputerFactory,
    IThemeComputerRegistry
} from '../public/interfaces/ComputerInterfaces';

/**
 * Default Spacing Computer Implementation
 */
export class DefaultSpacingComputer implements ISpacingComputer {
    public getName(): string {
        return 'DefaultSpacingComputer';
    }

    public getVersion(): string {
        return '1.0.0';
    }

    public compute(spacing: ThemeTokens['spacing']): Record<string, string> {
        return this.computeScale(spacing);
    }

    public computeScale(spacing: ThemeTokens['spacing']): Record<string, string> {
        const scale: Record<string, string> = {};

        for (const [key, value] of Object.entries(spacing)) {
            scale[key] = this.parseSpacingValue(value);
        }

        return scale;
    }

    public computeRatios(spacing: ThemeTokens['spacing']): Record<string, number> {
        const base = spacing.md || '16px';
        const baseValue = parseInt(base.toString().replace('px', ''));
        const ratios: Record<string, number> = {};

        for (const [key, value] of Object.entries(spacing)) {
            const valueNum = parseInt(value.toString().replace('px', ''));
            ratios[key] = valueNum / baseValue;
        }

        return ratios;
    }

    public parseSpacingValue(value: string | number): string {
        if (typeof value === 'number') {
            return `${value}px`;
        }
        if (typeof value === 'string' && !value.includes('px')) {
            return `${value}px`;
        }
        return value.toString();
    }
}

/**
 * Responsive Spacing Computer Implementation
 */
export class ResponsiveSpacingComputer implements ISpacingComputer {
    public getName(): string {
        return 'ResponsiveSpacingComputer';
    }

    public getVersion(): string {
        return '1.0.0';
    }

    public compute(spacing: ThemeTokens['spacing']): Record<string, string> {
        return this.computeScale(spacing);
    }

    public computeScale(spacing: ThemeTokens['spacing']): Record<string, string> {
        const scale: Record<string, string> = {};

        for (const [key, value] of Object.entries(spacing)) {
            scale[key] = this.parseSpacingValue(value);
            // Add responsive variants
            scale[`${key}_mobile`] = this.parseSpacingValue(this.getMobileValue(value));
            scale[`${key}_tablet`] = this.parseSpacingValue(this.getTabletValue(value));
        }

        return scale;
    }

    public computeRatios(spacing: ThemeTokens['spacing']): Record<string, number> {
        const base = spacing.md || '16px';
        const baseValue = parseInt(base.toString().replace('px', ''));
        const ratios: Record<string, number> = {};

        for (const [key, value] of Object.entries(spacing)) {
            const valueNum = parseInt(value.toString().replace('px', ''));
            ratios[key] = valueNum / baseValue;
        }

        return ratios;
    }

    public parseSpacingValue(value: string | number): string {
        if (typeof value === 'number') {
            return `${value}px`;
        }
        if (typeof value === 'string' && !value.includes('px')) {
            return `${value}px`;
        }
        return value.toString();
    }

    private getMobileValue(value: string | number): string | number {
        const numValue = typeof value === 'number' ? value : parseInt(value.toString().replace('px', ''));
        return Math.floor(numValue * 0.75);
    }

    private getTabletValue(value: string | number): string | number {
        const numValue = typeof value === 'number' ? value : parseInt(value.toString().replace('px', ''));
        return Math.floor(numValue * 0.875);
    }
}

/**
 * Default Typography Computer Implementation
 */
export class DefaultTypographyComputer implements ITypographyComputer {
    public getName(): string {
        return 'DefaultTypographyComputer';
    }

    public getVersion(): string {
        return '1.0.0';
    }

    public compute(typography: ThemeTokens['typography']): Record<string, any> {
        return this.computeScale(typography);
    }

    public computeScale(typography: ThemeTokens['typography']): Record<string, any> {
        const scale: Record<string, any> = {};

        for (const [key, value] of Object.entries(typography)) {
            scale[key] = value;
        }

        return scale;
    }

    public computeScaleRatios(typography: ThemeTokens['typography']): Record<string, number> {
        const ratios: Record<string, number> = {};
        const baseSize = typography.fontSize?.base || '16px';
        const baseValue = parseInt(baseSize.toString().replace('px', ''));

        if (typography.fontSize) {
            for (const [key, value] of Object.entries(typography.fontSize)) {
                const valueNum = parseInt(value.toString().replace('px', ''));
                ratios[key] = valueNum / baseValue;
            }
        }

        return ratios;
    }

    public computeLineHeightRatios(typography: ThemeTokens['typography']): Record<string, number> {
        const ratios: Record<string, number> = {};

        if (typography.lineHeight) {
            for (const [key, value] of Object.entries(typography.lineHeight)) {
                const valueNum = typeof value === 'number' ? value : parseFloat(value.toString());
                ratios[key] = valueNum;
            }
        }

        return ratios;
    }
}

/**
 * Default Color Computer Implementation
 */
export class DefaultColorComputer implements IColorComputer {
    public getName(): string {
        return 'DefaultColorComputer';
    }

    public getVersion(): string {
        return '1.0.0';
    }

    public compute(colors: ThemeTokens['colors']): Record<string, any> {
        return this.computeVariations(colors);
    }

    public computeVariations(colors: ThemeTokens['colors']): Record<string, any> {
        const variations: Record<string, any> = {};

        for (const [key, value] of Object.entries(colors)) {
            variations[key] = value;
        }

        return variations;
    }

    public computePalette(colors: ThemeTokens['colors']): Record<string, string> {
        const palette: Record<string, string> = {};

        // Generate basic palette from existing colors
        for (const [key, value] of Object.entries(colors)) {
            palette[key] = value as string;
        }

        return palette;
    }

    public computeSemanticColors(colors: ThemeTokens['colors']): Record<string, string> {
        const semantic: Record<string, string> = {};

        // Map semantic colors to base colors
        if (colors.semantic) {
            semantic.primary = colors.semantic.success;
            semantic.secondary = colors.semantic.warning;
            semantic.success = colors.semantic.success;
            semantic.warning = colors.semantic.warning;
            semantic.error = colors.semantic.error;
        }

        return semantic;
    }
}

/**
 * Default Shadow Computer Implementation
 */
export class DefaultShadowComputer implements IShadowComputer {
    public getName(): string {
        return 'DefaultShadowComputer';
    }

    public getVersion(): string {
        return '1.0.0';
    }

    public compute(shadows: ThemeTokens['shadows']): Record<string, any> {
        return this.computeVariations(shadows);
    }

    public computeVariations(shadows: ThemeTokens['shadows']): Record<string, any> {
        const variations: Record<string, any> = {};

        for (const [key, value] of Object.entries(shadows)) {
            variations[key] = value;
        }

        return variations;
    }

    public computeElevations(shadows: ThemeTokens['shadows']): Record<string, any> {
        const elevations: Record<string, any> = {};

        // Map elevation levels to shadows
        elevations.sm = shadows.sm || 'none';
        elevations.md = shadows.md || 'none';
        elevations.lg = shadows.lg || 'none';
        elevations.xl = shadows.xl || 'none';

        return elevations;
    }
}

/**
 * Default Animation Computer Implementation
 */
export class DefaultAnimationComputer implements IAnimationComputer {
    public getName(): string {
        return 'DefaultAnimationComputer';
    }

    public getVersion(): string {
        return '1.0.0';
    }

    public compute(animation: ThemeTokens['animation']): Record<string, any> {
        return {
            durations: this.computeDurations(animation),
            transitions: this.computeTransitions(animation),
            easing: this.computeEasing(animation)
        };
    }

    public computeDurations(animation: ThemeTokens['animation']): Record<string, string> {
        const durations: Record<string, string> = {};

        if (animation.duration) {
            for (const [key, value] of Object.entries(animation.duration)) {
                durations[key] = value as string;
            }
        }

        return durations;
    }

    public computeTransitions(animation: ThemeTokens['animation']): Record<string, string> {
        const transitions: Record<string, string> = {};

        // Add default transitions based on duration and easing
        if (animation.duration && animation.easing) {
            transitions.default = `all ${animation.duration.normal} ${animation.easing.easeInOut}`;
            transitions.fast = `all ${animation.duration.fast} ${animation.easing.easeOut}`;
            transitions.slow = `all ${animation.duration.slow} ${animation.easing.easeInOut}`;
        }

        return transitions;
    }

    public computeEasing(animation: ThemeTokens['animation']): Record<string, string> {
        const easing: Record<string, string> = {};

        if (animation.easing) {
            for (const [key, value] of Object.entries(animation.easing)) {
                easing[key] = value;
            }
        }

        return easing;
    }
}

/**
 * Theme Computer Factory Implementation
 */
export class ThemeComputerFactory implements IThemeComputerFactory {
    private customComputers: Map<string, new () => IThemeComputer<any, any>> = new Map();

    public createSpacingComputer(): ISpacingComputer {
        const CustomComputer = this.customComputers.get('SpacingComputer');
        return CustomComputer ? new CustomComputer() as ISpacingComputer : new DefaultSpacingComputer();
    }

    public createTypographyComputer(): ITypographyComputer {
        const CustomComputer = this.customComputers.get('TypographyComputer');
        return CustomComputer ? new CustomComputer() as ITypographyComputer : new DefaultTypographyComputer();
    }

    public createColorComputer(): IColorComputer {
        const CustomComputer = this.customComputers.get('ColorComputer');
        return CustomComputer ? new CustomComputer() as IColorComputer : new DefaultColorComputer();
    }

    public createShadowComputer(): IShadowComputer {
        const CustomComputer = this.customComputers.get('ShadowComputer');
        return CustomComputer ? new CustomComputer() as IShadowComputer : new DefaultShadowComputer();
    }

    public createAnimationComputer(): IAnimationComputer {
        const CustomComputer = this.customComputers.get('AnimationComputer');
        return CustomComputer ? new CustomComputer() as IAnimationComputer : new DefaultAnimationComputer();
    }

    public registerComputer<T extends IThemeComputer<any, any>>(type: string, computerClass: new () => T): void {
        this.customComputers.set(type, computerClass);
    }
}

/**
 * Theme Computer Registry Implementation
 */
export class ThemeComputerRegistry implements IThemeComputerRegistry {
    private computers: Map<string, IThemeComputer<any, any>> = new Map();

    public register<T extends IThemeComputer<any, any>>(computer: T): void {
        this.computers.set(computer.getName(), computer);
    }

    public getComputer<T extends IThemeComputer<any, any>>(name: string): T | undefined {
        return this.computers.get(name) as T;
    }

    public getAllComputers(): Map<string, IThemeComputer<any, any>> {
        return new Map(this.computers);
    }

    public unregister(name: string): boolean {
        return this.computers.delete(name);
    }
}

/**
 * Export factory instance for convenience
 */
export const themeComputerFactory = new ThemeComputerFactory();
export const themeComputerRegistry = new ThemeComputerRegistry();

// Register default computers
themeComputerRegistry.register(new DefaultSpacingComputer());
themeComputerRegistry.register(new DefaultTypographyComputer());
themeComputerRegistry.register(new DefaultColorComputer());
themeComputerRegistry.register(new DefaultShadowComputer());
themeComputerRegistry.register(new DefaultAnimationComputer());

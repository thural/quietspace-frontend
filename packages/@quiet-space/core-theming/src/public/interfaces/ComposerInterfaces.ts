/**
 * Composer Interfaces - ISP Compliant
 *
 * Segregated composer interfaces following Interface Segregation Principle.
 * Each interface has a single, focused responsibility.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import type { ComposedTheme } from '../public/internal/types';
import type { IThemeRegistry } from '../public/registry/ThemeRegistry';
import type { IThemeMerger } from '../public/merger/ThemeMerger';
import type { IThemeValidator } from '../public/validation/ThemeValidator';
import type { IThemeAccessibilityComputer } from '../public/accessibility/ThemeAccessibilityComputer';

/**
 * Theme Composer Interface
 * 
 * Single responsibility: Theme composition only
 */
export interface IThemeComposer {
    compose(variant: string, overrides?: Partial<ThemeTokens>): ComposedTheme;
}

/**
 * Theme Composer Configuration Interface
 * 
 * Single responsibility: Composer configuration
 */
export interface IThemeComposerConfig {
    setRegistry(registry: IThemeRegistry): void;
    setMerger(merger: IThemeMerger): void;
    setValidator(validator: IThemeValidator): void;
    setAccessibilityComputer(computer: IThemeAccessibilityComputer): void;
}

/**
 * Configurable Theme Composer Interface
 * 
 * For composers that need configuration
 */
export interface IConfigurableThemeComposer extends IThemeComposer, IThemeComposerConfig {
}

/**
 * Simple Theme Composer Interface
 * 
 * For basic composition without configuration
 */
export interface ISimpleThemeComposer extends IThemeComposer {
    getAvailableVariants(): string[];
    hasVariant(variant: string): boolean;
}

/**
 * Advanced Theme Composer Interface
 * 
 * For composers with advanced features
 */
export interface IAdvancedThemeComposer extends IConfigurableThemeComposer {
    composeWithMetadata(variant: string, overrides?: Partial<ThemeTokens>): ComposedTheme & { metadata: any };
    validateBeforeCompose(variant: string, overrides?: Partial<ThemeTokens>): boolean;
    getCompositionMetrics(): any;
}

/**
 * Theme Composer Factory Interface
 * 
 * Single responsibility: Creating theme composers
 */
export interface IThemeComposerFactory {
    createSimpleComposer(): ISimpleThemeComposer;
    createConfigurableComposer(): IConfigurableThemeComposer;
    createAdvancedComposer(): IAdvancedThemeComposer;
    createComposer(type: 'simple' | 'configurable' | 'advanced'): IThemeComposer;
}

/**
 * Theme System Interfaces - ISP Compliant
 *
 * Segregated interfaces following Interface Segregation Principle.
 * Each interface has a single, focused responsibility.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ThemeTokens } from '../public/tokens';
import type { EnhancedTheme } from '../public/internal/types';
import type { IThemePlugin, IPluginManager } from '../public/plugins/ThemePluginArchitecture';
import type { IThemeFactory } from '../public/internal/factories/ThemeFactory';
import type { IThemeComposer } from '../public/composition/ThemeComposer';
import type { IThemeEnhancer } from '../public/internal/enhancement/ThemeEnhancer';

/**
 * Theme Creator Interface
 * 
 * Single responsibility: Theme creation and management
 */
export interface IThemeCreator {
    createTheme(variant: string, overrides?: Partial<ThemeTokens>): EnhancedTheme;
    registerTheme(name: string, config: Partial<ThemeTokens>): void;
    getAvailableVariants(): string[];
}

/**
 * Plugin Manager Interface
 * 
 * Single responsibility: Plugin lifecycle management
 */
export interface IPluginController {
    registerPlugin(plugin: IThemePlugin): Promise<void>;
    unregisterPlugin(pluginId: string): Promise<void>;
    enablePlugin(pluginId: string): Promise<void>;
    disablePlugin(pluginId: string): Promise<void>;
    getPlugins(): IThemePlugin[];
    getPluginFactory(): { create: (type: string) => IThemePlugin };
}

/**
 * Service Accessor Interface
 * 
 * Single responsibility: Access to internal services
 */
export interface IServiceAccessor {
    getFactory(): IThemeFactory;
    getPluginManager(): IPluginManager;
    getComposer(): IThemeComposer;
    getEnhancer(): IThemeEnhancer;
}

/**
 * Cache Manager Interface
 * 
 * Single responsibility: Cache operations and metrics
 */
export interface ICacheManager {
    getCacheMetrics(): any;
    clearCache(): void;
}

/**
 * Theme Validator Interface
 * 
 * Single responsibility: Theme validation
 */
export interface IThemeValidator {
    validateTheme(theme: Partial<ThemeTokens>): Promise<boolean>;
}

/**
 * Complete Theme System Interface
 * 
 * Facade interface that combines all segregated interfaces.
 * Clients can depend on only the interfaces they need.
 */
export interface IThemeSystem extends
    IThemeCreator,
    IPluginController,
    IServiceAccessor,
    ICacheManager,
    IThemeValidator {
}

/**
 * Minimal Theme System Interface
 * 
 * For clients that only need basic theme creation
 */
export interface IMinimalThemeSystem extends IThemeCreator {
}

/**
 * Plugin-Enabled Theme System Interface
 * 
 * For clients that need theme creation and plugin management
 */
export interface IPluginEnabledThemeSystem extends
    IThemeCreator,
    IPluginController {
}

/**
 * Service-Aware Theme System Interface
 * 
 * For clients that need theme creation and service access
 */
export interface IServiceAwareThemeSystem extends
    IThemeCreator,
    IServiceAccessor {
}

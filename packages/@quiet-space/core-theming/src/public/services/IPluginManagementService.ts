/**
 * Plugin Management Service Interface
 *
 * Interface for plugin lifecycle management.
 * Handles plugin registration, enablement, and coordination.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

import type { IThemePlugin } from '../public/plugins/ThemePluginArchitecture';

/**
 * Plugin Management Service Interface
 * 
 * Manages plugin registration, lifecycle, and operations.
 */
export interface IPluginManagementService {
    /**
     * Register a new plugin
     */
    registerPlugin(plugin: IThemePlugin): Promise<void>;
    
    /**
     * Unregister a plugin by ID
     */
    unregisterPlugin(pluginId: string): Promise<void>;
    
    /**
     * Enable a plugin
     */
    enablePlugin(pluginId: string): Promise<void>;
    
    /**
     * Disable a plugin
     */
    disablePlugin(pluginId: string): Promise<void>;
    
    /**
     * Get all registered plugins
     */
    getPlugins(): IThemePlugin[];
    
    /**
     * Get plugin by ID
     */
    getPlugin(pluginId: string): IThemePlugin | undefined;
    
    /**
     * Check if plugin is enabled
     */
    isPluginEnabled(pluginId: string): boolean;
    
    /**
     * Get enabled plugins only
     */
    getEnabledPlugins(): IThemePlugin[];
    
    /**
     * Clear all plugins
     */
    clearPlugins(): void;
}

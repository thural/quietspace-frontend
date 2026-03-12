/**
 * Plugin Interfaces - ISP Compliant
 *
 * Segregated plugin interfaces following Interface Segregation Principle.
 * Each interface has a single, focused responsibility.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { IPluginContext, PluginMetadata, PluginPermission } from '../public/plugins/ThemePluginArchitecture';

/**
 * Plugin Metadata Interface
 * 
 * Single responsibility: Plugin identification and metadata
 */
export interface IPluginMetadata {
    /** Plugin identifier */
    readonly id: string;
    /** Plugin name */
    readonly name: string;
    /** Plugin version */
    readonly version: string;
    /** Plugin description */
    readonly description: string;
    /** Plugin author */
    readonly author: string;
    /** Plugin dependencies */
    readonly dependencies: string[];
    /** Plugin permissions required */
    readonly permissions: PluginPermission[];

    /**
     * Get plugin metadata
     */
    getMetadata(): PluginMetadata;
}

/**
 * Plugin Lifecycle Interface
 * 
 * Single responsibility: Plugin lifecycle management
 */
export interface IPluginLifecycle {
    /**
     * Initialize the plugin
     */
    initialize(context: IPluginContext): Promise<void>;

    /**
     * Apply plugin transformations to theme
     */
    apply(theme: any, context: IPluginContext): Promise<any>;

    /**
     * Cleanup plugin resources
     */
    cleanup(): Promise<void>;
}

/**
 * Complete Theme Plugin Interface
 * 
 * Full plugin interface combining metadata and lifecycle
 */
export interface IThemePlugin extends IPluginMetadata, IPluginLifecycle {
}

/**
 * Simple Theme Plugin Interface
 * 
 * For plugins that only need basic functionality
 */
export interface ISimpleThemePlugin extends IPluginMetadata {
    /**
     * Apply plugin transformations to theme
     */
    apply(theme: any, context: IPluginContext): Promise<any>;
}

/**
 * Configuration-Only Plugin Interface
 * 
 * For plugins that only provide metadata/configuration
 */
export interface IConfigurationPlugin extends IPluginMetadata {
    /**
     * Get plugin configuration schema
     */
    getConfigurationSchema(): any;
}

/**
 * Transform-Only Plugin Interface
 * 
 * For plugins that only transform themes
 */
export interface ITransformPlugin {
    /**
     * Apply plugin transformations to theme
     */
    apply(theme: any, context: IPluginContext): Promise<any>;

    /**
     * Get transformation description
     */
    getTransformationDescription(): string;
}

/**
 * Validation Plugin Interface
 * 
 * For plugins that validate themes
 */
export interface IValidationPlugin extends IPluginMetadata {
    /**
     * Validate theme
     */
    validate(theme: any, context: IPluginContext): Promise<boolean>;

    /**
     * Get validation rules
     */
    getValidationRules(): string[];
}

/**
 * Analysis Plugin Interface
 * 
 * For plugins that analyze themes
 */
export interface IAnalysisPlugin extends IPluginMetadata {
    /**
     * Analyze theme
     */
    analyze(theme: any, context: IPluginContext): Promise<any>;

    /**
     * Get analysis report
     */
    getAnalysisReport(theme: any): Promise<any>;
}

/**
 * Theme System Interface
 *
 * Main interface for the theme system facade.
 * Maintains backward compatibility while using focused services.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

import type { ThemeTokens } from './tokens';
import type { EnhancedTheme } from './internal/types';
import type { IThemePlugin } from './plugins/ThemePluginArchitecture';
import type { HealthCheck } from './services/ThemeServiceInterfaces';

/**
 * Theme System Interface
 * 
 * Provides complete theme system functionality with service-oriented architecture.
 */
export interface IThemeSystem {
    // Theme Creation
    createTheme(variant: string, overrides?: Partial<ThemeTokens>): Promise<EnhancedTheme | null>;
    createVariant(name: string, base: EnhancedTheme, overrides?: Partial<ThemeTokens>): Promise<EnhancedTheme | null>;
    getAvailableVariants(): string[];
    registerTheme(name: string, config: Partial<ThemeTokens>): void;

    // Plugin Management
    registerPlugin(plugin: IThemePlugin): Promise<void>;
    unregisterPlugin(pluginId: string): Promise<void>;
    enablePlugin(pluginId: string): Promise<void>;
    disablePlugin(pluginId: string): Promise<void>;
    getPlugins(): IThemePlugin[];

    // Validation
    validateTheme(theme: Partial<ThemeTokens>): Promise<boolean>;
    validateStructure(theme: ThemeTokens): string[];
    getValidationRules(): any[];
    addValidationRule(rule: any): void;
    removeValidationRule(ruleName: string): boolean;

    // Performance Monitoring
    getPerformanceMetrics(): any;
    clearPerformanceMetrics(): void;
    enablePerformanceMonitoring(enabled: boolean): void;

    // Error Recovery
    handleError(error: Error, context: any): Promise<any>;
    registerRecoveryStrategy(errorType: string, strategy: any): void;
    getRecoveryStrategies(): Map<string, any>;
    enableAutoRecovery(enabled: boolean): void;

    // Health Monitoring
    checkHealth(): Promise<any>;
    getSystemHealth(): Promise<{
        status: 'healthy' | 'degraded' | 'unhealthy';
        issues: string[];
        metrics: any;
    }>;
    registerHealthCheck(name: string, check: HealthCheck): void;
    removeHealthCheck(name: string): boolean;
    getHealthChecks(): Map<string, HealthCheck>;

    // Caching
    clearCache(): void;
    getCacheMetrics(): any;
    enableCaching(enabled: boolean): void;

    // Advanced Access (from original ThemeSystem)
    getFactory(): any;
    getComposer(): any;
    getEnhancer(): any;
}

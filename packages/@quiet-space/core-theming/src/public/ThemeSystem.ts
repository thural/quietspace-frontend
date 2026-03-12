/**
 * Theme System Facade
 *
 * Orchestrates focused services while maintaining clean API.
 * Follows SOLID principles with single responsibility per service.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

import type { ThemeTokens } from './tokens';
import type { EnhancedTheme } from './internal/types';

// Import focused services
import type { IThemeCreationService } from './services/IThemeCreationService';
import type { IPluginManagementService } from './services/IPluginManagementService';
import type { IThemeValidationService } from './services/IThemeValidationService';
import type { IPerformanceMonitoringService } from './services/IPerformanceMonitoringService';
import type { IErrorRecoveryService } from './services/IErrorRecoveryService';
import type { ICachingService } from './services/ICachingService';
import type { IHealthCheckService } from './services/IHealthCheckService';
import type { HealthCheck } from './services/IHealthCheckService';

// Import service implementations
import { ThemeCreationService } from './services/ThemeCreationService';
import { EnhancedValidationService } from './services/EnhancedValidationService';

// Import existing dependencies
import type { IThemePlugin } from './plugins/ThemePluginArchitecture';
import { IThemeComposer } from './composition/ThemeComposer';
import { IThemeEnhancer } from './internal/enhancement/ThemeEnhancer';
import { IThemeFactory } from './internal/factories/ThemeFactory';
import type { IThemeRegistry } from './registry/IThemeRegistry';

import type { IThemeSystem } from './IThemeSystem';

/**
 * Theme System Implementation
 * 
 * Orchestrates focused services for better SOLID adherence.
 */
export class ThemeSystem implements IThemeSystem {
    private static instance: ThemeSystem;

    // Focused services with single responsibilities
    private readonly themeCreationService: IThemeCreationService;
    private readonly pluginManagementService: IPluginManagementService;
    private readonly validationService: IThemeValidationService;
    private readonly performanceService: IPerformanceMonitoringService;
    private readonly errorRecoveryService: IErrorRecoveryService;
    private readonly cachingService: ICachingService;
    private readonly healthCheckService: IHealthCheckService;

    private constructor(
        themeCreationService?: IThemeCreationService,
        pluginManagementService?: IPluginManagementService,
        validationService?: IThemeValidationService,
        performanceService?: IPerformanceMonitoringService,
        errorRecoveryService?: IErrorRecoveryService,
        cachingService?: ICachingService,
        healthCheckService?: IHealthCheckService
    ) {
        // Initialize services with dependency injection
        this.themeCreationService = themeCreationService || this.createThemeCreationService();
        this.pluginManagementService = pluginManagementService || this.createPluginManagementService();
        this.validationService = validationService || this.createValidationService();
        this.performanceService = performanceService || new PerformanceMonitoringService();
        this.errorRecoveryService = errorRecoveryService || new ErrorRecoveryService();
        this.cachingService = cachingService || this.createCachingService();
        this.healthCheckService = healthCheckService || this.createHealthCheckService();
    }

    /**
     * Get singleton instance
     */
    public static getInstance(): ThemeSystem {
        if (!ThemeSystem.instance) {
            ThemeSystem.instance = new ThemeSystem();
        }
        return ThemeSystem.instance;
    }

    // ========== THEME CREATION ==========

    public async createTheme(variant: string, overrides?: Partial<ThemeTokens>): Promise<EnhancedTheme | null> {
        const startTime = performance.now();

        try {
            const result = this.themeCreationService.createTheme(variant, overrides);

            // Log performance warning if slow
            const duration = performance.now() - startTime;
            if (duration > 100) { // 100ms threshold
                console.warn(`Slow theme creation: ${duration.toFixed(2)}ms for variant: ${variant}`);
            }

            return result;
        } catch (error) {
            const context = { operation: 'createTheme', variant, overrides };
            await this.errorRecoveryService.handleError(error as Error, context);
            return null;
        }
    }

    public async createVariant(name: string, base: EnhancedTheme, overrides?: Partial<ThemeTokens>): Promise<EnhancedTheme | null> {
        try {
            const result = this.themeCreationService.createVariant(name, base, overrides);
            return result;
        } catch (error) {
            const context = { operation: 'createVariant', name, base, overrides };
            await this.errorRecoveryService.handleError(error as Error, context);
            return null;
        }
    }

    public getAvailableVariants(): string[] {
        return this.themeCreationService.getAvailableVariants();
    }

    public registerTheme(name: string, config: Partial<ThemeTokens>): void {
        try {
            this.cachingService.set(name, config);
        } catch (error) {
            const context = { operation: 'registerTheme', name, config };
            this.errorRecoveryService.handleError(error as Error, context);
            throw error;
        }
    }

    // ========== PLUGIN MANAGEMENT ==========

    public async registerPlugin(plugin: IThemePlugin): Promise<void> {
        try {
            return this.pluginManagementService.registerPlugin(plugin);
        } catch (error) {
            const context = { operation: 'registerPlugin', plugin };
            await this.errorRecoveryService.handleError(error as Error, context);
        }
    }

    public async unregisterPlugin(pluginId: string): Promise<void> {
        try {
            return this.pluginManagementService.unregisterPlugin(pluginId);
        } catch (error) {
            const context = { operation: 'unregisterPlugin', pluginId };
            await this.errorRecoveryService.handleError(error as Error, context);
        }
    }

    public async enablePlugin(pluginId: string): Promise<void> {
        try {
            return this.pluginManagementService.enablePlugin(pluginId);
        } catch (error) {
            const context = { operation: 'enablePlugin', pluginId };
            await this.errorRecoveryService.handleError(error as Error, context);
        }
    }

    public async disablePlugin(pluginId: string): Promise<void> {
        try {
            return this.pluginManagementService.disablePlugin(pluginId);
        } catch (error) {
            const context = { operation: 'disablePlugin', pluginId };
            await this.errorRecoveryService.handleError(error as Error, context);
        }
    }

    public getPlugins(): IThemePlugin[] {
        try {
            return this.pluginManagementService.getPlugins();
        } catch (error) {
            const context = { operation: 'getPlugins' };
            this.errorRecoveryService.handleError(error as Error, context);
            return [];
        }
    }

    // ========== VALIDATION ==========

    public async validateTheme(theme: Partial<ThemeTokens>): Promise<boolean> {
        try {
            return this.validationService.validateTheme(theme);
        } catch (error) {
            const context = { operation: 'validateTheme', theme };
            await this.errorRecoveryService.handleError(error as Error, context);
            return false;
        }
    }

    public validateStructure(theme: ThemeTokens): string[] {
        return this.validationService.validateStructure(theme);
    }

    public getValidationRules(): any[] {
        return this.validationService.getValidationRules();
    }

    public addValidationRule(rule: any): void {
        this.validationService.addValidationRule(rule);
    }

    public removeValidationRule(ruleName: string): boolean {
        return this.validationService.removeValidationRule(ruleName);
    }

    // ========== PERFORMANCE MONITORING ==========

    public getPerformanceMetrics(): any {
        return this.performanceService.getMetrics();
    }

    public clearPerformanceMetrics(): void {
        this.performanceService.clearMetrics();
    }

    public enablePerformanceMonitoring(enabled: boolean): void {
        this.performanceService.enableMonitoring(enabled);
    }

    // ========== ERROR RECOVERY ==========

    public async handleError(error: Error, context: any): Promise<any> {
        return this.errorRecoveryService.handleError(error, context);
    }

    public registerRecoveryStrategy(errorType: string, strategy: any): void {
        this.errorRecoveryService.registerRecoveryStrategy(errorType, strategy);
    }

    public getRecoveryStrategies(): Map<string, any> {
        return this.errorRecoveryService.getRecoveryStrategies();
    }

    public enableAutoRecovery(enabled: boolean): void {
        this.errorRecoveryService.enableAutoRecovery(enabled);
    }

    // ========== HEALTH MONITORING ==========

    public async checkHealth(): Promise<any> {
        try {
            const result = this.healthCheckService.checkHealth();
            return result;
        } catch (error) {
            const context = { operation: 'checkHealth' };
            await this.errorRecoveryService.handleError(error as Error, context);
            return {
                status: 'unhealthy',
                checks: [],
                timestamp: new Date(),
                issues: [`Health check failed: ${(error as Error).message}`]
            };
        }
    }

    public registerHealthCheck(name: string, check: any): void {
        this.healthCheckService.registerHealthCheck(name, check);
    }

    public removeHealthCheck(name: string): boolean {
        return this.healthCheckService.removeHealthCheck(name);
    }

    // ========== CACHING ==========

    public clearCache(): void {
        this.cachingService.clear();
    }

    public getCacheMetrics(): any {
        return this.cachingService.getMetrics();
    }

    public enableCaching(enabled: boolean): void {
        this.cachingService.enableCaching(enabled);
    }

    // ========== ADVANCED ACCESS (from original ThemeSystem) ==========

    public getFactory(): any {
        return this.themeCreationService;
    }

    public getComposer(): any {
        return this.themeCreationService;
    }

    public getEnhancer(): any {
        return this.themeCreationService;
    }

    private createThemeCreationService(): IThemeCreationService {
        // Create service with proper dependencies
        return new ThemeCreationService(
            this.pluginManagementService,
            this.performanceService,
            this.cachingService
        );
    }

    private createPluginManagementService(): IPluginManagementService {
        return {
            registerPlugin: (plugin: IThemePlugin) => this.pluginManagementService.registerPlugin(plugin),
            unregisterPlugin: (pluginId: string) => this.pluginManagementService.unregisterPlugin(pluginId),
            enablePlugin: (pluginId: string) => this.pluginManagementService.enablePlugin(pluginId),
            disablePlugin: (pluginId: string) => this.pluginManagementService.disablePlugin(pluginId),
            getPlugins: () => this.pluginManagementService.getPlugins()
        };
    }

    private createValidationService(): IThemeValidationService {
        return new EnhancedValidationService();
    }

    private createCachingService(): ICachingService {
        return {
            get: (key: string) => this.cachingService?.get(key),
            set: (key: string, value: any, ttl?: number) => this.cachingService?.set(key, value, ttl),
            delete: (key: string) => this.cachingService?.delete(key),
            clear: () => this.cachingService?.clear(),
            getMetrics: () => this.cachingService?.getMetrics(),
            enableCaching: (enabled: boolean) => this.cachingService?.enableCaching(enabled)
        };
    }

    private createHealthCheckService(): IHealthCheckService {
        return {
            checkHealth: async () => {
                const issues = [];

                // Check service health
                try {
                    this.themeCreationService.getAvailableVariants();
                } catch (error) {
                    issues.push(`Theme creation service: ${(error as Error).message}`);
                }

                return {
                    status: issues.length === 0 ? 'healthy' : 'degraded',
                    checks: [],
                    timestamp: new Date(),
                    issues
                };
            },
            registerHealthCheck: (_name: string, _check: HealthCheck) => { },
            removeHealthCheck: (_name: string) => true,
            getHealthChecks: () => new Map()
        };
    }
}

// Export the system as the default ThemeSystem for backward compatibility
export const themeSystem = ThemeSystem.getInstance();

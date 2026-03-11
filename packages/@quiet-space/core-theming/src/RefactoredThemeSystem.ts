/**
 * Refactored Theme System Facade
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
import type { IThemeCreationService } from './services/ThemeServiceInterfaces';
import type { IPluginManagementService } from './services/ThemeServiceInterfaces';
import type { IThemeValidationService } from './services/ThemeServiceInterfaces';
import type { IPerformanceMonitoringService } from './services/ThemeServiceInterfaces';
import type { IErrorRecoveryService } from './services/ThemeServiceInterfaces';
import type { ICachingService } from './services/ThemeServiceInterfaces';
import type { IHealthCheckService } from './services/ThemeServiceInterfaces';
import type { HealthCheck } from './services/ThemeServiceInterfaces';

// Import service implementations
import { ThemeCreationService } from './services/ThemeCreationService';
import { PerformanceMonitoringService } from './services/PerformanceMonitoringService';
import { ErrorRecoveryService } from './services/ErrorRecoveryService';
import { EnhancedValidationService } from './services/EnhancedValidationService';

// Import existing dependencies
import { IThemePlugin, ThemePluginManager } from './plugins/ThemePluginArchitecture';
import { ThemeErrorFactory } from './shared/errors/ThemeErrors';

/**
 * Refactored Theme System Interface
 * 
 * Maintains backward compatibility while using focused services.
 */
export interface IRefactoredThemeSystem {
    // Theme Creation
    createTheme(variant: string, overrides?: Partial<ThemeTokens>): Promise<EnhancedTheme | null>;
    createVariant(name: string, base: EnhancedTheme, overrides?: Partial<ThemeTokens>): Promise<EnhancedTheme | null>;
    getAvailableVariants(): string[];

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
    registerHealthCheck(name: string, check: any): void;
    removeHealthCheck(name: string): boolean;

    // Caching
    clearCache(): void;
    getCacheMetrics(): any;
    enableCaching(enabled: boolean): void;
}

/**
 * Refactored Theme System Implementation
 * 
 * Orchestrates focused services for better SOLID adherence.
 */
export class RefactoredThemeSystem implements IRefactoredThemeSystem {
    private static instance: RefactoredThemeSystem;

    // Focused services with single responsibilities
    private readonly themeCreationService: IThemeCreationService;
    private readonly pluginManagementService: IPluginManagementService;
    private readonly validationService: IThemeValidationService;
    private readonly performanceService: IPerformanceMonitoringService;
    private readonly errorRecoveryService: IErrorRecoveryService;
    private readonly cachingService: ICachingService;
    private readonly healthCheckService: IHealthCheckService;

    // Legacy compatibility
    private readonly pluginManager: ThemePluginManager;
    private readonly _errorFactory: ThemeErrorFactory;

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

        // Legacy compatibility
        this.pluginManager = new ThemePluginManager({
            enableSandboxing: true,
            maxPluginMemoryUsage: 50 * 1024 * 1024,
            pluginTimeout: 5000,
            allowExternalResources: false,
            autoLoadPlugins: false
        }, this);
        this._errorFactory = ThemeErrorFactory.getInstance();
    }

    /**
     * Get singleton instance
     */
    public static getInstance(): RefactoredThemeSystem {
        if (!RefactoredThemeSystem.instance) {
            RefactoredThemeSystem.instance = new RefactoredThemeSystem();
        }
        return RefactoredThemeSystem.instance;
    }

    // ========== THEME CREATION ==========

    public async createTheme(variant: string, overrides?: Partial<ThemeTokens>): Promise<EnhancedTheme | null> {
        try {
            const result = this.themeCreationService.createTheme(variant, overrides);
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

    // ========== PLUGIN MANAGEMENT ==========

    public async registerPlugin(plugin: IThemePlugin): Promise<void> {
        try {
            return this.pluginManagementService.registerPlugin(plugin);
        } catch (error) {
            const context = { operation: 'registerPlugin', pluginId: plugin.id };
            await this.errorRecoveryService.handleError(error as Error, context);
            throw error;
        }
    }

    public async unregisterPlugin(pluginId: string): Promise<void> {
        try {
            return this.pluginManagementService.unregisterPlugin(pluginId);
        } catch (error) {
            const context = { operation: 'unregisterPlugin', pluginId };
            await this.errorRecoveryService.handleError(error as Error, context);
            throw error;
        }
    }

    public async enablePlugin(pluginId: string): Promise<void> {
        try {
            return this.pluginManagementService.enablePlugin(pluginId);
        } catch (error) {
            const context = { operation: 'enablePlugin', pluginId };
            await this.errorRecoveryService.handleError(error as Error, context);
            throw error;
        }
    }

    public async disablePlugin(pluginId: string): Promise<void> {
        try {
            return this.pluginManagementService.disablePlugin(pluginId);
        } catch (error) {
            const context = { operation: 'disablePlugin', pluginId };
            await this.errorRecoveryService.handleError(error as Error, context);
            throw error;
        }
    }

    public getPlugins(): IThemePlugin[] {
        return this.pluginManagementService.getPlugins();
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

    // ========== SERVICE FACTORY METHODS ==========

    private createThemeCreationService(): IThemeCreationService {
        // This would create the service with proper dependencies
        // For now, return a basic implementation
        return new ThemeCreationService(
            // Dependencies would be injected here
            {} as any,
            {} as any,
            {} as any,
            {} as any,
            {} as any,
            this.performanceService
        );
    }

    private createPluginManagementService(): IPluginManagementService {
        // This would create the service with proper dependencies
        return {
            registerPlugin: (plugin: IThemePlugin) => this.pluginManager.register(plugin),
            unregisterPlugin: (pluginId: string) => this.pluginManager.unregister(pluginId),
            enablePlugin: (pluginId: string) => this.pluginManager.enable(pluginId),
            disablePlugin: (pluginId: string) => this.pluginManager.disable(pluginId),
            getPlugins: () => this.pluginManager.getAllPlugins(),
            getPluginFactory: () => ({ ThemePluginManager }),
            getPluginManager: () => this.pluginManager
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

// Export the refactored system as the default ThemeSystem for backward compatibility
export { RefactoredThemeSystem as ThemeSystem };

/**
 * Theme Service Interfaces
 *
 * Focused service interfaces for better separation of concerns.
 * Each service has a single, well-defined responsibility.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { EnhancedTheme } from '../public/internal/types';
import type { IPluginManager, IThemePlugin } from '../public/plugins/ThemePluginArchitecture';
import type { ThemeTokens } from '../public/tokens';

/**
 * Theme Creation Service Interface
 * 
 * Handles theme creation operations only.
 */
export interface IThemeCreationService {
    createTheme(variant: string, overrides?: Partial<ThemeTokens>): EnhancedTheme | null;
    createVariant(name: string, base: EnhancedTheme, overrides?: Partial<ThemeTokens>): EnhancedTheme | null;
    getAvailableVariants(): string[];
}

/**
 * Theme Registration Service Interface
 * 
 * Handles theme registration operations only.
 */
export interface IThemeRegistrationService {
    registerTheme(name: string, config: Partial<ThemeTokens>): void;
    getRegisteredThemes(): Map<string, Partial<ThemeTokens>>;
    hasTheme(name: string): boolean;
    getTheme(name: string): Partial<ThemeTokens> | undefined;
    removeTheme(name: string): boolean;
}

/**
 * Plugin Management Service Interface
 * 
 * Handles plugin operations only.
 */
export interface IPluginManagementService {
    registerPlugin(plugin: IThemePlugin): Promise<void>;
    unregisterPlugin(pluginId: string): Promise<void>;
    enablePlugin(pluginId: string): Promise<void>;
    disablePlugin(pluginId: string): Promise<void>;
    getPlugins(): IThemePlugin[];
    getPluginFactory(): any;
    getPluginManager(): IPluginManager;
}

/**
 * Theme Validation Service Interface
 * 
 * Handles theme validation operations only.
 */
export interface IThemeValidationService {
    validateTheme(theme: Partial<ThemeTokens>): Promise<boolean>;
    validateStructure(theme: ThemeTokens): string[];
    validateTokens(theme: ThemeTokens): any;
    getValidationRules(): any[];
    addValidationRule(rule: any): void;
    removeValidationRule(ruleName: string): boolean;
}

/**
 * Performance Monitoring Service Interface
 * 
 * Handles performance monitoring operations only.
 */
export interface IPerformanceMonitoringService {
    startOperation(operation: string): string;
    endOperation(operationId: string, metadata?: Record<string, any>): void;
    getMetrics(): PerformanceMetrics;
    getOperationMetrics(operationId: string): OperationMetrics | undefined;
    clearMetrics(): void;
    enableMonitoring(enabled: boolean): void;
}

/**
 * Error Recovery Service Interface
 * 
 * Handles error recovery operations only.
 */
export interface IErrorRecoveryService {
    handleError(error: Error, context: ErrorContext): Promise<RecoveryResult>;
    registerRecoveryStrategy(errorType: string, strategy: RecoveryStrategy): void;
    getRecoveryStrategies(): Map<string, RecoveryStrategy>;
    enableAutoRecovery(enabled: boolean): void;
}

/**
 * Caching Service Interface
 * 
 * Handles caching operations only.
 */
export interface ICachingService {
    get<T>(key: string): T | undefined;
    set<T>(key: string, value: T, ttl?: number): void;
    delete(key: string): boolean;
    clear(): void;
    getMetrics(): CacheMetrics;
    enableCaching(enabled: boolean): void;
}

/**
 * Health Check Service Interface
 * 
 * Handles health monitoring operations only.
 */
export interface IHealthCheckService {
    checkHealth(): Promise<HealthCheckResult>;
    registerHealthCheck(name: string, check: HealthCheck): void;
    removeHealthCheck(name: string): boolean;
    getHealthChecks(): Map<string, HealthCheck>;
}

/**
 * Supporting Types
 */

export interface PerformanceMetrics {
    totalOperations: number;
    averageDuration: number;
    slowOperations: OperationMetrics[];
    errors: ErrorMetrics[];
    timestamp: Date;
}

export interface OperationMetrics {
    id: string;
    name: string;
    duration: number;
    startTime: Date;
    endTime: Date;
    metadata?: Record<string, any>;
    success: boolean;
}

export interface ErrorMetrics {
    operationId: string;
    error: Error;
    timestamp: Date;
    context?: ErrorContext;
    recoveryAttempted: boolean;
    recoverySuccessful: boolean;
}

export interface ErrorContext {
    operation?: string;
    themeName?: string;
    pluginId?: string;
    additionalData?: Record<string, any>;
}

export interface RecoveryResult {
    success: boolean;
    strategy?: string;
    result?: any;
    fallbackUsed?: boolean;
    message?: string;
}

export interface RecoveryStrategy {
    name: string;
    canHandle(error: Error): boolean;
    recover(error: Error, context: ErrorContext): Promise<any>;
    priority: number;
}

export interface CacheMetrics {
    hits: number;
    misses: number;
    hitRate: number;
    size: number;
    maxSize: number;
    evictions: number;
    lastCleanup: Date;
}

export interface HealthCheckResult {
    status: 'healthy' | 'degraded' | 'unhealthy';
    checks: HealthCheckResult[];
    timestamp: Date;
    issues: string[];
}

export interface HealthCheckDetail {
    name: string;
    status: 'pass' | 'fail' | 'warn';
    duration: number;
    message?: string;
    timestamp: Date;
}

export interface HealthCheck {
    name: string;
    check(): Promise<HealthCheckResult>;
    timeout?: number;
    critical?: boolean;
}

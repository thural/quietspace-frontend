/**
 * Health Check Service Interface
 *
 * Interface for system health monitoring.
 * Provides comprehensive health checks and diagnostics.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

/**
 * Health check result interface
 */
export interface HealthCheckResult {
    status: 'healthy' | 'degraded' | 'unhealthy';
    checks: HealthCheck[];
    timestamp: Date;
    issues: string[];
    metrics?: Record<string, any>;
}

/**
 * Health check interface
 */
export interface HealthCheck {
    name: string;
    description: string;
    status: 'pass' | 'fail' | 'warn';
    duration?: number;
    message?: string;
    metadata?: Record<string, any>;
    timestamp: Date;
}

/**
 * Health check configuration
 */
export interface HealthCheckConfig {
    enabled: boolean;
    timeout: number;
    interval?: number;
    retries?: number;
}

/**
 * Health Check Service Interface
 * 
 * Monitors system health and provides diagnostic information.
 */
export interface IHealthCheckService {
    /**
     * Perform comprehensive health check
     */
    checkHealth(): Promise<HealthCheckResult>;
    
    /**
     * Register a health check
     */
    registerHealthCheck(name: string, check: HealthCheck): void;
    
    /**
     * Remove a health check
     */
    removeHealthCheck(name: string): boolean;
    
    /**
     * Get all health checks
     */
    getHealthChecks(): Map<string, HealthCheck>;
    
    /**
     * Get system health summary
     */
    getSystemHealth(): Promise<{
        status: 'healthy' | 'degraded' | 'unhealthy';
        issues: string[];
        metrics: any;
    }>;
    
    /**
     * Run specific health check
     */
    runHealthCheck(name: string): Promise<HealthCheck>;
    
    /**
     * Enable/disable health monitoring
     */
    enableHealthMonitoring(enabled: boolean): void;
    
    /**
     * Configure health check settings
     */
    configure(config: Partial<HealthCheckConfig>): void;
    
    /**
     * Get health check history
     */
    getHealthHistory(): HealthCheckResult[];
    
    /**
     * Clear health check history
     */
    clearHealthHistory(): void;
}

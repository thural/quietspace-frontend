/**
 * Performance Monitoring Service Interface
 *
 * Interface for performance tracking and metrics.
 * Monitors theme system operations and provides insights.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

/**
 * Performance metrics interface
 */
export interface PerformanceMetrics {
    operationName: string;
    duration: number;
    timestamp: Date;
    metadata?: Record<string, any>;
}

/**
 * Performance monitoring configuration
 */
export interface PerformanceConfig {
    enabled: boolean;
    slowOperationThreshold: number;
    maxMetricsHistory: number;
}

/**
 * Performance Monitoring Service Interface
 * 
 * Tracks and analyzes theme system performance.
 */
export interface IPerformanceMonitoringService {
    /**
     * Start performance measurement
     */
    startMeasurement(operationName: string): string;
    
    /**
     * End performance measurement
     */
    endMeasurement(measurementId: string, metadata?: Record<string, any>): void;
    
    /**
     * Get performance metrics
     */
    getMetrics(): PerformanceMetrics[];
    
    /**
     * Get metrics for specific operation
     */
    getOperationMetrics(operationName: string): PerformanceMetrics[];
    
    /**
     * Clear all metrics
     */
    clearMetrics(): void;
    
    /**
     * Clear metrics for specific operation
     */
    clearOperationMetrics(operationName: string): void;
    
    /**
     * Enable/disable performance monitoring
     */
    enableMonitoring(enabled: boolean): void;
    
    /**
     * Get performance statistics
     */
    getStatistics(): {
        totalOperations: number;
        averageDuration: number;
        slowestOperation: string;
        fastestOperation: string;
    };
    
    /**
     * Configure performance monitoring
     */
    configure(config: Partial<PerformanceConfig>): void;
}

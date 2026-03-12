/**
 * Performance Monitoring Service Implementation
 *
 * Handles performance monitoring with comprehensive metrics collection.
 * Single responsibility: Performance monitoring only.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { 
    IPerformanceMonitoringService, 
    PerformanceMetrics, 
    OperationMetrics, 
    ErrorMetrics 
} from './ThemeServiceInterfaces';

/**
 * Performance Monitoring Service Implementation
 * 
 * Single responsibility: Performance monitoring only.
 */
export class PerformanceMonitoringService implements IPerformanceMonitoringService {
    private operations: Map<string, OperationMetrics> = new Map();
    private completedOperations: OperationMetrics[] = [];
    private errors: ErrorMetrics[] = [];
    private enabled: boolean = true;
    private maxStoredOperations: number = 1000;

    /**
     * Start monitoring an operation
     */
    public startOperation(operation: string): string {
        if (!this.enabled) {
            return '';
        }

        const operationId = this.generateOperationId();
        const metrics: OperationMetrics = {
            id: operationId,
            name: operation,
            duration: 0,
            startTime: new Date(),
            endTime: new Date(),
            success: false
        };

        this.operations.set(operationId, metrics);
        return operationId;
    }

    /**
     * End monitoring an operation
     */
    public endOperation(operationId: string, metadata?: Record<string, any>): void {
        if (!this.enabled || !operationId) {
            return;
        }

        const operation = this.operations.get(operationId);
        if (!operation) {
            console.warn(`Operation ${operationId} not found`);
            return;
        }

        operation.endTime = new Date();
        operation.duration = operation.endTime.getTime() - operation.startTime.getTime();
        operation.success = true;
        operation.metadata = metadata;

        // Move to completed operations
        this.completedOperations.push(operation);
        this.operations.delete(operationId);

        // Cleanup old operations
        this.cleanupOldOperations();

        // Log slow operations
        if (operation.duration > 100) { // 100ms threshold
            console.warn(`Slow operation detected: ${operation.name} took ${operation.duration}ms`);
        }
    }

    /**
     * Get comprehensive performance metrics
     */
    public getMetrics(): PerformanceMetrics {
        const totalOperations = this.completedOperations.length;
        const successfulOperations = this.completedOperations.filter(op => op.success);
        const averageDuration = successfulOperations.length > 0 
            ? successfulOperations.reduce((sum, op) => sum + op.duration, 0) / successfulOperations.length 
            : 0;

        const slowOperations = this.completedOperations
            .filter(op => op.duration > 100)
            .sort((a, b) => b.duration - a.duration)
            .slice(0, 10); // Top 10 slowest operations

        return {
            totalOperations,
            averageDuration,
            slowOperations,
            errors: [...this.errors],
            timestamp: new Date()
        };
    }

    /**
     * Get metrics for a specific operation
     */
    public getOperationMetrics(operationId: string): OperationMetrics | undefined {
        return this.completedOperations.find(op => op.id === operationId);
    }

    /**
     * Clear all performance metrics
     */
    public clearMetrics(): void {
        this.completedOperations = [];
        this.errors = [];
        this.operations.clear();
    }

    /**
     * Enable or disable performance monitoring
     */
    public enableMonitoring(enabled: boolean): void {
        this.enabled = enabled;
        if (!enabled) {
            // Clear ongoing operations when disabled
            this.operations.clear();
        }
    }

    /**
     * Record an error for performance tracking
     */
    public recordError(operationId: string, error: Error, context?: any): void {
        const errorMetrics: ErrorMetrics = {
            operationId,
            error,
            timestamp: new Date(),
            context,
            recoveryAttempted: false,
            recoverySuccessful: false
        };

        this.errors.push(errorMetrics);
    }

    /**
     * Get operation statistics by type
     */
    public getOperationStatistics(): Record<string, {
        count: number;
        averageDuration: number;
        minDuration: number;
        maxDuration: number;
        errorRate: number;
    }> {
        const stats: Record<string, any> = {};

        // Group operations by name
        const operationsByName = this.completedOperations.reduce((groups, op) => {
            if (!groups[op.name]) {
                groups[op.name] = [];
            }
            groups[op.name].push(op);
            return groups;
        }, {} as Record<string, OperationMetrics[]>);

        // Calculate statistics for each operation type
        for (const [name, operations] of Object.entries(operationsByName)) {
            const successfulOps = operations.filter(op => op.success);
            const durations = successfulOps.map(op => op.duration);
            
            stats[name] = {
                count: operations.length,
                averageDuration: durations.length > 0 ? durations.reduce((sum, d) => sum + d, 0) / durations.length : 0,
                minDuration: durations.length > 0 ? Math.min(...durations) : 0,
                maxDuration: durations.length > 0 ? Math.max(...durations) : 0,
                errorRate: (operations.length - successfulOps.length) / operations.length
            };
        }

        return stats;
    }

    /**
     * Generate unique operation ID
     */
    private generateOperationId(): string {
        return `op_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Cleanup old operations to prevent memory leaks
     */
    private cleanupOldOperations(): void {
        if (this.completedOperations.length > this.maxStoredOperations) {
            const excess = this.completedOperations.length - this.maxStoredOperations;
            this.completedOperations.splice(0, excess);
        }

        if (this.errors.length > this.maxStoredOperations) {
            const excess = this.errors.length - this.maxStoredOperations;
            this.errors.splice(0, excess);
        }
    }
}

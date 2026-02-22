import { BaseError } from './BaseError';
import { ErrorSeverity, ErrorRecoveryStrategy } from '../types/index';
/**
 * Base system error class
 */
export declare class SystemError extends BaseError {
    readonly component?: string;
    readonly operation?: string;
    readonly systemCode?: string;
    readonly resource?: string;
    constructor(message: string, code?: string, component?: string, operation?: string, options?: {
        severity?: ErrorSeverity;
        recoverable?: boolean;
        recoveryStrategy?: ErrorRecoveryStrategy;
        userMessage?: string;
        suggestedActions?: string[];
        metadata?: Record<string, any>;
        cause?: Error;
        context?: any;
        systemCode?: string;
        resource?: string;
    });
}
/**
 * Memory error
 */
export declare class MemoryError extends SystemError {
    readonly memoryUsage?: number;
    readonly memoryLimit?: number;
    constructor(message?: string, memoryUsage?: number, memoryLimit?: number, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Get memory usage percentage
     */
    getMemoryUsagePercentage(): number;
    /**
     * Check if memory usage is critical
     */
    isCritical(): boolean;
}
/**
 * Disk space error
 */
export declare class DiskSpaceError extends SystemError {
    readonly availableSpace?: number;
    readonly requiredSpace?: number;
    readonly location?: string;
    constructor(message?: string, availableSpace?: number, requiredSpace?: number, location?: string, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Get space shortage in bytes
     */
    getSpaceShortage(): number;
}
/**
 * CPU error
 */
export declare class CPUError extends SystemError {
    readonly cpuUsage?: number;
    readonly maxUsage?: number;
    readonly duration?: number;
    constructor(message?: string, cpuUsage?: number, maxUsage?: number, duration?: number, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Check if CPU usage is critical
     */
    isCritical(): boolean;
}
/**
 * Database error
 */
export declare class DatabaseError extends SystemError {
    readonly database?: string;
    readonly query?: string;
    readonly connectionId?: string;
    constructor(message?: string, database?: string, query?: string, connectionId?: string, options?: {
        severity?: ErrorSeverity;
        recoverable?: boolean;
        cause?: Error;
        context?: any;
    });
}
/**
 * File system error
 */
export declare class FileSystemError extends SystemError {
    readonly filePath?: string;
    readonly operation?: string;
    readonly permissions?: string;
    constructor(message?: string, filePath?: string, operation?: string, permissions?: string, options?: {
        cause?: Error;
        context?: any;
    });
}
/**
 * Configuration error
 */
export declare class ConfigurationError extends SystemError {
    readonly configKey?: string;
    readonly configValue?: any;
    readonly expectedType?: string;
    constructor(message?: string, configKey?: string, configValue?: any, expectedType?: string, options?: {
        cause?: Error;
        context?: any;
    });
}
/**
 * Dependency error
 */
export declare class DependencyError extends SystemError {
    readonly dependency?: string;
    readonly version?: string;
    readonly requiredVersion?: string;
    constructor(message?: string, dependency?: string, version?: string, requiredVersion?: string, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Check if version mismatch exists
     */
    hasVersionMismatch(): boolean;
}
//# sourceMappingURL=SystemError.d.ts.map
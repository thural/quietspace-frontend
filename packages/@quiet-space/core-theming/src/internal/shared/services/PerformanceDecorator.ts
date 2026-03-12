/**
 * @internal
 * Internal use only - not part of public API
 */

//**
 * @internal
 * Internal use only - not part of public API
 */
/
/**
 * Performance Monitoring Decorator
 *
 * Provides centralized performance monitoring across the theme system.
 * Eliminates repeated performance patterns and ensures consistent monitoring.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type {
    IPerformanceMonitoringService
} from '../../public/services/ThemeServiceInterfaces';

/**
 * Performance monitoring decorator options
 */
export interface PerformanceOptions {
    operationName?: string;
    includeMetadata?: boolean;
    logSlowOperations?: boolean;
    slowOperationThreshold?: number; // in milliseconds
}

/**
 * Performance monitoring decorator
 */
export function withPerformanceMonitoring<T extends any[], R>(
    options: PerformanceOptions | string,
    performanceService?: IPerformanceMonitoringService,
    fn?: (...args: T) => R
) {
    // Handle overloaded signatures
    if (typeof options === 'string') {
        options = { operationName: options };
        if (fn) {
            // Decorator factory call: @withPerformanceMonitoring("operationName")
            return createPerformanceWrapper(options, performanceService, fn);
        }
    }

    if (!fn) {
        // Decorator factory: @withPerformanceMonitoring({ operationName: "test" })
        return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
            const originalMethod = descriptor.value;
            const operationName = options.operationName || `${target.constructor.name}.${propertyKey}`;

            descriptor.value = createPerformanceWrapper(
                originalMethod,
                { ...options, operationName },
                performanceService
            );
            return descriptor;
        };
    }

    // Direct function call
    return createPerformanceWrapper(fn, options, performanceService);
}

/**
 * Create performance wrapper function
 */
function createPerformanceWrapper<T extends any[], R>(
    fn: (...args: T) => R,
    options: PerformanceOptions,
    performanceService?: IPerformanceMonitoringService
): (...args: T) => R {
    const operationName = options.operationName || 'unknown_operation';
    const includeMetadata = options.includeMetadata !== false;
    const slowThreshold = options.slowOperationThreshold ?? 100;

    return (...args: T): R => {
        // If no performance service, just execute the function
        if (!performanceService) {
            return fn(...args);
        }

        const operationId = performanceService.startOperation(operationName);
        const startTime = performance.now();

        try {
            const result = fn(...args);

            // Handle synchronous operations
            if (result && typeof result === 'object' && 'then' in result) {
                // Handle async operations
                return (result as unknown as Promise<R>).finally(() => {
                    const duration = performance.now() - startTime;
                    finishOperation(operationId, duration, includeMetadata, performanceService);
                });
            } else {
                // Handle sync operations
                const duration = performance.now() - startTime;
                finishOperation(operationId, duration, includeMetadata, performanceService);
                return result;
            }
        } catch (error) {
            const duration = performance.now() - startTime;
            finishOperation(operationId, duration, includeMetadata, performanceService, error);
            throw error;
        }
    };
}

/**
 * Finish operation with metadata
 */
function finishOperation(
    operationId: string,
    duration: number,
    includeMetadata: boolean,
    performanceService: IPerformanceMonitoringService,
    error?: unknown
): void {
    const metadata: Record<string, any> = {
        duration,
        success: !error
    };

    if (includeMetadata) {
        metadata.timestamp = new Date();
        metadata.operationType = duration > 100 ? 'slow' : 'normal';
    }

    if (error) {
        metadata.error = error instanceof Error ? error.message : 'Unknown error';
    }

    performanceService.endOperation(operationId, metadata);

    // Log slow operations
    if (duration > 100 && includeMetadata) {
        console.warn(`Slow operation detected: ${operationId} took ${duration.toFixed(2)}ms`);
    }
}

/**
 * Simple performance wrapper for functions without decorator
 */
export function wrapWithPerformance<T extends any[], R>(
    fn: (...args: T) => R,
    operationName: string,
    performanceService?: IPerformanceMonitoringService
): (...args: T) => R {
    return withPerformanceMonitoring(operationName, performanceService, fn);
}

/**
 * Performance monitoring class decorator
 */
export function MonitorPerformance(options: PerformanceOptions = {}) {
    return function <T extends { new(...args: any[]): {} }>(constructor: T) {
        return class extends constructor {
            constructor(...args: any[]) {
                super(...args);

                // Wrap all methods with performance monitoring
                const prototype = constructor.prototype;
                const propertyNames = Object.getOwnPropertyNames(prototype);

                for (const propertyName of propertyNames) {
                    const descriptor = Object.getOwnPropertyDescriptor(prototype, propertyName);

                    if (descriptor && typeof descriptor.value === 'function' && propertyName !== 'constructor') {
                        const originalMethod = descriptor.value;
                        descriptor.value = withPerformanceMonitoring(
                            { ...options, operationName: `${constructor.name}.${propertyName}` },
                            undefined,
                            originalMethod
                        );
                        Object.defineProperty(prototype, propertyName, descriptor);
                    }
                }
            }
        };
    };
}

/**
 * Performance monitoring utility functions
 */
export class PerformanceUtils {
    /**
     * Create a performance timer
     */
    static createTimer(name: string, performanceService?: IPerformanceMonitoringService): {
        start: () => void;
        end: (metadata?: Record<string, any>) => number;
    } {
        let startTime: number;
        let operationId: string | undefined;

        return {
            start: () => {
                startTime = performance.now();
                if (performanceService) {
                    operationId = performanceService.startOperation(name);
                }
            },
            end: (metadata?: Record<string, any>) => {
                const duration = performance.now() - startTime;
                if (performanceService && operationId) {
                    performanceService.endOperation(operationId, {
                        duration,
                        ...metadata
                    });
                }
                return duration;
            }
        };
    }

    /**
     * Measure execution time of a function
     */
    static async measure<T>(
        fn: () => T | Promise<T>,
        operationName: string,
        performanceService?: IPerformanceMonitoringService
    ): Promise<{ result: T; duration: number }> {
        const timer = this.createTimer(operationName, performanceService);
        timer.start();

        try {
            const result = await fn();
            const duration = timer.end();
            return { result, duration };
        } catch (error) {
            timer.end({ error: true });
            throw error;
        }
    }
}

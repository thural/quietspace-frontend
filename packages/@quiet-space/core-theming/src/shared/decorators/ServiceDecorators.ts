/**
 * Service Decorators
 *
 * Provides decorators for cross-cutting concerns to improve SoC.
 * Separates concerns like performance, error handling, and caching from core logic.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { IPerformanceMonitoringService } from '../services/ThemeServiceInterfaces';
import type { IErrorHandler } from '../services/ErrorHandler';
import type { ISmartCache } from '../caching/SmartCache';

/**
 * Performance monitoring decorator options
 */
export interface PerformanceOptions {
    operationName?: string;
    includeMetadata?: boolean;
    logSlowOperations?: boolean;
    slowOperationThreshold?: number;
}

/**
 * Error handling decorator options
 */
export interface ErrorHandlingOptions {
    context?: string;
    rethrow?: boolean;
    fallback?: any;
    logErrors?: boolean;
}

/**
 * Caching decorator options
 */
export interface CachingOptions {
    ttl?: number;
    keyGenerator?: (...args: any[]) => string;
    condition?: (...args: any[]) => boolean;
}

/**
 * Performance monitoring decorator
 * 
 * Separates performance monitoring from business logic.
 */
export function withPerformance<T extends any[], R>(
    options: PerformanceOptions | string,
    performanceService?: IPerformanceMonitoringService
) {
    const opts = typeof options === 'string' ? { operationName: options } : options;
    const operationName = opts.operationName || 'unknown_operation';

    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function (...args: T): R {
            if (!performanceService) {
                return originalMethod.apply(this, args);
            }

            const operationId = performanceService.startOperation(operationName);
            const startTime = performance.now();

            try {
                const result = originalMethod.apply(this, args);
                
                if (result && typeof result === 'object' && 'then' in result) {
                    // Handle async operations
                    return (result as Promise<R>).finally(() => {
                        const duration = performance.now() - startTime;
                        performanceService.endOperation(operationId, { duration, success: true });
                    });
                } else {
                    // Handle sync operations
                    const duration = performance.now() - startTime;
                    performanceService.endOperation(operationId, { duration, success: true });
                    return result;
                }
            } catch (error) {
                const duration = performance.now() - startTime;
                performanceService.endOperation(operationId, { duration, success: false, error });
                throw error;
            }
        };

        return descriptor;
    };
}

/**
 * Error handling decorator
 * 
 * Separates error handling from business logic.
 */
export function withErrorHandling<T extends any[], R>(
    options: ErrorHandlingOptions = {},
    errorHandler?: IErrorHandler
) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        const context = options.context || `${target.constructor.name}.${propertyKey}`;

        descriptor.value = function (...args: T): R {
            try {
                return originalMethod.apply(this, args);
            } catch (error) {
                if (errorHandler) {
                    if (options.fallback !== undefined) {
                        return options.fallback;
                    }
                    errorHandler.handleError(context, error);
                }
                
                if (options.logErrors !== false) {
                    console.error(`Error in ${context}:`, error);
                }
                
                if (options.rethrow !== false) {
                    throw error;
                }
                
                return options.fallback;
            }
        };

        return descriptor;
    };
}

/**
 * Caching decorator
 * 
 * Separates caching logic from business logic.
 */
export function withCaching<T extends any[], R>(
    options: CachingOptions = {},
    cache?: ISmartCache
) {
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function (...args: T): R {
            if (!cache) {
                return originalMethod.apply(this, args);
            }

            // Check if caching should be applied
            if (options.condition && !options.condition(...args)) {
                return originalMethod.apply(this, args);
            }

            // Generate cache key
            const cacheKey = options.keyGenerator 
                ? options.keyGenerator(...args)
                : `${target.constructor.name}.${propertyKey}.${JSON.stringify(args)}`;

            // Try to get from cache
            const cached = cache.get(cacheKey);
            if (cached !== undefined) {
                return cached;
            }

            // Execute and cache result
            const result = originalMethod.apply(this, args);
            cache.set(cacheKey, result, options.ttl);
            
            return result;
        };

        return descriptor;
    };
}

/**
 * Combined decorators for common patterns
 */
export class ServiceDecorators {
    /**
     * Theme service decorator with performance and error handling
     */
    public static themeService(options: { operationName?: string; context?: string } = {}) {
        return function <T extends { new (...args: any[]): {} }>(constructor: T) {
            return class extends constructor {
                constructor(...args: any[]) {
                    super(...args);
                    
                    // Apply decorators to all methods
                    const prototype = constructor.prototype;
                    const propertyNames = Object.getOwnPropertyNames(prototype);
                    
                    for (const propertyName of propertyNames) {
                        const descriptor = Object.getOwnPropertyDescriptor(prototype, propertyName);
                        
                        if (descriptor && typeof descriptor.value === 'function' && propertyName !== 'constructor') {
                            const originalMethod = descriptor.value;
                            
                            // Apply performance monitoring
                            descriptor.value = withPerformance({
                                operationName: `${constructor.name}.${propertyName}`,
                                ...options
                            })(target, propertyName, { value: originalMethod }).value;
                            
                            // Apply error handling
                            descriptor.value = withErrorHandling({
                                context: `${constructor.name}.${propertyName}`,
                                ...options
                            })(target, propertyName, descriptor).value;
                            
                            Object.defineProperty(prototype, propertyName, descriptor);
                        }
                    }
                }
            };
        };
    }

    /**
     * Read-only service decorator with caching
     */
    public static readOnlyService(options: CachingOptions = {}) {
        return function <T extends { new (...args: any[]): {} }>(constructor: T) {
            return class extends constructor {
                constructor(...args: any[]) {
                    super(...args);
                    
                    // Apply caching to all methods
                    const prototype = constructor.prototype;
                    const propertyNames = Object.getOwnPropertyNames(prototype);
                    
                    for (const propertyName of propertyNames) {
                        const descriptor = Object.getOwnPropertyDescriptor(prototype, propertyName);
                        
                        if (descriptor && typeof descriptor.value === 'function' && propertyName !== 'constructor') {
                            descriptor.value = withCaching(options)(target, propertyName, descriptor).value;
                            Object.defineProperty(prototype, propertyName, descriptor);
                        }
                    }
                }
            };
        };
    }
}

/**
 * Utility functions for creating decorators
 */
export const DecoratorUtils = {
    /**
     * Create performance decorator with custom service
     */
    createPerformanceDecorator: (performanceService: IPerformanceMonitoringService) => {
        return <T extends any[], R>(options: PerformanceOptions | string) => 
            withPerformance<T, R>(options, performanceService);
    },

    /**
     * Create error handling decorator with custom handler
     */
    createErrorDecorator: (errorHandler: IErrorHandler) => {
        return <T extends any[], R>(options: ErrorHandlingOptions = {}) => 
            withErrorHandling<T, R>(options, errorHandler);
    },

    /**
     * Create caching decorator with custom cache
     */
    createCachingDecorator: (cache: ISmartCache) => {
        return <T extends any[], R>(options: CachingOptions = {}) => 
            withCaching<T, R>(options, cache);
    }
};

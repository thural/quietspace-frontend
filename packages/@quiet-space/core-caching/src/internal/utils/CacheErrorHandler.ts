/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Cache Error Handler Component
 * 
 * Provides centralized error handling for cache operations.
 * Follows DRY principle by eliminating repeated error handling patterns.
 */

import type { CacheEvents } from '../../public/types/interfaces';

export class CacheErrorHandler {
    /**
     * Handles cache operations with consistent error handling
     * 
     * @param operation - The operation to execute
     * @param events - Cache event handlers
     * @param operationName - Name of the operation for error reporting
     * @param fallbackValue - Value to return on error
     * @param key - Optional cache key for error context
     * @returns Operation result or fallback value
     */
    static async withErrorHandling<T>(
        operation: (...args: any[]) => Promise<T>,
        events?: CacheEvents,
        operationName: string = 'operation',
        fallbackValue?: T,
        key?: string
    ): Promise<T> {
        try {
            return await operation();
        } catch (error) {
            // Report error to events if available
            events?.onError?.(error as Error, `${operationName} failed`, key);
            
            // Return fallback value or re-throw
            if (fallbackValue !== undefined) {
                return fallbackValue;
            }
            throw error;
        }
    }

    /**
     * Handles synchronous cache operations with consistent error handling
     * 
     * @param operation - The operation to execute
     * @param events - Cache event handlers
     * @param operationName - Name of the operation for error reporting
     * @param fallbackValue - Value to return on error
     * @param key - Optional cache key for error context
     * @returns Operation result or fallback value
     */
    static withSyncErrorHandling<T>(
        operation: (...args: any[]) => T,
        events?: CacheEvents,
        operationName: string = 'operation',
        fallbackValue?: T,
        key?: string
    ): T {
        try {
            return operation();
        } catch (error) {
            // Report error to events if available
            events?.onError?.(error as Error, `${operationName} failed`, key);
            
            // Return fallback value or re-throw
            if (fallbackValue !== undefined) {
                return fallbackValue;
            }
            throw error;
        }
    }

    /**
     * Handles batch operations with error aggregation
     * 
     * @param operations - Array of operations to execute
     * @param events - Cache event handlers
     * @param operationName - Name of the operation for error reporting
     * @returns Array of results or fallback values
     */
    static async withBatchErrorHandling<T>(
        operations: Array<() => Promise<T>>,
        events?: CacheEvents,
        operationName: string = 'batch operation'
    ): Promise<T[]> {
        try {
            return await Promise.all(operations.map(op => op()));
        } catch (error) {
            // Report error to events if available
            events?.onError?.(error as Error, `${operationName} failed`);
            
            // Re-throw batch errors
            throw error;
        }
    }

    /**
     * Creates a cache error with consistent format
     * 
     * @param message - Error message
     * @param code - Error code
     * @param key - Optional cache key
     * @returns Formatted cache error
     */
    static createCacheError(
        message: string,
        code: string = 'CACHE_ERROR',
        key?: string
    ): Error {
        const error = new Error(message);
        (error as any).code = code;
        (error as any).key = key;
        return error;
    }
}

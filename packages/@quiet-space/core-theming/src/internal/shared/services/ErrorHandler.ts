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
 * Centralized Error Handler
 *
 * Provides standardized error handling across the theme system.
 * Eliminates repeated try-catch patterns and ensures consistent error reporting.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { ValidationResult } from '../../public/validation/ThemeValidators';
import { ThemeErrorFactory } from '../../public/errors/ThemeErrorFactory';

/**
 * Error Handler Interface
 */
export interface IErrorHandler {
    handleValidationError(context: string, message: string, errors: any[]): never;
    handleCompositionError(context: string, message: string, details?: any): never;
    handlePluginError(context: string, message: string, pluginId?: string): never;
    handleError(context: string, error: unknown, fallback?: any): never;
    wrapWithErrorHandling<T extends any[], R>(
        context: string,
        fn: (...args: T) => R
    ): (...args: T) => R;
}

/**
 * Centralized Error Handler Implementation
 */
export class ErrorHandler implements IErrorHandler {
    private static instance: ErrorHandler;

    private constructor() { }

    /**
     * Get singleton instance
     */
    public static getInstance(): ErrorHandler {
        if (!ErrorHandler.instance) {
            ErrorHandler.instance = new ErrorHandler();
        }
        return ErrorHandler.instance;
    }

    /**
     * Handle validation errors consistently
     */
    public handleValidationError(context: string, message: string, errors: any[]): never {
        throw ThemeErrorFactory.createValidationError(
            context,
            message,
            errors
        );
    }

    /**
     * Handle composition errors consistently
     */
    public handleCompositionError(context: string, message: string, details?: any): never {
        throw ThemeErrorFactory.createThemeCompositionError(
            message,
            context,
            details
        );
    }

    /**
     * Handle plugin errors consistently
     */
    public handlePluginError(context: string, message: string, pluginId?: string): never {
        throw ThemeErrorFactory.createPluginError(
            pluginId || 'unknown',
            message,
            context
        );
    }

    /**
     * Handle generic errors consistently
     */
    public handleError(context: string, error: unknown): never {
        if (error instanceof Error) {
            throw ThemeErrorFactory.createThemeError(
                context,
                error.message,
                undefined,
                error
            );
        }
        throw ThemeErrorFactory.createThemeError(
            context,
            'Unknown error occurred',
            undefined,
            error
        );
    }

    /**
     * Wrap function with standardized error handling
     */
    public wrapWithErrorHandling<T extends any[], R>(
        context: string,
        fn: (...args: T) => R
    ): (...args: T) => R {
        return (...args: T): R => {
            try {
                return fn(...args);
            } catch (error) {
                this.handleError(context, error);
            }
        };
    }

    /**
     * Handle validation with consistent pattern
     */
    public handleValidation(context: string, validation: ValidationResult): void {
        if (!validation.isValid) {
            this.handleValidationError(
                context,
                'Validation failed',
                validation.errors
            );
        }
    }
}

/**
 * Export singleton instance for convenience
 */
export const errorHandler = ErrorHandler.getInstance();

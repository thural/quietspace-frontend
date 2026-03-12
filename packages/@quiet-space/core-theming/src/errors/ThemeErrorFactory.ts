/**
 * Theme Error Factory
 *
 * Centralized error creation for theme system.
 * Separated from services for better SoC compliance.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

/**
 * Base theme error class
 */
export class ThemeError extends Error {
    public readonly code: string;
    public readonly context?: string;
    public readonly details?: unknown;
    public readonly timestamp: number;

    constructor(message: string, code: string, context?: string, details?: unknown) {
        super(message);
        this.name = 'ThemeError';
        this.code = code;
        this.context = context;
        this.details = details;
        this.timestamp = Date.now();

        // Maintains proper stack trace for where our error was thrown
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, ThemeError);
        }
    }

    /**
     * Convert error to JSON for logging
     */
    toJSON(): Record<string, unknown> {
        return {
            name: this.name,
            message: this.message,
            code: this.code,
            context: this.context,
            details: this.details,
            timestamp: this.timestamp,
            stack: this.stack
        };
    }

    /**
     * Get user-friendly error message
     */
    getUserMessage(): string {
        return `[${this.code}] ${this.message}`;
    }
}

/**
 * Validation error class
 */
export class ValidationError extends ThemeError {
    public readonly validationErrors: string[];

    constructor(message: string, validationErrors: string[], context?: string) {
        super(message, 'VALIDATION_ERROR', context, { validationErrors });
        this.name = 'ValidationError';
        this.validationErrors = validationErrors;
    }

    /**
     * Get all validation errors as a single message
     */
    getValidationMessage(): string {
        return `${this.message}\n${this.validationErrors.map(error => `  - ${error}`).join('\n')}`;
    }
}

/**
 * Theme creation error class
 */
export class ThemeCreationError extends ThemeError {
    public readonly themeName?: string;

    constructor(message: string, themeName?: string, context?: string, details?: unknown) {
        super(message, 'THEME_CREATION_ERROR', context, details);
        this.name = 'ThemeCreationError';
        this.themeName = themeName;
    }
}

/**
 * Theme composition error class
 */
export class ThemeCompositionError extends ThemeError {
    public readonly compositionType?: string;

    constructor(message: string, compositionType?: string, context?: string, details?: unknown) {
        super(message, 'THEME_COMPOSITION_ERROR', context, details);
        this.name = 'ThemeCompositionError';
        this.compositionType = compositionType;
    }
}

/**
 * Token error class
 */
export class TokenError extends ThemeError {
    public readonly tokenType?: string;
    public readonly tokenPath?: string;

    constructor(message: string, tokenType?: string, tokenPath?: string, context?: string) {
        super(message, 'TOKEN_ERROR', context, { tokenType, tokenPath });
        this.name = 'TokenError';
        this.tokenType = tokenType;
        this.tokenPath = tokenPath;
    }
}

/**
 * Theme error factory
 */
export class ThemeErrorFactory {
    /**
     * Create validation error
     */
    static createValidationError(context: string, message: string, validationErrors: string[]): ValidationError {
        return new ValidationError(message, validationErrors, context);
    }

    /**
     * Create theme creation error
     */
    static createThemeCreationError(context: string, message: string, themeName?: string, details?: unknown): ThemeCreationError {
        return new ThemeCreationError(message, themeName, context, details);
    }

    /**
     * Create theme composition error
     */
    static createThemeCompositionError(context: string, message: string, compositionType?: string, details?: unknown): ThemeCompositionError {
        return new ThemeCompositionError(message, compositionType, context, details);
    }

    /**
     * Create token error
     */
    static createTokenError(context: string, message: string, tokenType?: string, tokenPath?: string): TokenError {
        return new TokenError(message, tokenType, tokenPath, context);
    }

    /**
     * Create generic theme error
     */
    static createThemeError(context: string, message: string, code?: string, details?: unknown): ThemeError {
        return new ThemeError(message, code || 'THEME_ERROR', context, details);
    }

    /**
     * Create configuration error
     */
    static createConfigurationError(context: string, message: string, details?: unknown): ThemeError {
        return new ThemeError(message, 'CONFIGURATION_ERROR', context, details);
    }

    /**
     * Create dependency injection error
     */
    static createDependencyError(context: string, message: string, dependency?: string): ThemeError {
        return new ThemeError(message, 'DEPENDENCY_ERROR', context, { dependency });
    }

    /**
     * Create caching error
     */
    static createCacheError(context: string, message: string, cacheKey?: string, details?: unknown): ThemeError {
        return new ThemeError(message, 'CACHE_ERROR', context, { cacheKey, ...(details as Record<string, unknown>) });
    }

    /**
     * Create enhancement error
     */
    static createEnhancementError(context: string, message: string, enhancementType?: string, details?: unknown): ThemeError {
        return new ThemeError(message, 'ENHANCEMENT_ERROR', context, { enhancementType, ...(details as Record<string, unknown>) });
    }

    /**
     * Create accessibility error
     */
    static createAccessibilityError(context: string, message: string, accessibilityType?: string, details?: unknown): ThemeError {
        return new ThemeError(message, 'ACCESSIBILITY_ERROR', context, { accessibilityType, ...(details as Record<string, unknown>) });
    }

    /**
     * Create plugin error
     */
    static createPluginError(context: string, message: string, pluginName?: string, details?: unknown): ThemeError {
        return new ThemeError(message, 'PLUGIN_ERROR', context, { pluginName, ...(details as Record<string, unknown>) });
    }

    /**
     * Create error from unknown error
     */
    static fromUnknown(error: unknown, context?: string): ThemeError {
        if (error instanceof ThemeError) {
            return error;
        }

        if (error instanceof Error) {
            return new ThemeError(error.message, 'UNKNOWN_ERROR', context, {
                originalError: error.name,
                stack: error.stack
            });
        }

        return new ThemeError(String(error), 'UNKNOWN_ERROR', context, {
            originalType: typeof error
        });
    }

    /**
     * Create batch validation error
     */
    static createBatchValidationError(context: string, results: Array<{ path: string; errors: string[] }>): ValidationError {
        const allErrors = results.flatMap(result =>
            result.errors.map(error => `${result.path}: ${error}`)
        );

        return new ValidationError(
            `Batch validation failed with ${allErrors.length} errors`,
            allErrors,
            context
        );
    }

    /**
     * Create theme resolution error
     */
    static createThemeResolutionError(context: string, themePath: string, message: string): ThemeError {
        return new ThemeError(
            `Failed to resolve theme at ${themePath}: ${message}`,
            'THEME_RESOLUTION_ERROR',
            context,
            { themePath }
        );
    }

    /**
     * Create performance error
     */
    static createPerformanceError(context: string, operation: string, duration: number, threshold: number): ThemeError {
        return new ThemeError(
            `Performance threshold exceeded: ${operation} took ${duration}ms (threshold: ${threshold}ms)`,
            'PERFORMANCE_ERROR',
            context,
            { operation, duration, threshold }
        );
    }
}

/**
 * Error codes enum for type safety
 */
export enum ThemeErrorCode {
    VALIDATION_ERROR = 'VALIDATION_ERROR',
    THEME_CREATION_ERROR = 'THEME_CREATION_ERROR',
    THEME_COMPOSITION_ERROR = 'THEME_COMPOSITION_ERROR',
    TOKEN_ERROR = 'TOKEN_ERROR',
    THEME_ERROR = 'THEME_ERROR',
    CONFIGURATION_ERROR = 'CONFIGURATION_ERROR',
    DEPENDENCY_ERROR = 'DEPENDENCY_ERROR',
    CACHE_ERROR = 'CACHE_ERROR',
    ENHANCEMENT_ERROR = 'ENHANCEMENT_ERROR',
    ACCESSIBILITY_ERROR = 'ACCESSIBILITY_ERROR',
    PLUGIN_ERROR = 'PLUGIN_ERROR',
    UNKNOWN_ERROR = 'UNKNOWN_ERROR',
    THEME_RESOLUTION_ERROR = 'THEME_RESOLUTION_ERROR',
    PERFORMANCE_ERROR = 'PERFORMANCE_ERROR'
}

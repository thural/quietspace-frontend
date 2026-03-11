/**
 * Error Recovery Service Implementation
 *
 * Handles error recovery with enhanced mechanisms.
 * Single responsibility: Error recovery only.
 * 
 * @author QuietSpace Core Theming
 * @version 1.0.0
 */

import type { 
    IErrorRecoveryService, 
    RecoveryResult, 
    RecoveryStrategy, 
    ErrorContext 
} from './ThemeServiceInterfaces';
import type { IThemeErrorFactory } from '../shared/errors/ThemeErrors';

/**
 * Error Recovery Service Implementation
 * 
 * Single responsibility: Error recovery only.
 */
export class ErrorRecoveryService implements IErrorRecoveryService {
    private recoveryStrategies: Map<string, RecoveryStrategy> = new Map();
    private autoRecoveryEnabled: boolean = true;
    private maxRetryAttempts: number = 3;

    constructor(private readonly errorFactory?: IThemeErrorFactory) {
        this.registerDefaultStrategies();
    }

    /**
     * Handle an error with appropriate recovery strategy
     */
    public async handleError(error: Error, context: ErrorContext): Promise<RecoveryResult> {
        const errorType = this.getErrorType(error);
        const strategy = this.recoveryStrategies.get(errorType);

        if (!strategy) {
            return {
                success: false,
                message: `No recovery strategy found for error type: ${errorType}`,
                fallbackUsed: false
            };
        }

        if (!strategy.canHandle(error)) {
            return {
                success: false,
                message: `Recovery strategy cannot handle this error: ${error.message}`,
                fallbackUsed: false
            };
        }

        try {
            if (this.autoRecoveryEnabled) {
                // Attempt recovery with retry logic
                return await this.attemptRecoveryWithRetry(strategy, error, context);
            } else {
                // Attempt single recovery
                const result = await strategy.recover(error, context);
                return {
                    success: true,
                    strategy: strategy.name,
                    result,
                    message: `Recovery successful using strategy: ${strategy.name}`
                };
            }
        } catch (recoveryError) {
            return {
                success: false,
                strategy: strategy.name,
                message: `Recovery failed: ${recoveryError instanceof Error ? recoveryError.message : 'Unknown error'}`,
                fallbackUsed: false
            };
        }
    }

    /**
     * Register a recovery strategy for specific error types
     */
    public registerRecoveryStrategy(errorType: string, strategy: RecoveryStrategy): void {
        this.recoveryStrategies.set(errorType, strategy);
    }

    /**
     * Get all registered recovery strategies
     */
    public getRecoveryStrategies(): Map<string, RecoveryStrategy> {
        return new Map(this.recoveryStrategies);
    }

    /**
     * Enable or disable automatic recovery
     */
    public enableAutoRecovery(enabled: boolean): void {
        this.autoRecoveryEnabled = enabled;
    }

    /**
     * Attempt recovery with retry logic
     */
    private async attemptRecoveryWithRetry(
        strategy: RecoveryStrategy, 
        error: Error, 
        context: ErrorContext
    ): Promise<RecoveryResult> {
        let lastError: Error | null = null;

        for (let attempt = 1; attempt <= this.maxRetryAttempts; attempt++) {
            try {
                const result = await strategy.recover(error, context);
                return {
                    success: true,
                    strategy: strategy.name,
                    result,
                    message: `Recovery successful on attempt ${attempt} using strategy: ${strategy.name}`
                };
            } catch (recoveryError) {
                lastError = recoveryError instanceof Error ? recoveryError : new Error('Unknown recovery error');
                
                if (attempt < this.maxRetryAttempts) {
                    // Wait before retry (exponential backoff)
                    const delay = Math.pow(2, attempt - 1) * 1000; // 1s, 2s, 4s
                    await this.delay(delay);
                }
            }
        }

        return {
            success: false,
            strategy: strategy.name,
            message: `Recovery failed after ${this.maxRetryAttempts} attempts: ${lastError?.message}`,
            fallbackUsed: false
        };
    }

    /**
     * Get error type for strategy selection
     */
    private getErrorType(error: Error): string {
        if (error.name.startsWith('Theme')) {
            return error.name.replace('Theme', '').toLowerCase();
        }
        
        if (error.message.includes('not found')) {
            return 'notfound';
        }
        
        if (error.message.includes('validation')) {
            return 'validation';
        }
        
        if (error.message.includes('composition')) {
            return 'composition';
        }
        
        if (error.message.includes('enhancement')) {
            return 'enhancement';
        }
        
        return 'unknown';
    }

    /**
     * Register default recovery strategies
     */
    private registerDefaultStrategies(): void {
        // Theme not found recovery
        this.registerRecoveryStrategy('notfound', {
            name: 'ThemeNotFoundRecovery',
            canHandle: (error: Error) => error.message.includes('not found'),
            priority: 1,
            recover: async (error: Error, context: ErrorContext) => {
                // Try to find similar theme names
                const availableVariants = this.getAvailableVariants(context);
                if (availableVariants.length > 0) {
                    return {
                        suggestedVariants: availableVariants,
                        message: `Try one of these themes: ${availableVariants.join(', ')}`
                    };
                }
                throw new Error('No alternative themes available');
            }
        });

        // Validation error recovery
        this.registerRecoveryStrategy('validation', {
            name: 'ValidationErrorRecovery',
            canHandle: (error: Error) => error.message.includes('validation'),
            priority: 2,
            recover: async (error: Error, context: ErrorContext) => {
                // Try to fix common validation issues
                const fixes = this.suggestValidationFixes(error);
                if (fixes.length > 0) {
                    return {
                        suggestedFixes: fixes,
                        message: `Validation fixes: ${fixes.join(', ')}`
                    };
                }
                throw new Error('Cannot auto-fix validation errors');
            }
        });

        // Composition error recovery
        this.registerRecoveryStrategy('composition', {
            name: 'CompositionErrorRecovery',
            canHandle: (error: Error) => error.message.includes('composition'),
            priority: 3,
            recover: async (error: Error, context: ErrorContext) => {
                // Try to create theme with default settings
                return {
                    fallbackTheme: 'default',
                    message: 'Using default theme due to composition error'
                };
            }
        });

        // Enhancement error recovery
        this.registerRecoveryStrategy('enhancement', {
            name: 'EnhancementErrorRecovery',
            canHandle: (error: Error) => error.message.includes('enhancement'),
            priority: 4,
            recover: async (error: Error, context: ErrorContext) => {
                // Try to enhance without problematic features
                return {
                    minimalEnhancement: true,
                    message: 'Using minimal theme enhancement'
                };
            }
        });
    }

    /**
     * Get available theme variants from context
     */
    private getAvailableVariants(context: ErrorContext): string[] {
        // This would be injected or available from a theme registry
        // For now, return common variants
        return ['default', 'dark', 'light', 'highContrast'];
    }

    /**
     * Suggest validation fixes based on error message
     */
    private suggestValidationFixes(error: Error): string[] {
        const fixes: string[] = [];
        const message = error.message.toLowerCase();

        if (message.includes('missing')) {
            fixes.push('Add missing required theme sections');
        }

        if (message.includes('invalid')) {
            fixes.push('Check theme token formats and values');
        }

        if (message.includes('color')) {
            fixes.push('Verify color format (hex, rgb, rgba)');
        }

        if (message.includes('spacing')) {
            fixes.push('Ensure spacing values are valid (px, rem, em)');
        }

        if (message.includes('typography')) {
            fixes.push('Check font family names and font size values');
        }

        return fixes;
    }

    /**
     * Delay utility for retry logic
     */
    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

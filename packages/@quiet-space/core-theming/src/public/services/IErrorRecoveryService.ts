/**
 * Error Recovery Service Interface
 *
 * Interface for error handling and recovery strategies.
 * Provides robust error management for theme system.
 * 
 * @author QuietSpace Core Theming
 * @version 2.0.0
 */

/**
 * Recovery strategy interface
 */
export interface RecoveryStrategy {
    name: string;
    description: string;
    canHandle: (error: Error, context: any) => boolean;
    recover: (error: Error, context: any) => Promise<any>;
    priority: number;
}

/**
 * Error context interface
 */
export interface ErrorContext {
    operation: string;
    component?: string;
    metadata?: Record<string, any>;
    timestamp: Date;
}

/**
 * Error Recovery Service Interface
 * 
 * Handles error detection, recovery, and strategy management.
 */
export interface IErrorRecoveryService {
    /**
     * Handle an error with recovery strategies
     */
    handleError(error: Error, context: ErrorContext): Promise<any>;
    
    /**
     * Register a recovery strategy
     */
    registerRecoveryStrategy(errorType: string, strategy: RecoveryStrategy): void;
    
    /**
     * Get all recovery strategies
     */
    getRecoveryStrategies(): Map<string, RecoveryStrategy[]>;
    
    /**
     * Get strategies for specific error type
     */
    getStrategiesForError(errorType: string): RecoveryStrategy[];
    
    /**
     * Enable/disable auto recovery
     */
    enableAutoRecovery(enabled: boolean): void;
    
    /**
     * Get error history
     */
    getErrorHistory(): Array<{
        error: Error;
        context: ErrorContext;
        recoveryAttempted: boolean;
        recoverySuccessful: boolean;
        timestamp: Date;
    }>;
    
    /**
     * Clear error history
     */
    clearErrorHistory(): void;
    
    /**
     * Test recovery strategy
     */
    testStrategy(strategyName: string, error: Error, context: ErrorContext): Promise<boolean>;
}

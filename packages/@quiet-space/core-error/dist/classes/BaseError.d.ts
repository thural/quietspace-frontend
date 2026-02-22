import { IError, IErrorContext, ErrorSeverity, ErrorCategory, ErrorRecoveryStrategy } from '../types/index';
/**
 * Base error class that implements the IError interface
 *
 * This class serves as the foundation for all specific error types
 * and provides common functionality for error handling, classification,
 * and reporting.
 */
export declare abstract class BaseError extends Error implements IError {
    /** Unique error identifier */
    readonly id: string;
    /** Error code for programmatic handling */
    readonly code: string;
    /** Error severity level */
    readonly severity: ErrorSeverity;
    /** Error category */
    readonly category: ErrorCategory;
    /** Whether the error is recoverable */
    readonly recoverable: boolean;
    /** Recommended recovery strategy */
    readonly recoveryStrategy: ErrorRecoveryStrategy;
    /** User-friendly error message */
    readonly userMessage: string;
    /** Suggested actions for recovery */
    readonly suggestedActions: string[];
    /** Error timestamp */
    readonly timestamp: Date;
    /** Additional error metadata */
    readonly metadata: Record<string, any>;
    /** Original error that caused this error */
    readonly cause?: Error;
    /** Error context information */
    readonly context?: IErrorContext;
    /**
     * Create a new BaseError
     *
     * @param message - Error message
     * @param code - Error code
     * @param category - Error category
     * @param severity - Error severity
     * @param recoverable - Whether error is recoverable
     * @param recoveryStrategy - Recovery strategy
     * @param userMessage - User-friendly message
     * @param suggestedActions - Suggested recovery actions
     * @param metadata - Additional metadata
     * @param cause - Original error
     * @param context - Error context
     */
    constructor(message: string, code: string, category: ErrorCategory, severity: ErrorSeverity, recoverable: boolean, recoveryStrategy: ErrorRecoveryStrategy, userMessage?: string, suggestedActions?: string[], metadata?: Record<string, any>, cause?: Error, context?: IErrorContext);
    /**
     * Convert error to JSON representation
     *
     * @returns JSON-serializable error object
     */
    toJSON(): Record<string, any>;
    /**
     * Get a summary of the error
     *
     * @returns Error summary string
     */
    getSummary(): string;
    /**
     * Check if error matches specific criteria
     *
     * @param criteria - Criteria to match
     * @returns True if error matches criteria
     */
    matches(criteria: Partial<{
        category: ErrorCategory;
        severity: ErrorSeverity;
        code: string;
        recoverable: boolean;
        recoveryStrategy: ErrorRecoveryStrategy;
    }>): boolean;
    /**
     * Update error metadata
     *
     * @param metadata - New metadata to merge
     */
    updateMetadata(metadata: Record<string, any>): void;
    /**
     * Add suggested action
     *
     * @param action - Action to add
     */
    addSuggestedAction(action: string): void;
    /**
     * Remove suggested action
     *
     * @param action - Action to remove
     */
    removeSuggestedAction(action: string): void;
    /**
     * Get error age in milliseconds
     *
     * @returns Age in milliseconds
     */
    getAge(): number;
    /**
     * Check if error is stale (older than specified duration)
     *
     * @param maxAge - Maximum age in milliseconds
     * @returns True if error is stale
     */
    isStale(maxAge: number): boolean;
    /**
     * Create a copy of this error with optional modifications
     *
     * @param modifications - Modifications to apply
     * @returns New error instance
     */
    copy(modifications?: Partial<{
        message: string;
        code: string;
        severity: ErrorSeverity;
        recoverable: boolean;
        recoveryStrategy: ErrorRecoveryStrategy;
        userMessage: string;
        suggestedActions: string[];
        metadata: Record<string, any>;
        context: IErrorContext;
    }>): this;
    /**
     * Static method to create error from plain Error object
     *
     * @param error - Plain Error object
     * @param category - Error category
     * @param severity - Error severity
     * @param context - Error context
     * @returns BaseError instance
     */
    static fromError(error: Error, category?: ErrorCategory, severity?: ErrorSeverity, context?: IErrorContext): BaseError;
    /**
     * Static method to validate error object
     *
     * @param error - Error to validate
     * @returns True if valid error object
     */
    static isValidError(error: any): error is IError;
}
/**
 * Generic error class for uncategorized errors
 */
export declare class GenericError extends BaseError {
    constructor(message: string, code?: string, category?: ErrorCategory, severity?: ErrorSeverity, recoverable?: boolean, recoveryStrategy?: ErrorRecoveryStrategy, userMessage?: string, suggestedActions?: string[], metadata?: Record<string, any>, cause?: Error, context?: IErrorContext);
}
//# sourceMappingURL=BaseError.d.ts.map
import { IError, IErrorContext, ErrorSeverity, ErrorCategory, ErrorRecoveryStrategy } from '../types/index';
/**
 * Check if error is critical
 */
export declare function isCriticalError(error: IError): boolean;
/**
 * Check if error is recoverable
 */
export declare function isRecoverableError(error: IError): boolean;
/**
 * Check if error should be retried
 */
export declare function shouldRetryError(error: IError): boolean;
/**
 * Check if error is network related
 */
export declare function isNetworkError(error: IError): boolean;
/**
 * Check if error is validation related
 */
export declare function isValidationError(error: IError): boolean;
/**
 * Check if error is authentication related
 */
export declare function isAuthenticationError(error: IError): boolean;
/**
 * Check if error is system related
 */
export declare function isSystemError(error: IError): boolean;
/**
 * Get error severity level as number
 */
export declare function getSeverityLevel(severity: ErrorSeverity): number;
/**
 * Compare error severity
 */
export declare function compareSeverity(error1: IError, error2: IError): number;
/**
 * Get more severe error
 */
export declare function getMoreSevereError(error1: IError, error2: IError): IError;
/**
 * Check if error is stale (older than specified duration)
 */
export declare function isStaleError(error: IError, maxAge?: number): boolean;
/**
 * Get error age in milliseconds
 */
export declare function getErrorAge(error: IError): number;
/**
 * Format error age for display
 */
export declare function formatErrorAge(age: number): string;
/**
 * Get error age as formatted string
 */
export declare function getFormattedErrorAge(error: IError): string;
/**
 * Check if error matches criteria
 */
export declare function errorMatches(error: IError, criteria: Partial<{
    category: ErrorCategory;
    severity: ErrorSeverity;
    code: string;
    recoverable: boolean;
    recoveryStrategy: ErrorRecoveryStrategy;
}>): boolean;
/**
 * Filter errors by criteria
 */
export declare function filterErrors(errors: IError[], criteria: Partial<{
    category: ErrorCategory;
    severity: ErrorSeverity;
    code: string;
    recoverable: boolean;
    recoveryStrategy: ErrorRecoveryStrategy;
}>): IError[];
/**
 * Group errors by category
 */
export declare function groupErrorsByCategory(errors: IError[]): Record<ErrorCategory, IError[]>;
/**
 * Group errors by severity
 */
export declare function groupErrorsBySeverity(errors: IError[]): Record<ErrorSeverity, IError[]>;
/**
 * Get error statistics
 */
export declare function getErrorStatistics(errors: IError[]): {
    total: number;
    byCategory: Record<ErrorCategory, number>;
    bySeverity: Record<ErrorSeverity, number>;
    recoverable: number;
    nonRecoverable: number;
    averageAge: number;
    oldestError?: IError;
    newestError?: IError;
};
/**
 * Create error context
 */
export declare function createErrorContext(context: Partial<IErrorContext>): IErrorContext;
/**
 * Get current error context
 */
export declare function getCurrentErrorContext(additionalContext?: Partial<IErrorContext>): IErrorContext;
/**
 * Serialize error for transport
 */
export declare function serializeError(error: IError): string;
/**
 * Deserialize error from transport
 */
export declare function deserializeError(serializedError: string): IError | null;
/**
 * Clone error
 */
export declare function cloneError(error: IError): IError;
/**
 * Merge errors (combines information from multiple errors)
 */
export declare function mergeErrors(errors: IError[]): IError;
/**
 * Check if error should be reported
 */
export declare function shouldReportError(error: IError, options?: {
    minSeverity?: ErrorSeverity;
    excludeCategories?: ErrorCategory[];
    excludeCodes?: string[];
}): boolean;
/**
 * Create error summary
 */
export declare function createErrorSummary(error: IError): string;
/**
 * Create detailed error summary
 */
export declare function createDetailedErrorSummary(error: IError): string;
//# sourceMappingURL=ErrorUtils.d.ts.map
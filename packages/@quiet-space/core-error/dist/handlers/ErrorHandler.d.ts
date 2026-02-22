import { IError, IErrorContext, IErrorClassification, IErrorStatistics, IErrorHandler, ErrorRecoveryStrategy } from '../types';
import { IErrorClassificationService } from '../types/ErrorClassification';
/**
 * Main error handler implementation
 */
export declare class ErrorHandler implements IErrorHandler {
    private errorStatistics;
    private errorHistory;
    private eventListeners;
    private maxHistorySize;
    private classificationService?;
    constructor(options?: {
        maxHistorySize?: number;
        classificationService?: IErrorClassificationService;
    });
    /**
     * Handle an error
     */
    handle(error: Error, context?: IErrorContext): Promise<IError>;
    /**
     * Classify an error
     */
    classify(error: Error, context?: IErrorContext): Promise<IErrorClassification>;
    /**
     * Report an error
     */
    report(error: IError, context?: IErrorContext): Promise<void>;
    /**
     * Recover from an error
     */
    recover(error: IError, options?: {
        maxRetries?: number;
        timeout?: number;
        strategy?: ErrorRecoveryStrategy;
    }): Promise<boolean>;
    /**
     * Get error statistics
     */
    getStatistics(): IErrorStatistics;
    /**
     * Clear error history
     */
    clearHistory(): void;
    /**
     * Standardize an error to IError format
     */
    private standardizeError;
    /**
     * Check if error is already standardized
     */
    private isStandardError;
    /**
     * Add error to history
     */
    private addToHistory;
    /**
     * Update error statistics
     */
    private updateStatistics;
    /**
     * Initialize statistics
     */
    private initializeStatistics;
    /**
     * Emit error event
     */
    private emitEvent;
    /**
     * Create error report
     */
    private createErrorReport;
    /**
     * Fallback classification
     */
    private fallbackClassify;
    /**
     * Default recovery strategy
     */
    private defaultRecovery;
    /**
     * Simulate recovery attempt
     */
    private simulateRecoveryAttempt;
    /**
     * Create timeout promise
     */
    private createTimeoutPromise;
    /**
     * Generate error ID
     */
    private generateErrorId;
}
export declare const errorHandler: ErrorHandler;
export declare const handleError: (error: Error, context?: IErrorContext) => Promise<IError>;
export declare const classifyError: (error: Error, context?: IErrorContext) => Promise<IErrorClassification>;
export declare const reportError: (error: IError, context?: IErrorContext) => Promise<void>;
export declare const recoverFromError: (error: IError, options?: any) => Promise<boolean>;
export declare const getErrorStatistics: () => IErrorStatistics;
//# sourceMappingURL=ErrorHandler.d.ts.map
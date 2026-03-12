/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Main Error Handler
 * 
 * Central error handling service that coordinates error classification,
 * reporting, and recovery strategies.
 */

import { IError, IErrorContext, IErrorClassification, IErrorStatistics, IErrorEvent, ErrorEventType, IErrorHandler } from '../../public/types';
import { ErrorSeverity, ErrorCategory, ErrorRecoveryStrategy } from '../../public/types';
import { IErrorClassificationService } from '../types/ErrorClassification';

/**
 * Main error handler implementation
 */
export class ErrorHandler implements IErrorHandler {
    private errorStatistics: IErrorStatistics;
    private errorHistory: IError[] = [];
    private eventListeners: Map<string, (event: IErrorEvent) => void> = new Map();
    private maxHistorySize: number = 1000;
    private classificationService?: IErrorClassificationService;

    constructor(options?: {
        maxHistorySize?: number;
        classificationService?: IErrorClassificationService;
    }) {
        this.maxHistorySize = options?.maxHistorySize || 1000;
        this.classificationService = options?.classificationService;
        this.errorStatistics = this.initializeStatistics();
    }

    /**
     * Handle an error
     */
    public async handle(error: Error, context?: IErrorContext): Promise<IError> {
        // Convert to standardized error
        const standardError = this.standardizeError(error, context);

        // Add to history
        this.addToHistory(standardError);

        // Update statistics
        this.updateStatistics(standardError);

        // Emit error event
        this.emitEvent('error_occurred', standardError);

        // Classify error if service is available
        if (this.classificationService) {
            try {
                const classification = await this.classificationService.classify(standardError, context);
                // Create new error with classification results
                const classifiedError = {
                    ...standardError,
                    category: classification.type,
                    severity: classification.severity,
                    recoveryStrategy: classification.retryStrategy,
                    copy: (modifications: any = {}) => ({ ...standardError, ...modifications }),
                };
                return classifiedError;
            } catch (classificationError) {
                console.warn('Error classification failed:', classificationError);
            }
        }

        return standardError;
    }

    /**
     * Classify an error
     */
    public async classify(error: Error, context?: IErrorContext): Promise<IErrorClassification> {
        const standardError = this.standardizeError(error, context);

        if (this.classificationService) {
            return await this.classificationService.classify(standardError, context);
        }

        // Fallback classification
        return this.fallbackClassify(error);
    }

    /**
     * Report an error
     */
    public async report(error: IError, context?: IErrorContext): Promise<void> {
        this.addToHistory(error);
        this.updateStatistics(error);
        this.emitEvent('error_reported', error);

        const report = this.createErrorReport(error, context);
        console.error('Error Report:', report);
        return Promise.resolve();
    }

    /**
     * Recover from an error
     */
    public async recover(error: IError, options?: {
        maxRetries?: number;
        timeout?: number;
        strategy?: ErrorRecoveryStrategy;
    }): Promise<boolean> {
        const maxRetries = options?.maxRetries || 3;
        const timeout = options?.timeout || 5000;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                await this.defaultRecovery(error, attempt, timeout);
                this.emitEvent('error_recovered', error);
                return true;
            } catch (recoveryError) {
                this.emitEvent('error_recovery_failed', error);

                if (attempt === maxRetries) {
                    this.emitEvent('error_statistics_updated', error);
                    return false;
                }
            }
        }

        return false;
    }

    /**
     * Get error statistics
     */
    public getStatistics(): IErrorStatistics {
        return {
            totalErrors: this.errorStatistics.totalErrors,
            errorsByCategory: this.errorStatistics.errorsByCategory || {} as Record<ErrorCategory, number>,
            errorsBySeverity: this.errorStatistics.errorsBySeverity || {} as Record<ErrorSeverity, number>,
            recoverySuccessRate: this.errorStatistics.recoverySuccessRate,
            averageRecoveryTime: this.errorStatistics.averageRecoveryTime,
            mostCommonErrors: this.errorStatistics.mostCommonErrors,
            errorTrends: this.errorStatistics.errorTrends || [],
            oldestError: this.errorHistory[0] || null,
            newestError: this.errorHistory[this.errorHistory.length - 1] || null,
            // Legacy compatibility
            byCategory: this.errorStatistics.errorsByCategory || {} as Record<ErrorCategory, number>,
            bySeverity: this.errorStatistics.errorsBySeverity || {} as Record<ErrorSeverity, number>,
            recoverable: this.errorStatistics.recoverable,
            nonRecoverable: this.errorStatistics.nonRecoverable
        };
    }

    /**
     * Clear error history
     */
    public clearHistory(): void {
        this.errorHistory = [];
        this.errorStatistics = this.initializeStatistics();
    }

    /**
     * Standardize an error to IError format
     */
    private standardizeError(error: Error, context?: IErrorContext): IError {
        // Check if it's already a standardized error
        if (this.isStandardError(error)) {
            return error as IError;
        }

        // Convert plain Error to IError
        return {
            id: this.generateErrorId(),
            message: error.message,
            code: 'UNKNOWN_ERROR',
            category: ErrorCategory.UNKNOWN,
            severity: ErrorSeverity.MEDIUM,
            recoverable: true,
            recoveryStrategy: ErrorRecoveryStrategy.MANUAL,
            userMessage: error.message,
            suggestedActions: ['Try again', 'Contact support if issue persists'],
            timestamp: new Date(),
            metadata: { stack: error.stack },
            cause: error,
            context,
            copy: (modifications: any) => ({ ...error, ...modifications }),
            toJSON: () => ({
                id: (error as any).id || this.generateErrorId(),
                message: error.message,
                code: 'UNKNOWN_ERROR',
                category: ErrorCategory.UNKNOWN,
                severity: ErrorSeverity.MEDIUM,
                recoverable: true,
                recoveryStrategy: ErrorRecoveryStrategy.MANUAL,
                userMessage: error.message,
                suggestedActions: ['Try again', 'Contact support if issue persists'],
                timestamp: new Date(),
                metadata: { stack: error.stack },
                cause: error,
                context
            })
        };
    }

    /**
     * Check if error is already standardized
     */
    private isStandardError(error: any): error is IError {
        return error &&
            typeof error.id === 'string' &&
            typeof error.message === 'string' &&
            typeof error.code === 'string' &&
            typeof error.category === 'string' &&
            typeof error.severity === 'string' &&
            typeof error.recoverable === 'boolean' &&
            typeof error.recoveryStrategy === 'string' &&
            typeof error.userMessage === 'string' &&
            Array.isArray(error.suggestedActions) &&
            error.timestamp instanceof Date &&
            typeof error.metadata === 'object';
    }

    /**
     * Add error to history
     */
    private addToHistory(error: IError): void {
        this.errorHistory.push(error);

        // Maintain history size limit
        if (this.errorHistory.length > this.maxHistorySize) {
            this.errorHistory.shift();
        }
    }

    /**
     * Update error statistics
     */
    private updateStatistics(error: IError): void {
        this.errorStatistics.totalErrors++;

        // Update category statistics
        if (!this.errorStatistics.errorsByCategory[error.category]) {
            this.errorStatistics.errorsByCategory[error.category] = 0;
        }
        this.errorStatistics.errorsByCategory[error.category]++;

        // Update severity statistics
        if (!this.errorStatistics.errorsBySeverity[error.severity]) {
            this.errorStatistics.errorsBySeverity[error.severity] = 0;
        }
        this.errorStatistics.errorsBySeverity[error.severity]++;

        // Update recoverable statistics
        if (error.recoverable) {
            this.errorStatistics.recoverable++;
        } else {
            this.errorStatistics.nonRecoverable++;
        }
    }

    /**
     * Initialize statistics
     */
    private initializeStatistics(): IErrorStatistics {
        return {
            totalErrors: 0,
            errorsByCategory: {} as Record<ErrorCategory, number>,
            errorsBySeverity: {} as Record<ErrorSeverity, number>,
            recoverySuccessRate: 0,
            averageRecoveryTime: 0,
            mostCommonErrors: [],
            errorTrends: [],
            oldestError: null,
            newestError: null,
            // Legacy compatibility
            byCategory: {} as Record<ErrorCategory, number>,
            bySeverity: {} as Record<ErrorSeverity, number>,
            recoverable: 0,
            nonRecoverable: 0
        };
    }

    /**
     * Emit error event
     */
    private emitEvent(type: ErrorEventType, error: IError, context?: IErrorContext): void {
        const event: IErrorEvent = {
            type,
            error,
            timestamp: new Date(),
            context
        };

        this.eventListeners.forEach(listener => {
            try {
                listener(event);
            } catch (listenerError) {
                console.error('Event listener error:', listenerError);
            }
        });
    }

    /**
     * Create error report
     */
    private createErrorReport(error: IError, context?: IErrorContext): any {
        return {
            error: {
                id: error.id,
                message: error.message,
                code: error.code,
                category: error.category,
                severity: error.severity,
                timestamp: error.timestamp
            },
            context,
            statistics: this.getStatistics(),
            timestamp: new Date()
        };
    }

    /**
     * Fallback classification
     */
    private fallbackClassify(error: Error): IErrorClassification {
        const message = error.message.toLowerCase();

        // Simple keyword-based classification
        if (message.includes('network') || message.includes('connection')) {
            return {
                type: ErrorCategory.NETWORK,
                severity: ErrorSeverity.HIGH,
                retryStrategy: ErrorRecoveryStrategy.AUTOMATIC,
                recoverable: true,
                userMessage: 'Network connection failed',
                suggestedActions: ['Check connection', 'Try again'],
                tags: ['network'],
                metadata: {},
                confidence: 0.7
            };
        }

        if (message.includes('permission') || message.includes('unauthorized')) {
            return {
                type: ErrorCategory.AUTHENTICATION,
                severity: ErrorSeverity.HIGH,
                retryStrategy: ErrorRecoveryStrategy.MANUAL,
                recoverable: false,
                userMessage: 'Authentication failed',
                suggestedActions: ['Check credentials', 'Contact support'],
                tags: ['auth'],
                metadata: {},
                confidence: 0.8
            };
        }

        if (message.includes('validation') || message.includes('invalid')) {
            return {
                type: ErrorCategory.VALIDATION,
                severity: ErrorSeverity.MEDIUM,
                retryStrategy: ErrorRecoveryStrategy.MANUAL,
                recoverable: true,
                userMessage: 'Invalid input provided',
                suggestedActions: ['Check input format', 'Review requirements'],
                tags: ['validation'],
                metadata: {},
                confidence: 0.9
            };
        }

        // Default classification
        return {
            type: ErrorCategory.UNKNOWN,
            severity: ErrorSeverity.MEDIUM,
            retryStrategy: ErrorRecoveryStrategy.MANUAL,
            recoverable: true,
            userMessage: 'Unknown error occurred',
            suggestedActions: ['Try again', 'Contact support'],
            tags: ['unknown'],
            metadata: {},
            confidence: 0.5
        };
    }

    /**
     * Default recovery strategy
     */
    private async defaultRecovery(error: IError, attempt: number, timeout: number): Promise<void> {
        switch (error.recoveryStrategy) {
            case ErrorRecoveryStrategy.AUTOMATIC:
                const delay = Math.min(1000 * Math.pow(2, attempt), 10000);
                await this.simulateRecoveryAttempt(error, attempt, delay);
                break;

            case ErrorRecoveryStrategy.DELAYED:
                await this.createTimeoutPromise(timeout);
                break;

            case ErrorRecoveryStrategy.MANUAL:
            default:
                throw new Error('Manual recovery required');
        }
    }

    /**
     * Simulate recovery attempt
     */
    private async simulateRecoveryAttempt(_error: IError, attempt: number, delay: number): Promise<void> {
        await new Promise(resolve => setTimeout(resolve, delay));

        // Simulate potential success/failure
        if (Math.random() > 0.7) {
            throw new Error(`Recovery attempt ${attempt} failed`);
        }
    }

    /**
     * Create timeout promise
     */
    private createTimeoutPromise(timeout: number): Promise<never> {
        return new Promise((_, reject) => {
            setTimeout(() => reject(new Error('Recovery timeout')), timeout);
        });
    }

    /**
     * Generate error ID
     */
    private generateErrorId(): string {
        return 'error_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
    }
}

// Export singleton instance
export const errorHandler = new ErrorHandler();

// Export convenience functions
export const handleError = (error: Error, context?: IErrorContext) =>
    errorHandler.handle(error, context);

export const classifyError = (error: Error, context?: IErrorContext) =>
    errorHandler.classify(error, context);

export const reportError = (error: IError, context?: IErrorContext) =>
    errorHandler.report(error, context);

export const recoverFromError = (error: IError, options?: any) =>
    errorHandler.recover(error, options);

export const getErrorStatistics = () =>
    errorHandler.getStatistics();

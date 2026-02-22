import { IError, IErrorContext, IErrorFactory, ErrorCategory, ErrorSeverity, ErrorRecoveryStrategy } from '../types/index';
/**
 * Error Factory implementation
 */
export declare class ErrorFactory implements IErrorFactory {
    /**
     * Create error from parameters
     */
    create(message: string, code: string, category: ErrorCategory, severity: ErrorSeverity, options?: Partial<IError>): IError;
    /**
     * Create error from existing Error
     */
    fromError(error: Error, category?: ErrorCategory, severity?: ErrorSeverity, context?: IErrorContext): IError;
    /**
     * Create network error
     */
    createNetworkError(message: string, statusCode?: number, endpoint?: string): IError;
    /**
     * Create validation error
     */
    createValidationError(message: string, field?: string, value?: any): IError;
    /**
     * Create authentication error
     */
    createAuthenticationError(message: string, authType?: string): IError;
    /**
     * Create system error
     */
    createSystemError(message: string, component?: string, operation?: string): IError;
    /**
     * Create token refresh error
     */
    createTokenRefreshError(message?: string, originalError?: Error): IError;
    /**
     * Create network timeout error
     */
    createNetworkTimeoutError(message?: string, timeout?: number, endpoint?: string): IError;
    /**
     * Create rate limit error
     */
    createRateLimitError(message?: string, retryAfter?: number, endpoint?: string): IError;
    /**
     * Create required field error
     */
    createRequiredFieldError(field: string, value?: any): IError;
    /**
     * Create invalid format error
     */
    createInvalidFormatError(field: string, value: any, expectedFormat: string, actualFormat?: string): IError;
    /**
     * Create invalid credentials error
     */
    createInvalidCredentialsError(message?: string, authType?: string): IError;
    /**
     * Create token expired error
     */
    createTokenExpiredError(message?: string, tokenType?: string, expiresAt?: Date): IError;
    /**
     * Create permission denied error
     */
    createPermissionDeniedError(message?: string, requiredPermission?: string, userPermissions?: string[], resource?: string): IError;
    /**
     * Create memory error
     */
    createMemoryError(message?: string, memoryUsage?: number, memoryLimit?: number): IError;
    /**
     * Create database error
     */
    createDatabaseError(message?: string, database?: string, query?: string, connectionId?: string): IError;
    /**
     * Create dependency error
     */
    createDependencyError(message?: string, dependency?: string, version?: string, requiredVersion?: string): IError;
    /**
     * Create error from HTTP response
     */
    fromHttpResponse(message: string, statusCode: number, originalError?: Error): IError;
    /**
     * Create error from network exception
     */
    fromNetworkException(error: Error, endpoint?: string): IError;
    /**
     * Create error with context
     */
    createWithContext(error: IError, context: IErrorContext): IError;
    /**
     * Create error with custom recovery options
     */
    createWithRecovery(error: IError, recoveryStrategy: ErrorRecoveryStrategy, suggestedActions: string[]): IError;
    /**
     * Create error with severity override
     */
    createWithSeverity(error: IError, severity: ErrorSeverity): IError;
}
export declare const errorFactory: ErrorFactory;
export declare const createError: (message: string, code: string, category: ErrorCategory, severity: ErrorSeverity, options?: Partial<IError>) => IError;
export declare const createErrorFrom: (error: Error, category?: ErrorCategory, severity?: ErrorSeverity, context?: IErrorContext) => IError;
export declare const createNetworkError: (message: string, statusCode?: number, endpoint?: string) => IError;
export declare const createValidationError: (message: string, field?: string, value?: any) => IError;
export declare const createAuthenticationError: (message: string, authType?: string) => IError;
export declare const createSystemError: (message: string, component?: string, operation?: string) => IError;
//# sourceMappingURL=ErrorFactory.d.ts.map
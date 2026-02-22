import { BaseError } from './BaseError';
import { ErrorSeverity, ErrorRecoveryStrategy } from '../types/index';
/**
 * Base network error class
 */
export declare class NetworkError extends BaseError {
    readonly statusCode?: number;
    readonly endpoint?: string;
    readonly timeout?: number;
    readonly retryCount?: number;
    constructor(message: string, code?: string, statusCode?: number, endpoint?: string, timeout?: number, retryCount?: number, options?: {
        severity?: ErrorSeverity;
        recoverable?: boolean;
        recoveryStrategy?: ErrorRecoveryStrategy;
        userMessage?: string;
        suggestedActions?: string[];
        metadata?: Record<string, any>;
        cause?: Error;
        context?: any;
    });
    /**
     * Check if error is a client error (4xx)
     */
    isClientError(): boolean;
    /**
     * Check if error is a server error (5xx)
     */
    isServerError(): boolean;
    /**
     * Check if error is a timeout error
     */
    isTimeoutError(): boolean;
    /**
     * Get retry delay based on error type and retry count
     */
    getRetryDelay(): number;
}
/**
 * Token refresh error
 */
export declare class TokenRefreshError extends NetworkError {
    constructor(message?: string, options?: {
        statusCode?: number;
        endpoint?: string;
        originalError?: Error;
        context?: any;
    });
}
/**
 * Network timeout error
 */
export declare class NetworkTimeoutError extends NetworkError {
    constructor(message?: string, timeout?: number, options?: {
        endpoint?: string;
        retryCount?: number;
        context?: any;
        cause?: Error;
    });
}
/**
 * Network authentication error
 */
export declare class NetworkAuthenticationError extends NetworkError {
    readonly authType?: string;
    constructor(message?: string, authType?: string, options?: {
        statusCode?: number;
        endpoint?: string;
        cause?: Error;
        context?: any;
    });
}
/**
 * Rate limiting error
 */
export declare class RateLimitError extends NetworkError {
    readonly retryAfter?: number;
    constructor(message?: string, retryAfter?: number, options?: {
        endpoint?: string;
        cause?: Error;
        context?: any;
    });
    /**
     * Get retry delay based on retry-after header
     */
    getRetryDelay(): number;
}
/**
 * Network connection error
 */
export declare class NetworkConnectionError extends NetworkError {
    constructor(message?: string, endpoint?: string, options?: {
        cause?: Error;
        context?: any;
    });
}
/**
 * Bad request error (client error)
 */
export declare class BadRequestError extends NetworkError {
    readonly validationErrors?: string[];
    constructor(message?: string, validationErrors?: string[], options?: {
        endpoint?: string;
        cause?: Error;
        context?: any;
    });
}
/**
 * Server error (5xx)
 */
export declare class ServerError extends NetworkError {
    readonly serverCode?: string;
    constructor(message?: string, serverCode?: string, options?: {
        statusCode?: number;
        endpoint?: string;
        cause?: Error;
        context?: any;
    });
}
//# sourceMappingURL=NetworkError.d.ts.map
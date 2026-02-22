import { BaseError } from './BaseError';
import { ErrorSeverity, ErrorRecoveryStrategy } from '../types/index';
/**
 * Base authentication error class
 */
export declare class AuthenticationError extends BaseError {
    readonly authType?: string;
    readonly authProvider?: string;
    readonly userId?: string;
    readonly sessionId?: string;
    constructor(message: string, code?: string, authType?: string, options?: {
        severity?: ErrorSeverity;
        recoverable?: boolean;
        recoveryStrategy?: ErrorRecoveryStrategy;
        userMessage?: string;
        suggestedActions?: string[];
        metadata?: Record<string, any>;
        cause?: Error;
        context?: any;
        authProvider?: string;
        userId?: string;
        sessionId?: string;
    });
}
/**
 * Invalid credentials error
 */
export declare class InvalidCredentialsError extends AuthenticationError {
    constructor(message?: string, authType?: string, options?: {
        cause?: Error;
        context?: any;
    });
}
/**
 * Token expired error
 */
export declare class TokenExpiredError extends AuthenticationError {
    readonly tokenType?: string;
    readonly expiresAt?: Date;
    constructor(message?: string, tokenType?: string, expiresAt?: Date, options?: {
        cause?: Error;
        context?: any;
    });
}
/**
 * Invalid token error
 */
export declare class InvalidTokenError extends AuthenticationError {
    readonly tokenType?: string;
    readonly tokenReason?: string;
    constructor(message?: string, tokenType?: string, tokenReason?: string, options?: {
        cause?: Error;
        context?: any;
    });
}
/**
 * Account locked error
 */
export declare class AccountLockedError extends AuthenticationError {
    readonly lockReason?: string;
    readonly lockUntil?: Date;
    readonly remainingAttempts?: number;
    constructor(message?: string, lockReason?: string, lockUntil?: Date, remainingAttempts?: number, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Check if account is still locked
     */
    isLocked(): boolean;
    /**
     * Get remaining lock time in milliseconds
     */
    getRemainingLockTime(): number;
}
/**
 * Permission denied error
 */
export declare class PermissionDeniedError extends AuthenticationError {
    readonly requiredPermission?: string;
    readonly userPermissions?: string[];
    readonly resource?: string;
    constructor(message?: string, requiredPermission?: string, userPermissions?: string[], resource?: string, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Check if user has specific permission
     */
    hasPermission(permission: string): boolean;
    /**
     * Get missing permissions
     */
    getMissingPermissions(): string[];
}
/**
 * Session expired error
 */
export declare class SessionExpiredError extends AuthenticationError {
    readonly sessionType?: string;
    readonly lastActivity?: Date;
    readonly maxInactivity?: number;
    constructor(message?: string, sessionType?: string, lastActivity?: Date, maxInactivity?: number, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Get session age in milliseconds
     */
    getSessionAge(): number;
}
//# sourceMappingURL=AuthenticationError.d.ts.map
import { BaseError } from './BaseError';
import { ErrorSeverity, ErrorRecoveryStrategy } from '../types/index';
/**
 * Base validation error class
 */
export declare class ValidationError extends BaseError {
    readonly field?: string;
    readonly value?: any;
    readonly validationRule?: string;
    readonly validationErrors?: Array<{
        field: string;
        message: string;
        value: any;
        rule?: string;
    }>;
    constructor(message: string, code?: string, field?: string, value?: any, validationRule?: string, options?: {
        severity?: ErrorSeverity;
        recoverable?: boolean;
        recoveryStrategy?: ErrorRecoveryStrategy;
        userMessage?: string;
        suggestedActions?: string[];
        metadata?: Record<string, any>;
        cause?: Error;
        context?: any;
        validationErrors?: Array<{
            field: string;
            message: string;
            value: any;
            rule?: string;
        }>;
    });
    /**
     * Check if error is for a specific field
     */
    isForField(fieldName: string): boolean;
    /**
     * Get validation errors for a specific field
     */
    getErrorsForField(fieldName: string): Array<{
        field: string;
        message: string;
        value: any;
        rule?: string;
    }>;
    /**
     * Get all field names with validation errors
     */
    getErrorFields(): string[];
    /**
     * Check if error has multiple validation errors
     */
    hasMultipleErrors(): boolean;
    /**
     * Get total number of validation errors
     */
    getErrorCount(): number;
}
/**
 * Required field validation error
 */
export declare class RequiredFieldError extends ValidationError {
    constructor(field: string, value?: any, options?: {
        cause?: Error;
        context?: any;
    });
}
/**
 * Invalid format validation error
 */
export declare class InvalidFormatError extends ValidationError {
    readonly expectedFormat?: string;
    readonly actualFormat?: string;
    constructor(field: string, value: any, expectedFormat: string, actualFormat?: string, options?: {
        cause?: Error;
        context?: any;
    });
}
/**
 * Range validation error
 */
export declare class RangeError extends ValidationError {
    readonly min?: number;
    readonly max?: number;
    readonly actualValue?: number;
    constructor(field: string, value: number, min?: number, max?: number, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Check if value is too small
     */
    isTooSmall(): boolean;
    /**
     * Check if value is too large
     */
    isTooLarge(): boolean;
}
/**
 * Length validation error
 */
export declare class LengthError extends ValidationError {
    readonly minLength?: number;
    readonly maxLength?: number;
    readonly actualLength?: number;
    constructor(field: string, value: string, minLength?: number, maxLength?: number, options?: {
        cause?: Error;
        context?: any;
    });
    /**
     * Check if value is too short
     */
    isTooShort(): boolean;
    /**
     * Check if value is too long
     */
    isTooLong(): boolean;
}
//# sourceMappingURL=ValidationError.d.ts.map
/**
 * Standardized Error Messages
 *
 * Provides consistent error messages across all core modules.
 * Includes error templates, severity levels, and user-friendly messages.
 */
/**
 * Error severity levels
 */
export declare enum ErrorSeverity {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    CRITICAL = "critical"
}
/**
 * Error categories
 */
export declare enum ErrorCategory {
    AUTHENTICATION = "authentication",
    NETWORK = "network",
    CACHE = "cache",
    VALIDATION = "validation",
    DEPENDENCY = "dependency",
    PERFORMANCE = "performance",
    SECURITY = "security",
    SYSTEM = "system",
    USER_INPUT = "user_input",
    BUSINESS_LOGIC = "business_logic",
    UI = "ui"
}
/**
 * Error context information
 */
export interface ErrorContext {
    /** Component where error occurred */
    component?: string;
    /** Action being performed */
    action?: string;
    /** User role when error occurred */
    userRole?: string;
    /** Application environment */
    environment?: string;
    /** Current user ID */
    userId?: string;
    /** Session identifier */
    sessionId?: string;
    /** Current URL/path */
    url?: string;
    /** User agent string */
    userAgent?: string;
    /** Additional context data */
    additionalData?: Record<string, any>;
}
/**
 * Standardized error message template
 */
export interface ErrorMessageTemplate {
    /** Error code identifier */
    code: string;
    /** Error category */
    category: ErrorCategory;
    /** Error severity level */
    severity: ErrorSeverity;
    /** Technical error message */
    technicalMessage: string;
    /** User-friendly message */
    userMessage: string;
    /** Suggested actions */
    suggestedActions: string[];
    /** Error recovery options */
    recoveryOptions: string[];
}
/**
 * Error message generator
 */
export declare class ErrorMessageGenerator {
    private static readonly templates;
    /**
     * Register a custom error message template
     */
    static registerTemplate(template: ErrorMessageTemplate): void;
    /**
     * Generate error message from template
     */
    static generate(code: string, context?: Partial<ErrorContext>, overrides?: Partial<ErrorMessageTemplate>): {
        message: string;
        userMessage: string;
        severity: ErrorSeverity;
        category: ErrorCategory;
        suggestedActions: string[];
        recoveryOptions: string[];
    };
    /**
     * Generate generic error message for unknown errors
     */
    private static generateGenericError;
    /**
     * Interpolate template string with context values
     */
    private static interpolate;
    /**
     * Get all registered templates
     */
    static getTemplates(): ErrorMessageTemplate[];
    /**
     * Get template by code
     */
    static getTemplate(code: string): ErrorMessageTemplate | undefined;
}
/**
 * Standardized error messages for core modules
 */
export declare const StandardErrorMessages: Record<string, ErrorMessageTemplate>;
/**
 * Initialize standard error messages
 */
export declare function initializeStandardErrorMessages(): void;
/**
 * Get error message by code
 */
export declare function getErrorMessage(code: string): ErrorMessageTemplate | undefined;
/**
 * Generate error message with context
 */
export declare function generateErrorMessage(code: string, context?: Partial<ErrorContext>, overrides?: Partial<ErrorMessageTemplate>): {
    message: string;
    userMessage: string;
    severity: ErrorSeverity;
    category: ErrorCategory;
    suggestedActions: string[];
    recoveryOptions: string[];
};
/**
 * Create standardized error
 */
export declare function createStandardError(code: string, context?: Partial<ErrorContext>, cause?: Error): Error;
//# sourceMappingURL=StandardErrorMessages.d.ts.map
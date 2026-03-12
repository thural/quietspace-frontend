/**
 * Error Handling Contracts
 * 
 * Defines interfaces for error handling, classification, and recovery
 * across all core modules. Provides abstraction for different error strategies.
 */

/**
 * Error severity levels
 */
export type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical';

/**
 * Error categories for classification
 */
export type ErrorCategory = 
  | 'network'
  | 'authentication'
  | 'authorization'
  | 'validation'
  | 'business'
  | 'system'
  | 'timeout'
  | 'unknown';

/**
 * Error classification result
 */
export interface ErrorClassification {
  /** Error severity level */
  severity: ErrorSeverity;
  /** Error category */
  category: ErrorCategory;
  /** Whether error is recoverable */
  recoverable: boolean;
  /** Suggested recovery actions */
  recoveryActions: string[];
  /** Error code for programmatic handling */
  errorCode: string;
}

/**
 * Error creation options
 */
export interface ErrorCreationOptions {
  /** Error message */
  message: string;
  /** Error type/class */
  type: string;
  /** Error context */
  context?: Record<string, any>;
  /** Original error that caused this error */
  cause?: Error;
  /** Error code */
  code?: string;
  /** Whether error is recoverable */
  recoverable?: boolean;
}

/**
 * Recovery action interface
 */
export interface RecoveryAction {
  /** Action identifier */
  id: string;
  /** Human-readable description */
  description: string;
  /** Action type */
  type: 'retry' | 'fallback' | 'user-action' | 'ignore';
  /** Whether action is automatic */
  automatic: boolean;
  /** Action handler function */
  handler?: () => Promise<void>;
}

/**
 * Main error handler interface
 */
export interface IErrorHandler {
  /**
   * Classifies an error into severity and category
   * @param error - Error to classify
   * @returns Error classification result
   */
  classify(error: Error): ErrorClassification;

  /**
   * Creates a new error with proper classification
   * @param options - Error creation options
   * @returns New error instance
   */
  createError(options: ErrorCreationOptions): Error;

  /**
   * Gets recovery actions for an error
   * @param error - Error to get recovery actions for
   * @returns Array of recovery actions
   */
  getRecoveryActions(error: Error): RecoveryAction[];

  /**
   * Handles an error with appropriate strategy
   * @param error - Error to handle
   * @param context - Optional context for error handling
   * @returns Promise resolving when error is handled
   */
  handleError(error: Error, context?: Record<string, any>): Promise<void>;

  /**
   * Registers a custom error handler for specific error types
   * @param errorType - Error type to handle
   * @param handler - Handler function
   */
  registerHandler(errorType: string, handler: (error: Error) => Promise<void>): void;

  /**
   * Sets global error handling configuration
   * @param config - Error handling configuration
   */
  configure(config: ErrorHandlingConfiguration): void;
}

/**
 * Error classifier interface
 */
export interface IErrorClassifier {
  /**
   * Determines if error is a network error
   * @param error - Error to check
   * @returns True if network error
   */
  isNetworkError(error: Error): boolean;

  /**
   * Determines if error is an authentication error
   * @param error - Error to check
   * @returns True if authentication error
   */
  isAuthenticationError(error: Error): boolean;

  /**
   * Determines if error is an authorization error
   * @param error - Error to check
   * @returns True if authorization error
   */
  isAuthorizationError(error: Error): boolean;

  /**
   * Determines if error is a validation error
   * @param error - Error to check
   * @returns True if validation error
   */
  isValidationError(error: Error): boolean;

  /**
   * Determines if error is a timeout error
   * @param error - Error to check
   * @returns True if timeout error
   */
  isTimeoutError(error: Error): boolean;

  /**
   * Gets error category
   * @param error - Error to categorize
   * @returns Error category
   */
  getCategory(error: Error): ErrorCategory;

  /**
   * Gets error severity
   * @param error - Error to assess
   * @returns Error severity
   */
  getSeverity(error: Error): ErrorSeverity;
}

/**
 * Error handling configuration
 */
export interface ErrorHandlingConfiguration {
  /** Default error severity */
  defaultSeverity: ErrorSeverity;
  /** Whether to enable automatic recovery */
  enableAutoRecovery: boolean;
  /** Maximum retry attempts */
  maxRetries: number;
  /** Retry delay in milliseconds */
  retryDelay: number;
  /** Whether to log all errors */
  logErrors: boolean;
  /** Custom error handlers */
  customHandlers?: Record<string, (error: Error) => Promise<void>>;
}

/**
 * Enhanced error interface
 */
export interface EnhancedError extends Error {
  /** Error code */
  code?: string;
  /** Error severity */
  severity?: ErrorSeverity;
  /** Error category */
  category?: ErrorCategory;
  /** Whether error is recoverable */
  recoverable?: boolean;
  /** Recovery actions */
  recoveryActions?: RecoveryAction[];
  /** Error context */
  context?: Record<string, any>;
  /** Original error */
  cause?: Error;
  /** Timestamp */
  timestamp?: number;
}

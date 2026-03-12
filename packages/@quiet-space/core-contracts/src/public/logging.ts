/**
 * Logging Contracts
 * 
 * Defines interfaces for logging functionality across all core modules.
 * Provides abstraction for different logging implementations.
 */

/**
 * Severity levels for log entries
 */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'critical';

/**
 * Logging context information
 */
export interface LoggingContext {
  /** Module or component name */
  module?: string;
  /** User identifier */
  userId?: string;
  /** Session identifier */
  sessionId?: string;
  /** Request identifier */
  requestId?: string;
  /** Additional context data */
  [key: string]: any;
}

/**
 * Main logging interface for all core modules
 */
export interface ILogger {
  /**
   * Logs a debug message
   * @param message - The log message
   * @param context - Optional context information
   */
  debug(message: string, context?: LoggingContext): void;

  /**
   * Logs an info message
   * @param message - The log message
   * @param context - Optional context information
   */
  info(message: string, context?: LoggingContext): void;

  /**
   * Logs a warning message
   * @param message - The log message
   * @param context - Optional context information
   */
  warn(message: string, context?: LoggingContext): void;

  /**
   * Logs an error message
   * @param message - The log message
   * @param error - Optional error object
   * @param context - Optional context information
   */
  error(message: string, error?: Error, context?: LoggingContext): void;

  /**
   * Logs a critical error message
   * @param message - The log message
   * @param error - Optional error object
   * @param context - Optional context information
   */
  critical(message: string, error?: Error, context?: LoggingContext): void;

  /**
   * Creates a child logger with additional context
   * @param context - Context to merge with parent logger
   * @returns New logger instance with merged context
   */
  child(context: LoggingContext): ILogger;

  /**
   * Sets the minimum log level
   * @param level - Minimum log level to output
   */
  setLevel(level: LogLevel): void;

  /**
   * Gets the current log level
   * @returns Current minimum log level
   */
  getLevel(): LogLevel;
}

/**
 * Factory interface for creating logger instances
 */
export interface ILoggingFactory {
  /**
   * Creates a logger instance for a specific context
   * @param context - Initial context for the logger
   * @returns Logger instance
   */
  createLogger(context: LoggingContext): ILogger;

  /**
   * Creates a logger instance with a module name
   * @param moduleName - Name of the module
   * @returns Logger instance
   */
  createModuleLogger(moduleName: string): ILogger;

  /**
   * Gets a global logger instance
   * @returns Global logger instance
   */
  getGlobalLogger(): ILogger;

  /**
   * Sets global logging configuration
   * @param config - Global configuration
   */
  configure(config: LoggingConfiguration): void;
}

/**
 * Logging configuration interface
 */
export interface LoggingConfiguration {
  /** Default log level */
  level: LogLevel;
  /** Whether to enable structured logging */
  structured: boolean;
  /** Output targets */
  outputs: LogOutput[];
  /** Global context applied to all logs */
  globalContext?: LoggingContext;
  /** Whether to include timestamps */
  includeTimestamps: boolean;
  /** Custom formatters */
  formatters?: LogFormatter[];
}

/**
 * Log output configuration
 */
export interface LogOutput {
  /** Output type */
  type: 'console' | 'file' | 'remote';
  /** Minimum level for this output */
  level: LogLevel;
  /** Output-specific configuration */
  config: Record<string, any>;
}

/**
 * Log formatter interface
 */
export interface LogFormatter {
  /** Format name */
  name: string;
  /** Format function */
  format(entry: LogEntry): string;
}

/**
 * Log entry structure
 */
export interface LogEntry {
  /** Timestamp */
  timestamp: number;
  /** Log level */
  level: LogLevel;
  /** Log message */
  message: string;
  /** Error object if any */
  error?: Error;
  /** Context information */
  context?: LoggingContext;
  /** Module name */
  module?: string;
}

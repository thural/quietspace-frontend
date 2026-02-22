import { IError, IErrorContext, IErrorLogEntry } from '../types';
/**
 * Simple error logger implementation
 */
export declare class ErrorLogger {
    private logLevel;
    private logEntries;
    private maxLogEntries;
    /**
     * Log an error with context
     */
    log(error: IError, context?: IErrorContext): void;
    /**
     * Log a warning
     */
    warn(message: string, context?: IErrorContext): void;
    /**
     * Log info
     */
    info(message: string, context?: IErrorContext): void;
    /**
     * Set log level
     */
    setLevel(level: 'debug' | 'info' | 'warn' | 'error'): void;
    /**
     * Get log entries
     */
    getEntries(limit?: number): IErrorLogEntry[];
    /**
     * Clear log entries
     */
    clear(): void;
    /**
     * Add log entry to history
     */
    private addLogEntry;
    /**
     * Output to console
     */
    private outputToConsole;
}
export declare const errorLogger: ErrorLogger;
export declare const logError: (error: IError, context?: IErrorContext) => void;
export declare const logWarning: (message: string, context?: IErrorContext) => void;
export declare const logInfo: (message: string, context?: IErrorContext) => void;
export declare const setLogLevel: (level: "debug" | "info" | "warn" | "error") => void;
export declare const getLogEntries: (limit?: number) => IErrorLogEntry[];
//# sourceMappingURL=ErrorLogger.d.ts.map
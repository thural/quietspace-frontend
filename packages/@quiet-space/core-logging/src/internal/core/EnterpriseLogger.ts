/**
 * @internal
 * Internal use only - not part of public API
 */
/**
 * Enterprise Logger
 * 
 * Main logger implementation with SLF4J-style parameterized logging
 * and performance optimization features.
 */

import { ILogger, ILoggerConfig, LogLevel, ILoggingContext } from '../../public/types';

/**
 * Enterprise logger implementation with advanced features
 */
export class EnterpriseLogger implements ILogger {
    private _category: string;
    private _config: ILoggerConfig;
    private _isEnabled: boolean = true;

    constructor(category: string, config: ILoggerConfig) {
        this._category = category;
        this._config = config;
    }

    /**
     * Log debug message
     */
    public debug(message: string, ...args: any[]): void {
        this.log(LogLevel.DEBUG, message, ...args);
    }

    /**
     * Log info message
     */
    public info(message: string, ...args: any[]): void {
        this.log(LogLevel.INFO, message, ...args);
    }

    /**
     * Log warning message
     */
    public warn(message: string, ...args: any[]): void {
        this.log(LogLevel.WARN, message, ...args);
    }

    /**
     * Log error message
     */
    public error(message: string, error?: Error, ...args: any[]): void {
        this.log(LogLevel.ERROR, message, error, ...args);
    }

    /**
     * Log critical message
     */
    public critical(message: string, error?: Error, ...args: any[]): void {
        this.log(LogLevel.CRITICAL, message, error, ...args);
    }

    /**
     * Check if level is enabled
     */
    public isLevelEnabled(level: LogLevel): boolean {
        return this._isEnabled && this.shouldLog(level);
    }

    /**
     * Configure logger
     */
    public configure(config: ILoggerConfig): void {
        this._config = { ...this._config, ...config };
    }

    /**
     * Get logger category
     */
    public getCategory(): string {
        return this._category;
    }

    /**
     * Get logger configuration
     */
    public getConfig(): ILoggerConfig {
        return { ...this._config };
    }

    /**
     * Enable/disable logger
     */
    public setEnabled(enabled: boolean): void {
        this._isEnabled = enabled;
    }

    /**
     * Internal logging method
     */
    private log(level: LogLevel, message: string, ...args: any[]): void {
        if (!this.shouldLog(level)) {
            return;
        }

        // Simple console logging for now
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] [${level}] [${this._category}] ${message}`;

        switch (level) {
            case LogLevel.DEBUG:
                console.debug(logMessage, ...args);
                break;
            case LogLevel.INFO:
                console.info(logMessage, ...args);
                break;
            case LogLevel.WARN:
                console.warn(logMessage, ...args);
                break;
            case LogLevel.ERROR:
            case LogLevel.CRITICAL:
                console.error(logMessage, ...args);
                break;
        }
    }

    /**
     * Check if should log at level
     */
    private shouldLog(level: LogLevel): boolean {
        const configLevel = this._config.level || LogLevel.INFO;
        return this.getLevelPriority(level) >= this.getLevelPriority(configLevel);
    }

    /**
     * Get level priority
     */
    private getLevelPriority(level: LogLevel): number {
        switch (level) {
            case LogLevel.DEBUG: return 0;
            case LogLevel.INFO: return 1;
            case LogLevel.WARN: return 2;
            case LogLevel.ERROR: return 3;
            case LogLevel.CRITICAL: return 4;
            default: return 1;
        }
    }
}

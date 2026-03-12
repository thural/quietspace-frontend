/**
 * @internal
 * Internal use only - not part of public API
 */
/**
 * Logger Factory
 * 
 * Factory for creating logger instances with proper configuration
 * and dependency injection support.
 */

import { ILogger, ILoggerConfig, IAppender, ILayout, ILoggerFactory } from '../../public/types';
import { LogLevel } from '../../public/types/LogLevelTypes';
import { EnterpriseLogger } from '../core/EnterpriseLogger';

/**
 * Logger factory implementation
 */
export class LoggerFactory implements ILoggerFactory {
    private static instance: LoggerFactory;
    private _appenderFactories: Map<string, (config: any) => IAppender> = new Map();
    private _layoutFactories: Map<string, (config: any) => ILayout> = new Map();
    private _loggerCache: Map<string, ILogger> = new Map();

    private constructor() {
        // Initialize default factories
    }

    public static getInstance(): LoggerFactory {
        if (!LoggerFactory.instance) {
            LoggerFactory.instance = new LoggerFactory();
        }
        return LoggerFactory.instance;
    }

    /**
     * Create logger instance
     */
    public createLogger(category: string, config: ILoggerConfig): ILogger {
        const cacheKey = `${category}-${JSON.stringify(config)}`;
        let logger = this._loggerCache.get(cacheKey);

        if (!logger) {
            logger = new EnterpriseLogger(category, config);
            this._loggerCache.set(cacheKey, logger);
        }

        return logger;
    }

    /**
     * Configure existing logger
     */
    public configureLogger(logger: ILogger, config: ILoggerConfig): void {
        if (logger.configure) {
            logger.configure(config);
        }
    }

    /**
     * Register appender factory
     */
    public registerAppenderFactory(type: string, factory: (config: any) => IAppender): void {
        this._appenderFactories.set(type, factory);
    }

    /**
     * Register layout factory
     */
    public registerLayoutFactory(type: string, factory: (config: any) => ILayout): void {
        this._layoutFactories.set(type, factory);
    }
}
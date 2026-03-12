/**
 * @internal
 * Internal use only - not part of public API
 */
/**
 * Logger Registry
 * 
 * Registry for managing logger instances and providing centralized
 * access to loggers with configuration management.
 */

import { ILogger, ILoggerConfig, LogLevel, ILoggingManager, ILoggingSystemConfig } from '../../public/types';
import { LoggerFactory } from '../factories/LoggerFactory';

/**
 * Logger registry implementation
 */
export class LoggerRegistry implements ILoggingManager {
    private static instance: LoggerRegistry;
    private _loggers: Map<string, ILogger> = new Map();
    private _config: ILoggingSystemConfig;
    private _factory: LoggerFactory;
    private _isShutdown: boolean = false;

    private constructor() {
        this._factory = LoggerFactory.getInstance();
        this._config = this.createDefaultConfig();
    }

    public static getInstance(): LoggerRegistry {
        if (!LoggerRegistry.instance) {
            LoggerRegistry.instance = new LoggerRegistry();
        }
        return LoggerRegistry.instance;
    }

    /**
     * Get logger for category
     */
    public getLogger(category: string): ILogger {
        if (this._isShutdown) {
            throw new Error('Logger registry is shutdown');
        }

        let logger = this._loggers.get(category);
        if (!logger) {
            logger = this._factory.createLogger(category, this._config.defaultConfig);
            this._loggers.set(category, logger);
        }
        return logger;
    }

    /**
     * Configure logging system
     */
    public configure(config: ILoggingSystemConfig): void {
        this._config = { ...this._config, ...config };

        // Reconfigure existing loggers
        for (const [category, logger] of this._loggers) {
            const newConfig = config.categories?.[category] || config.defaultConfig;
            this._factory.configureLogger(logger, newConfig);
        }
    }

    /**
     * Shutdown logging system
     */
    public async shutdown(): Promise<void> {
        this._isShutdown = true;

        // Shutdown all loggers
        const shutdownPromises = Array.from(this._loggers.values()).map(logger => {
            if (logger.shutdown) {
                return logger.shutdown();
            }
            return Promise.resolve();
        });

        await Promise.all(shutdownPromises);
        this._loggers.clear();
    }

    /**
     * Create default configuration
     */
    private createDefaultConfig(): ILoggingSystemConfig {
        return {
            defaultConfig: {
                level: LogLevel.INFO,
                appenders: ['console'],
                layout: 'simple'
            },
            categories: {}
        };
    }
}

// Global registry instance
export const loggerRegistry = LoggerRegistry.getInstance();

/**
 * Convenience function to get logger
 */
export function getLogger(category: string): ILogger {
    return loggerRegistry.getLogger(category);
}

/**
 * Convenience function to configure logging system
 */
export function configureLogging(config: ILoggingSystemConfig): void {
    loggerRegistry.configure(config);
}

/**
 * Convenience function to shutdown logging system
 */
export function shutdownLogging(): Promise<void> {
    return loggerRegistry.shutdown();
}
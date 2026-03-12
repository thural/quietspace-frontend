/**
 * Logging Module Public API
 *
 * Clean public interface for logging system following Black Box pattern.
 * Only essential exports are exposed - internal implementation hidden.
 */

// Public types and interfaces
export * from './types/index';

// Public configuration interfaces
export * from './config/index';

// Public API functions - Clean factory interface
export {
  getLogger,
  configureLogging,
  shutdownLogging
} from '../internal/core/LoggerRegistry';

// Logging levels for public use
export { LogLevel } from './types/LogLevelTypes';

// Module information
export const LOGGING_MODULE_VERSION = '1.0.0';

export const LOGGING_MODULE_INFO = {
  name: 'QuietSpace Core Logging',
  version: LOGGING_MODULE_VERSION,
  description: 'Enterprise logging system with structured context and performance optimization',
  features: [
    'Structured logging with context',
    'Multiple log levels and severity',
    'Performance optimization',
    'Security and sanitization',
    'Modular appenders and layouts',
    'Monitoring and metrics'
  ]
};

/**
 * Logging Module Index
 * 
 * Public API for the centralized logging system.
 * Provides clean exports for all logging functionality.
 */

// Types and interfaces
export * from './types/index';

// Classes
export * from './classes/index';

// Core implementations
export * from './core/LoggerRegistry';

export {
  LoggerFactory,
  loggerFactory,
  createAppender,
  createLayout
} from './factories';

export {
  LoggerRegistry,
  loggerRegistry,
  configureLogging,
  shutdownLogging
} from './core';

// Default exports for easy usage
export { getLogger } from './core/LoggerRegistry';

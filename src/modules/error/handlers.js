/**
 * Error handler registry
 * Allows registering custom error handlers for specific error types
 */

const handlers = new Map();

/**
 * Register an error handler for a specific error type
 * @param {string} errorType - The error type/name
 * @param {Function} handler - Handler function (error, context) => void
 */
export function registerErrorHandler(errorType, handler) {
  handlers.set(errorType, handler);
}

/**
 * Get an error handler for a specific error type
 * @param {string} errorType - The error type/name
 * @returns {Function|undefined} The handler function or undefined
 */
export function getErrorHandler(errorType) {
  return handlers.get(errorType);
}

/**
 * Remove an error handler
 * @param {string} errorType - The error type/name
 */
export function removeErrorHandler(errorType) {
  handlers.delete(errorType);
}

/**
 * Handle an error by dispatching to registered handlers
 * @param {Error} error - The error to handle
 * @param {Object} context - Additional context
 */
export function handleError(error, context = {}) {
  const handler = handlers.get(error.name) || handlers.get('default');
  if (handler) {
    handler(error, context);
  }
}

export default {
  registerErrorHandler,
  getErrorHandler,
  removeErrorHandler,
  handleError,
};
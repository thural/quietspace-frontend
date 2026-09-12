/**
 * @typedef {Object} DomainErrorCode
 * @property {string} NETWORK_ERROR - Network failure
 * @property {string} VALIDATION_FAILED - Validation failure
 * @property {string} UNAUTHORIZED - Unauthorized access
 * @property {string} TIMEOUT - Request timeout
 * @property {string} OFFLINE - Offline
 * @property {string} SERVER_ERROR - Server error
 */

/**
 * @typedef {Object} ErrorService
 * @property {function(Object=): Function} createPresenterErrorBoundary - Wrap Presenter onInit with error handling
 * @property {function(Function, Object=): Function} withServiceBoundary - Wrap service call with try/catch
 * @property {function(Object=): Function} tryCatch - Create try/catch wrapper for async ops
 * @property {function(Object, Object=): void} destroyComponentPair - Safely destroy presenter + view
 * @property {function(Object=): Object|null} mountFallbackUI - Mount error fallback UI
 * @property {function(): void} initErrorHandling - Register global error handlers
 * @property {function(): void} errorReporter - Report errors to external service
 * @property {function(string, Function): void} registerErrorHandler - Register an error handler
 * @property {function(string): Function|null} getErrorHandler - Get registered error handler
 * @property {function(string): void} removeErrorHandler - Remove registered error handler
 * @property {function(Error, Object=): void} handleError - Handle an error with registered handlers
 * @property {function(Error): string} classifyError - Classify error into category
 * @property {function(Error): string} getUserMessage - Get user-friendly error message
 * @property {function(Error): string} getSeverity - Get error severity level
 * @property {Object} DomainErrorCode - Shared domain error codes enum
 * @property {function(): ErrorService} createMock - Create mock instance
 */

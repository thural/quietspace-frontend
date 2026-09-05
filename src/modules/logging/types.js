/**
 * @typedef {'debug'|'info'|'warn'|'error'} LogLevel
 */

/**
 * @typedef {Object} LogContext
 * @property {string} [component] - Component name
 * @property {string} [action] - Action being performed
 * @property {*} [data] - Additional data
 */

/**
 * @typedef {Object} LoggerService
 * @property {function(string, LogContext=): void} debug - Log debug message
 * @property {function(string, LogContext=): void} info - Log info message
 * @property {function(string, LogContext=): void} warn - Log warning message
 * @property {function(string, (Error|LogContext)=): void} error - Log error message
 * @property {function(LogLevel): void} setLevel - Set minimum log level
 * @property {function(Object): LoggerService} child - Create child logger with context
 * @property {function(): LoggerService} createMock - Create mock instance
 */

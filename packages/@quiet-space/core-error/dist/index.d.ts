/**
 * Error Module Index
 *
 * Centralized error handling system for all core modules.
 * Provides clean exports for all error handling functionality.
 */
export * from './types/index';
export * from './classes/index';
export * from './handlers/index';
export * from './factories/index';
export { getErrorStatistics as getErrorStatisticsUtils } from './utils/index';
export * from './constants/index';
export { ErrorMessageGenerator, initializeStandardErrorMessages, getErrorMessage, generateErrorMessage, createStandardError, StandardErrorMessages } from './messages/StandardErrorMessages';
export type { ErrorMessageTemplate, ErrorSeverity, ErrorCategory, ErrorContext } from './messages/StandardErrorMessages';
//# sourceMappingURL=index.d.ts.map
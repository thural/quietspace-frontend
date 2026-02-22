/**
 * Core Error Messages Entry Point
 *
 * Exports error message generation and templates.
 * Provides access to error messaging system.
 */

// Error messages
export {
    ErrorMessageGenerator,
    initializeStandardErrorMessages,
    getErrorMessage,
    generateErrorMessage,
    createStandardError,
    StandardErrorMessages
} from '../messages/StandardErrorMessages';

export type { ErrorMessageTemplate, ErrorSeverity, ErrorCategory, ErrorContext } from '../messages/StandardErrorMessages';

// Error constants
export * from '../constants/index';

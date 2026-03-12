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
} from '../internal/messages/StandardErrorMessages';

export type { ErrorMessageTemplate, ErrorSeverity, ErrorCategory, ErrorContext } from '../internal/messages/StandardErrorMessages';

// Error constants
export * from '../public/constants/index';

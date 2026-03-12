/**
 * Error Module Public API
 *
 * Clean public interface for error handling system following Black Box pattern.
 * Only essential exports are exposed - internal implementation hidden.
 */

// Public types and interfaces
export * from './types/index';

// Public constants
export * from './constants/index';

// Public API functions - Clean factory interface
export {
  initializeStandardErrorMessages,
  getErrorMessage,
  generateErrorMessage,
  createStandardError
} from '../internal/messages/StandardErrorMessages';

// Public error classes - Essential error types only
export {
  BaseError,
  ValidationError,
  NetworkError,
  AuthenticationError,
  SystemError
} from '../internal/classes/index';

// Module information
export const ERROR_MODULE_VERSION = '1.0.0';

export const ERROR_MODULE_INFO = {
  name: 'QuietSpace Core Error Handling',
  version: ERROR_MODULE_VERSION,
  description: 'Enterprise error handling system with classification and recovery',
  features: [
    'Structured error classification',
    'Error recovery mechanisms',
    'Standardized error messages',
    'Error statistics and tracking',
    'Type-safe error handling'
  ]
};

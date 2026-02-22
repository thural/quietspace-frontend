/**
 * Core Error Types Entry Point
 *
 * Exports all error types, interfaces, and enums for type definitions.
 * Provides lightweight access to type definitions without implementation.
 */

// Types and interfaces
export * from '../types/index';

// Error severity and category enums
export { ErrorSeverity, ErrorCategory } from '../messages/StandardErrorMessages';

// Error context interface
export type { ErrorContext } from '../messages/StandardErrorMessages';

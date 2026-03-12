/**
 * Core Error Types Entry Point
 *
 * Exports all error types, interfaces, and enums for type definitions.
 * Provides lightweight access to type definitions without implementation.
 */

// Types and interfaces
export * from '../public/types/index';

// Error severity and category enums
export { ErrorSeverity, ErrorCategory } from '../internal/messages/StandardErrorMessages';

// Error context interface
export type { ErrorContext } from '../internal/messages/StandardErrorMessages';

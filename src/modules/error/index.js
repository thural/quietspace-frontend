import {
  createPresenterErrorBoundary,
  withServiceBoundary,
  tryCatch,
  destroyComponentPair,
  mountFallbackUI,
} from './boundary.js';
import { initErrorHandling, errorReporter } from './reporter.js';
import { 
  registerErrorHandler, 
  getErrorHandler, 
  removeErrorHandler, 
  handleError 
} from './handlers.js';
import { classifyError, getUserMessage, getSeverity } from './classifiers.js';
import { createMockErrorService } from './mock.js';
import { DomainErrorCode } from './domainErrorCode.js';

/**
 * ErrorService facade.
 * Wraps ErrorBoundary.js and errorService.js with a stable interface.
 * @type {import('./types.js').ErrorService}
 */
export const ErrorService = {
  createPresenterErrorBoundary,
  withServiceBoundary,
  tryCatch,
  destroyComponentPair,
  mountFallbackUI,
  initErrorHandling,
  // Additional error handling utilities
  errorReporter,
  registerErrorHandler,
  getErrorHandler,
  removeErrorHandler,
  handleError,
  classifyError,
  getUserMessage,
  getSeverity,
  DomainErrorCode,
  createMock: createMockErrorService,
};

export { DomainErrorCode };

export default ErrorService;

/**
 * Register ErrorService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerErrorService(registry) {
  registry.register('error', ErrorService);
}
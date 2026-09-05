import {
  createPresenterErrorBoundary,
  withServiceBoundary,
  tryCatch,
  destroyComponentPair,
  mountFallbackUI,
} from '@/core/ErrorBoundary.js';
import { initErrorHandling } from '@/services/errorService.js';
import { createMockErrorService } from './mock.js';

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
  createMock: createMockErrorService,
};

export default ErrorService;

/**
 * Register ErrorService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerErrorService(registry) {
  registry.register('error', ErrorService);
}

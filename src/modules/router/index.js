import { createRouter } from '@/core/Router.js';
import { navigatePath } from '@/services/hook/shared/navigationService.js';
import { createMockRouterService } from './mock.js';

/**
 * RouterService facade.
 * Wraps Router.js and navigationService.js with a stable interface.
 * @type {import('./types.js').RouterService}
 */
export const RouterService = {
  createRouter,
  navigatePath,
  createMock: createMockRouterService,
};

export default RouterService;

/**
 * Register RouterService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerRouterService(registry) {
  registry.register('router', RouterService);
}

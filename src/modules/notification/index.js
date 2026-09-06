import { createMockNotificationService } from './mock.js';

/**
 * Default implementations that throw if not registered.
 */
const notRegistered = () => { throw new Error('NotificationService: provider not registered. Call registerNotificationProviders() in bootstrap.'); };

let _socketServiceFactory = notRegistered;
let _badgeServiceFactory = notRegistered;

/**
 * NotificationService facade.
 * Wraps notification socket service and badge display service.
 * @type {import('./types.js').NotificationService}
 */
export const NotificationService = {
  get createSocketService() { return _socketServiceFactory; },
  get createBadgeService() { return _badgeServiceFactory; },
  createMock: createMockNotificationService,
};

/**
 * Register L2 notification providers into the L0 facade.
 * Called from bootstrap.js after L2 implementations are imported.
 * @param {Object} providers
 * @param {Function} [providers.socketService] - The notification manager factory
 * @param {Function} [providers.badgeService] - The notification display factory
 */
export function registerNotificationProviders({ socketService, badgeService }) {
  if (socketService) _socketServiceFactory = socketService;
  if (badgeService) _badgeServiceFactory = badgeService;
}

export default NotificationService;

/**
 * Register NotificationService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerNotificationService(registry) {
  registry.register('notification', NotificationService);
}

import { notificationManager } from '@/services/hook/notification/notificationManager.js';
import { notificationDisplay } from '@/services/hook/notification/notificationDisplay.js';
import { createMockNotificationService } from './mock.js';

/**
 * NotificationService facade.
 * Wraps notification socket service and badge display service.
 * @type {import('./types.js').NotificationService}
 */
export const NotificationService = {
  createSocketService: notificationManager,
  createBadgeService: notificationDisplay,
  createMock: createMockNotificationService,
};

export default NotificationService;

/**
 * Register NotificationService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerNotificationService(registry) {
  registry.register('notification', NotificationService);
}
import notificationSocketService from '@/services/hook/notification/notificationSocketService.js';
import notificationService from '@/services/hook/navbar/notificationService.js';
import { createMockNotificationService } from './mock.js';

/**
 * NotificationService facade.
 * Wraps notificationSocketService.js and notificationService.js with a stable interface.
 * @type {import('./types.js').NotificationService}
 */
export const NotificationService = {
  createSocketService: notificationSocketService,
  createBadgeService: notificationService,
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

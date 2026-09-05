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

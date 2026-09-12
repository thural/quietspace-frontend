import { NotificationService, notificationService } from './services/NotificationService.js';

export { NotificationService, notificationService };

export function registerNotificationServices(registry) {
  registry.register('notification', notificationService);
}

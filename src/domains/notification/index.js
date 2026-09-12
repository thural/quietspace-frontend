import { NotificationService } from './services/NotificationService.js';

export { NotificationService };

export function registerNotificationServices(registry) {
  registry.register('notification', new NotificationService());
}
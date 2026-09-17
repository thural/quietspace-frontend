import { NotificationService, notificationService } from './services/NotificationService.js';
import { useNotificationStore } from './stores/useNotificationStore.js';
import { notificationRepository } from './repository/notificationRepository.js';
import { DLQNotificationService, dlqNotificationService } from '@/modules/notification/DLQNotificationService.js';

/** @type {import('@/core/events/DomainEvents').DomainModule} */
export const notificationDomainModule = {
  /** Initialize: register all domain services in ServiceRegistry */
  init(registry) {
    registerNotificationServices(registry);
  },

  /** Mount: connect notification sockets, hydrate caches, init DLQ notifications */
  async mount(registry) {
    const stomp = registry.get('stomp');
    const connectivity = registry.get('connectivity');
    
    if (connectivity?.isOnline?.()) {
      await stomp.connect?.();
      
      // Initialize notification socket and badge services
      if (notificationService?.createSocketService) {
        notificationService.createSocketService();
      }
      if (notificationService?.createBadgeService) {
        notificationService.createBadgeService();
      }
    }
    
    // Initialize DLQ notification service
    dlqNotificationService.init?.();
    
    // Hydrate notifications from persistence
    await notificationRepository.hydrateFromPersistence?.();
  },

  /** Unmount: disconnect notification sockets, clear caches, destroy DLQ service, abort L2 services */
  async unmount(registry) {
    const stomp = registry.get('stomp');
    
    if (stomp?.unsubscribe) {
      stomp.unsubscribe('/user/queue/notifications');
      stomp.unsubscribe('/topic/notifications');
    }
    
    dlqNotificationService.destroy?.();
    await notificationRepository.clearEphemeralCache?.();
    
    // Abort L2 services
    const services = registry.getAll();
    [services.notification, services.dlqNotification].forEach(s => s?.abort?.());
  },

  /** Reset: full cleanup for sign-out (unmount + clear stores) */
  async reset(registry) {
    await this.unmount(registry);
    useNotificationStore.getState().reset();
  },
};

export default notificationDomainModule;

export { NotificationService, notificationService };
export { useNotificationStore };
export { notificationRepository };
export { DLQNotificationService, dlqNotificationService };

export function registerNotificationServices(registry) {
  registry.register('notification', notificationService);
  registry.register('dlqNotification', dlqNotificationService);
}
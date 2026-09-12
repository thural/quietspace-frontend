import { NotificationContainerView } from './NotificationContainer';
import { NotificationContainerPresenter } from './NotificationContainerPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const { notification } = ServiceRegistry.getAll();

export function createNotificationContainerFactory() {
  return createViewPresenterFactory(
    NotificationContainerView,
    NotificationContainerPresenter,
    { notifications: notification.getNotifications.bind(notification) }
  );
}

export default createNotificationContainerFactory;

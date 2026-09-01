import { NotificationContainerView } from './NotificationContainer';
import { NotificationContainerPresenter } from './NotificationContainerPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getNotifications } from '@/services/data/useNotificationData.js';

/**
 * Factory function to create NotificationContainer View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createNotificationContainerFactory() {
  return createViewPresenterFactory(
    NotificationContainerView,
    NotificationContainerPresenter,
    { notifications: getNotifications }
  );
}

export default createNotificationContainerFactory;

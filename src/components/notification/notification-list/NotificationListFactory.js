import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NotificationListView } from './NotificationList.js';
import { NotificationListPresenter } from './NotificationListPresenter';
import { getNotifications } from '@/services/data/useNotificationData.js';

export const NotificationListFactory = createViewPresenterFactory(
  NotificationListView,
  NotificationListPresenter,
  { getNotifications }
);
export default NotificationListFactory;

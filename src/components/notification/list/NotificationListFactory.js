import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NotificationListView } from './NotificationList.js';
import { NotificationListPresenter } from './NotificationListPresenter';

export const NotificationListFactory = ViewPresenterFactory(NotificationListView, NotificationListPresenter);
export default NotificationListFactory;

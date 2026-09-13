import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NotificationBadgeView } from './NotificationBadge.js';
import { NotificationBadgePresenter } from './NotificationBadgePresenter';

export const NotificationBadgeFactory = createViewPresenterFactory(
  NotificationBadgeView,
  NotificationBadgePresenter
);
export default NotificationBadgeFactory;

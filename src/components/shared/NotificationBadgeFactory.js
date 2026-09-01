import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NotificationBadgeView } from './NotificationBadge.js';
import { NotificationBadgePresenter } from './NotificationBadgePresenter';

export const NotificationBadgeFactory = ViewPresenterFactory(NotificationBadgeView, NotificationBadgePresenter);
export default NotificationBadgeFactory;

import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NotificationListView } from './NotificationList.js';
import { NotificationListPresenter } from './NotificationListPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { CommentNotificationFactory } from '@/components/notification/fragments/CommentNotificationFactory.js';
import { PostNotificationFactory } from '@/components/notification/fragments/PostNotificationFactory.js';
import { FollowNotificationFactory } from '../follow-notification/FollowNotificationFactory.js';

const { notification } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  NotificationListView,
  NotificationListPresenter,
  { getNotifications: notification.getNotifications.bind(notification) }
);

export const NotificationListFactory = (props = {}) => baseFactory({
  ...props,
  createCommentNotification: CommentNotificationFactory,
  createFollowNotification: FollowNotificationFactory,
  createPostNotification: PostNotificationFactory,
});

export default NotificationListFactory;

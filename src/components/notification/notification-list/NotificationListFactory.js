import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { NotificationListView } from './NotificationList.js';
import { NotificationListPresenter } from './NotificationListPresenter';
import { getNotifications } from '@/services/data/useNotificationData.js';
import { CommentNotificationFactory } from '@/components/notification/fragments/CommentNotificationFactory.js';
import { PostNotificationFactory } from '@/components/notification/fragments/PostNotificationFactory.js';
import { FollowNotificationFactory } from '../follow-notification/FollowNotificationFactory.js';

const baseFactory = createViewPresenterFactory(
  NotificationListView,
  NotificationListPresenter,
  { getNotifications }
);

export const NotificationListFactory = (props = {}) => baseFactory({
  ...props,
  createCommentNotification: CommentNotificationFactory,
  createFollowNotification: FollowNotificationFactory,
  createPostNotification: PostNotificationFactory,
});

export default NotificationListFactory;

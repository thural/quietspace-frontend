import { BasePresenter } from '@/core/BasePresenter';
import { NotificationUtils } from '@/modules/utils/notification';
import { NotificationType } from '@/api/schemas/notification.js';
import { NotificationCategory } from '@/constants/domainTypes';
import { CommentNotificationView } from '@/components/notification/fragments/CommentNotification.js';
import { FollowNotificationView } from '../follow-notification/FollowNotification.js';
import { PostNotificationView } from '@/components/notification/fragments/PostNotification.js';

const NOTIFICATION_CARD_REGISTRY = {
  [NotificationType.COMMENT_REACTION]: CommentNotificationView,
  [NotificationType.COMMENT_REPLY]: CommentNotificationView,
  [NotificationType.FOLLOW_REQUEST]: FollowNotificationView,
  [NotificationType.POST_REACTION]: PostNotificationView,
  [NotificationType.COMMENT]: PostNotificationView,
  [NotificationType.REPOST]: PostNotificationView,
  [NotificationType.MENTION]: PostNotificationView,
};

function getNotificationCard(notification) {
  const ViewClass = NOTIFICATION_CARD_REGISTRY[notification.type];
  if (!ViewClass) return null;
  return new ViewClass({ notification });
}

export class NotificationListPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      notifications: null,
      isLoading: true,
      error: null,
    };
  }

  onInit(props) {
    this._loadData(props);
  }

  async _loadData(_props) {
    try {
      const pagedData = await this.services.getNotifications();
      this.setState({ notifications: pagedData, isLoading: false, error: null });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setNotifications(nextState.notifications);
    }
  }

  getNotificationCard(notification) {
    return getNotificationCard(notification);
  }

pickFilter() {
    return NotificationUtils.pickNotificationFilter(this.options.props?.category || 'all', NotificationType, NotificationCategory);
}
}

export default NotificationListPresenter;

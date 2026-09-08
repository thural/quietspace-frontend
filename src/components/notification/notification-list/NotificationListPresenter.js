import { BasePresenter } from '@/core/BasePresenter';
import { NotificationUtils } from '@/modules/utils/notification';
import { NotificationType } from '@/api/schemas/notification.js';
import { NotificationCategory } from '@/constants/domainTypes';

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

  getNotificationCardType(notification) {
    const typeMap = {
      [NotificationType.COMMENT_REACTION]: 'comment',
      [NotificationType.COMMENT_REPLY]: 'comment',
      [NotificationType.FOLLOW_REQUEST]: 'follow',
      [NotificationType.POST_REACTION]: 'post',
      [NotificationType.COMMENT]: 'post',
      [NotificationType.REPOST]: 'post',
      [NotificationType.MENTION]: 'post',
    };
    return typeMap[notification.type] || null;
  }

pickFilter() {
    return NotificationUtils.pickNotificationFilter(this.options.props?.category || 'all', NotificationType, NotificationCategory);
}
}

export default NotificationListPresenter;

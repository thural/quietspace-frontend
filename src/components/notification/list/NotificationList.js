import { BaseView } from '@/core/BaseView';
import { InfinateScrollContainerView } from '@/components/shared/InfinateScrollContainer.js';
import { getNotifications } from '@/services/data/useNotificationData.js';
import { pickNotificationFilter } from '@/utils/notificationUtils.js';
import { CommentNotificationView } from '../fragments/CommentNotification.js';
import { FollowNotificationView } from '../fragments/FollowNotification.js';
import { PostNotificationView } from '../fragments/PostNotification.js';
import { NotificationType } from '@/api/schemas/notification.js';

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

export class NotificationListView extends BaseView {
  constructor({ category = 'all' } = {}) {
    super({ category });
    this._pagedData = null;
    this._loaded = false;
    this._loadData();
  }

  async _loadData() {
    try {
      this._pagedData = await getNotifications();
      this._loaded = true;
      if (this.element) this._renderContent();
    } catch (error) {
      if (this.element) {
        this.element.textContent = '';
        const p = document.createElement('p');
        p.textContent = 'Failed to load notifications';
        p.style.cssText = 'text-align:center;padding:2rem;';
        this.element.appendChild(p);
      }
    }
  }

  template() { return `<div class="notification-list"></div>`; }

  render() {
    this.element = document.createElement('div');

    if (this._loaded) {
      this._renderContent();
    } else {
      const p = document.createElement('p');
      p.textContent = 'Loading notifications...';
      p.style.cssText = 'text-align:center;padding:2rem;';
      this.element.appendChild(p);
    }

    return this.element;
  }

  _renderContent() {
    this.element.textContent = '';

    const content = this._pagedData?.pages ? this._pagedData.pages.flatMap(page => page.content) : [];

    if (content.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;padding:2rem;';
      const p = document.createElement('p');
      p.style.cssText = 'text-align:center;margin:0;';
      p.textContent = 'You have no Notifications yet';
      emptyEl.appendChild(p);
      this.element.appendChild(emptyEl);
      return;
    }

    const appliedFilter = pickNotificationFilter(this.props.category || 'all');
    const filtered = content.filter(appliedFilter);

    const childElements = [];
    filtered.forEach(notification => {
      const card = getNotificationCard(notification);
      if (card) {
        const wrapper = document.createElement('div');
        wrapper.appendChild(card.render());
        this.children.push(card);
        childElements.push(wrapper);
      }
    });

    const scroll = new InfinateScrollContainerView({
      hasNextPage: false,
      isFetchingNextPage: false,
      fetchNextPage: null,
      children: childElements
    });
    this.element.appendChild(scroll.render());
    this.children.push(scroll);
  }
}

export function NotificationList(props) {
  const instance = new NotificationListView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default NotificationList;

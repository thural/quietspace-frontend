import { BaseView } from '@/core/BaseView';
import { VirtualListView } from '@/components/shared/VirtualList.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { CommentNotificationView } from '@/components/notification/fragments/CommentNotification.js';
import { FollowNotificationView } from '../follow-notification/FollowNotification.js';
import { PostNotificationView } from '@/components/notification/fragments/PostNotification.js';

const NOTIFICATION_CARD_VIEWS = {
  comment: CommentNotificationView,
  follow: FollowNotificationView,
  post: PostNotificationView,
};

export class NotificationListView extends BaseView {
  constructor({ category = 'all', items = [], hasNextPage = false, isFetchingNextPage = false, fetchNextPage = null, itemHeight = 70 } = {}) {
    super({ category, items, hasNextPage, isFetchingNextPage, fetchNextPage, itemHeight });
    this._category = category;
    this._virtualList = null;
  }

  template() { return `<div class="notification-list"></div>`; }

  setLoading(isLoading) {
    if (isLoading) {
      this.element.textContent = '';
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const p = document.createElement('p');
      p.textContent = 'Failed to load notifications';
      p.style.cssText = 'text-align:center;padding:2rem;';
      this.element.appendChild(p);
    }
  }

  setNotifications(pagedData) {
    this.element.textContent = '';

    const content = pagedData?.pages ? pagedData.pages.flatMap(page => page.content) : [];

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

    const filter = this.presenter.pickFilter();
    const filtered = content.filter(filter);

    const childInstances = [];

    this._virtualList = new VirtualListView({
      items: filtered,
      itemHeight: this.props.itemHeight,
      renderItem: (notification) => {
        const cardType = this.presenter.getNotificationCardType(notification);
        const ViewClass = cardType ? NOTIFICATION_CARD_VIEWS[cardType] : null;
        if (!ViewClass) {
          return { mount: () => {}, destroy: () => {} };
        }
        const card = new ViewClass({ notification });
        childInstances.push(card);
        return {
          mount: (container) => { container.appendChild(card.render()); },
          destroy: () => { card.destroy(); },
        };
      },
      hasNextPage: false,
      isFetchingNextPage: false,
      fetchNextPage: null,
      scrollThreshold: 5,
      bufferSize: 10,
    });

    this.element.appendChild(this._virtualList.render());
    this.children.push(this._virtualList);
  }

  render() {
    this.element = document.createElement('div');
    return this.element;
  }
}

export function NotificationList(props) {
  const instance = new NotificationListView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default NotificationList;

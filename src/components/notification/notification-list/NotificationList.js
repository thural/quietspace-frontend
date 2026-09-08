import { BaseView } from '@/core/BaseView';
import { InfinateScrollContainerView } from '@/components/shared/InfinateScrollContainer.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { CommentNotificationView } from '@/components/notification/fragments/CommentNotification.js';
import { FollowNotificationView } from '../follow-notification/FollowNotification.js';
import { PostNotificationView } from '@/components/notification/fragments/PostNotification.js';

const NOTIFICATION_CARD_VIEWS = {
  comment: CommentNotificationView,
  follow: FollowNotificationView,
  post: PostNotificationView,
};

/**
 * NotificationListView - List of notifications (dumb view)
 * All business logic handled by NotificationListPresenter.
 */
export class NotificationListView extends BaseView {
  constructor({ category = 'all' } = {}) {
    super({ category });
    this._category = category;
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

    const childElements = [];
    filtered.forEach(notification => {
      const cardType = this.presenter.getNotificationCardType(notification);
      const ViewClass = cardType ? NOTIFICATION_CARD_VIEWS[cardType] : null;
      if (ViewClass) {
        const card = new ViewClass({ notification });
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

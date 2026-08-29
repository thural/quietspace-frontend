import InfinateScrollContainer from "@/components/shared/InfinateScrollContainer.js";
import { getNotifications } from "@/services/data/useNotificationData.js";
import { pickNotificationFilter } from "@/utils/notificationUtils.js";
import CommentNotification from "../fragments/CommentNotification.js";
import FollowNotification from "../fragments/FollowNotification.js";
import PostNotification from "../fragments/PostNotification.js";
import { NotificationType } from "@/api/schemas/notification.js";

/**
 * NotificationList - Displays a filtered, paginated list of notifications
 * @param {Object} options
 * @param {string} [options.category] - Filter category
 * @returns {{ mount: Function, destroy: Function }}
 */
export function NotificationList({ category = 'all' } = {}) {
  let root = null;
  let scrollInstance = null;
  let notificationInstances = [];

  return {
    mount(container) {
      root = document.createElement('div');

      getNotifications().then((pagedData) => {
        if (!root) return;

        const content = pagedData?.pages
          ? pagedData.pages.flatMap(page => page.content)
          : [];

        if (content.length === 0) {
          const emptyEl = document.createElement('div');
          emptyEl.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;padding:2rem;';
          const p = document.createElement('p');
          p.style.cssText = 'text-align:center;margin:0;';
          p.textContent = 'You have no Notifications yet';
          emptyEl.appendChild(p);
          root.appendChild(emptyEl);
          return;
        }

        const appliedFilter = pickNotificationFilter(category || 'all');
        const filtered = content.filter(appliedFilter);

        const childElements = [];
        filtered.forEach(notification => {
          const card = getNotificationCard(notification);
          if (card) {
            notificationInstances.push(card);
            const wrapper = document.createElement('div');
            card.mount(wrapper);
            childElements.push(wrapper);
          }
        });

        scrollInstance = InfinateScrollContainer({
          hasNextPage: false,
          isFetchingNextPage: false,
          fetchNextPage: null,
          children: childElements
        });
        scrollInstance.mount(root);
      });

      container.appendChild(root);
      return root;
    },

    destroy() {
      notificationInstances.forEach(i => i.destroy());
      notificationInstances = [];
      scrollInstance?.destroy();
      root?.remove();
      root = null;
      scrollInstance = null;
    }
  };

  function getNotificationCard(notification) {
    const { type } = notification;

    switch (type) {
      case NotificationType.COMMENT_REACTION:
      case NotificationType.COMMENT_REPLY:
        return CommentNotification({ notification });
      case NotificationType.FOLLOW_REQUEST:
        return FollowNotification({ notification });
      case NotificationType.POST_REACTION:
      case NotificationType.COMMENT:
      case NotificationType.REPOST:
      case NotificationType.MENTION:
        return PostNotification({ notification });
      default:
        return null;
    }
  }
}

export default NotificationList;

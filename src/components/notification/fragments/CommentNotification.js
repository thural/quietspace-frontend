import { genNotificationText } from "@/utils/notificationUtils.js";
import NotificationCard from "../base/NotificationCard.js";

/**
 * CommentNotification - Notification for comment-related events
 * @param {Object} options
 * @param {Object} options.notification - Notification data
 * @returns {{ mount: Function, destroy: Function }}
 */
export function CommentNotification({ notification } = {}) {
  let cardInstance = null;

  return {
    mount(container) {
      const handleClick = (event) => {
        event.preventDefault();
        // TODO: navigate to post page
      };

      cardInstance = NotificationCard({
        notification,
        onClick: handleClick,
        text: genNotificationText(notification.type)
      });
      return cardInstance.mount(container);
    },

    destroy() {
      cardInstance?.destroy();
      cardInstance = null;
    }
  };
}

export default CommentNotification;

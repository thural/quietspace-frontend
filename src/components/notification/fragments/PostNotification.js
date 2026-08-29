import { genNotificationText } from "@/utils/notificationUtils.js";
import NotificationCard from "../base/NotificationCard.js";

/**
 * PostNotification - Notification for post-related events (likes, comments, reposts, mentions)
 * @param {Object} options
 * @param {Object} options.notification - Notification data
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PostNotification({ notification } = {}) {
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

export default PostNotification;

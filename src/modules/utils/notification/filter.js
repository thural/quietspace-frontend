import { NotificationType } from "@/api/schemas/notification";
import { NotificationCategory } from "@/constants/domainTypes";

const noFilter = () => true;

const repostFilter = (n) => n.type === NotificationType.REPOST;

const mentionFilter = (n) => n.type === NotificationType.MENTION;

const requestFilter = (n) => n.type === NotificationType.FOLLOW_REQUEST;

const replyFilter = (n) =>
  n.type === NotificationType.COMMENT_REPLY || n.type === NotificationType.COMMENT;

const NOTIFICATION_FILTER_MAP = {
  [NotificationCategory.ALL]: noFilter,
  [NotificationCategory.REPLIES]: replyFilter,
  [NotificationCategory.REPOSTS]: repostFilter,
  [NotificationCategory.REQUESTS]: requestFilter,
  [NotificationCategory.MENTIONS]: mentionFilter,
};

/**
 * Picks the appropriate notification filter based on the specified category.
 * @param {string} category - The filter category
 * @returns {function} The filter function
 */
export function pickNotificationFilter(category) {
  return NOTIFICATION_FILTER_MAP[category] || noFilter;
}
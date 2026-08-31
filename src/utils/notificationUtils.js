import {NotificationType} from "@/api/schemas/notification";
import {NotificationCategory} from "@/constants/domainTypes";

const NOTIFICATION_TEXT_MAP = {
    [NotificationType.POST_REACTION]: "reacted to your post",
    [NotificationType.COMMENT]: "commented on your post",
    [NotificationType.REPOST]: "reposted your post",
    [NotificationType.COMMENT_REPLY]: "replied to your comment",
    [NotificationType.COMMENT_REACTION]: "reacted to your comment",
    [NotificationType.MENTION]: "mentioned you",
};

/**
 * Generates a notification text based on the notification type.
 * @param {string} type - The notification type
 * @returns {string} The notification text
 */
export const genNotificationText = (type) => {
    return NOTIFICATION_TEXT_MAP[type] || "invalid notification type";
};

/**
 * @typedef {"all"|"requests"|"replies"|"reposts"|"mentions"} Category
 */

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
 * @param {Category} category - The filter category
 * @returns {function} The filter function
 */
export const pickNotificationFilter = (category) => {
    return NOTIFICATION_FILTER_MAP[category] || noFilter;
};

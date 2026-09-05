/**
 * Generates a notification text based on the notification type.
 * @param {string} type - The notification type
 * @returns {string} The notification text
 */
export function genNotificationText(type) {
  const NOTIFICATION_TEXT_MAP = {
    POST_REACTION: "reacted to your post",
    COMMENT: "commented on your post",
    REPOST: "reposted your post",
    COMMENT_REPLY: "replied to your comment",
    COMMENT_REACTION: "reacted to your comment",
    MENTION: "mentioned you",
    FOLLOW_REQUEST: "requested to follow you",
    FOLLOW_ACCEPTED: "accepted your follow request",
  };
  return NOTIFICATION_TEXT_MAP[type] || "invalid notification type";
}

/**
 * Gets the icon for a notification type
 * @param {string} type - The notification type
 * @returns {string} The icon name
 */
export function getNotificationIcon(type) {
  const ICON_MAP = {
    POST_REACTION: 'heart',
    COMMENT: 'message',
    REPOST: 'repeat',
    COMMENT_REPLY: 'reply',
    COMMENT_REACTION: 'heart',
    MENTION: 'at',
    FOLLOW_REQUEST: 'user-plus',
    FOLLOW_ACCEPTED: 'user-check',
  };
  return ICON_MAP[type] || 'bell';
}
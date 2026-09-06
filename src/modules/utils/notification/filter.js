/**
 * Creates a notification filter function based on the specified category.
 * Accepts notification type and category enums as parameters to avoid domain imports.
 * @param {string} category - The filter category
 * @param {{ REPOST: string, MENTION: string, FOLLOW_REQUEST: string, COMMENT_REPLY: string, COMMENT: string }} notificationType - Notification type enum
 * @param {{ ALL: string, REPLIES: string, REPOSTS: string, REQUESTS: string, MENTIONS: string }} notificationCategory - Notification category enum
 * @returns {function} The filter function
 */
export function pickNotificationFilter(category, notificationType, notificationCategory) {
  const noFilter = () => true;

  const filters = {
    [notificationCategory.ALL]: noFilter,
    [notificationCategory.REPLIES]: (n) =>
      n.type === notificationType.COMMENT_REPLY || n.type === notificationType.COMMENT,
    [notificationCategory.REPOSTS]: (n) => n.type === notificationType.REPOST,
    [notificationCategory.REQUESTS]: (n) => n.type === notificationType.FOLLOW_REQUEST,
    [notificationCategory.MENTIONS]: (n) => n.type === notificationType.MENTION,
  };

  return filters[category] || noFilter;
}

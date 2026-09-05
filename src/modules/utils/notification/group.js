/**
 * Groups notifications by type
 * @param {Array} notifications - Array of notifications
 * @returns {Object} Notifications grouped by type
 */
export function groupByType(notifications) {
  return notifications.reduce((groups, notification) => {
    const type = notification.type;
    if (!groups[type]) {
      groups[type] = [];
    }
    groups[type].push(notification);
    return groups;
  }, {});
}

/**
 * Sorts notifications by date (newest first)
 * @param {Array} notifications - Array of notifications
 * @returns {Array} Sorted notifications
 */
export function sortByDate(notifications) {
  return [...notifications].sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  );
}

/**
 * Filters notifications by category
 * @param {Array} notifications - Array of notifications
 * @param {string} category - The category to filter by
 * @returns {Array} Filtered notifications
 */
export function filterByCategory(notifications, category) {
  if (category === 'all') return notifications;
  
  const categoryMap = {
    requests: ['FOLLOW_REQUEST'],
    replies: ['COMMENT_REPLY', 'COMMENT'],
    reposts: ['REPOST'],
    mentions: ['MENTION'],
  };
  
  const types = categoryMap[category] || [];
  return notifications.filter(n => types.includes(n.type));
}
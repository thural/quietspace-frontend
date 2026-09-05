/**
 * @typedef {Object} NotificationUtils
 * @property {function(string): string} genNotificationText
 * @property {function(string): string} getNotificationIcon
 * @property {function(Array): Object} groupByType
 * @property {function(Array): Array} sortByDate
 * @property {function(Array, string): Array} filterByCategory
 * @property {function(string): function} pickNotificationFilter
 * @property {function(Object=): NotificationUtils} createMock
 */
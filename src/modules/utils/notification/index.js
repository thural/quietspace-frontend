import { genNotificationText, getNotificationIcon } from './format.js';
import { groupByType, sortByDate, filterByCategory } from './group.js';
import { pickNotificationFilter } from './filter.js';
import { createMockNotificationUtils } from './mock.js';

/** @type {import('./types.js').NotificationUtils} */
export const NotificationUtils = {
  genNotificationText,
  getNotificationIcon,
  groupByType,
  sortByDate,
  filterByCategory,
  pickNotificationFilter,
  createMock: createMockNotificationUtils,
};

export { genNotificationText, getNotificationIcon } from './format.js';
export { groupByType, sortByDate, filterByCategory } from './group.js';
export { pickNotificationFilter } from './filter.js';

export default NotificationUtils;

/**
 * Register NotificationUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerNotificationUtils(registry) {
  registry.register('notificationUtils', NotificationUtils);
}
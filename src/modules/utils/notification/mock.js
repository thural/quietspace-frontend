/**
 * Creates a mock NotificationUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {NotificationUtils}
 */
export function createMockNotificationUtils(overrides = {}) {
  return {
    genNotificationText: vi.fn((type) => `notification: ${type}`),
    getNotificationIcon: vi.fn(() => 'bell'),
    groupByType: vi.fn((notifs) => ({})),
    sortByDate: vi.fn((notifs) => notifs),
    filterByCategory: vi.fn((notifs) => notifs),
    pickNotificationFilter: vi.fn(() => () => true),
    ...overrides,
  };
}
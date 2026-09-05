/**
 * Create a mock NotificationService for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').NotificationService}
 */
export function createMockNotificationService(overrides = {}) {
  return {
    createSocketService: vi.fn(() => ({
      setNotificationSeen: vi.fn(),
      isClientConnected: false,
    })),
    createBadgeService: vi.fn(() => ({
      hasPendingNotification: false,
      hasUnreadChat: false,
    })),
    ...overrides,
  };
}

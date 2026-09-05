/**
 * @typedef {Object} NotificationSocketClient
 * @property {function(string): void} setNotificationSeen - Mark notification as seen
 * @property {function(): boolean} isClientConnected - Check if STOMP client is connected
 */

/**
 * @typedef {Object} NotificationBadge
 * @property {boolean} hasPendingNotification - Whether there are unseen notifications
 * @property {boolean} hasUnreadChat - Whether there are unread chat messages
 */

/**
 * @typedef {Object} NotificationService
 * @property {function(): NotificationSocketClient} createSocketService - Create notification socket service
 * @property {function(): NotificationBadge} createBadgeService - Create notification badge service
 * @property {function(): NotificationService} createMock - Create mock instance
 */

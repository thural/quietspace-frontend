import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/notificationRequests', () => ({
  fetchNotifications: jest.fn(),
  fetchCountOfPendingNotifications: jest.fn(),
}));

jest.unstable_mockModule('@/services/repositories/notificationRepository', () => ({
  notificationRepository: {
    setNotifications: jest.fn(),
    insertNotification: jest.fn(),
    setNotificationSeen: jest.fn(),
    removeNotification: jest.fn(),
    getCachedNotifications: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/fetch', () => ({
  buildPageParams: jest.fn((page, size) => `?page=${page}&size=${size}`),
}));

jest.unstable_mockModule('@/modules/websocket', () => ({
  WebSocketService: {
    isConnected: false,
    onConnectionChange: jest.fn(),
    subscribe: jest.fn(),
    send: jest.fn(),
  },
  STOMP_DESTINATIONS: {
    NOTIFICATION_SEEN: '/app/private/notifications/seen',
    SUB_NOTIFICATIONS: (id) => `/user/${id}/private/notifications`,
    SUB_NOTIFICATIONS_EVENT: (id) => `/user/${id}/private/notifications/event`,
  },
}));

jest.unstable_mockModule('@/workers/payloadParserService', () => ({
  parsePayload: jest.fn().mockResolvedValue({ parsed: {}, results: { notificationEvent: { success: true } } }),
}));
jest.unstable_mockModule('@/services/workers/payloadParserService', () => ({
  parsePayload: jest.fn().mockResolvedValue({ parsed: {}, results: { notificationEvent: { success: true } } }),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  on: jest.fn(),
  EVENT: {
    NOTIFICATION_RECEIVED: 'app:notification:received',
    NOTIFICATION_READ: 'app:notification:read',
  },
}));

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useNotificationStore: { getState: jest.fn(() => ({ setClientMethods: jest.fn() })) },
}));

const notificationRequestsMock = await import('@/api/requests/notificationRequests');
const { notificationRepository } = await import('@/services/repositories/notificationRepository');
const { WebSocketService, STOMP_DESTINATIONS } = await import('@/modules/websocket');
const { notificationService } = await import('@/services/notification/NotificationService.js');
const { DomainErrorCode } = await import('@/services/types');

describe('NotificationService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    notificationService.setGetSignedUser(() => ({ id: 'u1' }));
  });

  describe('getNotifications', () => {
    it('fetches notifications and stores in repository', async () => {
      const mockNotifications = { content: [{ id: 'n1' }] };
      notificationRequestsMock.fetchNotifications.mockResolvedValue(mockNotifications);

      const result = await notificationService.getNotifications(0);

      expect(notificationRequestsMock.fetchNotifications).toHaveBeenCalledWith('?page=0&size=9');
      expect(notificationRepository.setNotifications).toHaveBeenCalledWith(mockNotifications);
      expect(result).toEqual({ success: true, data: mockNotifications });
    });

    it('returns error on network failure', async () => {
      notificationRequestsMock.fetchNotifications.mockRejectedValue(new Error('network'));

      const result = await notificationService.getNotifications(0);

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('countPendingNotifications', () => {
    it('fetches count on success', async () => {
      const mockCount = 3;
      notificationRequestsMock.fetchCountOfPendingNotifications.mockResolvedValue(mockCount);

      const result = await notificationService.countPendingNotifications();

      expect(notificationRequestsMock.fetchCountOfPendingNotifications).toHaveBeenCalled();
      expect(result).toEqual({ success: true, data: mockCount });
    });

    it('returns error on network failure', async () => {
      notificationRequestsMock.fetchCountOfPendingNotifications.mockRejectedValue(new Error('network'));

      const result = await notificationService.countPendingNotifications();

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('createSocketService', () => {
    it('sets up subscriptions and returns client methods when connected', () => {
      WebSocketService.isConnected = true;
      let connectionCallback;
      WebSocketService.onConnectionChange.mockImplementation((cb) => { connectionCallback = cb; });

      const result = notificationService.createSocketService();

      connectionCallback(true);

      expect(result.success).toBe(true);
      expect(result.data).toHaveProperty('setNotificationSeen');
      expect(result.data).toHaveProperty('isClientConnected');
      expect(WebSocketService.subscribe).toHaveBeenCalledWith('/user/u1/private/notifications', expect.any(Function));
      expect(WebSocketService.subscribe).toHaveBeenCalledWith('/user/u1/private/notifications/event', expect.any(Function));
    });

    it('does not subscribe when not connected', () => {
      WebSocketService.isConnected = false;
      let connectionCallback;
      WebSocketService.onConnectionChange.mockImplementation((cb) => { connectionCallback = cb; });

      const result = notificationService.createSocketService();

      connectionCallback(false);

      expect(result.success).toBe(true);
      expect(WebSocketService.subscribe).not.toHaveBeenCalled();
    });
  });

  describe('createBadgeService', () => {
    it('returns badge data getter', () => {
      const result = notificationService.createBadgeService();

      expect(result.success).toBe(true);
      expect(result.data).toHaveProperty('getBadgeData');
      expect(typeof result.data.getBadgeData).toBe('function');
    });
  });

  describe('getBadgeData', () => {
    it('returns hasPendingNotification and hasUnreadChat from cache', async () => {
      const notifications = { pages: [{ content: [{ isSeen: false }, { isSeen: true }] }] };
      notificationRepository.getCachedNotifications.mockReturnValue(notifications);

      const result = await notificationService.getBadgeData();

      expect(result.success).toBe(true);
      expect(result.data.hasPendingNotification).toBe(true);
      expect(result.data.hasUnreadChat).toBe(false);
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => notificationService.destroy()).not.toThrow();
    });
  });
});
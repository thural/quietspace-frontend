import { describe, it, expect, jest } from '@jest/globals';

jest.unstable_mockModule('@/api/queries/useNotificationQueryCache', () => ({
  handleReceivedNotifcation: jest.fn(),
  handleSeenNotification: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(() => ({ id: 'user-1', username: 'alice', role: 'USER' })),
  getSignedUserElseThrow: jest.fn(() => ({ id: 'user-1', username: 'alice', role: 'USER' })),
}));

jest.unstable_mockModule('@/api/schemas/notification', () => ({
  NotificationEventSchema: { safeParse: jest.fn(() => ({ success: false })) },
}));

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useNotificationStore: jest.fn(() => ({ setClientMethods: jest.fn() })),
  useAuthStore: { getState: jest.fn(() => ({ isAuthenticated: true, data: {} })) },
}));

jest.unstable_mockModule('@/modules/websocket', () => ({
  StompService: {
    isConnected: true,
    subscribe: jest.fn(),
    sendMessage: jest.fn(),
    onConnect: jest.fn((cb) => cb()),
  },
  WebSocketService: {
    isConnected: true,
    connect: jest.fn(),
    disconnect: jest.fn(),
    send: jest.fn(),
    subscribe: jest.fn(),
    onConnectionChange: jest.fn((cb) => cb()),
  },
  registerWebSocketService: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useChatQueryCache', () => ({
  getChatsCache: jest.fn(() => [
    { id: 'chat-1', recentMessage: { isSeen: false, senderId: 'user-2' } },
  ]),
}));

jest.unstable_mockModule('@/services/data/useNotificationData', () => ({
  getNotifications: jest.fn(() => ({
    pages: [{ content: [{ isSeen: false }, { isSeen: true }] }],
  })),
}));

const stompServiceMock = await import('@/modules/websocket');
const notificationDataMock = await import('@/services/data/useNotificationData');

const { default: notificationSocketService } = await import('@/services/hook/notification/notificationManager.js');
const { default: notificationService } = await import('@/services/hook/notification/notificationDisplay.js');

describe('notificationSocketService', () => {
  it('should return setNotificationSeen and isClientConnected', () => {
    const result = notificationSocketService();
    expect(typeof result.setNotificationSeen).toBe('function');
    expect(result.isClientConnected).toBe(true);
  });

  it('setNotificationSeen should call WebSocketService.send', () => {
    const result = notificationSocketService();
    result.setNotificationSeen('notif-1');
    const { WebSocketService } = stompServiceMock;
    expect(WebSocketService.send).toHaveBeenCalled();
  });
});

describe('notificationService', () => {
  it('should return hasPendingNotification and hasUnreadChat', () => {
    const result = notificationService();
    expect(typeof result.hasPendingNotification).toBe('boolean');
    expect(typeof result.hasUnreadChat).toBe('boolean');
  });

  it('should detect pending notifications', () => {
    const result = notificationService();
    expect(result.hasPendingNotification).toBe(true);
  });

  it('should detect unread chats', () => {
    const result = notificationService();
    expect(result.hasUnreadChat).toBe(true);
  });

  it('should handle no notifications', () => {
    notificationDataMock.getNotifications.mockReturnValue(undefined);
    const result = notificationService();
    expect(result.hasPendingNotification).toBe(false);
  });
});

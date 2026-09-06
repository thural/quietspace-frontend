import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const onConnectCallbacks = [];
const subscribeCallbacks = [];

jest.unstable_mockModule('@/api/queries/useNotificationQueryCache', () => ({
  handleReceivedNotifcation: jest.fn(),
  handleSeenNotification: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(() => ({ id: 'u1' })),
}));

jest.unstable_mockModule('@/api/schemas/notification', () => ({
  NotificationEventSchema: { safeParse: jest.fn() },
}));

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useNotificationStore: jest.fn(() => ({ setClientMethods: jest.fn() })),
}));

jest.unstable_mockModule('@/modules/websocket', () => ({
  StompService: {
    isConnected: true,
    onConnect: (cb) => { onConnectCallbacks.push(cb); return jest.fn(); },
    subscribe: (dest, cb) => { subscribeCallbacks.push(cb); return 'sub'; },
    sendMessage: jest.fn(),
  },
  WebSocketService: {
    isConnected: true,
    connect: jest.fn(),
    disconnect: jest.fn(),
    send: jest.fn(),
    subscribe: (dest, cb) => { subscribeCallbacks.push(cb); return jest.fn(); },
    onConnectionChange: (cb) => { onConnectCallbacks.push(cb); return jest.fn(); },
  },
  registerWebSocketService: jest.fn(),
}));

jest.unstable_mockModule('@/constants/stompPaths', () => ({
  STOMP_DESTINATIONS: { SUB_NOTIFICATIONS: () => '/sub/n', SUB_NOTIFICATIONS_EVENT: () => '/sub/ne' },
}));

 jest.unstable_mockModule('@/core/EventBus', () => ({
   emit: jest.fn(),
   on: jest.fn(),
   EVENT: {
     NOTIFICATION_RECEIVED: 'app:notification:received',
     NOTIFICATION_READ: 'app:notification:read',
     NOTIFICATION_SEEN_REQUESTED: 'app:notification:seenRequested',
   },
 }));

const notificationCacheMock = await import('@/api/queries/useNotificationQueryCache');
const schemaMock = await import('@/api/schemas/notification');
const { emit, on, EVENT } = await import('@/core/EventBus');
const { default: notificationSocketService } = await import('@/services/hook/notification/notificationManager.js');

describe('notificationSocketService EventBus broadcasts', () => {
  beforeEach(() => {
    emit.mockClear();
    onConnectCallbacks.length = 0;
    subscribeCallbacks.length = 0;
    notificationCacheMock.handleReceivedNotifcation.mockClear();
    notificationCacheMock.handleSeenNotification.mockClear();
    schemaMock.NotificationEventSchema.safeParse.mockReset();
  });

  it('emits NOTIFICATION_RECEIVED for a non-event notification message', () => {
    schemaMock.NotificationEventSchema.safeParse.mockReturnValue({ success: false });

    notificationSocketService();
    onConnectCallbacks.forEach(cb => cb());
    const onSubscribe = subscribeCallbacks[0];
    expect(onSubscribe).toBeDefined();

    const body = { id: 'n1', content: 'hello' };
    onSubscribe({ body: JSON.stringify(body) });

    expect(notificationCacheMock.handleReceivedNotifcation).toHaveBeenCalledWith(body);
    expect(emit).toHaveBeenCalledWith(EVENT.NOTIFICATION_RECEIVED, expect.objectContaining({ notification: body }));
  });

  it('emits NOTIFICATION_READ for a seen-notification event', () => {
    schemaMock.NotificationEventSchema.safeParse.mockReturnValue({ success: true });

    notificationSocketService();
    onConnectCallbacks.forEach(cb => cb());
    const onSubscribe = subscribeCallbacks[0];

    const body = { id: 'n2', seen: true };
    onSubscribe({ body: JSON.stringify(body) });

    expect(notificationCacheMock.handleSeenNotification).toHaveBeenCalledWith(body);
    expect(emit).toHaveBeenCalledWith(EVENT.NOTIFICATION_READ, expect.objectContaining({ notification: body }));
  });

  it('subscribes to NOTIFICATION_SEEN_REQUESTED to mark a card seen', () => {
    notificationSocketService();

    const seenHandler = on.mock.calls.find((c) => c[0] === EVENT.NOTIFICATION_SEEN_REQUESTED)?.[1];
    expect(seenHandler).toBeDefined();
    // Should not throw and should not call emit for an unknown id
    expect(() => seenHandler({ detail: { notificationId: 'n3' } })).not.toThrow();
  });
});

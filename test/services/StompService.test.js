import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';
import { EVENT, on } from '@/core/EventBus';

const fakeClient = {
  heartbeat: { outgoing: 0, incoming: 0 },
  connect: jest.fn(),
  disconnect: jest.fn((cb) => cb && cb()),
  subscribe: jest.fn(() => ({ id: 'sub' })),
  send: jest.fn(),
  unsubscribe: jest.fn(),
};

jest.unstable_mockModule('sockjs-client', () => ({
  default: class {
    constructor() {}
  },
}));

jest.unstable_mockModule('stompjs', () => ({
  over: () => fakeClient,
}));

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useAuthStore: {
    getState: () => ({ isAuthenticated: true, data: { accessToken: 'token' } }),
  },
}));

const { StompService } = await import('@/services/socket/StompService.js');

describe('StompService', () => {
  beforeEach(() => {
    fakeClient.connect.mockClear();
    fakeClient.disconnect.mockClear();
    StompService.disconnect();
  });

  afterEach(() => {
    StompService.disconnect();
    jest.useRealTimers();
  });

  it('emits STOMP_CONNECTED with a timestamp and resets reconnectAttempts on success', () => {
    let connectedDetail = null;
    const unsub = on(EVENT.STOMP_CONNECTED, (e) => { connectedDetail = e.detail; });

    StompService.connect();

    // Drive the stompjs connect success callback
    const successCb = fakeClient.connect.mock.calls[0][1];
    successCb({});

    expect(connectedDetail).not.toBeNull();
    expect(typeof connectedDetail.timestamp).toBe('number');
    expect(StompService.reconnectAttempts).toBe(0);

    unsub();
  });

  it('emits STOMP_RECONNECTING with delay and attempt, incrementing reconnectAttempts', () => {
    let reconnectingDetail = null;
    const unsub = on(EVENT.STOMP_RECONNECTING, (e) => { reconnectingDetail = e.detail; });

    StompService.connect();
    const errorCb = fakeClient.connect.mock.calls[0][2];

    // Trigger a connection error -> schedules a reconnect (attempt 1)
    errorCb(new Error('boom'));

    expect(StompService.reconnectAttempts).toBe(1);
    expect(reconnectingDetail).not.toBeNull();
    expect(reconnectingDetail.attempt).toBe(1);
    expect(typeof reconnectingDetail.delay).toBe('number');

    unsub();
  });

  it('emits STOMP_DISCONNECTED with reason explicit on disconnect', () => {
    let disconnectedDetail = null;
    const unsub = on(EVENT.STOMP_DISCONNECTED, (e) => { disconnectedDetail = e.detail; });

    StompService.connect();
    const successCb = fakeClient.connect.mock.calls[0][1];
    successCb({});
    StompService.disconnect();

    expect(disconnectedDetail).not.toBeNull();
    expect(disconnectedDetail.reason).toBe('explicit');

    unsub();
  });
});

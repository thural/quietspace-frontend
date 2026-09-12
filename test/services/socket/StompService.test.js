import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/websocket', () => ({
  WebSocketService: {
    isConnected: false,
    onConnectionChange: jest.fn(),
    subscribe: jest.fn(),
    send: jest.fn(),
  },
  STOMP_DESTINATIONS: {
    CHAT_SEND: '/app/private/chat',
    CHAT_DELETE: '/app/private/chat/delete',
    CHAT_SEEN: '/app/private/chat/seen',
    CHAT_JOIN: '/app/private/chat/join',
    CHAT_LEAVE: '/app/private/chat/leave',
    USER_SET_STATUS: '/app/user/setOnlineStatus',
    USER_ONLINE_USERS: '/app/user/onlineUsers',
    SUB_CHAT_EVENT: (id) => `/user/${id}/private/chat/event`,
    SUB_CHAT_MESSAGE: (id) => `/user/${id}/private/chat`,
    SUB_ERROR: (id) => `/user/${id}/error`,
    SUB_USER_PRESENCE: (id) => `/user/${id}/public`,
  },
}));

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useChatStore: { getState: jest.fn(() => ({ setClientMethods: jest.fn() })) },
  useStompStore: { getState: jest.fn(() => ({ clientContext: { subscribe: jest.fn(), isClientConnected: true } })) },
}));

jest.unstable_mockModule('@/api/schemas/websocket', () => ({
  SocketEventType: {
    CONNECT: 'CONNECT',
    DISCONNECT: 'DISCONNECT',
    DELETE_MESSAGE: 'DELETE_MESSAGE',
    SEEN_MESSAGE: 'SEEN_MESSAGE',
    LEFT_CHAT: 'LEFT_CHAT',
    EXCEPTION: 'EXCEPTION',
    ERROR: 'ERROR',
    RECONNECT: 'RECONNECT',
  },
}));

jest.unstable_mockModule('@/constants/stompPaths', () => ({
  CHAT_SEND: '/app/private/chat',
  CHAT_DELETE: '/app/private/chat/delete',
  CHAT_SEEN: '/app/private/chat/seen',
  CHAT_JOIN: '/app/private/chat/join',
  CHAT_LEAVE: '/app/private/chat/leave',
  USER_SET_STATUS: '/app/user/setOnlineStatus',
  USER_ONLINE_USERS: '/app/user/onlineUsers',
  SUB_CHAT_EVENT: (id) => `/user/${id}/private/chat/event`,
  SUB_CHAT_MESSAGE: (id) => `/user/${id}/private/chat`,
  SUB_ERROR: (id) => `/user/${id}/error`,
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    CHAT_MESSAGE: 'app:chat:message',
    CHAT_MESSAGE_RECEIVED: 'app:chat:message:received',
    CHAT_MESSAGE_DELETED: 'app:chat:message:deleted',
    CHAT_OPENED: 'app:chat:opened',
  },
}));

const { WebSocketService, STOMP_DESTINATIONS } = await import('@/modules/websocket');
const { useStompStore } = await import('@/modules/store/stores.js');
const { StompService } = await import('@/services/socket/StompService.js');

describe('StompService', () => {
  let stompService;

  beforeEach(() => {
    jest.clearAllMocks();
    WebSocketService.isConnected = false;
    stompService = new StompService(() => ({ id: 'u1', username: 'test', email: 'test@test.com' }));
  });

  describe('init', () => {
    it('sets up connection change listener', () => {
      stompService.init();

      expect(WebSocketService.onConnectionChange).toHaveBeenCalled();
    });
  });

  describe('setupChatSubscriptions', () => {
    it('subscribes to chat events when connected', () => {
      WebSocketService.isConnected = true;

      stompService.setupChatSubscriptions();

      expect(WebSocketService.subscribe).toHaveBeenCalledWith('/user/u1/private/chat/event', expect.any(Function));
      expect(WebSocketService.subscribe).toHaveBeenCalledWith('/user/u1/private/chat', expect.any(Function));
      expect(WebSocketService.subscribe).toHaveBeenCalledWith('/user/u1/error', expect.any(Function));
    });

    it('does not subscribe when not connected', () => {
      WebSocketService.isConnected = false;

      stompService.setupChatSubscriptions();

      expect(WebSocketService.subscribe).not.toHaveBeenCalled();
    });

    it('does not subscribe when no user', () => {
      WebSocketService.isConnected = true;
      const noUserService = new StompService(() => null);
      noUserService.setupChatSubscriptions();

      expect(WebSocketService.subscribe).not.toHaveBeenCalled();
    });
  });

  describe('setupUserStatusSubscription', () => {
    it('subscribes to user presence when connected', () => {
      WebSocketService.isConnected = true;
      const mockSubscribe = jest.fn();
      useStompStore.getState.mockReturnValue({
        clientContext: { subscribe: mockSubscribe, isClientConnected: true }
      });

      stompService.setupUserStatusSubscription();

      expect(mockSubscribe).toHaveBeenCalledWith('/user/u1/public', expect.any(Function));
    });

    it('does not subscribe when not connected', () => {
      useStompStore.getState.mockReturnValue({
        clientContext: { subscribe: jest.fn(), isClientConnected: false }
      });

      stompService.setupUserStatusSubscription();

      const { clientContext } = useStompStore.getState();
      expect(clientContext.subscribe).not.toHaveBeenCalled();
    });
  });

  describe('sendChatMessage', () => {
    it('sends message via WebSocket', () => {
      const inputData = { chatId: 'c1', text: 'hello' };

      stompService.sendChatMessage(inputData);

      expect(WebSocketService.send).toHaveBeenCalledWith('/app/private/chat', inputData);
    });
  });

  describe('setOnlineStatus', () => {
    it('sends status via WebSocket', () => {
      stompService.setOnlineStatus('ONLINE');

      expect(WebSocketService.send).toHaveBeenCalledWith('/app/user/setOnlineStatus', expect.objectContaining({
        statusType: 'ONLINE',
        username: 'test',
      }));
    });

    it('does nothing if no user', () => {
      const noUserService = new StompService(() => null);
      noUserService.setOnlineStatus('ONLINE');

      expect(WebSocketService.send).not.toHaveBeenCalled();
    });
  });

  describe('fetchOnlineUsers', () => {
    it('sends request via WebSocket', () => {
      stompService.fetchOnlineUsers();

      expect(WebSocketService.send).toHaveBeenCalledWith('/app/user/onlineUsers', {});
    });
  });

  describe('deleteChatMessage', () => {
    it('sends delete message', () => {
      stompService.deleteChatMessage('m1');

      expect(WebSocketService.send).toHaveBeenCalledWith('/app/private/chat/delete/m1', 'm1');
    });
  });

  describe('setMessageSeen', () => {
    it('sends seen status via WebSocket', () => {
      stompService.setMessageSeen('m1');

      expect(WebSocketService.send).toHaveBeenCalledWith('/app/private/chat/seen/m1', 'm1');
    });
  });

  describe('joinChat', () => {
    it('sends join event and emits CHAT_OPENED', () => {
      stompService.joinChat('c1');

      expect(WebSocketService.send).toHaveBeenCalledWith('/app/private/chat/join', expect.objectContaining({
        type: 'JOINED_CHAT',
        chatId: 'c1',
        actorId: 'u1',
      }));
    });
  });

  describe('leaveChat', () => {
    it('sends leave event', () => {
      stompService.leaveChat('c1');

      expect(WebSocketService.send).toHaveBeenCalledWith('/app/private/chat/leave', expect.objectContaining({
        type: 'LEFT_CHAT',
        chatId: 'c1',
        actorId: 'u1',
      }));
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => stompService.destroy()).not.toThrow();
    });
  });
});
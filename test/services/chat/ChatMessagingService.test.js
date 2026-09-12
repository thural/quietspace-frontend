import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/repositories/chatRepository', () => ({
  chatRepository: {
    getCachedChats: jest.fn(),
    insertMessage: jest.fn(),
    insertInitChatCache: jest.fn(),
    updateChatCache: jest.fn(),
  },
}));

jest.unstable_mockModule('@/services/user/UserService', () => ({
  userService: {
    getCurrentUser: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/websocket', () => ({
  WebSocketService: {
    send: jest.fn(),
    isConnected: true,
    onConnectionChange: jest.fn(),
    subscribe: jest.fn(),
    unsubscribe: jest.fn(),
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

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    CHAT_MESSAGE: 'app:chat:message',
    CHAT_MESSAGE_RECEIVED: 'app:chat:message:received',
    CHAT_MESSAGE_DELETED: 'app:chat:message:deleted',
    CHAT_OPENED: 'app:chat:opened',
  },
}));

jest.unstable_mockModule('@/api/schemas/websocket', () => ({
  SocketEventType: {
    CONNECT: 'CONNECT',
    DISCONNECT: 'DISCONNECT',
    DELETE_MESSAGE: 'DELETE_MESSAGE',
    SEEN_MESSAGE: 'SEEN_MESSAGE',
    LEFT_CHAT: 'LEFT_CHAT',
    EXCEPTION: 'EXCEPTION',
    JOINED_CHAT: 'JOINED_CHAT',
  },
}));

const { chatRepository } = await import('@/services/repositories/chatRepository');
const { WebSocketService, STOMP_DESTINATIONS } = await import('@/modules/websocket');
const { chatMessagingService } = await import('@/services/chat/ChatMessagingService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('ChatMessagingService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    chatMessagingService.setUserService({
      getCurrentUser: jest.fn().mockResolvedValue({ success: true, data: { id: 'u1', username: 'test', email: 'test@test.com' } })
    });
    chatMessagingService.setChatService({
      createChat: jest.fn().mockResolvedValue({ success: true, data: { id: 'c1' } })
    });
  });

  describe('findOrCreateChat', () => {
    it('returns existing chat id if chat exists', async () => {
      chatRepository.getCachedChats.mockReturnValue([{ id: 'c1', members: [{ id: 'u2' }] }]);

      const result = await chatMessagingService.findOrCreateChat('u2', 'hello');

      expect(result.success).toBe(true);
      expect(result.data.chatId).toBe('c1');
      expect(result.data.createChatRequestBody).toBeNull();
    });

    it('returns createChatRequestBody if chat does not exist', async () => {
      chatRepository.getCachedChats.mockReturnValue([]);

      const result = await chatMessagingService.findOrCreateChat('u3', 'hello', true);

      expect(result.success).toBe(true);
      expect(result.data.chatId).toBeUndefined();
      expect(result.data.createChatRequestBody).toEqual({
        isGroupChat: true,
        recipientId: 'u3',
        text: 'hello',
        userIds: ['u1', 'u3'],
      });
    });

    it('returns error when user not authenticated', async () => {
      chatMessagingService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: false, error: 'No user', code: 'UNAUTHORIZED' })
      });

      const result = await chatMessagingService.findOrCreateChat('u2', 'hello');

      expect(result.success).toBe(false);
      expect(result.code).toBe('UNAUTHORIZED');
    });
  });

  describe('sendMessage', () => {
    it('sends message via WebSocket if chat exists', async () => {
      const mockChats = [{ id: 'c1', members: [{ id: 'u2' }] }];
      chatRepository.getCachedChats.mockReturnValue(mockChats);

      const result = await chatMessagingService.sendMessage({ recipientId: 'u2', text: 'hello', postId: 'p1' });

      expect(result.success).toBe(true);
      expect(WebSocketService.send).toHaveBeenCalledTimes(2);
      expect(WebSocketService.send).toHaveBeenCalledWith(
        '/app/private/chat',
        { chatId: 'c1', senderId: 'u1', recipientId: 'u2', text: 'hello' }
      );
      expect(WebSocketService.send).toHaveBeenCalledWith(
        '/app/private/chat',
        { chatId: 'c1', senderId: 'u1', recipientId: 'u2', text: '##MP## p1' }
      );
    });

    it('creates chat and sends message if chat does not exist', async () => {
      chatRepository.getCachedChats.mockReturnValue([]);
      chatMessagingService.setChatService({
        createChat: jest.fn().mockResolvedValue({ success: true, data: { id: 'c1' } })
      });

      const result = await chatMessagingService.sendMessage({ recipientId: 'u3', text: 'hello' });

      expect(result.success).toBe(true);
    });

    it('returns error when user not authenticated', async () => {
      chatMessagingService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: false, error: 'No user', code: 'UNAUTHORIZED' })
      });

      const result = await chatMessagingService.sendMessage({ recipientId: 'u3', text: 'hello' });

      expect(result.success).toBe(false);
      expect(result.code).toBe('UNAUTHORIZED');
    });
  });

  describe('setOnlineStatus', () => {
    it('sends status via WebSocket', async () => {
      const result = await chatMessagingService.setOnlineStatus('ONLINE');

      expect(result.success).toBe(true);
      expect(WebSocketService.send).toHaveBeenCalledWith(
        '/app/user/setOnlineStatus',
        expect.objectContaining({ statusType: 'ONLINE' })
      );
    });

    it('returns error when user not authenticated', async () => {
      chatMessagingService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: false, error: 'No user', code: 'UNAUTHORIZED' })
      });

      const result = await chatMessagingService.setOnlineStatus('ONLINE');

      expect(result.success).toBe(false);
      expect(result.code).toBe('UNAUTHORIZED');
    });
  });

  describe('fetchOnlineUsers', () => {
    it('sends request via WebSocket', async () => {
      const result = await chatMessagingService.fetchOnlineUsers();

      expect(result.success).toBe(true);
      expect(WebSocketService.send).toHaveBeenCalledWith('/app/user/onlineUsers', {});
    });
  });

  describe('deleteChatMessage', () => {
    it('sends delete message via WebSocket', async () => {
      const result = await chatMessagingService.deleteChatMessage('m1');

      expect(result.success).toBe(true);
      expect(WebSocketService.send).toHaveBeenCalledWith('/app/private/chat/delete/m1', 'm1');
    });
  });

  describe('setMessageSeen', () => {
    it('sends seen status via WebSocket', async () => {
      const result = await chatMessagingService.setMessageSeen('m1');

      expect(result.success).toBe(true);
      expect(WebSocketService.send).toHaveBeenCalledWith('/app/private/chat/seen/m1', 'm1');
    });
  });

  describe('joinChat', () => {
    it('sends join chat event via WebSocket', async () => {
      const result = await chatMessagingService.joinChat('c1');

      expect(result.success).toBe(true);
      expect(WebSocketService.send).toHaveBeenCalledWith(
        '/app/private/chat/join',
        expect.objectContaining({ type: 'JOINED_CHAT', chatId: 'c1' })
      );
    });

    it('returns error when user not authenticated', async () => {
      chatMessagingService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: false, error: 'No user', code: 'UNAUTHORIZED' })
      });

      const result = await chatMessagingService.joinChat('c1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('UNAUTHORIZED');
    });
  });

  describe('leaveChat', () => {
    it('sends leave chat event via WebSocket', async () => {
      const result = await chatMessagingService.leaveChat('c1');

      expect(result.success).toBe(true);
      expect(WebSocketService.send).toHaveBeenCalledWith(
        '/app/private/chat/leave',
        expect.objectContaining({ type: 'LEFT_CHAT', chatId: 'c1' })
      );
    });

    it('returns error when user not authenticated', async () => {
      chatMessagingService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: false, error: 'No user', code: 'UNAUTHORIZED' })
      });

      const result = await chatMessagingService.leaveChat('c1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('UNAUTHORIZED');
    });
  });

  describe('setupSubscriptions', () => {
    it('subscribes to chat events when connected', async () => {
      WebSocketService.isConnected = true;

      const result = await chatMessagingService.setupSubscriptions(jest.fn(), jest.fn());

      expect(result.success).toBe(true);
      expect(WebSocketService.subscribe).toHaveBeenCalledWith('/user/u1/private/chat/event', expect.any(Function));
      expect(WebSocketService.subscribe).toHaveBeenCalledWith('/user/u1/private/chat', expect.any(Function));
      expect(WebSocketService.subscribe).toHaveBeenCalledWith('/user/u1/error', expect.any(Function));
    });

    it('returns error when not connected', async () => {
      WebSocketService.isConnected = false;

      const result = await chatMessagingService.setupSubscriptions(jest.fn(), jest.fn());

      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });

    it('returns error when user not authenticated', async () => {
      WebSocketService.isConnected = true;
      chatMessagingService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: false, error: 'No user', code: 'UNAUTHORIZED' })
      });

      const result = await chatMessagingService.setupSubscriptions(jest.fn(), jest.fn());

      expect(result.success).toBe(false);
      expect(result.code).toBe('UNAUTHORIZED');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => chatMessagingService.destroy()).not.toThrow();
    });
  });
});

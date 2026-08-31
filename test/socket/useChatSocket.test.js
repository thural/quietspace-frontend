import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(() => ({ id: 'u1', email: 'a@b.com', username: 'alice' })),
}));

jest.unstable_mockModule('@/api/queries/useChatQueryCache', () => ({
  deleteMessageCache: jest.fn(),
  insertMessageCache: jest.fn(),
  setMessageSeenCache: jest.fn(),
  updateChatCache: jest.fn(),
  removeChatCache: jest.fn(),
}));

jest.unstable_mockModule('@/services/store/zustand.js', () => {
  const setClientMethods = jest.fn();
  return ({
    useChatStore: { getState: jest.fn(() => ({ setClientMethods })) },
  });
});

jest.unstable_mockModule('@/services/socket/StompService.js', () => ({
  StompService: {
    isConnected: true,
    sendMessage: jest.fn(),
    subscribe: jest.fn(() => 'sub'),
    onConnect: jest.fn(),
  },
}));

jest.unstable_mockModule('@/constants/stompPaths', () => ({
  STOMP_DESTINATIONS: {
    CHAT_SEND: '/chat/send',
    CHAT_DELETE: '/chat/delete',
    CHAT_JOIN: '/chat/join',
    CHAT_SEEN: '/chat/seen',
    CHAT_LEAVE: '/chat/leave',
    USER_SET_STATUS: '/user/status',
    USER_ONLINE_USERS: '/user/online',
    SUB_CHAT_EVENT: () => '/sub/chat/event',
    SUB_CHAT_MESSAGE: () => '/sub/chat/message',
    SUB_ERROR: () => '/sub/error',
  },
}));

jest.unstable_mockModule('@/api/schemas/websocket', () => ({
  SocketEventType: { JOINED_CHAT: 'joined', CONNECT: 'connect', DISCONNECT: 'disconnect', DELETE_MESSAGE: 'delete', SEEN_MESSAGE: 'seen', LEFT_CHAT: 'left', EXCEPTION: 'exception' },
}));

jest.unstable_mockModule('@/api/schemas/chat', () => ({
  ChatEventSchema: { parse: jest.fn(), safeParse: jest.fn(() => ({ success: false })) },
  MessageResponseSchema: { safeParse: jest.fn(() => ({ success: true })) },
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

const { emit, EVENT } = await import('@/core/EventBus');
const { useChatSocket } = await import('@/services/socket/useChatSocket.js');
const { StompService } = await import('@/services/socket/StompService.js');
const { useChatStore } = await import('@/services/store/zustand.js');
const chatStoreSetClientMethods = useChatStore.getState().setClientMethods;

const {
  sendChatMessage,
  deleteChatMessage,
  joinChat,
  leaveChat,
  setOnlineStatus,
  fetchOnlineUsers,
  setMessageSeen,
  setup,
} = useChatSocket;

describe('useChatSocket', () => {
  beforeEach(() => {
    emit.mockClear();
    StompService.sendMessage.mockClear();
    StompService.subscribe.mockClear();
    chatStoreSetClientMethods.mockClear();
  });

  describe('lifecycle broadcasts', () => {
    it('sendChatMessage emits CHAT_MESSAGE and optimistic CHAT_MESSAGE_RECEIVED', () => {
      const input = { id: 'm1', chatId: 'c1', content: 'hi' };
      sendChatMessage(input);

      expect(emit).toHaveBeenCalledWith(EVENT.CHAT_MESSAGE, expect.objectContaining({ message: input }));
      expect(emit).toHaveBeenCalledWith(EVENT.CHAT_MESSAGE_RECEIVED, expect.objectContaining({ message: expect.objectContaining({ isSelf: true }) }));
    });

    it('deleteChatMessage emits CHAT_MESSAGE_DELETED', () => {
      deleteChatMessage('m1');
      expect(emit).toHaveBeenCalledWith(EVENT.CHAT_MESSAGE_DELETED, { messageId: 'm1', isSelf: true });
    });

    it('joinChat emits CHAT_OPENED', () => {
      joinChat('c1');
      expect(emit).toHaveBeenCalledWith(EVENT.CHAT_OPENED, expect.objectContaining({ chatId: 'c1' }));
    });
  });

  describe('message dispatch', () => {
    it('sends chat message via StompService', () => {
      sendChatMessage({ chatId: 'c1', content: 'hi' });
      expect(StompService.sendMessage).toHaveBeenCalledWith('/chat/send', { chatId: 'c1', content: 'hi' });
    });

    it('deletes chat message via StompService', () => {
      deleteChatMessage('m1');
      expect(StompService.sendMessage).toHaveBeenCalledWith('/chat/delete/m1', 'm1');
    });

    it('marks message seen via StompService', () => {
      setMessageSeen('m1');
      expect(StompService.sendMessage).toHaveBeenCalledWith('/chat/seen/m1', 'm1');
    });

    it('leaves chat via StompService', () => {
      leaveChat('c1');
      expect(StompService.sendMessage).toHaveBeenCalledWith('/chat/leave', expect.objectContaining({ type: 'left', chatId: 'c1' }));
    });

    it('sets online status via StompService', () => {
      setOnlineStatus('online');
      expect(StompService.sendMessage).toHaveBeenCalledWith('/user/status', expect.objectContaining({ statusType: 'online' }));
    });

    it('fetches online users via StompService', () => {
      fetchOnlineUsers();
      expect(StompService.sendMessage).toHaveBeenCalledWith('/user/online', {});
    });
  });

  describe('setup', () => {
    it('registers subscriptions when connected and user exists', () => {
      setup();
      expect(StompService.subscribe).toHaveBeenCalledTimes(3);
      expect(chatStoreSetClientMethods).toHaveBeenCalled();
    });

    it('does not register subscriptions when not connected', () => {
      StompService.isConnected = false;
      setup();
      expect(StompService.subscribe).not.toHaveBeenCalled();
    });
  });
});

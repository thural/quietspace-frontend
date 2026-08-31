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

jest.unstable_mockModule('@/services/store/zustand.js', () => ({
  useChatStore: { getState: jest.fn(() => ({ setClientMethods: jest.fn() })) },
}));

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
  },
}));

jest.unstable_mockModule('@/api/schemas/websocket', () => ({
  SocketEventType: { JOINED_CHAT: 'joined', CONNECT: 'connect', DISCONNECT: 'disconnect' },
}));

jest.unstable_mockModule('@/api/schemas/chat', () => ({
  ChatEventSchema: { parse: jest.fn(), safeParse: jest.fn(() => ({ success: true })) },
  MessageResponseSchema: { safeParse: jest.fn(() => ({ success: false })) },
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
const { sendChatMessage, deleteChatMessage, joinChat } = await import('@/services/socket/useChatSocket.js');

describe('useChatSocket lifecycle broadcasts', () => {
  beforeEach(() => emit.mockClear());

  it('sendChatMessage emits CHAT_MESSAGE and an optimistic CHAT_MESSAGE_RECEIVED', () => {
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

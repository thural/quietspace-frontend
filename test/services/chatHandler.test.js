import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/queries/useChatQueryCache', () => ({
  deleteMessageCache: jest.fn(),
  insertMessageCache: jest.fn(),
  setMessageSeenCache: jest.fn(),
  updateChatCache: jest.fn(),
  removeChatCache: jest.fn(),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    CHAT_MESSAGE_RECEIVED: 'app:chat:message:received',
    CHAT_MESSAGE_DELETED: 'app:chat:message:deleted',
    CHAT_MESSAGE_SEEN: 'app:chat:message:seen',
    CHAT_LEFT: 'app:chat:left',
    USER_ONLINE: 'app:user:online',
    USER_OFFLINE: 'app:user:offline',
  },
}));

const chatCacheMock = await import('@/api/queries/useChatQueryCache');
const { emit, EVENT } = await import('@/core/EventBus');
const { default: chatHandler } = await import('@/services/hook/chat/chatHandler.js');

describe('chatHandler EventBus broadcasts', () => {
  beforeEach(() => emit.mockClear());

  it('hadnleRecievedMessage emits CHAT_MESSAGE_RECEIVED', () => {
    const handlers = chatHandler();
    const messageBody = { id: 'm1', chatId: 'c1', content: 'hi' };
    handlers.hadnleRecievedMessage(messageBody);

    expect(chatCacheMock.insertMessageCache).toHaveBeenCalledWith(messageBody);
    expect(chatCacheMock.updateChatCache).toHaveBeenCalledWith(messageBody);
    expect(emit).toHaveBeenCalledWith(EVENT.CHAT_MESSAGE_RECEIVED, expect.objectContaining({ message: messageBody }));
  });

  it('handleDeleteMessage emits CHAT_MESSAGE_DELETED', () => {
    const handlers = chatHandler();
    handlers.handleDeleteMessage({ id: 'm1', chatId: 'c1' });

    expect(chatCacheMock.deleteMessageCache).toHaveBeenCalled();
    expect(emit).toHaveBeenCalledWith(EVENT.CHAT_MESSAGE_DELETED, { messageId: 'm1', chatId: 'c1' });
  });

  it('handleSeenMessage emits CHAT_MESSAGE_SEEN', () => {
    const handlers = chatHandler();
    handlers.handleSeenMessage({ id: 'm1', actorId: 'u1' });

    expect(chatCacheMock.setMessageSeenCache).toHaveBeenCalled();
    expect(emit).toHaveBeenCalledWith(EVENT.CHAT_MESSAGE_SEEN, { messageId: 'm1', seenBy: 'u1' });
  });

  it('handleLeftChat emits CHAT_LEFT', () => {
    const handlers = chatHandler();
    handlers.handleLeftChat({ chatId: 'c1', actorId: 'u1' });

    expect(chatCacheMock.removeChatCache).toHaveBeenCalled();
    expect(emit).toHaveBeenCalledWith(EVENT.CHAT_LEFT, { chatId: 'c1', userId: 'u1' });
  });

  it('handleOnlineUser emits USER_ONLINE on CONNECT and USER_OFFLINE on DISCONNECT', () => {
    const handlers = chatHandler();
    handlers.handleOnlineUser({ type: 'CONNECT', actorId: 'u1' });
    handlers.handleOnlineUser({ type: 'DISCONNECT', actorId: 'u2' });

    expect(emit).toHaveBeenCalledWith(EVENT.USER_ONLINE, { userId: 'u1' });
    expect(emit).toHaveBeenCalledWith(EVENT.USER_OFFLINE, { userId: 'u2' });
  });
});

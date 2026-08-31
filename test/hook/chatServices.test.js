import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/core/queryCache', () => ({
  invalidateQueries: jest.fn(),
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
  removeQueryData: jest.fn(),
}));

jest.unstable_mockModule('@/services/store/zustand', () => ({
  useAuthStore: {
    getState: jest.fn(() => ({ data: { userId: 'user-1' } })),
  },
  useChatStore: {
    getState: jest.fn(() => ({ clientMethods: { sendChatMessage: jest.fn(), isClientConnected: true, deleteChatMessage: jest.fn() } })),
  },
  useStompStore: {
    getState: jest.fn(() => ({ clientContext: { subscribe: jest.fn(), sendMessage: jest.fn(), isClientConnected: true } })),
  },
  useNotificationStore: {
    setClientMethods: jest.fn(),
  },
}));

const defaultChats = [
  { id: 'chat-1', members: [{ id: 'user-1' }, { id: 'user-2', username: 'bob' }], recentMessage: { isSeen: false, senderId: 'user-2' } },
];

jest.unstable_mockModule('@/api/queries/useChatQueryCache', () => ({
  getChatsCache: jest.fn(() => defaultChats),
  insertMessageCache: jest.fn(),
  insertInitChatCache: jest.fn(),
  updateInitChatCache: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(() => ({ id: 'user-1', username: 'alice', role: 'USER' })),
  getSignedUserElseThrow: jest.fn(() => ({ id: 'user-1', username: 'alice', role: 'USER' })),
}));

jest.unstable_mockModule('@/services/data/useChatData', () => ({
  deleteChat: jest.fn(),
  createChat: jest.fn(),
}));

jest.unstable_mockModule('@/services/data/useUserData', () => ({
  queryUsers: jest.fn(),
}));

jest.unstable_mockModule('@/api/schemas/user', () => ({
  StatusType: { ONLINE: 'ONLINE' },
}));

jest.unstable_mockModule('@/api/schemas/notification', () => ({
  NotificationEventSchema: { safeParse: jest.fn(() => ({ success: false })) },
}));

jest.unstable_mockModule('@/api/queries/useNotificationQueryCache', () => ({
  handleReceivedNotifcation: jest.fn(),
  handleSeenNotification: jest.fn(),
}));

jest.unstable_mockModule('@/services/data/useNotificationData', () => ({
  getNotifications: jest.fn(() => ({ pages: [{ content: [{ isSeen: false }, { isSeen: true }] }] })),
}));

jest.unstable_mockModule('@/services/socket/StompService.js', () => ({
  StompService: {
    isConnected: true,
    subscribe: jest.fn(),
    sendMessage: jest.fn(),
    onConnect: jest.fn((cb) => cb()),
  },
}));

const chatQueryCacheMock = await import('@/api/queries/useChatQueryCache');
const chatDataMock = await import('@/services/data/useChatData');
const userDataMock = await import('@/services/data/useUserData');

const { chatService } = await import('@/services/hook/chat/chatService.js');
const { chatMessagingService } = await import('@/services/hook/chat/chatMessagingService.js');
const { messageService } = await import('@/services/hook/chat/messageService.js');
const chatQueryServiceModule = await import('@/services/hook/chat/chatQueryService.js');
const batchShareFormServiceModule = await import('@/services/hook/chat/batchShareFormService.js');
const { userStatusSocketService } = await import('@/services/hook/chat/userStatusSocketService.js');

const chatQueryService = chatQueryServiceModule.default;
const batchShareFormService = batchShareFormServiceModule.default;

describe('chatMessagingService', () => {
  it('should return sendMessage and isClientConnected', () => {
    const result = chatMessagingService();
    expect(typeof result.sendMessage).toBe('function');
    expect(result.isClientConnected).toBe(true);
    expect(typeof result.findOrCreateChat).toBe('function');
  });

  it('findOrCreateChat should return existing chat id', () => {
    const result = chatMessagingService();
    const chatId = result.findOrCreateChat('user-2', 'hello');
    expect(chatId).toBe('chat-1');
  });
});

describe('chatService', () => {
  beforeEach(() => {
    chatQueryCacheMock.getChatsCache.mockReturnValue(defaultChats);
  });

  it('should return all required fields', () => {
    const result = chatService('chat-1');
    expect(result.chats).toBeDefined();
    expect(result.recipientName).toBe('bob');
    expect(result.recipientId).toBe('user-2');
    expect(result.signedUserId).toBe('user-1');
    expect(typeof result.handeSendMessage).toBe('function');
    expect(typeof result.handleDeleteChat).toBe('function');
  });

  it('should throw if chat not found', () => {
    chatQueryCacheMock.getChatsCache.mockReturnValue([]);
    expect(() => chatService('nonexistent')).toThrow('currentChat is undefined');
  });

  it('handleDeleteChat should call deleteChat', () => {
    const result = chatService('chat-1');
    result.handleDeleteChat({ preventDefault: jest.fn() });
    expect(chatDataMock.deleteChat).toHaveBeenCalled();
  });
});

describe('messageService', () => {
  it('should return user and handleDeleteMessage', () => {
    const result = messageService({ id: 'msg-1' });
    expect(result.user).toBeDefined();
    expect(typeof result.handleDeleteMessage).toBe('function');
  });
});

describe('chatQueryService', () => {
  it('should return all required fields', () => {
    const result = chatQueryService();
    expect(result.queryResult).toEqual([]);
    expect(result.isSubmitting).toBe(false);
    expect(typeof result.handleChatCreation).toBe('function');
    expect(typeof result.handleQuerySubmit).toBe('function');
    expect(typeof result.handleInputChange).toBe('function');
  });

  it('handleInputChange should call queryUsers when value is non-empty', () => {
    const result = chatQueryService();
    const onFocus = jest.fn();
    result.handleInputChange('test', onFocus);
    expect(userDataMock.queryUsers).toHaveBeenCalled();
    expect(onFocus).toHaveBeenCalled();
  });

  it('handleInputChange should clear queryResult when value is empty', () => {
    const result = chatQueryService();
    result.handleInputChange('', jest.fn());
    expect(result.queryResult).toEqual([]);
  });
});

describe('batchShareFormService', () => {
  it('should return all required fields', () => {
    const result = batchShareFormService('post-1');
    expect(result.isClientConnected).toBe(true);
    expect(result.selectedUsers).toEqual([]);
    expect(typeof result.handleUserSelect).toBe('function');
    expect(typeof result.handleMessageChange).toBe('function');
    expect(typeof result.handleSend).toBe('function');
  });

  it('handleUserSelect should add/remove users', () => {
    const result = batchShareFormService('post-1');
    result.handleUserSelect('user-2');
    expect(result.selectedUsers).toContain('user-2');
    result.handleUserSelect('user-2');
    expect(result.selectedUsers).not.toContain('user-2');
  });

  it('handleSend should emit FORM_CLOSED', () => {
    const dispatched = jest.spyOn(window.Document.prototype, 'dispatchEvent').mockImplementation(() => true);
    const result = batchShareFormService('post-1');
    result.handleSend();
    expect(dispatched).toHaveBeenCalled();
    expect(dispatched.mock.calls.some((c) => c[0]?.type === 'app:form:closed')).toBe(true);
    dispatched.mockRestore();
  });
});

describe('userStatusSocketService', () => {
  it('should return setOnlineStatus, fetchOnlineUsers, isClientConnected', () => {
    const result = userStatusSocketService();
    expect(typeof result.setOnlineStatus).toBe('function');
    expect(typeof result.fetchOnlineUsers).toBe('function');
    expect(result.isClientConnected).toBe(true);
  });
});

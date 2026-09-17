import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/chatRequests', () => ({
  fetchChatByUserId: jest.fn(),
  fetchCreateChat: jest.fn(),
  fetchDeleteChat: jest.fn(),
}));

jest.unstable_mockModule('@/api/requests/messageRequests', () => ({
  fetchMessages: jest.fn(),
}));

jest.unstable_mockModule('@chat-domain/repository/chatRepository', () => ({
  chatRepository: {
    setChats: jest.fn(),
    insertInitChatCache: jest.fn(),
    setMessages: jest.fn(),
    removeChatCache: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/fetch', () => ({
  buildPageParams: jest.fn((page, size) => `?page=${page}&size=${size}`),
}));

const chatRequestsMock = await import('@/api/requests/chatRequests');
const messageRequestsMock = await import('@/api/requests/messageRequests');
const { chatRepository } = await import('@chat-domain/repository/chatRepository');
const { chatService } = await import('@/services/chat/ChatService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('ChatService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getChats', () => {
    it('fetches chats for user and stores in repository', async () => {
      const mockChats = [{ id: 'c1' }];
      chatRequestsMock.fetchChatByUserId.mockResolvedValue(mockChats);

      const result = await chatService.getChats('u1');

      expect(chatRequestsMock.fetchChatByUserId).toHaveBeenCalledWith('u1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(chatRepository.setChats).toHaveBeenCalledWith(mockChats);
      expect(result).toEqual({ success: true, data: mockChats });
    });

    it('returns error on network failure', async () => {
      chatRequestsMock.fetchChatByUserId.mockRejectedValue(new Error('network'));

      const result = await chatService.getChats('u1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('createChat', () => {
    it('creates chat and inserts to cache on success', async () => {
      const chatBody = { userIds: ['u1', 'u2'] };
      const mockChat = { id: 'c1', ...chatBody };
      chatRequestsMock.fetchCreateChat.mockResolvedValue(mockChat);

      const result = await chatService.createChat(chatBody);

      expect(chatRequestsMock.fetchCreateChat).toHaveBeenCalledWith(chatBody, expect.objectContaining({ signal: expect.any(Object) }));
      expect(chatRepository.insertInitChatCache).toHaveBeenCalledWith(mockChat);
      expect(result).toEqual({ success: true, data: mockChat });
    });

    it('returns error on validation failure', async () => {
      chatRequestsMock.fetchCreateChat.mockRejectedValue(new Error('validation'));

      const result = await chatService.createChat({});

      expect(result.success).toBe(false);
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('getMessagesByChatId', () => {
    it('fetches messages with page params', async () => {
      const mockMessages = { content: [{ id: 'm1' }] };
      messageRequestsMock.fetchMessages.mockResolvedValue(mockMessages);

      const result = await chatService.getMessagesByChatId('c1', 0);

      expect(messageRequestsMock.fetchMessages).toHaveBeenCalledWith('c1', '?page=0&size=9', expect.objectContaining({ signal: expect.any(Object) }));
      expect(chatRepository.setMessages).toHaveBeenCalledWith('c1', mockMessages);
      expect(result).toEqual({ success: true, data: mockMessages });
    });

    it('returns error on network failure', async () => {
      messageRequestsMock.fetchMessages.mockRejectedValue(new Error('network'));

      const result = await chatService.getMessagesByChatId('c1', 0);

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('deleteChat', () => {
    it('deletes chat and removes from cache', async () => {
      chatRequestsMock.fetchDeleteChat.mockResolvedValue({ deleted: true });

      const result = await chatService.deleteChat('c1');

      expect(chatRequestsMock.fetchDeleteChat).toHaveBeenCalledWith('c1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(chatRepository.removeChatCache).toHaveBeenCalledWith('c1');
      expect(result).toEqual({ success: true, data: { deleted: true } });
    });

    it('returns error on server failure', async () => {
      chatRequestsMock.fetchDeleteChat.mockRejectedValue(new Error('server'));

      const result = await chatService.deleteChat('c1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => chatService.destroy()).not.toThrow();
    });
  });
});
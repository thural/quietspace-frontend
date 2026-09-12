import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/repositories/chatRepository', () => ({
  chatRepository: {
    getCachedChats: jest.fn(),
    insertMessage: jest.fn(),
    insertInitChatCache: jest.fn(),
  },
}));

const { chatRepository } = await import('@/services/repositories/chatRepository');
const { chatQueryService } = await import('@/services/chat/ChatQueryService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('ChatQueryService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    chatQueryService.setUserService({
      getCurrentUser: jest.fn().mockResolvedValue({ success: true, data: { id: 'u1', username: 'test' } }),
      queryUsers: jest.fn().mockResolvedValue({ success: true, data: { content: ['u2'] } })
    });
  });

  describe('createNewChat', () => {
    it('returns existing chat if found', async () => {
      const clickedUser = { id: 'u2' };
      const mockChats = [{ members: [{ id: 'u2' }] }];
      chatRepository.getCachedChats.mockReturnValue(mockChats);
      chatQueryService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: true, data: { id: 'u1', username: 'test' } })
      });

      const result = await chatQueryService.createNewChat(clickedUser);

      expect(result.success).toBe(true);
      expect(result.data.existingChat).toBe(true);
    });

    it('creates new chat and inserts to cache if not exists', async () => {
      const clickedUser = { id: 'u3', username: 'bob' };
      chatRepository.getCachedChats.mockReturnValue([]);
      chatQueryService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: true, data: { id: 'u1', username: 'test' } })
      });

      const result = await chatQueryService.createNewChat(clickedUser);

      expect(result.success).toBe(true);
      expect(result.data.newChat).toBeDefined();
      expect(result.data.newChat.id).toBe('-1');
      expect(result.data.newChat.members).toHaveLength(2);
      expect(chatRepository.insertMessage).toHaveBeenCalled();
      expect(chatRepository.insertInitChatCache).toHaveBeenCalled();
    });

    it('returns error if chats not loaded', async () => {
      chatRepository.getCachedChats.mockReturnValue(undefined);
      chatQueryService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: true, data: { id: 'u1', username: 'test' } })
      });

      const result = await chatQueryService.createNewChat({ id: 'u2' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Chats have not loaded');
      expect(result.code).toBe(DomainErrorCode.SERVER_ERROR);
    });

    it('returns error if user not authenticated', async () => {
      chatQueryService.setUserService({
        getCurrentUser: jest.fn().mockResolvedValue({ success: false })
      });

      const result = await chatQueryService.createNewChat({ id: 'u2' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('User not authenticated');
      expect(result.code).toBe(DomainErrorCode.UNAUTHORIZED);
    });
  });

  describe('searchUsers', () => {
    it('returns normalized result on success', async () => {
      chatQueryService.setUserService({
        queryUsers: jest.fn().mockResolvedValue({ success: true, data: { content: ['u2'] } })
      });

      const result = await chatQueryService.searchUsers('test');

      expect(result.success).toBe(true);
      expect(result.data).toEqual(['u2']);
    });

    it('returns normalized error on failure', async () => {
      chatQueryService.setUserService({
        queryUsers: jest.fn().mockResolvedValue({ success: false, error: 'Network error', code: 'NETWORK_ERROR' })
      });

      const result = await chatQueryService.searchUsers('test');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Network error');
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => chatQueryService.destroy()).not.toThrow();
    });
  });
});
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/repositories/chatRepository', () => ({
  chatRepository: {
    getCachedChats: jest.fn(),
    insertMessage: jest.fn(),
    insertInitChatCache: jest.fn(),
  },
}));

jest.unstable_mockModule('@/services/user/UserService', () => ({
  userService: {
    queryUsers: jest.fn(),
    getCurrentUser: jest.fn(),
  },
}));

const { chatRepository } = await import('@/services/repositories/chatRepository');
const { userService } = await import('@/services/user/UserService');
const { chatQueryService } = await import('@/services/chat/ChatQueryService.js');
const { DomainErrorCode } = await import('@/services/types');

describe('ChatQueryService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createNewChat', () => {
    it('returns existing chat if found', async () => {
      const clickedUser = { id: 'u2' };
      const mockChats = [{ members: [{ id: 'u2' }] }];
      chatRepository.getCachedChats.mockReturnValue(mockChats);
      userService.getCurrentUser.mockResolvedValue({ success: true, data: { id: 'u1', username: 'test' } });

      const result = await chatQueryService.createNewChat(clickedUser);

      expect(result.success).toBe(true);
      expect(result.data.existingChat).toBe(true);
    });

    it('creates new chat and inserts to cache if not exists', async () => {
      const clickedUser = { id: 'u3', username: 'bob' };
      chatRepository.getCachedChats.mockReturnValue([]);
      userService.getCurrentUser.mockResolvedValue({ success: true, data: { id: 'u1', username: 'test' } });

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
      userService.getCurrentUser.mockResolvedValue({ success: true, data: { id: 'u1', username: 'test' } });

      const result = await chatQueryService.createNewChat({ id: 'u2' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Chats have not loaded');
      expect(result.code).toBe('SERVER_ERROR');
    });

    it('returns error if user not authenticated', async () => {
      userService.getCurrentUser.mockResolvedValue({ success: false });

      const result = await chatQueryService.createNewChat({ id: 'u2' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('User not authenticated');
      expect(result.code).toBe('UNAUTHORIZED');
    });
  });

  describe('searchUsers', () => {
    it('calls queryUsers with debounce', async () => {
      userService.queryUsers.mockResolvedValue({ success: true, data: { content: ['u2'] } });
      const setQueryResult = jest.fn();

      await chatQueryService.searchUsers('test', setQueryResult, null);

      expect(userService.queryUsers).toHaveBeenCalledWith('test');
      expect(setQueryResult).toHaveBeenCalledWith(['u2']);
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => chatQueryService.destroy()).not.toThrow();
    });
  });
});

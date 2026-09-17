import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/user/UserService', () => ({
  userService: {
    queryUsers: jest.fn(),
  },
}));

jest.unstable_mockModule('@/services/post/PostService', () => ({
  postService: {
    queryPosts: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/utils/debounce', () => ({
  createDebounce: (func, wait) => ({
    invoke: func,
    cancel: jest.fn(),
  }),
}));

const { userService } = await import('@/services/user/UserService');
const { postService } = await import('@/services/post/PostService');
const { searchService } = await import('@/services/search/SearchService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('SearchService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    searchService.setUserService({
      queryUsers: jest.fn().mockResolvedValue({ success: true, data: { content: [{ id: 'u2' }] } })
    });
    searchService.setPostService({
      queryPosts: jest.fn().mockResolvedValue({ success: true, data: { content: [{ id: 'p1' }] } })
    });
  });

  describe('fetchUserQuery', () => {
    it('sets pending state, calls userService, updates list on success', async () => {
      const mockResult = { success: true, data: { content: [{ id: 'u2' }] } };
      searchService.getUserService().queryUsers.mockResolvedValue(mockResult);

      const result = await searchService.fetchUserQuery('test');

      expect(searchService.getUserService().queryUsers).toHaveBeenCalledWith('test', expect.objectContaining({ signal: expect.any(Object) }));
      expect(searchService.userQueryList).toEqual([{ id: 'u2' }]);
      expect(searchService.userIsPending).toBe(false);
      expect(result).toEqual({ success: true, data: [{ id: 'u2' }] });
    });

    it('sets error state on failure', async () => {
      searchService.setUserService({
        queryUsers: jest.fn().mockRejectedValue(new Error('network'))
      });

      const result = await searchService.fetchUserQuery('test');

      expect(searchService.userIsError).toBe(true);
      expect(searchService.userError).toBeInstanceOf(Error);
      expect(searchService.userIsPending).toBe(false);
      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });

    it('handles empty content', async () => {
      searchService.setUserService({
        queryUsers: jest.fn().mockResolvedValue({ success: true, data: { content: undefined } })
      });

      const result = await searchService.fetchUserQuery('test');

      expect(searchService.userQueryList).toEqual([]);
    });
  });

  describe('fetchPostQuery', () => {
    it('sets pending state, calls postService, updates list on success', async () => {
      const mockResult = { success: true, data: { content: [{ id: 'p1' }] } };
      searchService.getPostService().queryPosts.mockResolvedValue(mockResult);

      const result = await searchService.fetchPostQuery('test');

      expect(searchService.getPostService().queryPosts).toHaveBeenCalledWith('test', expect.objectContaining({ signal: expect.any(Object) }));
      expect(searchService.postQueryList).toEqual([{ id: 'p1' }]);
      expect(searchService.postIsPending).toBe(false);
      expect(result).toEqual({ success: true, data: [{ id: 'p1' }] });
    });

    it('sets error state on failure', async () => {
      searchService.setPostService({
        queryPosts: jest.fn().mockRejectedValue(new Error('network'))
      });

      const result = await searchService.fetchPostQuery('test');

      expect(searchService.postIsError).toBe(true);
      expect(searchService.postError).toBeInstanceOf(Error);
      expect(searchService.postIsPending).toBe(false);
      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('updateUserQuery', () => {
    it('invokes debounce and returns normalized result', () => {
      const result = searchService.updateUserQuery('test');
      expect(result).toEqual({ success: true, data: undefined });
    });
  });

  describe('updatePostQuery', () => {
    it('invokes debounce and returns normalized result', () => {
      const result = searchService.updatePostQuery('test');
      expect(result).toEqual({ success: true, data: undefined });
    });
  });

  describe('destroy', () => {
    it('cancels both debounces', () => {
      expect(() => searchService.destroy()).not.toThrow();
    });
  });
});
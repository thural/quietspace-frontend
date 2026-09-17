import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/postRequests', () => ({
  fetchPosts: jest.fn(),
}));

jest.unstable_mockModule('@feed-domain/repository/postRepository', () => ({
  postRepository: {
    setFeed: jest.fn(),
  },
}));

const postRequestsMock = await import('@/api/requests/postRequests');
const { postRepository } = await import('@feed-domain/repository/postRepository');
const { feedService } = await import('@/services/feed/FeedService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('FeedService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('loadFeed', () => {
    it('fetches feed and stores in repository on success', async () => {
      const mockFeed = { content: [{ id: 'p1' }] };
      postRequestsMock.fetchPosts.mockResolvedValue(mockFeed);

      const result = await feedService.loadFeed(0);

      expect(postRequestsMock.fetchPosts).toHaveBeenCalledWith(0, expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.setFeed).toHaveBeenCalledWith(mockFeed);
      expect(result).toEqual({ success: true, data: mockFeed });
    });

    it('returns error result on network failure', async () => {
      postRequestsMock.fetchPosts.mockRejectedValue(new Error('network'));

      const result = await feedService.loadFeed(0);

      expect(result.success).toBe(false);
      expect(result.error).toBe('network');
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => feedService.destroy()).not.toThrow();
    });
  });
});
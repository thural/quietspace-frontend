import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/postRequests', () => ({
  fetchReaction: jest.fn(),
}));

jest.unstable_mockModule('@feed-domain/repository/reactionRepository', () => ({
  reactionRepository: {
    invalidatePostCache: jest.fn(),
    invalidateFeedCache: jest.fn(),
    invalidateUserPostsCache: jest.fn(),
  },
}));

const postRequestsMock = await import('@/api/requests/postRequests');
const { reactionRepository } = await import('@feed-domain/repository/reactionRepository');
const { reactionService } = await import('@/services/reaction/ReactionService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('ReactionService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('toggleReaction', () => {
    it('toggles reaction and invalidates caches on success', async () => {
      const reactionBody = { contentId: 'p1', reactionType: 'LIKE', contentType: 'POST' };
      const mockResult = { reactionId: 'r1' };
      postRequestsMock.fetchReaction.mockResolvedValue(mockResult);

      const result = await reactionService.toggleReaction(reactionBody);

      expect(postRequestsMock.fetchReaction).toHaveBeenCalledWith(reactionBody, expect.objectContaining({ signal: expect.any(Object) }));
      expect(reactionRepository.invalidatePostCache).toHaveBeenCalledWith('p1');
      expect(reactionRepository.invalidateFeedCache).toHaveBeenCalled();
      expect(result).toEqual({ success: true, data: mockResult });
    });

    it('returns error result on network failure', async () => {
      postRequestsMock.fetchReaction.mockRejectedValue(new Error('network'));

      const result = await reactionService.toggleReaction({ contentId: 'p1' });

      expect(result.success).toBe(false);
      expect(result.error).toBe('network');
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => reactionService.destroy()).not.toThrow();
    });
  });
});
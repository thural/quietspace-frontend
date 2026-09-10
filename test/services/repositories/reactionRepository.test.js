import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/cache', () => ({
  invalidateQueries: jest.fn(),
}));

const { invalidateQueries } = await import('@/modules/cache');
const { reactionRepository } = await import('@/services/repositories/reactionRepository');

describe('ReactionRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('invalidatePostCache', () => {
    it('calls invalidateQueries with correct key', () => {
      reactionRepository.invalidatePostCache('p1');

      expect(invalidateQueries).toHaveBeenCalledWith(['posts', 'p1']);
    });
  });

  describe('invalidateFeedCache', () => {
    it('calls invalidateQueries with correct key', () => {
      reactionRepository.invalidateFeedCache();

      expect(invalidateQueries).toHaveBeenCalledWith(['posts']);
    });
  });

  describe('invalidateUserPostsCache', () => {
    it('calls invalidateQueries with correct key', () => {
      reactionRepository.invalidateUserPostsCache('u1');

      expect(invalidateQueries).toHaveBeenCalledWith(['posts', 'u1']);
    });
  });
});

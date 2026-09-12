import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/cache', () => ({
  invalidateQueries: jest.fn(),
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
}));

jest.unstable_mockModule('@feed-domain/repository/postRepository', () => ({
  postCacheKeys: {
    byId: (postId) => ["posts", postId],
    feed: ["posts"],
    byUser: (userId) => ["posts", userId],
  },
}));

const { invalidateQueries } = await import('@/modules/cache');
const { postCacheKeys } = await import('@feed-domain/repository/postRepository');
const { reactionRepository } = await import('@feed-domain/repository/reactionRepository');

describe('ReactionRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('invalidatePostCache', () => {
    it('calls invalidateQueries with correct key', () => {
      reactionRepository.invalidatePostCache('p1');

      expect(invalidateQueries).toHaveBeenCalledWith(postCacheKeys.byId('p1'));
    });
  });

  describe('invalidateFeedCache', () => {
    it('calls invalidateQueries with correct key', () => {
      reactionRepository.invalidateFeedCache();

      expect(invalidateQueries).toHaveBeenCalledWith(postCacheKeys.feed);
    });
  });

  describe('invalidateUserPostsCache', () => {
    it('calls invalidateQueries with correct key', () => {
      reactionRepository.invalidateUserPostsCache('u1');

      expect(invalidateQueries).toHaveBeenCalledWith(postCacheKeys.byUser('u1'));
    });
  });
});
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/postRequests', () => ({
  fetchCreateRepost: jest.fn(),
}));

jest.unstable_mockModule('@feed-domain/repository/postRepository', () => ({
  postRepository: {
    insertPost: jest.fn(),
  },
}));

const postRequestsMock = await import('@/api/requests/postRequests');
const { postRepository } = await import('@feed-domain/repository/postRepository');
const { repostService } = await import('@/services/repost/RepostService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('RepostService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createRepost', () => {
    it('creates repost and inserts to repository on success', async () => {
      const repostData = { postId: 'p1', text: 'repost' };
      const createdRepost = { id: 'rp1', ...repostData };
      postRequestsMock.fetchCreateRepost.mockResolvedValue(createdRepost);

      const result = await repostService.createRepost(repostData);

      expect(postRequestsMock.fetchCreateRepost).toHaveBeenCalledWith(repostData, expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.insertPost).toHaveBeenCalledWith(createdRepost);
      expect(result).toEqual({ success: true, data: createdRepost });
    });

    it('returns error result on validation failure', async () => {
      postRequestsMock.fetchCreateRepost.mockRejectedValue(new Error('validation'));

      const result = await repostService.createRepost({ postId: 'p1' });

      expect(result.success).toBe(false);
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => repostService.destroy()).not.toThrow();
    });
  });
});
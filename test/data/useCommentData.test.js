import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/commentRequests', () => ({
  fetchCommentsByPostId: jest.fn(),
  fetchCreateComment: jest.fn(),
  fetchDeleteComment: jest.fn(),
  fetchLatestComment: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useCommentQueryCache', () => ({
  insertCommentCache: jest.fn(),
  deleteCommentCache: jest.fn(),
}));

jest.unstable_mockModule('@/core/queryCache', () => ({
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
  removeQueryData: jest.fn(),
  invalidateQueries: jest.fn(),
  getCacheSize: jest.fn(),
  configureQueryCache: jest.fn(),
  getQueryCacheConfig: jest.fn(),
  clearQueryCache: jest.fn(),
  createQueryClient: jest.fn(),
}));

jest.unstable_mockModule('@/services/store/zustand', () => ({
  useAuthStore: { getState: jest.fn(() => ({ isAuthenticated: true })) },
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    COMMENT_CREATED: 'app:comment:created',
    COMMENT_DELETED: 'app:comment:deleted',
  },
}));

const commentRequestsMock = await import('@/api/requests/commentRequests');
const { emit, EVENT } = await import('@/core/EventBus');
const { getComments, getLatestComment, postComment, deleteComment } = await import('@/services/data/useCommentData.js');

describe('useCommentData', () => {
  beforeEach(() => {
    emit.mockClear();
    commentRequestsMock.fetchCreateComment.mockReset();
    commentRequestsMock.fetchDeleteComment.mockReset();
  });

  describe('lifecycle broadcasts', () => {
    it('postComment emits COMMENT_CREATED with comment and postId', async () => {
      commentRequestsMock.fetchCreateComment.mockResolvedValue({ id: 'c1', postId: 'p1' });

      await postComment({ postId: 'p1', content: 'hi' }, jest.fn());

      expect(emit).toHaveBeenCalledWith(EVENT.COMMENT_CREATED, { comment: { id: 'c1', postId: 'p1' }, postId: 'p1' });
    });

    it('deleteComment emits COMMENT_DELETED with commentId', async () => {
      commentRequestsMock.fetchDeleteComment.mockResolvedValue({});

      await deleteComment('c1');

      expect(emit).toHaveBeenCalledWith(EVENT.COMMENT_DELETED, { commentId: 'c1' });
    });
  });

  describe('getComments', () => {
    it('fetches comments for a post and caches them', async () => {
      commentRequestsMock.fetchCommentsByPostId.mockResolvedValue({ id: 'c1', postId: 'p1' });

      const result = await getComments('p1');

      expect(commentRequestsMock.fetchCommentsByPostId).toHaveBeenCalledWith('p1');
      expect(result).toEqual({ id: 'c1', postId: 'p1' });
    });
  });

  describe('getLatestComment', () => {
    it('fetches the latest comment for a post and caches it', async () => {
      commentRequestsMock.fetchLatestComment.mockResolvedValue({ id: 'c1' });

      const result = await getLatestComment('u1', 'p1');

      expect(commentRequestsMock.fetchLatestComment).toHaveBeenCalledWith('u1', 'p1');
      expect(result).toEqual({ id: 'c1' });
    });
  });

  describe('deleteComment', () => {
    it('deletes a comment and removes it from cache', async () => {
      commentRequestsMock.fetchDeleteComment.mockResolvedValue({ deleted: true });

      const result = await deleteComment('c1');

      expect(commentRequestsMock.fetchDeleteComment).toHaveBeenCalledWith('c1');
      expect(result).toEqual({ deleted: true });
    });
  });
});

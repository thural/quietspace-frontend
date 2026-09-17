import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/commentRequests', () => ({
  fetchCommentsByPostId: jest.fn(),
  fetchCreateComment: jest.fn(),
  fetchDeleteComment: jest.fn(),
  fetchLatestComment: jest.fn(),
}));

jest.unstable_mockModule('@feed-domain/repository/commentRepository', () => ({
  commentRepository: {
    setPostComments: jest.fn(),
    insertComment: jest.fn(),
    removeComment: jest.fn(),
    getCachedPostComments: jest.fn(),
    setUserComments: jest.fn(),
    getCachedUserComments: jest.fn(),
  },
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    COMMENT_CREATED: 'app:comment:created',
    COMMENT_DELETED: 'app:comment:deleted',
  },
}));

const commentRequestsMock = await import('@/api/requests/commentRequests');
const { commentRepository } = await import('@feed-domain/repository/commentRepository');
const { emit, EVENT } = await import('@/core/EventBus');
const { commentService } = await import('@/services/comment/CommentService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('CommentService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCommentsByPostId', () => {
    it('fetches comments and stores in repository on success', async () => {
      const mockComments = { content: [{ id: 'c1' }], page: { totalElements: 1 } };
      commentRequestsMock.fetchCommentsByPostId.mockResolvedValue(mockComments);

      const result = await commentService.getCommentsByPostId('p1');

      expect(commentRequestsMock.fetchCommentsByPostId).toHaveBeenCalledWith('p1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(commentRepository.setPostComments).toHaveBeenCalledWith('p1', mockComments);
      expect(result).toEqual({ success: true, data: mockComments });
    });

    it('returns error result on network failure', async () => {
      commentRequestsMock.fetchCommentsByPostId.mockRejectedValue(new Error('network'));

      const result = await commentService.getCommentsByPostId('p1');

      expect(result.success).toBe(false);
      expect(result.error).toBe('network');
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('getLatestComment', () => {
    it('fetches latest comment and stores in repository', async () => {
      const mockComment = { id: 'c1', postId: 'p1' };
      commentRequestsMock.fetchLatestComment.mockResolvedValue(mockComment);

      const result = await commentService.getLatestComment('u1', 'p1');

      expect(commentRequestsMock.fetchLatestComment).toHaveBeenCalledWith('u1', 'p1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(commentRepository.setPostComments).toHaveBeenCalledWith('p1', mockComment);
      expect(result).toEqual({ success: true, data: mockComment });
    });

    it('returns error result on network failure', async () => {
      commentRequestsMock.fetchLatestComment.mockRejectedValue(new Error('network'));

      const result = await commentService.getLatestComment('u1', 'p1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('postComment', () => {
    it('creates comment, inserts to repository, emits event on success', async () => {
      const commentData = { postId: 'p1', content: 'test' };
      const createdComment = { id: 'c1', ...commentData };
      commentRequestsMock.fetchCreateComment.mockResolvedValue(createdComment);

      const result = await commentService.postComment(commentData);

      expect(commentRequestsMock.fetchCreateComment).toHaveBeenCalledWith(commentData, expect.objectContaining({ signal: expect.any(Object) }));
      expect(commentRepository.insertComment).toHaveBeenCalledWith('p1', createdComment);
      expect(emit).toHaveBeenCalledWith(EVENT.COMMENT_CREATED, { comment: createdComment, postId: 'p1' });
      expect(result).toEqual({ success: true, data: createdComment });
    });

    it('returns error result on validation failure', async () => {
      commentRequestsMock.fetchCreateComment.mockRejectedValue(new Error('validation'));

      const result = await commentService.postComment({ postId: 'p1', content: '' });

      expect(result.success).toBe(false);
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('deleteComment', () => {
    it('deletes comment, removes from repository, emits event on success', async () => {
      commentRequestsMock.fetchDeleteComment.mockResolvedValue({ deleted: true });

      const result = await commentService.deleteComment('c1', 'p1');

      expect(commentRequestsMock.fetchDeleteComment).toHaveBeenCalledWith('c1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(commentRepository.removeComment).toHaveBeenCalledWith('p1', 'c1');
      expect(emit).toHaveBeenCalledWith(EVENT.COMMENT_DELETED, { commentId: 'c1' });
      expect(result).toEqual({ success: true, data: { deleted: true } });
    });

    it('returns error result on server failure', async () => {
      commentRequestsMock.fetchDeleteComment.mockRejectedValue(new Error('server'));

      const result = await commentService.deleteComment('c1', 'p1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => commentService.destroy()).not.toThrow();
    });
  });
});
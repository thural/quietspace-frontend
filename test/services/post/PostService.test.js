import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/postRequests', () => ({
  fetchCreatePost: jest.fn(),
  fetchDeletePost: jest.fn(),
  fetchEditPost: jest.fn(),
  fetchPostById: jest.fn(),
  fetchPosts: jest.fn(),
  fetchPostsByUserId: jest.fn(),
  fetchRepliedPostsByUserId: jest.fn(),
  fetchSavedPostsByUser: jest.fn(),
  fetchSavePost: jest.fn(),
  fetchPostQuery: jest.fn(),
}));

jest.unstable_mockModule('@feed-domain/repository/postRepository', () => ({
  postRepository: {
    setFeed: jest.fn(),
    setPostById: jest.fn(),
    setUserPosts: jest.fn(),
    setRepliedPosts: jest.fn(),
    setSavedPosts: jest.fn(),
    insertPost: jest.fn(),
    updatePost: jest.fn(),
    removePost: jest.fn(),
  },
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    POST_CREATED: 'app:post:created',
    POST_DELETED: 'app:post:deleted',
    POST_UPDATED: 'app:post:updated',
  },
}));

jest.unstable_mockModule('@/modules/fetch', () => ({
  buildPageParams: jest.fn((page, size) => `?page=${page}&size=${size}`),
}));

const postRequestsMock = await import('@/api/requests/postRequests');
const { postRepository } = await import('@feed-domain/repository/postRepository');
const { emit, EVENT } = await import('@/core/EventBus');
const { postService } = await import('@/services/post/PostService.js');
const { DomainErrorCode } = await import('@error-module/domainErrorCode.js');

describe('PostService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getPagedPosts', () => {
    it('fetches posts with page params and stores in repository on success', async () => {
      const mockPosts = { content: [{ id: 'p1' }], page: { totalElements: 1 } };
      postRequestsMock.fetchPosts.mockResolvedValue(mockPosts);

      const result = await postService.getPagedPosts(1);

      expect(postRequestsMock.fetchPosts).toHaveBeenCalledWith('?page=1&size=9', expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.setFeed).toHaveBeenCalledWith(mockPosts);
      expect(result).toEqual({ success: true, data: mockPosts });
    });

    it('returns error result on network failure', async () => {
      postRequestsMock.fetchPosts.mockRejectedValue(new Error('network'));

      const result = await postService.getPagedPosts(0);

      expect(result.success).toBe(false);
      expect(result.error).toBe('network');
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('getPostById', () => {
    it('fetches post by id and stores in repository on success', async () => {
      const mockPost = { id: 'p1' };
      postRequestsMock.fetchPostById.mockResolvedValue(mockPost);

      const result = await postService.getPostById('p1');

      expect(postRequestsMock.fetchPostById).toHaveBeenCalledWith('p1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.setPostById).toHaveBeenCalledWith('p1', mockPost);
      expect(result).toEqual({ success: true, data: mockPost });
    });

    it('returns error result on network failure', async () => {
      postRequestsMock.fetchPostById.mockRejectedValue(new Error('network'));

      const result = await postService.getPostById('p1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('getPostsByUserId', () => {
    it('fetches posts by user id and stores in repository', async () => {
      const mockPosts = { content: [{ id: 'p1' }] };
      postRequestsMock.fetchPostsByUserId.mockResolvedValue(mockPosts);

      const result = await postService.getPostsByUserId('u1', 0);

      expect(postRequestsMock.fetchPostsByUserId).toHaveBeenCalledWith('u1', '?page=0&size=9', expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.setUserPosts).toHaveBeenCalledWith('u1', mockPosts);
      expect(result).toEqual({ success: true, data: mockPosts });
    });
  });

  describe('getRepliedPostsByUserId', () => {
    it('fetches replied posts by user id', async () => {
      const mockPosts = { content: [{ id: 'p1' }] };
      postRequestsMock.fetchRepliedPostsByUserId.mockResolvedValue(mockPosts);

      const result = await postService.getRepliedPostsByUserId('u1', 0);

      expect(postRequestsMock.fetchRepliedPostsByUserId).toHaveBeenCalledWith('u1', '?page=0&size=9', expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.setRepliedPosts).toHaveBeenCalledWith('u1', mockPosts);
      expect(result).toEqual({ success: true, data: mockPosts });
    });
  });

  describe('getSavedPostsByUserId', () => {
    it('fetches saved posts and stores in repository', async () => {
      const mockPosts = { content: [{ id: 'p1' }] };
      postRequestsMock.fetchSavedPostsByUser.mockResolvedValue(mockPosts);

      const result = await postService.getSavedPostsByUserId('u1', 0);

      expect(postRequestsMock.fetchSavedPostsByUser).toHaveBeenCalledWith('?page=0&size=9', expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.setSavedPosts).toHaveBeenCalledWith(mockPosts);
      expect(result).toEqual({ success: true, data: mockPosts });
    });
  });

  describe('createPost', () => {
    it('creates post, inserts to repository, emits event on success', async () => {
      const postData = { text: 'test' };
      const createdPost = { id: 'p1', ...postData };
      postRequestsMock.fetchCreatePost.mockResolvedValue(createdPost);

      const result = await postService.createPost(postData);

      expect(postRequestsMock.fetchCreatePost).toHaveBeenCalledWith(postData, expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.insertPost).toHaveBeenCalledWith(createdPost);
      expect(emit).toHaveBeenCalledWith(EVENT.POST_CREATED, { post: createdPost, source: 'self' });
      expect(result).toEqual({ success: true, data: createdPost });
    });

    it('returns error result on validation failure', async () => {
      postRequestsMock.fetchCreatePost.mockRejectedValue(new Error('validation'));

      const result = await postService.createPost({ text: '' });

      expect(result.success).toBe(false);
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('editPost', () => {
    it('edits post, updates repository, emits event on success', async () => {
      const postData = { text: 'updated' };
      const updatedPost = { id: 'p1', ...postData };
      postRequestsMock.fetchEditPost.mockResolvedValue(updatedPost);

      const result = await postService.editPost(postData, 'p1');

      expect(postRequestsMock.fetchEditPost).toHaveBeenCalledWith(postData, 'p1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.updatePost).toHaveBeenCalledWith(updatedPost);
      expect(emit).toHaveBeenCalledWith(EVENT.POST_UPDATED, { postId: 'p1', post: updatedPost });
      expect(result).toEqual({ success: true, data: updatedPost });
    });

    it('returns error result on validation failure', async () => {
      postRequestsMock.fetchEditPost.mockRejectedValue(new Error('validation'));

      const result = await postService.editPost({ text: '' }, 'p1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('VALIDATION_FAILED');
    });
  });

  describe('deletePost', () => {
    it('deletes post, removes from repository, emits event on success', async () => {
      postRequestsMock.fetchDeletePost.mockResolvedValue({ deleted: true });

      const result = await postService.deletePost('p1');

      expect(postRequestsMock.fetchDeletePost).toHaveBeenCalledWith('p1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(postRepository.removePost).toHaveBeenCalledWith('p1');
      expect(emit).toHaveBeenCalledWith(EVENT.POST_DELETED, { postId: 'p1' });
      expect(result).toEqual({ success: true, data: { deleted: true } });
    });

    it('returns error result on server failure', async () => {
      postRequestsMock.fetchDeletePost.mockRejectedValue(new Error('server'));

      const result = await postService.deletePost('p1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('savePost', () => {
    it('saves post on success', async () => {
      postRequestsMock.fetchSavePost.mockResolvedValue({ saved: true });

      const result = await postService.savePost('p1');

      expect(postRequestsMock.fetchSavePost).toHaveBeenCalledWith('p1', expect.objectContaining({ signal: expect.any(Object) }));
      expect(result).toEqual({ success: true, data: { saved: true } });
    });

    it('returns error result on server failure', async () => {
      postRequestsMock.fetchSavePost.mockRejectedValue(new Error('server'));

      const result = await postService.savePost('p1');

      expect(result.success).toBe(false);
      expect(result.code).toBe('SERVER_ERROR');
    });
  });

  describe('queryPosts', () => {
    it('queries posts on success', async () => {
      const mockResult = { content: [{ id: 'p1' }] };
      postRequestsMock.fetchPostQuery.mockResolvedValue(mockResult);

      const result = await postService.queryPosts('test');

      expect(postRequestsMock.fetchPostQuery).toHaveBeenCalledWith('test', expect.objectContaining({ signal: expect.any(Object) }));
      expect(result).toEqual({ success: true, data: mockResult });
    });

    it('returns error result on network failure', async () => {
      postRequestsMock.fetchPostQuery.mockRejectedValue(new Error('network'));

      const result = await postService.queryPosts('test');

      expect(result.success).toBe(false);
      expect(result.code).toBe('NETWORK_ERROR');
    });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => postService.destroy()).not.toThrow();
    });
  });
});
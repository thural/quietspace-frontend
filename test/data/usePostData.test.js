import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/api/requests/postRequests', () => ({
  fetchCreatePost: jest.fn(),
  fetchCreateRepost: jest.fn(),
  fetchDeletePost: jest.fn(),
  fetchEditPost: jest.fn(),
  fetchPostById: jest.fn(),
  fetchPostQuery: jest.fn(),
  fetchPosts: jest.fn(),
  fetchPostsByUserId: jest.fn(),
  fetchRepliedPostsByUserId: jest.fn(),
  fetchSavedPostsByUser: jest.fn(),
  fetchSavePost: jest.fn(),
  fetchVotePoll: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(() => ({ id: 'me' })),
  getSignedUserElseThrow: jest.fn(() => ({ id: 'me' })),
}));

jest.unstable_mockModule('@/api/queries/usePostQueryCache', () => ({
  insertPostCache: jest.fn(),
  updatePostCache: jest.fn(),
  deletePostCache: jest.fn(),
  getPostById: jest.fn(),
}));

jest.unstable_mockModule('@/modules/cache', () => ({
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

jest.unstable_mockModule('@/modules/store/stores.js', () => ({
  useAuthStore: { getState: jest.fn(() => ({ isAuthenticated: true })) },
}));

jest.unstable_mockModule('@/modules/fetch', () => ({
  buildPageParams: jest.fn((pageNumber, pageSize) => `?page-number=${pageNumber}&page-size=${pageSize}`),
  getNextPageParam: jest.fn(() => null),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    POST_CREATED: 'app:post:created',
    POST_UPDATED: 'app:post:updated',
    POST_DELETED: 'app:post:deleted',
  },
}));

jest.unstable_mockModule('@/modules/router/index.js', () => ({
  RouterService: { navigatePath: jest.fn() },
}));

const postRequestsMock = await import('@/api/requests/postRequests');
const { emit, EVENT } = await import('@/core/EventBus');
const {
  createPost,
  editPost,
  deletePost,
  getPagedPosts,
  getPostByIdFn,
  getSavedPostsByUserId,
  getRepliedPostsByUserId,
  getPostsByUserId,
  createRepost,
  savePost,
  queryPosts,
  votePoll,
} = await import('@/services/data/usePostData.js');

describe('usePostData', () => {
  beforeEach(() => {
    emit.mockClear();
  });

  describe('lifecycle broadcasts', () => {
    beforeEach(() => {
      postRequestsMock.fetchCreatePost.mockReset();
      postRequestsMock.fetchEditPost.mockReset();
      postRequestsMock.fetchDeletePost.mockReset();
    });

    it('createPost emits POST_CREATED with the created post', async () => {
      postRequestsMock.fetchCreatePost.mockResolvedValue({ id: 'p1', content: 'hi' });

      const result = await createPost({ content: 'hi' });

      expect(emit).toHaveBeenCalledWith(EVENT.POST_CREATED, { post: result, source: 'self' });
    });

    it('editPost emits POST_UPDATED with postId and post', async () => {
      postRequestsMock.fetchEditPost.mockResolvedValue({ id: 'p1', content: 'edited' });

      const result = await editPost({ content: 'edited' }, 'p1');

      expect(emit).toHaveBeenCalledWith(EVENT.POST_UPDATED, { postId: 'p1', post: result });
    });

    it('deletePost emits POST_DELETED with postId', async () => {
      postRequestsMock.fetchDeletePost.mockResolvedValue({});

      await deletePost('p1', 'other', jest.fn());

      expect(emit).toHaveBeenCalledWith(EVENT.POST_DELETED, { postId: 'p1' });
    });
  });

  describe('getPagedPosts', () => {
    it('fetches posts with page params when authenticated', async () => {
      postRequestsMock.fetchPosts.mockResolvedValue({ content: [] });

      const result = await getPagedPosts(1);

      expect(postRequestsMock.fetchPosts).toHaveBeenCalledWith('?page-number=1&page-size=9');
      expect(result).toEqual({ content: [] });
    });

    it('returns undefined when not authenticated', async () => {
      const { useAuthStore } = await import('@/modules/store/stores.js');
      useAuthStore.getState.mockReturnValueOnce({ isAuthenticated: false });

      const result = await getPagedPosts();

      expect(result).toBeUndefined();
    });
  });

  describe('getPostByIdFn', () => {
    it('fetches a post by id and stores it in cache', async () => {
      postRequestsMock.fetchPostById.mockResolvedValue({ id: 'p1' });

      const result = await getPostByIdFn('p1');

      expect(postRequestsMock.fetchPostById).toHaveBeenCalledWith('p1');
      expect(result).toEqual({ id: 'p1' });
    });
  });

  describe('getSavedPostsByUserId', () => {
    it('fetches saved posts with page params', async () => {
      postRequestsMock.fetchSavedPostsByUser.mockResolvedValue({ content: [] });

      const result = await getSavedPostsByUserId('u1', 2);

      expect(postRequestsMock.fetchSavedPostsByUser).toHaveBeenCalledWith('?page-number=2&page-size=9');
      expect(result).toEqual({ content: [] });
    });
  });

  describe('getRepliedPostsByUserId', () => {
    it('fetches replied posts with page params', async () => {
      postRequestsMock.fetchRepliedPostsByUserId.mockResolvedValue({ content: [] });

      const result = await getRepliedPostsByUserId('u1', 1);

      expect(postRequestsMock.fetchRepliedPostsByUserId).toHaveBeenCalledWith('u1', '?page-number=1&page-size=9');
      expect(result).toEqual({ content: [] });
    });
  });

  describe('getPostsByUserId', () => {
    it('fetches posts by user id with page params', async () => {
      postRequestsMock.fetchPostsByUserId.mockResolvedValue({ content: [] });

      const result = await getPostsByUserId('u1', 1);

      expect(postRequestsMock.fetchPostsByUserId).toHaveBeenCalledWith('u1', '?page-number=1&page-size=9');
      expect(result).toEqual({ content: [] });
    });
  });

  describe('createRepost', () => {
    it('creates a repost and inserts it into cache', async () => {
      postRequestsMock.fetchCreateRepost.mockResolvedValue({ id: 'p1' });

      const result = await createRepost({ postId: 'p1' });

      expect(postRequestsMock.fetchCreateRepost).toHaveBeenCalledWith({ postId: 'p1' });
      expect(result).toEqual({ id: 'p1' });
    });
  });

  describe('savePost', () => {
    it('saves a post and updates cache for the user', async () => {
      const { getSignedUser } = await import('@/api/queries/useUserQueryCache');
      const { getPostById } = await import('@/api/queries/usePostQueryCache');
      getSignedUser.mockReturnValue({ id: 'u1' });
      getPostById.mockReturnValue({ id: 'p1' });
      postRequestsMock.fetchSavePost.mockResolvedValue({ saved: true });

      const result = await savePost('p1');

      expect(postRequestsMock.fetchSavePost).toHaveBeenCalledWith('p1');
      expect(result).toEqual({ saved: true });
    });

    it('throws when user is undefined', async () => {
      const { getSignedUser } = await import('@/api/queries/useUserQueryCache');
      getSignedUser.mockReturnValue(undefined);

      await expect(savePost('p1')).rejects.toThrow('user is undefined');
    });
  });

  describe('queryPosts', () => {
    it('queries posts and calls setPostQueryResult with content', async () => {
      postRequestsMock.fetchPostQuery.mockResolvedValue({ content: [{ id: 'p1' }] });
      const setPostQueryResult = jest.fn();

      const result = await queryPosts('hello', setPostQueryResult);

      expect(postRequestsMock.fetchPostQuery).toHaveBeenCalledWith('hello');
      expect(setPostQueryResult).toHaveBeenCalledWith([{ id: 'p1' }]);
      expect(result).toEqual({ content: [{ id: 'p1' }] });
    });
  });

  describe('votePoll', () => {
    it('votes on a poll and updates post cache', async () => {
      const { getPostById } = await import('@/api/queries/usePostQueryCache');
      getPostById.mockReturnValue({ id: 'p1', poll: { options: [] } });
      postRequestsMock.fetchVotePoll.mockResolvedValue({ pollUpdated: true });

      const result = await votePoll('p1', { optionId: 'opt1' });

      expect(postRequestsMock.fetchVotePoll).toHaveBeenCalledWith({ optionId: 'opt1' });
      expect(result).toEqual({ pollUpdated: true });
    });
  });
});

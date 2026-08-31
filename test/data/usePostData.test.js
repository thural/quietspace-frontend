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
  getSignedUser: jest.fn(),
  getSignedUserElseThrow: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/usePostQueryCache', () => ({
  insertPostCache: jest.fn(),
  updatePostCache: jest.fn(),
  deletePostCache: jest.fn(),
  getPostById: jest.fn(),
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

jest.unstable_mockModule('@/utils/fetchUtils', () => ({
  buildPageParams: jest.fn(() => ({})),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: {
    POST_CREATED: 'app:post:created',
    POST_UPDATED: 'app:post:updated',
    POST_DELETED: 'app:post:deleted',
  },
}));

const postRequestsMock = await import('@/api/requests/postRequests');
const { emit, EVENT } = await import('@/core/EventBus');
const { createPost, editPost, deletePost } = await import('@/services/data/usePostData.js');

describe('usePostData lifecycle broadcasts', () => {
  beforeEach(() => {
    emit.mockClear();
    postRequestsMock.fetchCreatePost.mockReset();
    postRequestsMock.fetchEditPost.mockReset();
    postRequestsMock.fetchDeletePost.mockReset();
  });

  it('createPost emits POST_CREATED with the created post', async () => {
    postRequestsMock.fetchCreatePost.mockResolvedValue({ id: 'p1', content: 'hi' });

    const result = await createPost({ content: 'hi' }, jest.fn());

    expect(emit).toHaveBeenCalledWith(EVENT.POST_CREATED, { post: result, source: 'self' });
  });

  it('editPost emits POST_UPDATED with postId and post', async () => {
    postRequestsMock.fetchEditPost.mockResolvedValue({ id: 'p1', content: 'edited' });

    const result = await editPost({ content: 'edited' }, 'p1', jest.fn());

    expect(emit).toHaveBeenCalledWith(EVENT.POST_UPDATED, { postId: 'p1', post: result });
  });

  it('deletePost emits POST_DELETED with postId', async () => {
    postRequestsMock.fetchDeletePost.mockResolvedValue({});

    await deletePost('p1', 'other', jest.fn());

    expect(emit).toHaveBeenCalledWith(EVENT.POST_DELETED, { postId: 'p1' });
  });
});

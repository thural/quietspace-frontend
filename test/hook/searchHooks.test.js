import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';

// Mock the API client before any data layer imports
jest.unstable_mockModule('@/api/client.js', () => ({
  default: { get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() }
}));

jest.unstable_mockModule('@/services/data/useUserData.js', () => ({
  queryUsers: jest.fn()
}));

jest.unstable_mockModule('@/services/data/usePostData.js', () => ({
  queryPosts: jest.fn()
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache.js', () => ({
  getSignedUser: jest.fn(() => ({ id: 'user-1' })),
  getSignedUserElseThrow: jest.fn(() => ({ id: 'user-1' }))
}));

const { createUserSearch } = await import('@/services/hook/search/userSearchService.js');
const { createPostSearch } = await import('@/services/hook/search/postSearchService.js');

describe('createUserSearch', () => {
  let userSearch;

  beforeEach(() => {
    jest.useFakeTimers();
    userSearch = createUserSearch();
  });

  afterEach(() => {
    userSearch.destroy();
    jest.useRealTimers();
  });

  it('should initialize with empty user list', () => {
    expect(userSearch.userQueryList).toEqual([]);
  });

  it('should expose fetchUserQuery with correct shape', () => {
    expect(userSearch.fetchUserQuery).toBeDefined();
    expect(typeof userSearch.fetchUserQuery.mutate).toBe('function');
    expect(userSearch.fetchUserQuery.isPending).toBe(false);
    expect(userSearch.fetchUserQuery.isError).toBe(false);
  });

  it('should provide update and destroy methods', () => {
    expect(typeof userSearch.update).toBe('function');
    expect(typeof userSearch.destroy).toBe('function');
  });
});

describe('createPostSearch', () => {
  let postSearch;

  beforeEach(() => {
    jest.useFakeTimers();
    postSearch = createPostSearch();
  });

  afterEach(() => {
    postSearch.destroy();
    jest.useRealTimers();
  });

  it('should initialize with empty post list', () => {
    expect(postSearch.postQueryList).toEqual([]);
  });

  it('should expose fetchPostQuery with correct shape', () => {
    expect(postSearch.fetchPostQuery).toBeDefined();
    expect(typeof postSearch.fetchPostQuery.mutate).toBe('function');
    expect(postSearch.fetchPostQuery.isPending).toBe(false);
    expect(postSearch.fetchPostQuery.isError).toBe(false);
  });

  it('should provide update and destroy methods', () => {
    expect(typeof postSearch.update).toBe('function');
    expect(typeof postSearch.destroy).toBe('function');
  });
});

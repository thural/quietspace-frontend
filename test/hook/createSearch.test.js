import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';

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

const { createSearch } = await import('@/services/hook/search/searchService.js');

describe('createSearch', () => {
  let search;

  beforeEach(() => {
    jest.useFakeTimers();
    search = createSearch();
  });

  afterEach(() => {
    search.destroy();
    jest.useRealTimers();
  });

  it('should initialize with focused=false', () => {
    expect(search.focused).toBe(false);
  });

  it('should initialize with empty query lists', () => {
    expect(search.userQueryList).toEqual([]);
    expect(search.postQueryList).toEqual([]);
  });

  it('should expose all required methods', () => {
    expect(typeof search.handleInputChange).toBe('function');
    expect(typeof search.handleKeyDown).toBe('function');
    expect(typeof search.handleInputFocus).toBe('function');
    expect(typeof search.handleInputBlur).toBe('function');
    expect(typeof search.destroy).toBe('function');
  });

  it('should expose fetchUserQuery and fetchPostQuery', () => {
    expect(search.fetchUserQuery).toBeDefined();
    expect(search.fetchPostQuery).toBeDefined();
  });

  it('should set focused=true on input change with value', () => {
    search.handleInputChange('test query');
    expect(search.focused).toBe(true);
  });

  it('should set focused=false on Escape key', () => {
    search.handleInputFocus('test');
    expect(search.focused).toBe(true);

    search.handleKeyDown('Escape', 'test');
    expect(search.focused).toBe(false);
  });

  it('should destroy without errors', () => {
    expect(() => search.destroy()).not.toThrow();
  });
});

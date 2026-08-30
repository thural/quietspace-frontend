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

const { createSearch } = await import('@/services/hook/search/useSearch.js');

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
    const event = {
      preventDefault: jest.fn(),
      stopPropagation: jest.fn(),
      target: { value: 'test query' }
    };
    search.handleInputChange(event);
    expect(search.focused).toBe(true);
  });

  it('should set focused=false on Escape key', () => {
    // First focus
    const focusEvent = {
      preventDefault: jest.fn(),
      stopPropagation: jest.fn(),
      target: { value: 'test' }
    };
    search.handleInputFocus(focusEvent);
    expect(search.focused).toBe(true);

    // Then Escape
    search.handleKeyDown({ key: 'Escape' });
    expect(search.focused).toBe(false);
  });

  it('should destroy without errors', () => {
    expect(() => search.destroy()).not.toThrow();
  });
});

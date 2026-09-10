import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/cache', () => ({
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
}));

jest.unstable_mockModule('@/modules/utils/data', () => ({
  DataUtils: {
    isPageMatchesByNumber: jest.fn(),
    pushToPageContent: jest.fn(),
    getInitInfinitePagesObject: jest.fn(),
    transformInfinitePages: jest.fn(),
    isPageIncludesEntity: jest.fn(),
    updateEntityContent: jest.fn(),
    filterPageContentById: jest.fn(),
  },
}));

jest.unstable_mockModule('@/constants/params', () => ({
  DEFAULT_PAGE_SIZE: 20,
}));

const { getQueryData, setQueryData } = await import('@/modules/cache');
const { DataUtils } = await import('@/modules/utils/data');
const { postRepository } = await import('@/services/repositories/postRepository');

describe('PostRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCachedFeed', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = postRepository.getCachedFeed();

      expect(getQueryData).toHaveBeenCalledWith(['posts']);
      expect(result).toBe(mockData);
    });
  });

  describe('setFeed', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      postRepository.setFeed(mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts'], mockData);
    });
  });

  describe('getCachedUserPosts', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = postRepository.getCachedUserPosts('u1');

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'u1']);
      expect(result).toBe(mockData);
    });
  });

  describe('setUserPosts', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      postRepository.setUserPosts('u1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts', 'u1'], mockData);
    });
  });

  describe('getCachedPostById', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { id: 'p1' };
      getQueryData.mockReturnValue(mockData);

      const result = postRepository.getCachedPostById('p1');

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'p1']);
      expect(result).toBe(mockData);
    });
  });

  describe('setPostById', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { id: 'p1' };

      postRepository.setPostById('p1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts', 'p1'], mockData);
    });
  });

  describe('getCachedSavedPosts', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = postRepository.getCachedSavedPosts();

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'saved']);
      expect(result).toBe(mockData);
    });
  });

  describe('setSavedPosts', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      postRepository.setSavedPosts(mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts', 'saved'], mockData);
    });
  });

  describe('getCachedRepliedPosts', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = postRepository.getCachedRepliedPosts();

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'replied']);
      expect(result).toBe(mockData);
    });
  });

  describe('setRepliedPosts', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      postRepository.setRepliedPosts(mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts', 'replied'], mockData);
    });
  });

  describe('insertPost', () => {
    it('pushes to existing page when cache exists', () => {
      const mockCached = { pages: [{ page: { number: 1 }, content: [{ id: 'p1' }] }] };
      const newPost = { id: 'p2' };
      const transformedData = { pages: [{ page: { number: 1 }, content: [newPost, { id: 'p1' }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.isPageMatchesByNumber.mockReturnValue(true);
      DataUtils.pushToPageContent.mockReturnValue(transformedData);

      postRepository.insertPost(newPost);

      expect(getQueryData).toHaveBeenCalledWith(['posts']);
      expect(DataUtils.pushToPageContent).toHaveBeenCalledWith(mockCached, newPost, expect.any(Function));
      expect(setQueryData).toHaveBeenCalledWith(['posts'], transformedData);
    });

    it('uses custom queryKeys when provided', () => {
      const customKey = ['custom', 'key'];
      const mockCached = { pages: [{ page: { number: 1 }, content: [] }] };
      const newPost = { id: 'p1' };
      const transformedData = { pages: [{ page: { number: 1 }, content: [newPost] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.isPageMatchesByNumber.mockReturnValue(true);
      DataUtils.pushToPageContent.mockReturnValue(transformedData);

      postRepository.insertPost(newPost, customKey);

      expect(getQueryData).toHaveBeenCalledWith(customKey);
      expect(setQueryData).toHaveBeenCalledWith(customKey, transformedData);
    });

    it('creates init page object when no cache exists', () => {
      const newPost = { id: 'p1' };
      const initData = { pages: [{ page: { number: 0 }, content: [newPost] }] };

      getQueryData.mockReturnValue(undefined);
      DataUtils.getInitInfinitePagesObject.mockReturnValue(initData);

      postRepository.insertPost(newPost);

      expect(DataUtils.getInitInfinitePagesObject).toHaveBeenCalledWith(20, [newPost]);
      expect(setQueryData).toHaveBeenCalledWith(['posts'], initData);
    });
  });

  describe('updatePost', () => {
    it('transforms cached data when cache exists', () => {
      const mockCached = { pages: [{ content: [{ id: 'p1', text: 'old' }] }] };
      const updatedPost = { id: 'p1', text: 'new' };
      const transformedData = { pages: [{ content: [updatedPost] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      postRepository.updatePost(updatedPost);

      expect(DataUtils.transformInfinitePages).toHaveBeenCalledWith(
        mockCached, 'p1', DataUtils.isPageIncludesEntity, DataUtils.updateEntityContent, updatedPost
      );
      expect(setQueryData).toHaveBeenCalledWith(['posts'], transformedData);
    });

    it('uses custom queryKeys when provided', () => {
      const customKey = ['custom', 'key'];
      const mockCached = { pages: [] };
      const updatedPost = { id: 'p1' };
      const transformedData = { pages: [] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      postRepository.updatePost(updatedPost, customKey);

      expect(getQueryData).toHaveBeenCalledWith(customKey);
      expect(setQueryData).toHaveBeenCalledWith(customKey, transformedData);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      postRepository.updatePost({ id: 'p1' });

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });

  describe('removePost', () => {
    it('filters from cached data when cache exists', () => {
      const mockCached = { pages: [{ content: [{ id: 'p1' }, { id: 'p2' }] }] };
      const transformedData = { pages: [{ content: [{ id: 'p2' }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      postRepository.removePost('p1');

      expect(DataUtils.transformInfinitePages).toHaveBeenCalledWith(
        mockCached, 'p1', DataUtils.isPageIncludesEntity, DataUtils.filterPageContentById
      );
      expect(setQueryData).toHaveBeenCalledWith(['posts'], transformedData);
    });

    it('uses custom queryKeys when provided', () => {
      const customKey = ['custom', 'key'];
      const mockCached = { pages: [] };
      const transformedData = { pages: [] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      postRepository.removePost('p1', customKey);

      expect(getQueryData).toHaveBeenCalledWith(customKey);
      expect(setQueryData).toHaveBeenCalledWith(customKey, transformedData);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      postRepository.removePost('p1');

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });
});

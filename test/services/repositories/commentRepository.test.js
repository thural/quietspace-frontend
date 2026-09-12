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
const { commentRepository } = await import('@feed-domain/repository/commentRepository');

describe('CommentRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCachedPostComments', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [{ content: [{ id: 'c1' }] }] };
      getQueryData.mockReturnValue(mockData);

      const result = commentRepository.getCachedPostComments('p1');

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'p1', 'comments']);
      expect(result).toBe(mockData);
    });

    it('returns undefined when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      const result = commentRepository.getCachedPostComments('p1');

      expect(result).toBeUndefined();
    });
  });

  describe('setPostComments', () => {
    it('delegates to setQueryData with correct key and data', () => {
      const mockData = { pages: [{ content: [{ id: 'c1' }] }] };

      commentRepository.setPostComments('p1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['posts', 'p1', 'comments'], mockData);
    });
  });

  describe('insertComment', () => {
    it('pushes to existing page when cache exists', () => {
      const mockCached = { pages: [{ page: { number: 1 }, content: [{ id: 'c1' }] }] };
      const newComment = { id: 'c2' };
      const transformedData = { pages: [{ page: { number: 1 }, content: [newComment, { id: 'c1' }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.isPageMatchesByNumber.mockReturnValue(true);
      DataUtils.pushToPageContent.mockReturnValue(transformedData);

      commentRepository.insertComment('p1', newComment);

      expect(getQueryData).toHaveBeenCalledWith(['posts', 'p1', 'comments']);
      expect(DataUtils.pushToPageContent).toHaveBeenCalledWith(mockCached, newComment, expect.any(Function));
      expect(setQueryData).toHaveBeenCalledWith(['posts', 'p1', 'comments'], transformedData);
    });

    it('creates init page object when no cache exists', () => {
      const newComment = { id: 'c2' };
      const initData = { pages: [{ page: { number: 0 }, content: [newComment] }] };

      getQueryData.mockReturnValue(undefined);
      DataUtils.getInitInfinitePagesObject.mockReturnValue(initData);

      commentRepository.insertComment('p1', newComment);

      expect(DataUtils.getInitInfinitePagesObject).toHaveBeenCalledWith(20, [newComment]);
      expect(setQueryData).toHaveBeenCalledWith(['posts', 'p1', 'comments'], initData);
    });
  });

  describe('updateComment', () => {
    it('transforms cached data when cache exists', () => {
      const mockCached = { pages: [{ content: [{ id: 'c1', text: 'old' }] }] };
      const updatedComment = { id: 'c1', text: 'new' };
      const transformedData = { pages: [{ content: [updatedComment] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      commentRepository.updateComment('p1', updatedComment);

      expect(DataUtils.transformInfinitePages).toHaveBeenCalledWith(
        mockCached, 'c1', DataUtils.isPageIncludesEntity, DataUtils.updateEntityContent, updatedComment
      );
      expect(setQueryData).toHaveBeenCalledWith(['posts', 'p1', 'comments'], transformedData);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      commentRepository.updateComment('p1', { id: 'c1' });

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });

  describe('removeComment', () => {
    it('filters from cached data when cache exists', () => {
      const mockCached = { pages: [{ content: [{ id: 'c1' }, { id: 'c2' }] }] };
      const transformedData = { pages: [{ content: [{ id: 'c2' }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      commentRepository.removeComment('p1', 'c1');

      expect(DataUtils.transformInfinitePages).toHaveBeenCalledWith(
        mockCached, 'c1', DataUtils.isPageIncludesEntity, DataUtils.filterPageContentById
      );
      expect(setQueryData).toHaveBeenCalledWith(['posts', 'p1', 'comments'], transformedData);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      commentRepository.removeComment('p1', 'c1');

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });

  describe('getCachedUserComments', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [] };
      getQueryData.mockReturnValue(mockData);

      const result = commentRepository.getCachedUserComments('u1');

      expect(getQueryData).toHaveBeenCalledWith(['comments', 'u1']);
      expect(result).toBe(mockData);
    });
  });

  describe('setUserComments', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [] };

      commentRepository.setUserComments('u1', mockData);

      expect(setQueryData).toHaveBeenCalledWith(['comments', 'u1'], mockData);
    });
  });
});

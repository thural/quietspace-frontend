import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/cache', () => ({
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
}));

jest.unstable_mockModule('@/modules/utils/data', () => ({
  DataUtils: {
    pushToPageContent: jest.fn(),
    getInitInfinitePagesObject: jest.fn(),
    transformInfinitePages: jest.fn(),
    isPageIncludesEntity: jest.fn(),
    setEntityContentSeen: jest.fn(),
    filterPageContentById: jest.fn(),
  },
}));

jest.unstable_mockModule('@/constants/params', () => ({
  DEFAULT_PAGE_SIZE: 20,
}));

const { getQueryData, setQueryData } = await import('@/modules/cache');
const { DataUtils } = await import('@/modules/utils/data');
const { notificationRepository } = await import('@notification-domain/repository/notificationRepository');

describe('NotificationRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getCachedNotifications', () => {
    it('delegates to getQueryData with correct key', () => {
      const mockData = { pages: [{ content: [{ id: 'n1' }] }] };
      getQueryData.mockReturnValue(mockData);

      const result = notificationRepository.getCachedNotifications();

      expect(getQueryData).toHaveBeenCalledWith(['notifications']);
      expect(result).toBe(mockData);
    });

    it('returns undefined when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      const result = notificationRepository.getCachedNotifications();

      expect(result).toBeUndefined();
    });
  });

  describe('setNotifications', () => {
    it('delegates to setQueryData with correct key', () => {
      const mockData = { pages: [{ content: [{ id: 'n1' }] }] };

      notificationRepository.setNotifications(mockData);

      expect(setQueryData).toHaveBeenCalledWith(['notifications'], mockData);
    });
  });

  describe('insertNotification', () => {
    it('pushes to existing page when cache exists', () => {
      const mockCached = { pages: [{ page: { number: 1 }, content: [{ id: 'n1' }] }] };
      const newNotification = { id: 'n2' };
      const transformedData = { pages: [{ page: { number: 1 }, content: [newNotification, { id: 'n1' }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.pushToPageContent.mockReturnValue(transformedData);

      notificationRepository.insertNotification(newNotification);

      expect(getQueryData).toHaveBeenCalledWith(['notifications']);
      expect(DataUtils.pushToPageContent).toHaveBeenCalledWith(mockCached, newNotification, expect.any(Function));
      expect(setQueryData).toHaveBeenCalledWith(['notifications'], transformedData);
    });

    it('creates init page object when no cache exists', () => {
      const newNotification = { id: 'n1' };
      const initData = { pages: [{ page: { number: 0 }, content: [newNotification] }] };

      getQueryData.mockReturnValue(undefined);
      DataUtils.getInitInfinitePagesObject.mockReturnValue(initData);

      notificationRepository.insertNotification(newNotification);

      expect(DataUtils.getInitInfinitePagesObject).toHaveBeenCalledWith(20, [newNotification]);
      expect(setQueryData).toHaveBeenCalledWith(['notifications'], initData);
    });
  });

  describe('setNotificationSeen', () => {
    it('transforms cached data when cache exists', () => {
      const mockCached = { pages: [{ content: [{ id: 'n1', isSeen: false }] }] };
      const transformedData = { pages: [{ content: [{ id: 'n1', isSeen: true }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      notificationRepository.setNotificationSeen('n1');

      expect(DataUtils.transformInfinitePages).toHaveBeenCalledWith(
        mockCached, 'n1', DataUtils.isPageIncludesEntity, DataUtils.setEntityContentSeen
      );
      expect(setQueryData).toHaveBeenCalledWith(['notifications'], transformedData);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      notificationRepository.setNotificationSeen('n1');

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });

  describe('removeNotification', () => {
    it('filters from cached data when cache exists', () => {
      const mockCached = { pages: [{ content: [{ id: 'n1' }, { id: 'n2' }] }] };
      const transformedData = { pages: [{ content: [{ id: 'n2' }] }] };

      getQueryData.mockReturnValue(mockCached);
      DataUtils.transformInfinitePages.mockReturnValue(transformedData);

      notificationRepository.removeNotification('n1');

      expect(DataUtils.transformInfinitePages).toHaveBeenCalledWith(
        mockCached, 'n1', DataUtils.isPageIncludesEntity, DataUtils.filterPageContentById
      );
      expect(setQueryData).toHaveBeenCalledWith(['notifications'], transformedData);
    });

    it('no-op when no cache exists', () => {
      getQueryData.mockReturnValue(undefined);

      notificationRepository.removeNotification('n1');

      expect(setQueryData).not.toHaveBeenCalled();
    });
  });
});

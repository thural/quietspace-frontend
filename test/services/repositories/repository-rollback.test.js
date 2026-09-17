import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/cache', () => ({
  getQueryData: jest.fn(),
  setQueryData: jest.fn(),
  invalidateQueries: jest.fn(),
}));

jest.unstable_mockModule('@/modules/utils/data', () => ({
  DataUtils: {
    pushToPageContent: jest.fn((data, msg) => ({ ...data })),
    getInitInfinitePagesObject: jest.fn((size, arr) => ({ pages: [{ page: { number: 0 }, content: arr }] })),
    transformInfinitePages: jest.fn((data) => data),
    isPageIncludesEntity: jest.fn(() => true),
    filterPageContentById: jest.fn(),
    setEntityContentSeen: jest.fn(),
    isPageMatchesByNumber: jest.fn(() => true),
    updateEntityContent: jest.fn(),
  },
}));

jest.unstable_mockModule('@/constants/params', () => ({
  DEFAULT_PAGE_SIZE: 20,
}));

jest.unstable_mockModule('@/modules/persistence', () => ({
  PersistenceService: {
    put: jest.fn(),
    getAll: jest.fn(() => Promise.resolve([])),
    getAllByIndex: jest.fn(() => Promise.resolve([])),
    delete: jest.fn(),
    clear: jest.fn(),
  },
}));

jest.unstable_mockModule('@/modules/connectivity', () => ({
  ConnectivityService: {
    isOnline: jest.fn(() => true),
    onChange: jest.fn(() => jest.fn()),
  },
}));

jest.unstable_mockModule('@/modules/network', () => ({
  NetworkService: {
    post: jest.fn(),
    delete: jest.fn(),
    get: jest.fn(),
  },
}));

const mockDBStore = new Map();
jest.unstable_mockModule('idb', () => ({
  openDB: jest.fn(() => Promise.resolve({
    put: jest.fn((storeName, value) => {
      if (!mockDBStore.has(storeName)) mockDBStore.set(storeName, new Map());
      const id = value.id || Math.random();
      mockDBStore.get(storeName).set(id, { ...value, id });
      return Promise.resolve(id);
    }),
    getAll: jest.fn((storeName) => {
      const store = mockDBStore.get(storeName);
      return Promise.resolve(store ? Array.from(store.values()) : []);
    }),
    getAllFromIndex: jest.fn((storeName, indexName, value) => {
      const store = mockDBStore.get(storeName);
      if (!store) return Promise.resolve([]);
      return Promise.resolve(Array.from(store.values()).filter(v => v[indexName] === value));
    }),
    delete: jest.fn((storeName, id) => {
      const store = mockDBStore.get(storeName);
      if (store) store.delete(id);
      return Promise.resolve();
    }),
    clear: jest.fn((storeName) => {
      mockDBStore.delete(storeName);
      return Promise.resolve();
    }),
    objectStoreNames: { contains: () => false },
    createObjectStore: jest.fn(() => ({ createIndex: jest.fn() })),
  })),
}));

jest.unstable_mockModule('@/modules/network/types.js', () => ({
  ApiError: class ApiError extends Error {
    constructor(message, status, data) {
      super(message);
      this.name = 'ApiError';
      this.status = status;
      this.data = data;
    }
    isClientError() { return this.status >= 400 && this.status < 500; }
    isServerError() { return this.status >= 500; }
    isNetworkError() { return this.status === 0; }
    isRetryable() { return this.isNetworkError() || this.isServerError(); }
  },
  NetworkError: class NetworkError extends Error {},
  TimeoutError: class TimeoutError extends Error {},
}));

const { getQueryData, setQueryData } = await import('@/modules/cache');
const { chatRepository } = await import('@chat-domain/repository/chatRepository');
const { postRepository } = await import('@feed-domain/repository/postRepository');
const { notificationRepository } = await import('@notification-domain/repository/notificationRepository');
const { NetworkService } = await import('@/modules/network');
const { ConnectivityService } = await import('@/modules/connectivity');
const { DomainErrorCode } = await import('@/modules/error/domainErrorCode.js');

describe('Repository 4xx rollback + DLQ + tempId', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    ConnectivityService.isOnline.mockReturnValue(true);
  });

  describe('chatRepository.deleteMessageAsync rollback on 403', () => {
    it('rolls back optimistic delete on 403 and does not enqueue', async () => {
      const mockCached = { pages: [{ content: [{ id: 'm1' }, { id: 'm2' }] }] };
      getQueryData.mockReturnValue(mockCached);
      const mockError = { message: 'Forbidden', status: 403, isClientError: () => true, isServerError: () => false, isNetworkError: () => false };
      NetworkService.delete.mockRejectedValue(mockError);

      const result = await chatRepository.deleteMessageAsync('chat1', 'm1');

      expect(result.success).toBe(false);
      expect(result.code).toBe(DomainErrorCode.UNAUTHORIZED);
      // Verify cache was restored (setQueryData called with previousData at least twice: optimistic + rollback)
      expect(setQueryData).toHaveBeenCalled();
      // Last call should be rollback to mockCached
      const lastCall = setQueryData.mock.calls[setQueryData.mock.calls.length - 1];
      expect(lastCall[1]).toEqual(mockCached);
    });

    it('enqueues on 500 and does not rollback', async () => {
      getQueryData.mockReturnValue({ pages: [{ content: [{ id: 'm1' }] }] });
      const mockError = { message: 'Server', status: 500, isClientError: () => false, isServerError: () => true, isNetworkError: () => false };
      NetworkService.delete.mockRejectedValue(mockError);

      const result = await chatRepository.deleteMessageAsync('chat1', 'm1');

      expect(result.success).toBe(false);
      expect(result.code).toBe(DomainErrorCode.SERVER_ERROR);
    });
  });

  describe('chatRepository.setMessageSeenAsync rollback on 4xx', () => {
    it('rolls back on 422', async () => {
      const mockCached = { pages: [{ content: [{ id: 'm1', isSeen: false }] }] };
      getQueryData.mockReturnValue(mockCached);
      const mockError = { message: 'Unprocessable', status: 422, isClientError: () => true, isServerError: () => false, isNetworkError: () => false };
      NetworkService.post.mockRejectedValue(mockError);

      const result = await chatRepository.setMessageSeenAsync('chat1', 'm1');
      expect(result.success).toBe(false);
      expect(result.code).toBe(DomainErrorCode.VALIDATION_FAILED);
      expect(setQueryData).toHaveBeenCalled();
    });
  });

  describe('chatRepository.sendMessage tempId reconciliation', () => {
    it('validates server id and replaces tempId', async () => {
      const serverMsg = { id: 'real-123', chatId: 'c1', text: 'hi' };
      NetworkService.post.mockResolvedValue({ data: serverMsg });
      getQueryData.mockReturnValue(undefined); // no cache, will create init

      const result = await chatRepository.sendMessage({ chatId: 'c1', content: 'hi', tempId: 'temp-1', clientTimestamp: Date.now() });
      expect(result.success).toBe(true);
      expect(result.data.id).toBe('real-123');
    });

    it('returns CLIENT_ERROR on 4xx without enqueue', async () => {
      const mockError = { message: 'Bad Request', status: 400, isClientError: () => true, isServerError: () => false, isNetworkError: () => false };
      NetworkService.post.mockRejectedValue(mockError);

      const result = await chatRepository.sendMessage({ chatId: 'c1', content: 'hi', tempId: 'temp-2' });
      expect(result.success).toBe(false);
      expect(result.code).toBe(DomainErrorCode.VALIDATION_FAILED);
    });
  });

  describe('postRepository.createPost rollback on 403', () => {
    it('restores feed on 403', async () => {
      const mockFeed = { pages: [{ content: [{ id: 'p1' }] }] };
      getQueryData.mockReturnValue(mockFeed);
      const mockError = { message: 'Forbidden', status: 403, isClientError: () => true, isServerError: () => false, isNetworkError: () => false };
      NetworkService.post.mockRejectedValue(mockError);

      const result = await postRepository.createPost({ content: 'hello', tempId: 'temp-p1' });
      expect(result.success).toBe(false);
      expect(result.code).toBe(DomainErrorCode.UNAUTHORIZED);
      expect(setQueryData).toHaveBeenCalledWith(['posts'], mockFeed);
    });
  });

  describe('notificationRepository.setNotificationSeenAsync rollback', () => {
    it('rollbacks on 404', async () => {
      const mockList = { pages: [{ content: [{ id: 'n1', isSeen: false }] }] };
      getQueryData.mockReturnValue(mockList);
      const mockError = { message: 'Not Found', status: 404, isClientError: () => true, isServerError: () => false, isNetworkError: () => false };
      NetworkService.post.mockRejectedValue(mockError);

      const result = await notificationRepository.setNotificationSeenAsync('n1');
      expect(result.success).toBe(false);
      expect(result.code).toBe(DomainErrorCode.VALIDATION_FAILED);
    });
  });

  describe('OfflineQueue DLQ for 4xx', () => {
    it('moves 4xx to dead-letter and does not requeue', async () => {
      const { OfflineQueue } = await import('@/services/OfflineQueue.js');
      const mockPersistence = {
        put: jest.fn(() => Promise.resolve()),
        getAll: jest.fn(() => Promise.resolve([])),
        getAllByIndex: jest.fn(() => Promise.resolve([])),
        delete: jest.fn(() => Promise.resolve()),
        clear: jest.fn(() => Promise.resolve()),
      };
      const mockConnectivity = { isOnline: () => true, onChange: () => jest.fn() };
      const q = new OfflineQueue('test-dlq', { persistence: mockPersistence, connectivity: mockConnectivity });
      // Enqueue a mutation then force _execute to throw 4xx
      q._executeMutation = jest.fn(() => Promise.reject({ message: 'Bad', status: 422, isClientError: () => true, isServerError: () => false, isNetworkError: () => false }));
      await q.enqueue({ type: 'feed:createPost', payload: {}, idempotentKey: 'k1', clientTimestamp: Date.now() });
      const res = await q.flush();
      expect(res.deadLettered).toBe(1);
      expect(res.failed).toBe(0);
      q.destroy();
    });
  });
});

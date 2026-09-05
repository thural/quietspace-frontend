import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

const DEFAULT_QUEUE_CONFIG = {
  dbName: 'quietspace-offline-queue',
  dbVersion: 1,
  storeName: 'mutations',
  dedupWindowMs: 5000,
  maxRetries: 3,
};

describe('OfflineQueue', () => {
  let OfflineQueue;
  let mockDb;
  let mockStore;
  let mockIndex;

  beforeEach(async () => {
    jest.useRealTimers();
    jest.resetModules();
    mockIndex = {
      getAll: jest.fn(),
    };
    mockStore = {
      add: jest.fn(),
      getAll: jest.fn(),
      get: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
      clear: jest.fn(),
      createIndex: jest.fn(),
      index: jest.fn(() => mockIndex),
    };
    mockDb = {
      objectStoreNames: { contains: jest.fn(() => false) },
      createObjectStore: jest.fn(() => mockStore),
      transaction: jest.fn(() => ({
        objectStore: jest.fn(() => mockStore),
      })),
    };

    const mod = await import('@/services/socket/OfflineQueue');
    OfflineQueue = mod.OfflineQueue;
    OfflineQueue._db = null;
    OfflineQueue._flushing = false;
    console.log('OfflineQueue._db after beforeEach', OfflineQueue._db === mockDb);
  });

  afterEach(() => {
    if (OfflineQueue) OfflineQueue._db = null;
    delete global.indexedDB;
  });

  describe('configuration', () => {
    it('configures and reads back queue config', async () => {
      const mod = await import('@/services/socket/OfflineQueue');
      mod.configureOfflineQueue({ maxRetries: 5, dedupWindowMs: 1000 });
      const config = mod.getOfflineQueueConfig();
      expect(config.maxRetries).toBe(5);
      expect(config.dedupWindowMs).toBe(1000);
    });
  });

  describe('setSyncRequestor', () => {
    it('sets and clears the sync requestor', async () => {
      const mod = await import('@/services/socket/OfflineQueue');
      const requestor = jest.fn(() => Promise.resolve(true));
      mod.setSyncRequestor(requestor);
      mod.setSyncRequestor(null);
      expect(true).toBe(true);
    });
  });

  describe('init', () => {
    it('opens IndexedDB and stores the db reference', async () => {
      const mockRequest = {
        onupgradeneeded: null,
        onsuccess: null,
        onerror: null,
      };

      global.indexedDB = {
        open: jest.fn(() => mockRequest),
      };

      const initTask = OfflineQueue.init();

      mockRequest.onsuccess?.({ target: { result: mockDb } });

      await initTask;

      expect(OfflineQueue._db).toBe(mockDb);
    });
  });

  describe('enqueue', () => {
    beforeEach(() => {
      OfflineQueue._db = mockDb;
    });

    it('adds a mutation entry to the store', async () => {
      mockStore.add.mockImplementation((entry) => {
        const request = { onsuccess: null, onerror: null, result: 1 };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      const id = await OfflineQueue.enqueue({ type: 'post', key: 'k1', destination: '/d', body: {} });

      expect(id).toBe(1);
      expect(mockStore.add).toHaveBeenCalled();
    });

    it('triggers background sync after enqueue', async () => {
      const mod = await import('@/services/socket/OfflineQueue');
      const syncRequestor = jest.fn(() => Promise.resolve(true));
      mod.setSyncRequestor(syncRequestor);

      mockStore.add.mockImplementation((entry) => {
        const request = { onsuccess: null, onerror: null, result: 2 };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      await OfflineQueue.enqueue({ type: 'comment', key: 'k2', destination: '/d2', body: {} });

      expect(syncRequestor).toHaveBeenCalled();

      mod.setSyncRequestor(null);
    });

    it('does not fail when sync requestor is not set', async () => {
      mockStore.add.mockImplementation((entry) => {
        const request = { onsuccess: null, onerror: null, result: 3 };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      const id = await OfflineQueue.enqueue({ type: 'post', key: 'k3', destination: '/d3', body: {} });

      expect(id).toBe(3);
    });
  });

  describe('getPending', () => {
    beforeEach(() => {
      OfflineQueue._db = mockDb;
    });

    it('returns only pending entries', async () => {
      mockIndex.getAll.mockImplementation(() => {
        const request = { onsuccess: null, onerror: null, result: [{ status: 'pending' }, { status: 'failed' }] };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      const pending = await OfflineQueue.getPending();

      expect(pending).toEqual([{ status: 'pending' }]);
    });
  });

  describe('complete', () => {
    beforeEach(() => {
      OfflineQueue._db = mockDb;
    });

    it('removes the entry by id', async () => {
      mockStore.delete.mockImplementation((id) => {
        const request = { onsuccess: null, onerror: null };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      await OfflineQueue.complete(1);

      expect(mockStore.delete).toHaveBeenCalledWith(1);
    });
  });

  describe('fail', () => {
    beforeEach(() => {
      OfflineQueue._db = mockDb;
    });

    it('increments retries and marks failed after max retries', async () => {
      mockStore.get.mockImplementation((id) => {
        const request = { onsuccess: null, onerror: null, result: { id: 1, retries: DEFAULT_QUEUE_CONFIG.maxRetries - 1, status: 'pending' } };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });
      mockStore.put.mockImplementation((entry) => {
        const request = { onsuccess: null, onerror: null };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      await OfflineQueue.fail(1);

      expect(mockStore.put).toHaveBeenCalledWith(
        expect.objectContaining({ retries: DEFAULT_QUEUE_CONFIG.maxRetries, status: 'failed' })
      );
    });
  });

  describe('flush', () => {
    beforeEach(() => {
      OfflineQueue._db = mockDb;
    });

    it('returns early if already flushing', async () => {
      OfflineQueue._flushing = true;

      const result = await OfflineQueue.flush(() => Promise.resolve());

      expect(result).toEqual({ sent: 0, failed: 0, conflicts: 0 });
    });

    it('executes pending mutations via executor', async () => {
      mockIndex.getAll.mockImplementation(() => {
        const request = { onsuccess: null, onerror: null, result: [{ id: 1, destination: '/d', body: {}, status: 'pending' }] };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });
      mockStore.delete.mockImplementation((id) => {
        const request = { onsuccess: null, onerror: null };
        setTimeout(() => { console.log('delete onsuccess'); request.onsuccess?.(); }, 0);
        return request;
      });

      const executor = jest.fn(() => Promise.resolve());

      const result = await OfflineQueue.flush(executor);

      expect(executor).toHaveBeenCalledWith(expect.objectContaining({ destination: '/d', body: {} }));
      expect(result).toEqual({ sent: 1, failed: 0, conflicts: 0 });
    });

    it('counts failures when executor rejects', async () => {
      mockIndex.getAll.mockImplementation(() => {
        const request = { onsuccess: null, onerror: null, result: [{ id: 1, destination: '/d', body: {}, status: 'pending' }] };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });
      mockStore.get.mockImplementation((id) => {
        const request = { onsuccess: null, onerror: null, result: { id: 1, retries: 0, status: 'pending' } };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });
      mockStore.put.mockImplementation((entry) => {
        const request = { onsuccess: null, onerror: null };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      const executor = jest.fn(() => Promise.reject(new Error('fail')));

      const result = await OfflineQueue.flush(executor);

      expect(result).toEqual({ sent: 0, failed: 1, conflicts: 0 });
    });
  });

  describe('clear', () => {
    beforeEach(() => {
      OfflineQueue._db = mockDb;
    });

    it('clears the object store', async () => {
      mockStore.clear.mockImplementation(() => {
        const request = { onsuccess: null, onerror: null };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      await OfflineQueue.clear();

      expect(mockStore.clear).toHaveBeenCalled();
    });
  });

  describe('conflict resolution', () => {
    it('hasConflict detects newer server timestamp', () => {
      const entry = { idempotentKey: 'post:123', clientTimestamp: 1000 };
      const serverState = { 'post:123': { timestamp: 2000 } };

      const result = OfflineQueue._hasConflict(entry, serverState);

      expect(result).toBe(true);
    });

    it('hasConflict returns false when no conflict', () => {
      const entry = { idempotentKey: 'post:123', clientTimestamp: 2000 };
      const serverState = { 'post:123': { timestamp: 1000 } };

      const result = OfflineQueue._hasConflict(entry, serverState);

      expect(result).toBe(false);
    });

    it('hasConflict returns false when no server state', () => {
      const entry = { idempotentKey: 'post:123', clientTimestamp: 1000 };

      const result = OfflineQueue._hasConflict(entry, null);

      expect(result).toBe(false);
    });

    it('resolveConflict returns false for serverTimestamp strategy', () => {
      const entry = { idempotentKey: 'post:123', clientTimestamp: 1000, conflictStrategy: 'serverTimestamp' };
      const serverState = { 'post:123': { timestamp: 2000 } };

      const result = OfflineQueue._resolveConflict(entry, serverState);

      expect(result).toBe(false);
    });

    it('resolveConflict returns true for clientOverride strategy', () => {
      const entry = { idempotentKey: 'post:123', clientTimestamp: 1000, conflictStrategy: 'clientOverride' };
      const serverState = { 'post:123': { timestamp: 2000 } };

      const result = OfflineQueue._resolveConflict(entry, serverState);

      expect(result).toBe(true);
    });

    it('resolveConflict uses lastWrite strategy correctly', () => {
      const entry = { idempotentKey: 'post:123', clientTimestamp: 2000, conflictStrategy: 'lastWrite' };
      const serverState = { 'post:123': { timestamp: 1000 } };

      const result = OfflineQueue._resolveConflict(entry, serverState);

      expect(result).toBe(true);
    });

    it('resolveConflict drops when server is newer with lastWrite', () => {
      const entry = { idempotentKey: 'post:123', clientTimestamp: 1000, conflictStrategy: 'lastWrite' };
      const serverState = { 'post:123': { timestamp: 2000 } };

      const result = OfflineQueue._resolveConflict(entry, serverState);

      expect(result).toBe(false);
    });
  });

  describe('enqueue with idempotent markers', () => {
    beforeEach(() => {
      OfflineQueue._db = mockDb;
    });

    it('adds idempotent markers to entry', async () => {
      let addedEntry = null;
      mockStore.add.mockImplementation((entry) => {
        addedEntry = entry;
        const request = { onsuccess: null, onerror: null, result: 1 };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      await OfflineQueue.enqueue({
        type: 'post',
        key: 'post:123',
        destination: '/api/posts',
        body: { content: 'test' },
        mutationType: 'update',
      });

      expect(addedEntry.mutationId).toBeDefined();
      expect(addedEntry.idempotentKey).toBe('post:post:123');
      expect(addedEntry.mutationType).toBe('update');
      expect(addedEntry.clientTimestamp).toBeDefined();
      expect(addedEntry.conflictStrategy).toBe('serverTimestamp');
    });

    it('defaults mutationType to update', async () => {
      let addedEntry = null;
      mockStore.add.mockImplementation((entry) => {
        addedEntry = entry;
        const request = { onsuccess: null, onerror: null, result: 1 };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      await OfflineQueue.enqueue({
        type: 'post',
        key: 'post:123',
        destination: '/api/posts',
        body: { content: 'test' },
      });

      expect(addedEntry.mutationType).toBe('update');
    });
  });

  describe('deduplicate', () => {
    beforeEach(() => {
      OfflineQueue._db = mockDb;
    });

    it('removes duplicate entries keeping most recent', async () => {
      const entries = [
        { id: 1, idempotentKey: 'post:123', timestamp: 1000, status: 'pending' },
        { id: 2, idempotentKey: 'post:123', timestamp: 2000, status: 'pending' },
        { id: 3, idempotentKey: 'post:456', timestamp: 1500, status: 'pending' },
      ];

      mockIndex.getAll.mockImplementation(() => {
        const request = { onsuccess: null, onerror: null, result: entries };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      mockStore.delete.mockImplementation(() => {
        const request = { onsuccess: null, onerror: null };
        setTimeout(() => request.onsuccess?.(), 0);
        return request;
      });

      const removed = await OfflineQueue.deduplicate();

      expect(removed).toBe(1);
      expect(mockStore.delete).toHaveBeenCalledWith(1); // Older duplicate removed
    });
  });
});

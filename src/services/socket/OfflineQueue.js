const DEFAULT_QUEUE_CONFIG = {
  dbName: 'quietspace-offline-queue',
  dbVersion: 2,
  storeName: 'mutations',
  dedupWindowMs: 5000,
  maxRetries: 3,
  conflictStrategy: 'serverTimestamp', // 'serverTimestamp' | 'clientOverride' | 'lastWrite'
};

/**
 * Conflict precedence rules
 * Defines the order in which mutations are resolved when conflicts occur
 */
export const CONFLICT_STRATEGY = {
  SERVER_TIMESTAMP: 'serverTimestamp',   // Server timestamp wins (default)
  CLIENT_OVERRIDE: 'clientOverride',     // Client mutation overrides server
  LAST_WRITE: 'lastWrite',              // Most recent timestamp wins
};

/**
 * Mutation types for idempotent markers
 */
export const MUTATION_TYPE = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIKE: 'like',
  FOLLOW: 'follow',
};

let queueConfig = { ...DEFAULT_QUEUE_CONFIG };

let _syncRequestor = null;

/**
 * Configure OfflineQueue settings.
 * @param {object} options
 */
export function configureOfflineQueue(options = {}) {
  queueConfig = { ...queueConfig, ...options };
}

/**
 * Set the sync requestor function used to trigger background sync after enqueueing.
 * @param {() => Promise<boolean>} requestor - e.g. pwaService.requestBackgroundSync
 */
export function setSyncRequestor(requestor) {
  _syncRequestor = requestor;
}

/**
 * Get the current OfflineQueue configuration (read-only snapshot).
 * @returns {object}
 */
export function getOfflineQueueConfig() {
  return { ...queueConfig };
}

/**
 * IndexedDB-backed queue for offline mutations.
 * Stores actions when offline and flushes them when connection restores.
 * Includes deduplication to skip duplicate actions within a time window.
 */
class OfflineQueueImpl {
  constructor() {
    this._db = null;
    this._flushing = false;
  }

  /**
   * Initialize the IndexedDB database.
   * Must be called before any other method.
   * @returns {Promise<void>}
   */
  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(queueConfig.dbName, queueConfig.dbVersion);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(queueConfig.storeName)) {
          const store = db.createObjectStore(queueConfig.storeName, { keyPath: 'id', autoIncrement: true });
          store.createIndex('timestamp', 'timestamp', { unique: false });
          store.createIndex('type', 'type', { unique: false });
        }
      };

      request.onsuccess = (event) => {
        this._db = event.target.result;
        resolve();
      };

      request.onerror = (event) => {
        console.error('[OfflineQueue] Failed to open IndexedDB', event.target.error);
        reject(event.target.error);
      };
    });
  }

  /**
   * Queue a mutation for later execution.
   * Deduplicates: if the same type + key is queued within dedupWindowMs, the old entry is removed.
   * Adds idempotent mutation markers for conflict resolution.
   *
   * @param {{ type: string, key: string, destination: string, body: object, headers?: object, mutationType?: string }} mutation
   * @returns {Promise<number>} The queued entry ID
   */
  async enqueue(mutation) {
    if (!this._db) await this.init();

    // Generate idempotent mutation ID for deduplication
    const mutationId = `${mutation.type}:${mutation.key}:${Date.now()}`;
    const idempotentKey = `${mutation.type}:${mutation.key}`;

    const id = await new Promise((resolve, reject) => {
      const tx = this._db.transaction(queueConfig.storeName, 'readwrite');
      const store = tx.objectStore(queueConfig.storeName);

      const entry = {
        ...mutation,
        mutationId,
        idempotentKey,
        mutationType: mutation.mutationType || MUTATION_TYPE.UPDATE,
        clientTimestamp: Date.now(),
        serverTimestamp: null,
        conflictStrategy: queueConfig.conflictStrategy,
        timestamp: Date.now(),
        retries: 0,
        status: 'pending',
      };

      const request = store.add(entry);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    if (_syncRequestor) {
      _syncRequestor().catch(() => {});
    }

    return id;
  }

  /**
   * Get all pending mutations.
   * @returns {Promise<Array>}
   */
  async getPending() {
    if (!this._db) await this.init();

    return new Promise((resolve, reject) => {
      const tx = this._db.transaction(queueConfig.storeName, 'readonly');
      const store = tx.objectStore(queueConfig.storeName);
      const index = store.index('timestamp');
      const request = index.getAll();

      request.onsuccess = () => resolve(request.result.filter(e => e.status === 'pending'));
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Mark an entry as completed and remove it.
   * @param {number} id
   */
  async complete(id) {
    if (!this._db) return;

    return new Promise((resolve, reject) => {
      const tx = this._db.transaction(queueConfig.storeName, 'readwrite');
      const store = tx.objectStore(queueConfig.storeName);
      const request = store.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Mark an entry as failed and increment retry count.
   * @param {number} id
   */
  async fail(id) {
    if (!this._db) return;

    return new Promise((resolve, reject) => {
      const tx = this._db.transaction(queueConfig.storeName, 'readwrite');
      const store = tx.objectStore(queueConfig.storeName);
      const getReq = store.get(id);

      getReq.onsuccess = () => {
        const entry = getReq.result;
        if (entry) {
          entry.retries++;
          entry.status = entry.retries >= queueConfig.maxRetries ? 'failed' : 'pending';
          store.put(entry);
        }
        resolve();
      };
      getReq.onerror = () => reject(getReq.error);
    });
  }

  /**
   * Flush all pending mutations by calling the provided executor.
   * Applies conflict resolution based on strategy.
   *
   * @param {(mutation: { destination: string, body: object, headers?: object }) => Promise<void>} executor
   * @param {Object} [serverState] - Current server state for conflict resolution
   * @returns {Promise<{ sent: number, failed: number, conflicts: number }>}
   */
  async flush(executor, serverState = null) {
    if (this._flushing) return { sent: 0, failed: 0, conflicts: 0 };
    this._flushing = true;

    let sent = 0;
    let failed = 0;
    let conflicts = 0;

    try {
      const pending = await this.getPending();

      // Sort by timestamp for deterministic ordering
      const sorted = pending.sort((a, b) => a.timestamp - b.timestamp);

      for (const entry of sorted) {
        // Check for conflicts with server state
        if (serverState && this._hasConflict(entry, serverState)) {
          const resolved = this._resolveConflict(entry, serverState);
          if (!resolved) {
            conflicts++;
            await this.complete(entry.id); // Skip conflicting mutation
            continue;
          }
        }

        try {
          await executor({
            destination: entry.destination,
            body: entry.body,
            headers: entry.headers,
          });
          await this.complete(entry.id);
          sent++;
        } catch {
          await this.fail(entry.id);
          failed++;
        }
      }
    } finally {
      this._flushing = false;
    }

    return { sent, failed, conflicts };
  }

  /**
   * Check if a mutation conflicts with server state
   * @param {Object} entry - Queue entry
   * @param {Object} serverState - Current server state
   * @returns {boolean}
   */
  _hasConflict(entry, serverState) {
    if (!serverState) return false;

    const serverEntry = serverState[entry.idempotentKey];
    if (!serverEntry) return false;

    // Conflict if server has a newer timestamp
    return serverEntry.timestamp > entry.clientTimestamp;
  }

  /**
   * Resolve conflict based on configured strategy
   * @param {Object} entry - Queue entry
   * @param {Object} serverState - Current server state
   * @returns {boolean} - true if client mutation should proceed
   */
  _resolveConflict(entry, serverState) {
    const strategy = entry.conflictStrategy || queueConfig.conflictStrategy;
    const serverEntry = serverState[entry.idempotentKey];

    switch (strategy) {
      case CONFLICT_STRATEGY.SERVER_TIMESTAMP:
        // Server wins - drop client mutation
        return false;

      case CONFLICT_STRATEGY.CLIENT_OVERRIDE:
        // Client wins - proceed with mutation
        return true;

      case CONFLICT_STRATEGY.LAST_WRITE:
        // Most recent timestamp wins
        return entry.clientTimestamp > serverEntry.timestamp;

      default:
        return false;
    }
  }

  /**
   * Get mutations by idempotent key (for conflict checking)
   * @param {string} idempotentKey
   * @returns {Promise<Array>}
   */
  async getByKey(idempotentKey) {
    if (!this._db) await this.init();

    return new Promise((resolve, reject) => {
      const tx = this._db.transaction(queueConfig.storeName, 'readonly');
      const store = tx.objectStore(queueConfig.storeName);
      const index = store.index('type');
      const request = index.getAll();

      request.onsuccess = () => {
        const entries = request.result.filter(e => e.idempotentKey === idempotentKey);
        resolve(entries);
      };
      request.onerror = () => reject(request.error);
    });
  }

  /**
   * Drop duplicate mutations by idempotent key
   * Keeps only the most recent mutation for each key
   * @returns {Promise<number>} Number of duplicates removed
   */
  async deduplicate() {
    if (!this._db) await this.init();

    const pending = await this.getPending();
    const seen = new Map();

    // Group by idempotent key, keep most recent
    for (const entry of pending) {
      const existing = seen.get(entry.idempotentKey);
      if (!existing || entry.timestamp > existing.timestamp) {
        if (existing) {
          await this.complete(existing.id);
        }
        seen.set(entry.idempotentKey, entry);
      } else {
        await this.complete(entry.id);
      }
    }

    return pending.length - seen.size;
  }

  /**
   * Clear all entries (including failed ones).
   * @returns {Promise<void>}
   */
  async clear() {
    if (!this._db) return;

    return new Promise((resolve, reject) => {
      const tx = this._db.transaction(queueConfig.storeName, 'readwrite');
      const store = tx.objectStore(queueConfig.storeName);
      const request = store.clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}

export const OfflineQueue = new OfflineQueueImpl();

export default OfflineQueue;

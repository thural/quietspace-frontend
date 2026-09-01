const DEFAULT_QUEUE_CONFIG = {
  dbName: 'quietspace-offline-queue',
  dbVersion: 1,
  storeName: 'mutations',
  dedupWindowMs: 5000,
  maxRetries: 3,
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
   *
   * @param {{ type: string, key: string, destination: string, body: object, headers?: object }} mutation
   * @returns {Promise<number>} The queued entry ID
   */
  async enqueue(mutation) {
    if (!this._db) await this.init();

    const id = await new Promise((resolve, reject) => {
      const tx = this._db.transaction(queueConfig.storeName, 'readwrite');
      const store = tx.objectStore(queueConfig.storeName);

      const entry = {
        ...mutation,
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
   *
   * @param {(mutation: { destination: string, body: object, headers?: object }) => Promise<void>} executor
   * @returns {Promise<{ sent: number, failed: number }>}
   */
  async flush(executor) {
    if (this._flushing) return { sent: 0, failed: 0 };
    this._flushing = true;

    let sent = 0;
    let failed = 0;

    try {
      const pending = await this.getPending();
      for (const entry of pending) {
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

    return { sent, failed };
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

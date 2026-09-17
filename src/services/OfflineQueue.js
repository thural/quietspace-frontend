/**
 * OfflineQueue - IndexedDB-backed mutation queue for offline-first PWAs
 * Handles enqueueing, deduplication, and auto-flush on reconnect
 */
import { PersistenceService } from '@/modules/persistence';
import { ConnectivityService } from '@/modules/connectivity';
import { EVENT, emitTyped } from '@/core/EventBus';
// CONFLICT_STRATEGY reserved for future deterministic replay (serverTimestamp vs clientTimestamp)

const STORE_NAME = 'outbox';
const DLQ_STORE_NAME = 'dead-letter';

export class OfflineQueue {
  #dbPromise = null;

  constructor(domainName = 'default', { persistence = PersistenceService, connectivity = ConnectivityService } = {}) {
    this.domainName = domainName;
    this.storeName = `${STORE_NAME}:${domainName}`;
    this.persistence = persistence;
    this.connectivity = connectivity;
    this._flushPromise = null;
    this._isFlushing = false;
    this._unsubscribeConnectivity = null;

    // Auto-flush on reconnect
    this._unsubscribeConnectivity = connectivity.onChange((isOnline) => {
      if (isOnline) {
        this.flush();
      }
    });
  }

  /**
   * Lazily initialize IndexedDB connection
   */
  async #getDB() {
    const storeName = this.storeName;
    if (!this.#dbPromise) {
      const { openDB } = await import('idb');
      this.#dbPromise = openDB('quietspace-pwa', 2, {
        upgrade(db) {
          // Create outbox store for this domain if not exists
          if (!db.objectStoreNames.contains(storeName)) {
            const store = db.createObjectStore(storeName, { keyPath: 'id', autoIncrement: true });
            store.createIndex('type', 'type');
            store.createIndex('idempotentKey', 'idempotentKey', { unique: false });
            store.createIndex('clientTimestamp', 'clientTimestamp');
          }
          
          // Create dead-letter queue store
          if (!db.objectStoreNames.contains(DLQ_STORE_NAME)) {
            const dlqStore = db.createObjectStore(DLQ_STORE_NAME, { keyPath: 'id', autoIncrement: true });
            dlqStore.createIndex('type', 'type');
            dlqStore.createIndex('idempotentKey', 'idempotentKey', { unique: false });
            dlqStore.createIndex('clientTimestamp', 'clientTimestamp');
            dlqStore.createIndex('status', 'status');
            dlqStore.createIndex('errorCode', 'errorCode');
          }
        },
      });
    }
    return this.#dbPromise;
  }

  /**
   * Enqueue a mutation for offline processing
   * @param {Object} mutation - Mutation object
   * @param {string} mutation.type - Domain-prefixed type (e.g., 'chat:sendMessage')
   * @param {Object} mutation.payload - Mutation payload
   * @param {string} mutation.idempotentKey - Unique key for deduplication (format: 'type:key')
   * @param {number} mutation.clientTimestamp - Client timestamp for ordering
   * @param {string} [mutation.mutationId] - Auto-generated if not provided
   * @returns {Promise<string>} Mutation ID
   */
  async enqueue(mutation) {
    const fullMutation = {
      ...mutation,
      mutationId: mutation.mutationId || crypto.randomUUID(),
      domainName: this.domainName,
      createdAt: Date.now(),
      retryCount: 0,
    };

    // Validate required fields
    if (!fullMutation.type) throw new Error('Mutation type is required');
    if (!fullMutation.idempotentKey) throw new Error('idempotentKey is required');
    if (!fullMutation.clientTimestamp) throw new Error('clientTimestamp is required');

    // Deduplicate before enqueueing
    await this.deduplicate(fullMutation.idempotentKey);

    const db = await this.#getDB();
    await db.put(this.storeName, fullMutation);
    return fullMutation.mutationId;
  }

  /**
   * Deduplicate mutations within the idempotent window
   * Keeps only the most recent mutation per idempotentKey
   * @param {string} idempotentKey
   * @param {number} [dedupWindowMs=5000] - Time window for deduplication
   */
  async deduplicate(idempotentKey, dedupWindowMs = 5000) {
    const db = await this.#getDB();
    const mutations = await db.getAllFromIndex(this.storeName, 'idempotentKey', idempotentKey);
    if (mutations.length <= 1) return;

    const cutoff = Date.now() - dedupWindowMs;
    const recent = mutations.filter(m => m.createdAt > cutoff);
    if (recent.length <= 1) return;

    // Keep only the most recent, delete older ones
    recent.sort((a, b) => b.createdAt - a.createdAt);
    for (let i = 1; i < recent.length; i++) {
      await db.delete(this.storeName, recent[i].id);
    }
  }

  /**
   * Drain all mutations from the queue, sorted by clientTimestamp
   * @returns {Promise<Array>} Sorted mutations
   */
  async drain() {
    const db = await this.#getDB();
    const mutations = await db.getAll(this.storeName);
    return mutations.sort((a, b) => a.clientTimestamp - b.clientTimestamp);
  }

  /**
   * Requeue a mutation with exponential backoff
   * @param {Object} mutation
   * @param {Object} options
   * @param {boolean} options.backoff - Apply exponential backoff
   */
  async requeue(mutation, { backoff = false } = {}) {
    const db = await this.#getDB();
    if (backoff) {
      mutation.retryCount = (mutation.retryCount || 0) + 1;
      mutation.nextRetryAt = Date.now() + Math.min(1000 * 2 ** mutation.retryCount, 30000);
    }
    await db.put(this.storeName, mutation);
  }

  /**
   * Flush the queue - process all mutations in order
   * @returns {Promise<Object>} Result with success count and errors
   */
  async flush() {
    if (this._isFlushing) return this._flushPromise;

    this._isFlushing = true;
    this._flushPromise = this._doFlush();
    
    try {
      return await this._flushPromise;
    } finally {
      this._isFlushing = false;
      this._flushPromise = null;
    }
  }

  async _doFlush() {
    if (!this.connectivity.isOnline()) {
      return { success: 0, failed: 0, deadLettered: 0, errors: ['Offline'] };
    }

    const mutations = await this.drain();
    let success = 0;
    let failed = 0;
    let deadLettered = 0;
    const errors = [];

    for (const mutation of mutations) {
      try {
        await this._executeMutation(mutation);
        const db = await this.#getDB();
        await db.delete(this.storeName, mutation.id);
        success++;
      } catch (err) {
        const apiError = err;
        
        // Check if it's a client error (4xx) - these should not be retried
        if (apiError && apiError.isClientError && apiError.isClientError()) {
          // Move to dead-letter queue
          await this._moveToDeadLetterQueue(mutation, apiError);
          deadLettered++;
          // Also remove from main queue
          const db = await this.#getDB();
          await db.delete(this.storeName, mutation.id);
        } else if (apiError && (apiError.isServerError?.() || apiError.isNetworkError?.())) {
          // Retryable: network error or server error
          await this.requeue(mutation, { backoff: true });
          failed++;
        } else {
          // Unknown error - treat as retryable
          await this.requeue(mutation, { backoff: true });
          failed++;
        }
        errors.push({ mutationId: mutation.mutationId, error: err.message, status: err.status });
        break; // Stop on first failure to preserve order
      }
    }

    return { success, failed, deadLettered, errors };
  }

  async _executeMutation(mutation) {
    switch (mutation.type) {
      case 'chat:sendMessage':
        await this._sendChatMessage(mutation.payload);
        break;
      case 'feed:addReaction':
        await this._addReaction(mutation.payload);
        break;
      case 'feed:createPost':
        await this._createPost(mutation.payload);
        break;
      case 'feed:deletePost':
        await this._deletePost(mutation.payload);
        break;
      case 'chat:deleteMessage':
        await this._deleteChatMessage(mutation.payload);
        break;
      case 'feed:createComment':
        await this._createComment(mutation.payload);
        break;
      default:
        throw new Error(`Unknown mutation type: ${mutation.type}`);
    }
  }

  /**
   * Move a failed mutation to the dead-letter queue
   * @param {Object} mutation - The failed mutation
   * @param {Error} error - The error that caused the failure
   */
  async _moveToDeadLetterQueue(mutation, error) {
    const db = await this.#getDB();
    
    const dlqEntry = {
      originalMutation: mutation,
      error: {
        message: error.message,
        status: error.status,
        code: error.code || error.status,
      },
      failedAt: Date.now(),
      attempts: mutation.retryCount || 0,
      status: 'dead-lettered',
      domainName: this.domainName,
    };

    await db.delete(this.storeName, mutation.id);
    await db.put(DLQ_STORE_NAME, dlqEntry);
    // Emit DLQ event for UI notification
    try {
      emitTyped(EVENT.system.DLQ_ENTRY_ADDED, {
        mutationId: mutation.mutationId,
        type: mutation.type,
        message: error.message,
        status: error.status,
        code: error.code || error.status,
        domainName: this.domainName,
        timestamp: Date.now(),
      });
    } catch { /* ignore emit errors */ }
  }

  // API methods for each mutation type
  async _sendChatMessage(payload) {
    const { NetworkService } = await import('@/modules/network');
    return NetworkService.post('/chat/messages', payload);
  }

  async _addReaction(payload) {
    const { NetworkService } = await import('@/modules/network');
    return NetworkService.post(`/posts/${payload.postId}/reactions`, { reactionType: payload.reactionType });
  }

  async _createPost(payload) {
    const { NetworkService } = await import('@/modules/network');
    return NetworkService.post('/posts', payload);
  }

  async _deletePost(payload) {
    const { NetworkService } = await import('@/modules/network');
    return NetworkService.delete(`/posts/${payload.postId}`);
  }

  async _deleteChatMessage(payload) {
    const { NetworkService } = await import('@/modules/network');
    return NetworkService.delete(`/chat/messages/${payload.messageId}`);
  }

  async _createComment(payload) {
    const { NetworkService } = await import('@/modules/network');
    return NetworkService.post(`/posts/${payload.postId}/comments`, payload);
  }

  /**
   * Clear all mutations from the queue
   */
  async clear() {
    const db = await this.#getDB();
    await db.clear(this.storeName);
  }

  /**
   * Get dead-letter queue entries
   */
  async getDeadLetterQueue() {
    const db = await this.#getDB();
    return db.getAll(DLQ_STORE_NAME);
  }

  /**
   * Clear dead-letter queue
   */
  async clearDeadLetterQueue() {
    const db = await this.#getDB();
    await db.clear(DLQ_STORE_NAME);
  }

  /**
   * Destroy the queue and cleanup listeners
   */
  destroy() {
    this._unsubscribeConnectivity?.();
    this.#dbPromise = null;
  }
}

export default OfflineQueue;

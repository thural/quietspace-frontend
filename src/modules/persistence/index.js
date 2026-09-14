import { openDB } from 'idb';
import { createMockPersistenceService } from './mock.js';

const DB_NAME = 'quietspace-pwa';
const DB_VERSION = 1;
const STORE_NAME = 'outbox';

let dbPromise = null;

/**
 * Initialize IndexedDB connection
 * @returns {Promise<IDBDatabase>}
 */
async function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
          store.createIndex('type', 'type');
          store.createIndex('idempotentKey', 'idempotentKey', { unique: false });
          store.createIndex('clientTimestamp', 'clientTimestamp');
        }
      },
    });
  }
  return dbPromise;
}

/**
 * PersistenceService facade.
 * Provides IndexedDB for outbox/offline queue and localStorage/sessionStorage for legacy data.
 * @type {import('./types.js').PersistenceService}
 */
export const PersistenceService = {
  // IndexedDB methods for outbox/offline queue
  async init() {
    await getDB();
  },

  async put(storeName, item) {
    const db = await getDB();
    return db.put(storeName, item);
  },

  async get(storeName, id) {
    const db = await getDB();
    return db.get(storeName, id);
  },

  async getAll(storeName) {
    const db = await getDB();
    return db.getAll(storeName);
  },

  async getAllByIndex(storeName, indexName, value) {
    const db = await getDB();
    return db.getAllFromIndex(storeName, indexName, value);
  },

  async delete(storeName, id) {
    const db = await getDB();
    return db.delete(storeName, id);
  },

  async clear(storeName) {
    const db = await getDB();
    return db.clear(storeName);
  },

  // Legacy localStorage methods (for backward compatibility)
  get(key) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  clear() {
    localStorage.clear();
  },

  getSession(key) {
    try {
      const value = sessionStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  },

  setSession(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable
    }
  },

  removeSession(key) {
    sessionStorage.removeItem(key);
  },

  clearSession() {
    sessionStorage.clear();
  },

  createMock: createMockPersistenceService,
};

export default PersistenceService;

/**
 * Register PersistenceService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerPersistenceService(registry) {
  registry.register('persistence', PersistenceService);
}
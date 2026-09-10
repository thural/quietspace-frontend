import { Store, Signal, ComputedValue } from './types.js';
import { createMockStoreService } from './mock.js';
import { getSignedUser, getSignedUserElseThrow } from './selectors.js';

/**
 * @typedef {Object} StoreService
 * @property {function(any): Store} createStore - Create a new store
 * @property {function(any): Signal} signal - Create a signal
 * @property {function(function): Signal} computed - Create a computed value
 * @property {function(string, Store): void} persist - Persist store to localStorage
 * @property {function(): Object} getSignedUser - Get signed-in user (null if not authenticated)
 * @property {function(): Object} getSignedUserElseThrow - Get signed-in user or throw
 * @property {function(): StoreService} createMock - Create mock StoreService
 */

/**
 * Create a new store with the given initial state.
 * @param {Object} [initialState] - Initial state object
 * @returns {Store} A new store instance
 */
export function createStore(initialState = {}) {
  return new Store(initialState);
}

/**
 * Create a reactive signal.
 * @param {*} [initialValue] - Initial signal value
 * @returns {Signal} A new signal instance
 */
export function signal(initialValue) {
  return new Signal(initialValue);
}

/**
 * Create a derived/computed value.
 * @param {function} getter - Function that returns the computed value
 * @returns {ComputedValue} A new computed value instance
 */
export function computed(getter) {
  return new ComputedValue(getter);
}

/**
 * Persist a store to localStorage.
 * @param {Store} store - The store to persist
 * @param {string} key - The storage key
 */
export function persist(store, key) {
  const stored = localStorage.getItem(key);
  if (stored) {
    store.setState(JSON.parse(stored));
  }

  store.subscribe(() => {
    localStorage.setItem(key, JSON.stringify(store.getState()));
  });
}

/**
 * Main StoreService facade export.
 * @type {StoreService}
 */
export const StoreService = {
  createStore,
  signal,
  computed,
  persist,
  getSignedUser,
  getSignedUserElseThrow,
  createMock: createMockStoreService,
};

export default StoreService;

/**
 * Register StoreService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerStoreService(registry) {
  registry.register('store', StoreService);
}
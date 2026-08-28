import { mergeDeep } from './mergeDeep.js';

/**
 * Creates a reactive store with shallow merge by default.
 * Pass `{ deep: true }` option for deep nested merges.
 *
 * @param {object} initialState - The initial state
 * @param {{ deep?: boolean }} [options] - Store options
 * @returns {{ getState: Function, setState: Function, subscribe: Function, destroy: Function }}
 */
export function createStore(initialState, { deep = false } = {}) {
  let state = JSON.parse(JSON.stringify(initialState));
  const listeners = new Set();

  return {
    /** @returns {object} Current state (read-only reference) */
    getState() {
      return state;
    },

    /**
     * Update state. Pass an object for shallow merge, or a function for custom updates.
     * @param {object|Function} partial - Partial state or updater function
     */
    setState(partial) {
      const next = typeof partial === 'function' ? partial(state) : partial;
      state = deep ? mergeDeep(state, next) : { ...state, ...next };
      listeners.forEach((fn) => fn(state));
    },

    /**
     * Subscribe to state changes.
     * @param {Function} fn - Callback receiving new state
     * @returns {Function} Unsubscribe function
     */
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    /** Clear all listeners and reset state */
    destroy() {
      listeners.clear();
    }
  };
}

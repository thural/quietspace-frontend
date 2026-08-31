import { mergeDeep } from './mergeDeep.js';

const shallowMerge = (state, next) => ({ ...state, ...next });

/**
 * Creates a reactive store with configurable merge strategy.
 *
 * @param {object} initialState - The initial state
 * @param {{ deep?: boolean, merge?: Function }} [options] - Store options
 *   - deep: use deep merge (default: false, shallow)
 *   - merge: custom merge function (state, next) => mergedState — overrides deep
 * @returns {{ getState: Function, setState: Function, subscribe: Function, destroy: Function }}
 */
export function createStore(initialState, { deep = false, merge: customMerge } = {}) {
  let state = JSON.parse(JSON.stringify(initialState));
  const listeners = new Set();

  const mergeFn = customMerge || (deep ? mergeDeep : shallowMerge);

  return {
    /** @returns {object} Current state (read-only reference) */
    getState() {
      return state;
    },

    /**
     * Update state. Pass an object for merge, or a function for custom updates.
     * @param {object|Function} partial - Partial state or updater function
     */
    setState(partial) {
      const next = typeof partial === 'function' ? partial(state) : partial;
      state = mergeFn(state, next);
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

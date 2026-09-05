import { Store } from '../index.js';

/**
 * Zustand-inspired store wrapper.
 * Provides a simple store implementation based on the Store class.
 */
export const zustandStore = (initialState = {}) => {
  const store = new Store(initialState);

  return {
    getState: () => store.getState(),
    setState: (state) => store.setState(state),
    subscribe: (callback) => store.subscribe(callback),
  };
};
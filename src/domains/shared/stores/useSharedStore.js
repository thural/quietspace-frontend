import { createStore, signal } from '@/core';

const useSharedStore = createStore({
  state: {
    cache: {},
    isInitialized: false,
    isLoading: false,
    error: null,
  },
  signals: {
    setCache: (key, value) => {
      const cache = { ...useSharedStore.getState().cache };
      cache[key] = value;
      useSharedStore.setState({ cache });
    },
    setCacheBulk: (entries) => {
      useSharedStore.setState({ cache: { ...useSharedStore.getState().cache, ...entries } });
    },
    setInitialized: (initialized) => {
      useSharedStore.setState({ isInitialized: initialized });
    },
    setError: (error) => {
      useSharedStore.setState({ isError: true, error });
    },
    clearError: () => {
      useSharedStore.setState({ isError: false, error: null });
    },
  },
  actions: {
    async initialize() {
      useSharedStore.setState({ isLoading: true });
      // TODO: actual initialization
      useSharedStore.setState({ isLoading: false, isInitialized: true });
    },
    async invalidateCache(key) {
      useSharedStore.setState({ cache: { ...useSharedStore.getState().cache } });
      delete useSharedStore.getState().cache[key];
    },
  },
});

export { useSharedStore };
export default useSharedStore;
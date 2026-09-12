import { createStore, signal } from '@/core';

const useStompStore = createStore({
  state: {
    clientContext: {
      subscribe: null,
      isClientConnected: false,
    },
    isLoading: false,
    error: null,
  },
  signals: {
    setClientContext: (context) => {
      useStompStore.setState({ clientContext: context });
    },
    setIsClientConnected: (connected) => {
      useStompStore.setState({ clientContext: { ...useStompStore.getState().clientContext, isClientConnected: connected } });
    },
    setSubscribe: (subscribeFn) => {
      useStompStore.setState({ clientContext: { ...useStompStore.getState().clientContext, subscribe: subscribeFn } });
    },
  },
  actions: {
    updateConnectionStatus: (connected) => {
      useStompStore.signals.setIsClientConnected(connected);
    },
    registerSubscribe: (subscribeFn) => {
      useStompStore.signals.setSubscribe(subscribeFn);
    },
  },
});

export { useStompStore };
export default useStompStore;
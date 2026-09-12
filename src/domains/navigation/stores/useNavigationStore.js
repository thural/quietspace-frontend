import { createStore, signal } from '@/core';

const useNavigationStore = createStore({
  state: {
    currentPage: 'home',
    previousPage: null,
    params: {},
    isTransitioning: false,
  },
  signals: {
    setCurrentPage: (page) => {
      useNavigationStore.setState({ currentPage: page });
    },
    setPreviousPage: (page) => {
      useNavigationStore.setState({ previousPage: page });
    },
    setParams: (params) => {
      useNavigationStore.setState({ params });
    },
    setTransitioning: (isTransitioning) => {
      useNavigationStore.setState({ isTransitioning: isTransitioning });
    },
  },
  actions: {
    async navigateTo(page, params = {}) {
      useNavigationStore.setState({ previousPage: useNavigationStore.getState().currentPage, currentPage: page, params, isTransitioning: true });
      // TODO: actual navigation
      useNavigationStore.setState({ isTransitioning: false });
    },
    async goBack() {
      useNavigationStore.setState({ currentPage: useNavigationStore.getState().previousPage, isTransitioning: true });
      // TODO: actual go back
      useNavigationStore.setState({ isTransitioning: false });
    },
  },
});

export { useNavigationStore };
export default useNavigationStore;
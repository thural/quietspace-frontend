import { createStore, signal } from '@/core';

const useSearchStore = createStore({
  state: {
    query: '',
    results: [],
    isLoading: false,
    isError: false,
    error: null,
    noResults: false,
  },
  signals: {
    setQuery: (query) => {
      useSearchStore.setState({ query });
    },
    setResults: (results) => {
      useSearchStore.setState({ results });
    },
    setLoading: (isLoading) => {
      useSearchStore.setState({ isLoading: isLoading });
    },
    setError: (error) => {
      useSearchStore.setState({ isError: true, error });
    },
    clearError: () => {
      useSearchStore.setState({ isError: false, error: null });
    },
    setNoResults: (noResults) => {
      useSearchStore.setState({ noResults });
    },
  },
  actions: {
    async search(query) {
      useSearchStore.setState({ query, isLoading: true, results: [], noResults: false });
      // TODO: actual search service call
      useSearchStore.setState({ isLoading: false, results: [], noResults: query.length > 0 ? false : true });
    },
    async clearResults() {
      useSearchStore.setState({ query: '', results: [], noResults: false });
    },
    reset() {
      useSearchStore.setState({
        query: '',
        results: [],
        isLoading: false,
        isError: false,
        error: null,
        noResults: false,
      });
    },
  },
});

export { useSearchStore };
export default useSearchStore;
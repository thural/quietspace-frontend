import { createStore } from '@/core';

const useThemeStore = createStore({
  state: {
    data: false,
  },
  signals: {
    setThemeStore: (checked) => {
      useThemeStore.setState({ data: checked });
    },
  },
  actions: {
    toggleTheme() {
      useThemeStore.setState({ data: !useThemeStore.getState().data });
    },
    setTheme(theme) {
      useThemeStore.setState({ data: theme });
    },
    reset() {
      useThemeStore.setState({ data: false });
    },
  },
});

export { useThemeStore };
export default useThemeStore;
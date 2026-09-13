import { createStore, signal } from '@/core';

const useSettingsStore = createStore({
  state: {
    theme: 'system',
    notifications: { email: true, realtime: true },
    privacy: { profileVisible: 'all', postsVisible: 'friends' },
    isLoading: false,
    isError: false,
    error: null,
  },
  signals: {
    setTheme: (theme) => {
      useSettingsStore.setState({ theme });
    },
    setNotificationPreference: (category, enabled) => {
      useSettingsStore.setState({ notifications: { ...useSettingsStore.getState().notifications, [category]: enabled } });
    },
    setPrivacyPreference: (category, value) => {
      useSettingsStore.setState({ privacy: { ...useSettingsStore.getState().privacy, [category]: value } });
    },
    setError: (error) => {
      useSettingsStore.setState({ isError: true, error });
    },
    clearError: () => {
      useSettingsStore.setState({ isError: false, error: null });
    },
  },
  actions: {
    async saveSettings(formData) {
      useSettingsStore.setState({ isLoading: true });
      // TODO: actual settings save
      useSettingsStore.setState({ isLoading: false });
    },
    async changePassword(formData) {
      useSettingsStore.setState({ isLoading: true });
      // TODO: actual password change
      useSettingsStore.setState({ isLoading: false });
    },
    reset() {
      useSettingsStore.setState({
        theme: 'system',
        notifications: { email: true, realtime: true },
        privacy: { profileVisible: 'all', postsVisible: 'friends' },
        isLoading: false,
        isError: false,
        error: null,
      });
    },
  },
});

export { useSettingsStore };
export default useSettingsStore;
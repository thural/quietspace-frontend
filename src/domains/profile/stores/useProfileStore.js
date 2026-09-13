import { createStore, signal } from '@/core';

const useProfileStore = createStore({
  state: {
    profile: null,
    isLoading: false,
    isError: false,
    error: null,
    isEditing: false,
  },
  signals: {
    setProfile: (profile) => {
      useProfileStore.setState({ profile });
    },
    setError: (error) => {
      useProfileStore.setState({ isError: true, error });
    },
    clearError: () => {
      useProfileStore.setState({ isError: false, error: null });
    },
    setEditing: (editing) => {
      useProfileStore.setState({ isEditing: editing });
    },
  },
  actions: {
    async loadProfile(userId) {
      useProfileStore.setState({ isLoading: true });
      // TODO: actual profile loading
      useProfileStore.setState({ isLoading: false });
    },
    async updateProfile(formData) {
      useProfileStore.setState({ isLoading: true, isEditing: true });
      // TODO: actual profile update
      useProfileStore.setState({ isLoading: false, isEditing: false });
    },
    async changePassword(oldPassword, newPassword) {
      useProfileStore.setState({ isLoading: true });
      // TODO: actual password change
      useProfileStore.setState({ isLoading: false });
    },
    async uploadAvatar(formData) {
      useProfileStore.setState({ isLoading: true });
      // TODO: actual avatar upload
      useProfileStore.setState({ isLoading: false });
    },
    reset() {
      useProfileStore.setState({
        profile: null,
        isLoading: false,
        isError: false,
        error: null,
        isEditing: false,
      });
    },
  },
});

export { useProfileStore };
export default useProfileStore;
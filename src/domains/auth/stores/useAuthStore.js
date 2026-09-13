import { createStore, signal } from '@/core';

const useAuthStore = createStore({
  state: {
    isAuthenticated: false,
    isLoading: false,
    isError: false,
    error: null,
    data: { id: '', message: '', accessToken: '', userId: '' },
    isActivationStage: false,
    loginStatus: 'idle',
  },
  signals: {
    setAccessToken: (token) => {
      useAuthStore.setState({ data: { ...useAuthStore.getState().data, accessToken: token } });
    },
    setUser: (user) => {
      useAuthStore.setState({ data: { ...useAuthStore.getState().data, user } });
    },
    setIsAuthenticated: (value) => {
      useAuthStore.setState({ isAuthenticated: value });
    },
    setLoginStatus: (status) => {
      useAuthStore.setState({ loginStatus: status });
    },
    clearAuthData: () => {
      useAuthStore.setState({
        data: { id: '', message: '', accessToken: '', userId: '' },
        isAuthenticated: false,
        loginStatus: 'idle',
      });
    },
  },
  actions: {
    async signIn(credentials) {
      useAuthStore.setState({ isLoading: true, isError: false, error: null });
      // TODO: actual auth service call
      useAuthStore.setIsAuthenticated(true);
      useAuthStore.setLoginStatus('success');
      useAuthStore.setState({ isLoading: false });
    },
    async signOut() {
      useAuthStore.setState({ isLoading: true });
      // TODO: actual signout service call
      useAuthStore.clearAuthData();
      useAuthStore.setState({ isLoading: false });
    },
    async refreshToken() {
      useAuthStore.setState({ isLoading: true });
      // TODO: actual token refresh
      useAuthStore.setState({ isLoading: false });
    },
    reset() {
      useAuthStore.clearAuthData();
      useAuthStore.setState({
        isLoading: false,
        isError: false,
        error: null,
        isActivationStage: false,
        loginStatus: 'idle',
      });
    },
  },
});

export { useAuthStore };
export default useAuthStore;
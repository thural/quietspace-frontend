import { createStore, signal } from '@/core';

const useNotificationStore = createStore({
  state: {
    notifications: [],
    unreadCount: 0,
    isLoading: false,
    isError: false,
    error: null,
    preferences: { email: true, realtime: true },
  },
  signals: {
    setNotifications: (notifications) => {
      useNotificationStore.setState({ notifications });
    },
    addNotification: (notification) => {
      useNotificationStore.setState({ notifications: [notification, ...useNotificationStore.getState().notifications] });
    },
    setUnreadCount: (count) => {
      useNotificationStore.setState({ unreadCount: count });
    },
    setPreferences: (prefs) => {
      useNotificationStore.setState({ preferences });
    },
    setError: (error) => {
      useNotificationStore.setState({ isError: true, error });
    },
    clearError: () => {
      useNotificationStore.setState({ isError: false, error: null });
    },
    markAsRead: (notificationId) => {
      useNotificationStore.setState({
        notifications: useNotificationStore.getState().notifications.map(n => n.id === notificationId ? { ...n, read: true } : n),
        unreadCount: Math.max(0, useNotificationStore.getState().unreadCount - 1),
      });
    },
    clearAllNotifications: () => {
      useNotificationStore.setState({ notifications: [], unreadCount: 0 });
    },
  },
  actions: {
    async loadNotifications() {
      useNotificationStore.setState({ isLoading: true });
      // TODO: actual notification loading
      useNotificationStore.setState({ isLoading: false, notifications: [] });
    },
    async createNotification(type, data) {
      useNotificationStore.setState({ isLoading: true });
      // TODO: actual notification creation
      useNotificationStore.setState({ isLoading: false });
      this.signals.addNotification({ id: Date.now(), type, data, read: false, timestamp: Date.now() });
    },
    async clearNotifications() {
      useNotificationStore.setState({ isLoading: true });
      // TODO: actual clearing
      useNotificationStore.setState({ isLoading: false, notifications: [], unreadCount: 0 });
    },
    reset() {
      useNotificationStore.setState({
        notifications: [],
        unreadCount: 0,
        isLoading: false,
        isError: false,
        error: null,
        preferences: { email: true, realtime: true },
      });
    },
  },
});

export { useNotificationStore };
export default useNotificationStore;
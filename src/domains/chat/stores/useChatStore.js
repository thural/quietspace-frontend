import { createStore, signal } from '@/core';

const useChatStore = createStore({
  state: {
    activeChatId: null,
    messageInput: {},
    chats: [],
    unreadCounts: {},
    isTyping: false,
    isLoading: false,
    isError: false,
    error: null,
  },
  signals: {
    setActiveChatId: (chatId) => {
      useChatStore.setState({ activeChatId: chatId });
    },
    setMessageInput: (input) => {
      useChatStore.setState({ messageInput });
    },
    addChat: (chat) => {
      useChatStore.setState({ chats: [...useChatStore.getState().chats, chat] });
    },
    setChats: (chats) => {
      useChatStore.setState({ chats });
    },
    setUnreadCount: (chatId, count) => {
      useChatStore.setState({ unreadCounts: { ...useChatStore.getState().unreadCounts, [chatId]: count } });
    },
    setTyping: (isTyping) => {
      useChatStore.setState({ isTyping });
    },
    setError: (error) => {
      useChatStore.setState({ isError: true, error });
    },
    clearError: () => {
      useChatStore.setState({ isError: false, error: null });
    },
  },
  actions: {
    async sendMessage(message) {
      useChatStore.setState({ isLoading: true });
      // TODO: actual message sending via ChatService
      useChatStore.setState({ isLoading: false, messageInput: {} });
    },
    async loadChatHistory(chatId, limit = 50) {
      useChatStore.setState({ isLoading: true });
      // TODO: actual chat history loading
      useChatStore.setState({ isLoading: false, chats: [] });
    },
    async markMessagesSeen(chatId) {
      useChatStore.setState({ unreadCounts: { ...useChatStore.getState().unreadCounts, [chatId]: 0 } });
    },
    reset() {
      useChatStore.setState({
        activeChatId: null,
        messageInput: {},
        chats: [],
        unreadCounts: {},
        isTyping: false,
        isLoading: false,
        isError: false,
        error: null,
      });
    },
  },
});

export { useChatStore };
export default useChatStore;
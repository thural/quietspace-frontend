import { createStore, signal } from '@/core';

const useFeedStore = createStore({
  state: {
    posts: [],
    postFormVisible: false,
    isLoading: false,
    isError: false,
    error: null,
    pagination: { page: 1, pageSize: 20, total: 0 },
    selectedPost: null,
  },
  signals: {
    setPosts: (posts) => {
      useFeedStore.setState({ posts });
    },
    addPost: (post) => {
      useFeedStore.setState({ posts: [post, ...useFeedStore.getState().posts] });
    },
    setPagination: (pagination) => {
      useFeedStore.setState({ pagination });
    },
    setSelectedPost: (post) => {
      useFeedStore.setState({ selectedPost: post });
    },
    setError: (error) => {
      useFeedStore.setState({ isError: true, error });
    },
    clearError: () => {
      useFeedStore.setState({ isError: false, error: null });
    },
    setFormVisible: (visible) => {
      useFeedStore.setState({ postFormVisible: visible });
    },
  },
  actions: {
    async loadPosts(refresh = false) {
      useFeedStore.setState({ isLoading: true, pagination: refresh ? { page: 1, pageSize: 20, total: 0 } : useFeedStore.getState().pagination });
      // TODO: actual feed service call
      useFeedStore.setState({ isLoading: false, posts: [] });
    },
    async createPost(content) {
      useFeedStore.setState({ isLoading: true });
      // TODO: actual post creation
      useFeedStore.setState({ isLoading: false });
      useFeedStore.signals.addPost({ id: Date.now(), content, createdAt: Date.now(), user: {}, likes: 0, comments: 0 });
    },
    async loadMorePosts() {
      useFeedStore.setState({ pagination: { ...useFeedStore.getState().pagination, page: useFeedStore.getState().pagination.page + 1 } });
      // TODO: actual load more
    },
    async likePost(postId) {
      useFeedStore.setState({ isLoading: true });
      // TODO: actual like
      useFeedStore.setState({ isLoading: false });
    },
    async addComment(postId, content) {
      useFeedStore.setState({ isLoading: true });
      // TODO: actual comment
      useFeedStore.setState({ isLoading: false });
    },
    reset() {
      useFeedStore.setState({
        posts: [],
        postFormVisible: false,
        isLoading: false,
        isError: false,
        error: null,
        pagination: { page: 1, pageSize: 20, total: 0 },
        selectedPost: null,
      });
    },
  },
});

export { useFeedStore };
export default useFeedStore;
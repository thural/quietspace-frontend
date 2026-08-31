import { createStore } from '@/core/createStore';
import { emit, EVENT } from '@/core/EventBus';

export const useAuthStore = createStore({
    isAuthenticated: false,
    isLoading: false,
    isError: false,
    error: null,
    data: { id: "", message: "", accessToken: "", userId: "" },
    isActivationStage: false
});

useAuthStore.resetAuthData = function() {
    useAuthStore.setState({
        data: { id: "", message: "", accessToken: "", userId: "" }
    });
};

useAuthStore.setAuthData = function(authData) {
    useAuthStore.setState({ data: authData });
    emit(EVENT.USER_LOGIN, { user: authData, timestamp: Date.now() });
};

useAuthStore.setIsActivationStage = function(value) {
    useAuthStore.setState({ isActivationStage: value });
};

useAuthStore.setIsAuthenticated = function(value) {
    useAuthStore.setState({ isAuthenticated: value });
};

useAuthStore.setIsLoading = function(value) {
    useAuthStore.setState({ isLoading: value });
};

useAuthStore.setIsError = function(value) {
    useAuthStore.setState({ isError: value });
};

useAuthStore.setError = function(value) {
    useAuthStore.setState({ error: value });
};

export const useNotificationStore = createStore({
    clientMethods: {},
    isLoading: false,
    isError: false,
    error: null
});

useNotificationStore.setClientMethods = function(methods) {
    useNotificationStore.setState({ clientMethods: methods });
};

useNotificationStore.setIsLoading = function(value) {
    useNotificationStore.setState({ isLoading: value });
};

useNotificationStore.setIsError = function(value) {
    useNotificationStore.setState({ isError: value });
};

useNotificationStore.setError = function(value) {
    useNotificationStore.setState({ error: value });
};

export const viewStore = createStore({
    data: {
        overlay: false,
        createPost: false,
        editPost: false,
        followings: false,
        followers: false,
    }
});

viewStore.setViewData = function(viewData) {
    viewStore.setState(state => ({
        data: { ...state.data, ...viewData }
    }));
};

export const useThemeStore = createStore({
    data: false
});

useThemeStore.setThemeStore = function(checked) {
    useThemeStore.setState({ data: checked });
};

export const useChatStore = createStore({
    data: { activeChatId: null, messageInput: {} },
    clientMethods: {
        sendChatMessage() { console.error("client method is not ready"); },
        deleteChatMessage() { console.error("client method is not ready"); },
        setMessageSeen() { console.error("client method is not ready"); },
        isClientConnected: false
    },
    isLoading: false,
    isError: false,
    error: null
});

useChatStore.setActiveChatId = function(activeChatId) {
    useChatStore.setState(state => ({ data: { ...state.data, activeChatId } }));
};

useChatStore.setMessageInput = function(messageInput) {
    useChatStore.setState(state => ({ data: { ...state.data, messageInput } }));
};

useChatStore.setClientMethods = function(methods) {
    useChatStore.setState({ clientMethods: methods });
};

useChatStore.setIsLoading = function(isLoading) {
    useChatStore.setState({ isLoading });
};

useChatStore.setIsError = function(isError) {
    useChatStore.setState({ isError });
};

useChatStore.setError = function(error) {
    useChatStore.setState({ error });
};

export const useStompStore = createStore({
    clientContext: {}
});

useStompStore.setClientContext = function(methods) {
    useStompStore.setState({
        clientContext: { ...methods }
    });
};

useStompStore.resetClientContext = function() {
    useStompStore.setState({ clientContext: {} });
};

/**
 * Domain stores for the application.
 * Each store uses the createStore primitive from the store module.
 */
import { createStore } from './index.js';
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

useAuthStore.setIsAuthenticated = function(value) {
    useAuthStore.setState({ isAuthenticated: value });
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

useChatStore.setClientMethods = function(methods) {
    useChatStore.setState({ clientMethods: methods });
};

export const useStompStore = createStore({
    clientContext: {}
});

useStompStore.setClientContext = function(methods) {
    useStompStore.setState({
        clientContext: { ...methods }
    });
};

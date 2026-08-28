import { useAuthStore, useStompStore } from "@/services/store/zustand.js";
import {
    createStompClient,
    disconnectStompClient,
    handleStompError,
    openStompConnection,
    sendStompMessage,
    setStompAutoReconnect,
    subscribeToDestination
} from '@/utils/stomptUtils';

let stompClient = null;
let isClientConnected = false;
let isConnecting = true;
let isDisconnected = false;
let isError = false;
let error = null;

const handleError = (errorMessage, onErrorCallback) => {
    const newError = handleStompError(
        errorMessage,
        onErrorCallback || ((msg) => {
            console.error(msg);
            return undefined;
        })
    );

    error = newError;
    isError = true;

    return newError;
};

const openConnection = ({ headers, onConnectCallback } = {}) => {
    const authData = useAuthStore.getState().data;

    if (!stompClient) {
        return handleError("Client is not ready");
    }

    const resolvedHeaders = headers || {
        Authorization: `Bearer ${authData?.accessToken}`,
        login: '',
        passcode: ''
    };

    const defaultConnect = (frame) => {
        console.log("STOMP client connected", frame);
    };

    openStompConnection(stompClient, {
        headers: resolvedHeaders,
        onConnect: (frame) => {
            error = null;
            isError = false;
            isConnecting = false;
            isClientConnected = true;
            (onConnectCallback || defaultConnect)(frame);
        },
        onError: (err) => {
            handleError(err);
            return undefined;
        }
    });
};

const disconnectClient = (onDisconnectCallback) => {
    if (!isClientConnected) {
        return handleError("Client already disconnected");
    }

    const defaultDisconnect = () => {
        console.log("Client disconnected");
    };

    if (stompClient) {
        disconnectStompClient(stompClient, () => {
            isDisconnected = true;
            (onDisconnectCallback || defaultDisconnect)();
        });
    }
};

const sendStompMsg = (destination, body, headers = {}) => {
    if (!isClientConnected) {
        return handleError("Cannot send message, client not connected");
    }

    if (stompClient) {
        sendStompMessage(stompClient, destination, body, headers);
    }
};

const subscribeTo = (destination, callback) => {
    if (!stompClient) {
        return handleError("Cannot subscribe, client not ready");
    }

    const defaultCallback = (message) => {
        console.log(`Received message at ${destination}`, message);
    };

    subscribeToDestination(stompClient, destination, callback || defaultCallback);
};

const subscribeWithId = (destination, subscriptionId, onSubscribe) => {
    if (!stompClient) {
        return handleError("Cannot subscribe, client not ready");
    }

    const defaultSubscribe = (message) => {
        if (message?.body) {
            const messageBody = JSON.parse(message.body);
            console.log(`Received message at ${destination}`, messageBody);
        }
    };

    subscribeToDestination(
        stompClient,
        destination,
        onSubscribe || defaultSubscribe,
        { id: subscriptionId }
    );
};

const unSubscribe = (destination) => {
    if (!stompClient) {
        return handleError("Cannot unsubscribe, client not ready");
    }
    stompClient.unsubscribe(destination);
};

const setAutoReconnect = (delay = 5000) => {
    if (stompClient) {
        setStompAutoReconnect(stompClient, delay);
    }
};

const getContext = () => ({
    isClientConnected,
    isDisconnected,
    isConnecting,
    isError,
    error,
    subscribe: subscribeTo,
    disconnect: disconnectClient,
    unSubscribe,
    sendMessage: sendStompMsg,
    subscribeWithId,
    setAutoReconnect
});

const init = ({ onConnect, onSubscribe, onError, onDisconnect } = {}) => {
    const { isAuthenticated } = useAuthStore.getState();

    if (!isAuthenticated) return;

    stompClient = createStompClient();
    isConnecting = true;

    openConnection({
        onConnectCallback: onConnect,
        onErrorCallback: onError
    });

    useStompStore.getState().setClientContext(getContext());
};

export const useStompClient = {
    init,
    openConnection,
    disconnect: disconnectClient,
    sendMessage: sendStompMsg,
    subscribe: subscribeTo,
    subscribeWithId,
    unSubscribe,
    setAutoReconnect,
    getContext,
    getClient: () => stompClient,
    isConnected: () => isClientConnected,
    getState: () => ({
        stompClient,
        isClientConnected,
        isConnecting,
        isDisconnected,
        isError,
        error
    })
};

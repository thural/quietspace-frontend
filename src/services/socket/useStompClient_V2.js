import SockJS from 'sockjs-client';
import { over } from "stompjs";
import { useAuthStore, useStompStore } from "../store/zustand";

let client = null;
let isConnecting = true;
let isError = false;
let error = null;

const createStompClient = () => {
    return over(new SockJS('http://localhost:8080/ws'));
};

const handleError = (message, onErrorCallback) => {
    const errorHandler = onErrorCallback || ((msg) => console.error(msg));
    error = new Error(message);
    isError = true;
    errorHandler(message);
    console.log(message);
};

const handleConnect = (frame, callBackFn) => {
    error = null;
    isError = false;
    callBackFn(frame);
    isConnecting = false;
};

const openConnection = ({ headers, onConnect, onError }) => {
    const authData = useAuthStore.getState().data;

    if (!client) {
        console.error("client is not ready");
        return;
    }
    if (!client.connected) {
        handleError("error on opening connection, client is not ready", onError);
        return;
    }

    const resolvedHeaders = headers || { Authorization: "Bearer " + authData?.accessToken };
    const connectCallback = onConnect || ((frame) =>
        console.log("stomp client has been connected: ", frame));

    client.connect(resolvedHeaders, (frame) => handleConnect(frame, connectCallback));
};

const disconnectClient = ({ onDisconnect, onError } = {}) => {
    if (!client) {
        console.error("client is not ready");
        return;
    }
    if (!client.connected) {
        handleError("error, client is already disconnected", onError);
        return;
    }

    const disconnectCallback = onDisconnect || (() =>
        console.log("client has been disconnected"));

    client.disconnect(disconnectCallback);
};

const sendMessage = (destination, body, headers = {}, onError) => {
    if (!client) {
        console.error("client is not ready");
        return;
    }
    if (!client.connected) {
        handleError("error on sending message, client is not ready", onError);
        return;
    }
    client.send(destination, headers, JSON.stringify(body));
};

const subscribe = (destination, subscribeCallback, onError) => {
    if (!client) {
        console.error("client is not ready");
        return;
    }
    if (!client.connected) {
        handleError("error on subscribing: client is not ready", onError);
        return;
    }

    const callback = subscribeCallback || ((message) =>
        console.log(`received message at ${destination}, ${message}`));

    client.subscribe(destination, callback);
};

const subscribeWithId = (destination, subscriptionId, onSubscribe, onError) => {
    if (!client) {
        console.error("client is not ready");
        return;
    }
    if (!client.connected) {
        handleError("error on subscribing, client is not ready", onError);
        return;
    }

    const callback = onSubscribe || ((message) =>
        console.log(`received message: ${message}, at: ${destination}`));

    client.subscribe(destination, callback, { id: subscriptionId });
};

const unSubscribe = (destination, onError) => {
    if (!client) {
        console.error("client is not ready");
        return;
    }
    if (!client.connected) {
        handleError("error on unsubscribing, client is not ready", onError);
        return;
    }
    client.unsubscribe(destination);
};

const init = ({ onConnect, onSubscribe, onError, onDisconnect } = {}) => {
    const { isAuthenticated } = useAuthStore.getState();

    if (!isAuthenticated) return;

    client = createStompClient();

    isConnecting = true;
    openConnection({ onConnect, onError });

    const methods = {
        subscribe: (dest, cb) => subscribe(dest, cb, onError),
        disconnect: () => disconnectClient({ onDisconnect, onError }),
        unSubscribe: (dest) => unSubscribe(dest, onError),
        sendMessage: (dest, body, headers) => sendMessage(dest, body, headers, onError),
        subscribeWithId: (dest, id) => subscribeWithId(dest, id, onSubscribe, onError)
    };

    const recentContext = {
        isClientConnected: client.connected,
        isDisconnected: !client.connected,
        isConnecting,
        isError,
        error
    };

    useStompStore.getState().setClientContext({ ...methods, ...recentContext });
};

export const useStompClient_V2 = {
    init,
    openConnection,
    disconnect: disconnectClient,
    sendMessage,
    subscribe,
    subscribeWithId,
    unSubscribe,
    getClient: () => client,
    isConnected: () => client?.connected || false,
    getState: () => ({
        client,
        isConnecting,
        isError,
        error
    })
};

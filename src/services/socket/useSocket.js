import SockJS from 'sockjs-client';
import { over } from 'stompjs';

const logger = {
    log: (message, ...args) => {
        console.log(`[Socket] ${message}`, ...args);
    },
    error: (message, ...args) => {
        console.error(`[Socket] ${message}`, ...args);
    }
};

export const createClient = (url = '/ws') => {
    try {
        const socket = new SockJS(url);
        return over(socket);
    } catch (error) {
        logger.error('Failed to create WebSocket client', error);
        throw error;
    }
};

export const openConnection = (client, headers, onConnectCallback, onErrorCallback) => {
    logger.log('Connecting STOMP client...');

    try {
        client.connect(
            headers,
            (frame) => {
                logger.log('Connected to WebSocket', frame);
                if (onConnectCallback) onConnectCallback(frame);
            },
            (error) => {
                logger.error('WebSocket connection error', error);
                if (onErrorCallback) onErrorCallback(error);
            }
        );
    } catch (error) {
        logger.error('Failed to open WebSocket connection', error);
        throw error;
    }
};

export const disconnect = (client, onDisconnectCallback) => {
    logger.log('Disconnecting STOMP client...');

    try {
        client.disconnect(() => {
            logger.log('WebSocket disconnected');
            if (onDisconnectCallback) onDisconnectCallback();
        });
    } catch (error) {
        logger.error('Failed to disconnect WebSocket', error);
        throw error;
    }
};

export const sendMessage = (client, destination, body, headers = {}) => {
    try {
        client.send(destination, headers, JSON.stringify(body));
        logger.log('Message sent', { destination, body });
    } catch (error) {
        logger.error('Failed to send message', error);
        throw error;
    }
};

export const subscribe = (client, destination, callback) => {
    try {
        client.subscribe(destination, (message) => {
            try {
                const parsedBody = JSON.parse(message.body);
                callback(parsedBody);
            } catch (parseError) {
                logger.error('Failed to parse message', parseError);
            }
        });
        logger.log('Subscribed to destination', destination);
    } catch (error) {
        logger.error('Failed to subscribe', error);
        throw error;
    }
};

export const subscribeWithId = (client, destination, callback, subscriptionId) => {
    try {
        client.subscribe(
            destination,
            (message) => {
                try {
                    const parsedBody = JSON.parse(message.body);
                    callback(parsedBody);
                } catch (parseError) {
                    logger.error('Failed to parse message', parseError);
                }
            },
            { id: subscriptionId }
        );
        logger.log('Subscribed to destination with ID', { destination, subscriptionId });
    } catch (error) {
        logger.error('Failed to subscribe with ID', error);
        throw error;
    }
};

export const unsubscribe = (client, subscriptionId) => {
    try {
        client.unsubscribe(subscriptionId);
        logger.log('Unsubscribed from destination', subscriptionId);
    } catch (error) {
        logger.error('Failed to unsubscribe', error);
        throw error;
    }
};

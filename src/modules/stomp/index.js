import SockJS from 'sockjs-client';
import { over, Frame } from 'stompjs';
import { createMockStompUtils } from './mock.js';

const logger = {
    log: (message, ...args) => {
        console.log(`[STOMP] ${message}`, ...args);
    },
    error: (message, ...args) => {
        console.error(`[STOMP] ${message}`, ...args);
    }
};

/**
 * Creates a STOMP client with the given URL
 * @param {string} [url='/ws'] - The WebSocket URL
 * @returns {Object} The STOMP client
 */
export function createStompClient(url = '/ws') {
    try {
        const socket = new SockJS(url);
        return over(socket);
    } catch (error) {
        logger.error('Failed to create STOMP client', error);
        throw error;
    }
}

/**
 * Handles STOMP errors
 * @param {string|Frame} error - The error to handle
 * @param {Function} [customErrorHandler] - Optional custom error handler
 * @returns {Error} The error object
 */
export function handleStompError(error, customErrorHandler) {
    if (typeof error === 'string') {
        logger.error(error);
        return new Error(error);
    }
    
    if (error instanceof Frame) {
        const errorMessage = error.toString();
        logger.error('STOMP frame error', errorMessage);
        if (customErrorHandler) {
            customErrorHandler(error);
        }
        return new Error(errorMessage);
    }
    
    logger.error('Unknown STOMP error', error);
    return new Error(String(error));
}

/**
 * Opens a STOMP connection
 * @param {Object} client - The STOMP client
 * @param {Object} options - Connection options
 * @param {Function} options.onConnect - Callback on successful connection
 * @param {Function} [options.onError] - Callback on connection error
 * @returns {Promise<Frame>} The connection frame
 */
export function openStompConnection(client, { onConnect, onError }) {
    return new Promise((resolve, reject) => {
        client.connect(
            {},
            (frame) => {
                logger.log('Connected to WebSocket', frame);
                if (onConnect) onConnect(frame);
                resolve(frame);
            },
            (error) => {
                logger.error('WebSocket connection error', error);
                if (onError) onError(error);
                reject(error);
            }
        );
    });
}

/**
 * Sends a STOMP message
 * @param {Object} client - The STOMP client
 * @param {string} destination - The destination
 * @param {Object} body - The message body
 * @param {Object} [headers={}] - Additional headers
 */
export function sendStompMessage(client, destination, body, headers = {}) {
    if (!client.connected) {
        throw new Error('Cannot send message, client not connected');
    }
    
    try {
        client.send(destination, headers, JSON.stringify(body));
        logger.log('Message sent', { destination, body });
    } catch (error) {
        logger.error('Failed to send message', error);
        throw error;
    }
}

/**
 * Subscribes to a STOMP destination
 * @param {Object} client - The STOMP client
 * @param {string} destination - The destination to subscribe to
 * @param {Function} [callback] - The callback function
 * @returns {Object} The subscription
 */
export function subscribeToDestination(client, destination, callback) {
    if (!client || !client.connected) {
        throw new Error('Cannot subscribe, client not ready');
    }
    
    const defaultCallback = (message) => {
        try {
            const parsedBody = JSON.parse(message.body);
            console.log(`Received message on ${destination}:`, parsedBody);
        } catch (parseError) {
            logger.error('Failed to parse message', parseError);
        }
    };
    
    return client.subscribe(destination, callback || defaultCallback);
}

/**
 * Disconnects a STOMP client
 * @param {Object} client - The STOMP client
 * @param {Function} [onDisconnect] - Callback on disconnect
 */
export function disconnectStompClient(client, onDisconnect) {
    if (!client.connected) {
        throw new Error('Client already disconnected');
    }
    
    logger.log('Disconnecting STOMP client...');
    
    try {
        client.disconnect(() => {
            logger.log('WebSocket disconnected');
            if (onDisconnect) onDisconnect();
        });
    } catch (error) {
        logger.error('Failed to disconnect WebSocket', error);
        throw error;
    }
}

/**
 * Sets the STOMP auto-reconnect delay
 * @param {Object} client - The STOMP client
 * @param {number} [delay=5000] - The reconnect delay in ms
 */
export function setStompAutoReconnect(client, delay = 5000) {
    client.reconnect_delay = delay;
}

/**
 * Main StompUtils facade.
 * Low-level STOMP client utilities.
 */
export const StompUtils = {
  createStompClient,
  handleStompError,
  openStompConnection,
  sendStompMessage,
  subscribeToDestination,
  disconnectStompClient,
  setStompAutoReconnect,
  createMock: createMockStompUtils,
};

export { createMockStompUtils };
export default StompUtils;

/**
 * Register StompUtils with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerStompUtils(registry) {
  registry.register('stomp', StompUtils);
}

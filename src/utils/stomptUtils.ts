import SockJS from 'sockjs-client';
import {over} from 'stompjs';

/**
 * @typedef {object} ExtendedClient
 * @property {function} connect - Connect to STOMP server
 * @property {function} disconnect - Disconnect from STOMP server
 * @property {function} send - Send a message
 * @property {function} subscribe - Subscribe to a destination
 * @property {function} unsubscribe - Unsubscribe from a destination
 * @property {boolean} connected - Whether the client is connected
 * @property {number} [reconnect_delay] - Reconnect delay in ms
 */

/**
 * Creates a new STOMP client.
 * @param {string} [wsUrl='/ws'] - The WebSocket URL
 * @returns {ExtendedClient} The STOMP client
 */
export const createStompClient = (wsUrl = '/ws') => {
    const socket = new SockJS(wsUrl);
    return over(socket);
};

/**
 * Handles errors that occur in the STOMP client.
 * @param {string|object} errorMessage - The error message or Frame
 * @param {function} [errorHandler] - Optional error handler callback
 * @returns {Error} The created Error object
 */
export const handleStompError = (errorMessage, errorHandler) => {
    const defaultErrorHandler = (msg) => console.error(msg);
    const handler = errorHandler || defaultErrorHandler;

    const newError = new Error(
        typeof errorMessage === 'string'
            ? errorMessage
            : errorMessage.toString()
    );

    handler(errorMessage);
    return newError;
};

/**
 * Opens a STOMP connection.
 * @param {ExtendedClient} client - The STOMP client
 * @param {object} [options] - Connection options
 * @param {object} [options.headers] - Connection headers
 * @param {function} [options.onConnect] - Connect callback
 * @param {function} [options.onError] - Error callback
 * @returns {Promise<object>} A promise that resolves with the connection frame
 */
export const openStompConnection = (client, options = {}) => {
    const {
        headers = {},
        onConnect = (frame) => {
            console.log("STOMP client connected", frame);
        },
        onError = (error) => {
            console.error(error);
            return undefined;
        }
    } = options;

    return new Promise((resolve, reject) => {
        client.connect(
            headers,
            (frame) => {
                onConnect(frame);
                if (frame) {
                    resolve(frame);
                } else {
                    reject(new Error('Frame is undefined'));
                }
            },
            (error) => {
                const processedError = onError(error);

                if (error && typeof error === 'object' && error.toString && error.toString().includes('ERROR')) {
                    reject(error);
                } else if (processedError && typeof processedError === 'object' && processedError.toString && processedError.toString().includes('ERROR')) {
                    reject(processedError);
                } else {
                    const fallbackFrame = { command: 'ERROR', headers: {}, body: String(error) };
                    reject(fallbackFrame);
                }
            }
        );
    });
};

/**
 * Sends a message using STOMP.
 * @param {ExtendedClient} client - The STOMP client
 * @param {string} destination - The destination to send to
 * @param {*} body - The message body
 * @param {object} [headers={}] - Message headers
 * @throws {Error} If the client is not connected
 */
export const sendStompMessage = (client, destination, body, headers = {}) => {
    if (!client || !client.connected) {
        throw new Error("Cannot send message, client not connected");
    }
    client.send(destination, headers, JSON.stringify(body));
};

/**
 * Subscribes to a STOMP destination.
 * @param {ExtendedClient} client - The STOMP client
 * @param {string} destination - The destination to subscribe to
 * @param {function} [callback] - The message callback
 * @param {object} [options={}] - Subscription options
 * @param {string} [options.id] - Subscription ID
 * @returns {object} The subscription object
 * @throws {Error} If the client is not ready
 */
export const subscribeToDestination = (client, destination, callback, options = {}) => {
    if (!client) {
        throw new Error("Cannot subscribe, client not ready");
    }

    const defaultCallback = (message) => {
        console.log(`Received message at ${destination}`, message);
    };

    return client.subscribe(
        destination,
        callback || defaultCallback,
        options.id ? { id: options.id } : undefined
    );
};

/**
 * Disconnects the STOMP client.
 * @param {ExtendedClient} client - The STOMP client
 * @param {function} [callback] - Disconnect callback
 * @throws {Error} If the client is already disconnected
 */
export const disconnectStompClient = (client, callback) => {
    if (!client || !client.connected) {
        throw new Error("Client already disconnected");
    }

    const defaultDisconnect = () => {
        console.log("Client disconnected");
    };

    client.disconnect(callback || defaultDisconnect);
};

/**
 * Sets auto-reconnect functionality for the STOMP client.
 * @param {ExtendedClient} client - The STOMP client
 * @param {number} [delay=5000] - The reconnect delay in milliseconds
 */
export const setStompAutoReconnect = (client, delay = 5000) => {
    client.reconnect_delay = delay;
};

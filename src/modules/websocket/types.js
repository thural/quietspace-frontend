/**
 * @typedef {Object} WebSocketService
 * @property {function(): Promise<void>} connect
 * @property {function(): void} disconnect
 * @property {function(string, function): function} subscribe
 * @property {function(string, any): void} send
 * @property {function(function): void} onConnectionChange
 * @property {function(): WebSocketService} createMock
 */

/**
 * @typedef {Object} StompSubscription
 * @property {function(string): void} unsubscribe
 */

/**
 * Custom error for WebSocket disconnection.
 * @property {number} code - The close code
 * @property {string} reason - The disconnection reason
 */
export class WebSocketError extends Error {
    constructor(message, code) {
        super(message);
        this.name = 'WebSocketError';
        this.code = code;
    }
}
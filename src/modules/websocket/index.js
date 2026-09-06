import { StompService } from './stomp.js';
import { WebSocketError } from './types.js';
import { createMockWebSocketService } from './mock.js';

/**
 * @typedef {Object} WebSocketService
 * @property {function(): Promise<void>} connect - Establish WebSocket connection
 * @property {function(): void} disconnect - Close WebSocket connection
 * @property {function(string, function): function} subscribe - Subscribe to a topic
 * @property {function(string, any): void} send - Send a message
 * @property {function(function): void} onConnectionChange - Callback for connection state changes
 * @property {function(): WebSocketService} createMock - Create mock WebSocket service
 */

/**
 * Main WebSocketService facade export.
 * Wraps StompService with a stable interface for WebSocket operations.
 * @type {WebSocketService}
 */
export const WebSocketService = {
  /**
   * Establish WebSocket connection.
   * @param {{ authToken?: string }} [options]
   * @returns {Promise<void>}
   */
  async connect({ authToken } = {}) {
    return StompService.connect({ authToken });
  },

  /**
   * Close WebSocket connection.
   */
  disconnect() {
    StompService.disconnect();
  },

  /**
   * Subscribe to a topic.
   * @param {string} topic - The topic to subscribe to
   * @param {function} callback - Callback function to invoke on message receipt
   * @returns {function} Unsubscribe function
   */
  subscribe(topic, callback) {
    const subId = StompService.subscribe(topic, callback);
    return () => {
      if (subId) StompService.unsubscribe(subId);
    };
  },

  /**
   * Send a message to a destination.
   * @param {string} destination - The destination to send to
   * @param {any} message - The message to send
   */
  send(destination, message) {
    StompService.sendMessage(destination, message);
  },

  /**
   * Register a callback for connection state changes.
   * @param {function} callback - Callback function
   * @returns {function} Unsubscribe function
   */
  onConnectionChange(callback) {
    // Use onConnect for connection established callback
    return StompService.onConnect(callback);
  },

  createMock: createMockWebSocketService,
};

export default WebSocketService;

export { StompService } from './stomp.js';

/**
 * Register WebSocketService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerWebSocketService(registry) {
  registry.register('websocket', WebSocketService);
}
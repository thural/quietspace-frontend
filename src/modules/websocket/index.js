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
 * @type {WebSocketService}
 */
export const WebSocketService = {
  connect: async () => {
    // Placeholder - actual implementation would connect to STOMP server
    return Promise.resolve();
  },

  disconnect: () => {
    // Placeholder - actual implementation would disconnect
  },

  subscribe: (topic, callback) => {
    // Placeholder - actual implementation would subscribe to a topic
    return () => {}; // Return unsubscribe function
  },

  send: (topic, message) => {
    // Placeholder - actual implementation would send a message
    console.log(`Sending to ${topic}:`, message);
  },

  onConnectionChange: (callback) => {
    // Placeholder - actual implementation would handle connection changes
    callback(true); // Simulate initial connection
  },

  createMock: createMockWebSocketService,
};

export default WebSocketService;

/**
 * Register WebSocketService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerWebSocketService(registry) {
  registry.register('websocket', WebSocketService);
}
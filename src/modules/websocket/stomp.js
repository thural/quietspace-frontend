import { WebSocketError } from './types.js';

/**
 * @typedef {Object} StompConfig
 * @property {string} wsUrl - WebSocket server URL
 * @property {number} heartbeatClient - Client heartbeat interval
 * @property {number} heartbeatServer - Server heartbeat interval
 */

/**
 * @typedef {Object} StompSubscription
 * @property {function(string): void} unsubscribe - Unsubscribe from a topic
 */

/**
 * STOMP Client wrapper.
 * @param {StompConfig} [config] - STOMP configuration
 * @returns {Object} STOMP client instance
 */
export function createStompClient(config = {}) {
  const wsUrl = config.wsUrl || '/ws';

  return {
    connect: () => {
      // Placeholder - actual implementation would connect via SockJS/STOMP
      return Promise.resolve();
    },

    disconnect: () => {
      // Placeholder - actual implementation would disconnect
    },

    subscribe: (topic, callback) => {
      // Placeholder - actual implementation would subscribe
      return () => {}; // Return unsubscribe function
    },

    send: (topic, message) => {
      // Placeholder - actual implementation would send a message
      console.log(`STOMP send to ${topic}:`, message);
    },

    getState: () => ({
      connected: false,
      state: 'disconnected',
    }),
  };
}

/**
 * Offline mutation queue for STOMP.
 * Stores mutations when disconnected and sends them when reconnected.
 */
export class OfflineQueue {
  constructor() {
    this._queue = [];
  }

  enqueue(mutation) {
    this._queue.push(mutation);
  }

  process(callback) {
    this._queue.forEach(callback);
    this._queue = [];
  }

  get pendingCount() {
    return this._queue.length;
  }
}
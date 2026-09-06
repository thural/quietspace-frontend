import SockJS from 'sockjs-client';
import { over } from 'stompjs';
import { emit, EVENT } from '@/core/EventBus';
import { useAuthStore } from '@/modules/store/stores.js';
import { OfflineQueue, MUTATION_TYPE } from './offline-queue.js';

/**
 * Connection state machine:
 *   DISCONNECTED → CONNECTING → CONNECTED → RECONNECTING → DISCONNECTED
 *   Any state → DISCONNECTED (explicit disconnect)
 */
export const STATE = Object.freeze({
  DISCONNECTED: 'disconnected',
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  RECONNECTING: 'reconnecting',
});

const _importMetaEnv = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};

const DEFAULT_STOMP_CONFIG = {
  wsUrl: _importMetaEnv.VITE_WS_URL || '/ws',
  initialReconnectDelay: 1000,
  maxReconnectDelay: 30000,
  heartbeatClient: 10000,
  heartbeatServer: 10000,
};

let stompConfig = { ...DEFAULT_STOMP_CONFIG };

/**
 * Configure StompService reconnect and connection settings.
 * @param {object} options
 */
export function configureStompService(options = {}) {
  stompConfig = { ...stompConfig, ...options };
}

/**
 * Get the current StompService configuration (read-only snapshot).
 * @returns {object}
 */
export function getStompServiceConfig() {
  return { ...stompConfig };
}

class StompServiceImpl {
  constructor() {
    this._client = null;
    this._state = STATE.DISCONNECTED;
    this._reconnectDelay = stompConfig.initialReconnectDelay;
    this._reconnectAttempts = 0;
    this._reconnectTimer = null;
    this._explicitDisconnect = false;
    this._disconnectReason = null;
    this._subscriptions = new Map();
    this._onConnectCallbacks = [];
    this._onDisconnectCallbacks = [];
  }

  /** @returns {number} Number of reconnect attempts since last successful connect */
  get reconnectAttempts() {
    return this._reconnectAttempts;
  }

  /** @returns {'disconnected'|'connecting'|'connected'|'reconnecting'} */
  get state() {
    return this._state;
  }

  get isConnected() {
    return this._state === STATE.CONNECTED;
  }

  /** @returns {object|null} The underlying stompjs client */
  get client() {
    return this._client;
  }

  // ── State management ────────────────────────────────────────────

  _setState(newState) {
    const prev = this._state;
    this._state = newState;

    if (prev !== newState) {
      emit(EVENT.STOMP_STATE_CHANGED, { from: prev, to: newState });

      if (newState === STATE.CONNECTED) {
        emit(EVENT.STOMP_CONNECTED, { timestamp: Date.now() });
        this._onConnectCallbacks.forEach(cb => cb());
      } else if (newState === STATE.DISCONNECTED) {
        emit(EVENT.STOMP_DISCONNECTED, {
          reason: this._disconnectReason || 'server',
          code: undefined,
        });
        this._disconnectReason = null;
        this._onDisconnectCallbacks.forEach(cb => cb());
      } else if (newState === STATE.RECONNECTING) {
        emit(EVENT.STOMP_RECONNECTING, {
          delay: this._reconnectDelay,
          attempt: this._reconnectAttempts,
        });
      }
    }
  }

  // ── Lifecycle ────────────────────────────────────────────

  /**
   * Connect to the STOMP server.
   * @param {{ headers?: object }} [options]
   */
  connect({ headers } = {}) {
    if (this._state === STATE.CONNECTED || this._state === STATE.CONNECTING) return;

    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    this._explicitDisconnect = false;
    this._setState(STATE.CONNECTING);

    try {
      const socket = new SockJS(stompConfig.wsUrl);
      this._client = over(socket);
      this._client.heartbeat.outgoing = stompConfig.heartbeatClient;
      this._client.heartbeat.incoming = stompConfig.heartbeatServer;

      const authData = useAuthStore.getState().data;
      const resolvedHeaders = headers || {
        Authorization: `Bearer ${authData?.accessToken}`,
      };

      this._client.connect(
        resolvedHeaders,
        (frame) => {
          this._reconnectDelay = stompConfig.initialReconnectDelay;
          this._reconnectAttempts = 0;
          this._setState(STATE.CONNECTED);
        },
        (error) => {
          this._handleConnectionError(error);
        }
      );
    } catch (error) {
      this._handleConnectionError(error);
    }
  }

  /**
   * Explicitly disconnect. Will NOT auto-reconnect.
   */
  disconnect() {
    this._explicitDisconnect = true;
    this._disconnectReason = 'explicit';
    this._clearReconnectTimer();

    if (this._client && this._state !== STATE.DISCONNECTED) {
      try {
        this._client.disconnect(() => {
          this._setState(STATE.DISCONNECTED);
          this._client = null;
        });
      } catch {
        this._setState(STATE.DISCONNECTED);
        this._client = null;
      }
    } else {
      this._setState(STATE.DISCONNECTED);
      this._client = null;
    }
  }

  // ── Reconnection ────────────────────────────────────────────

  _handleConnectionError(error) {
    if (this._explicitDisconnect) {
      this._setState(STATE.DISCONNECTED);
      return;
    }

    this._disconnectReason = 'network';
    this._reconnectAttempts++;
    this._setState(STATE.RECONNECTING);
    this._scheduleReconnect();
  }

  _scheduleReconnect() {
    this._clearReconnectTimer();
    this._reconnectTimer = setTimeout(() => {
      this._client = null;
      this._reconnectDelay = Math.min(this._reconnectDelay * 2, stompConfig.maxReconnectDelay);
      this.connect();
    }, this._reconnectDelay);
  }

  _clearReconnectTimer() {
    if (this._reconnectTimer) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = null;
    }
  }

  // ── Messaging ────────────────────────────────────────────

  /**
   * Send a message to a destination.
   * If offline, queues the message for later delivery.
   * @param {string} destination
   * @param {*} body
   * @param {object} [headers={}]
   * @param {Object} [options] - Additional options
   * @param {string} [options.mutationType] - Type of mutation for conflict resolution
   * @param {string} [options.key] - Unique key for idempotent deduplication
   */
  async sendMessage(destination, body, headers = {}, options = {}) {
    if (!this._client || this._state !== STATE.CONNECTED) {
      // Queue for offline delivery
      console.warn('[StompService] Not connected, queuing message for offline delivery');
      try {
        const mutationType = options.mutationType || MUTATION_TYPE.UPDATE;
        const key = options.key || `${destination}:${Date.now()}`;

        await OfflineQueue.enqueue({
          type: 'stomp',
          key,
          destination,
          body,
          headers,
          mutationType,
        });

        emit(EVENT.STOMP_MESSAGE_QUEUED, { destination, key });
      } catch (error) {
        console.error('[StompService] Failed to queue offline message:', error);
      }
      return;
    }
    this._client.send(destination, headers, JSON.stringify(body));
  }

  /**
   * Subscribe to a destination.
   * @param {string} destination
   * @param {Function} callback - Receives the raw STOMP message
   * @returns {string|null} Subscription ID, or null on failure
   */
  subscribe(destination, callback) {
    if (!this._client || this._state !== STATE.CONNECTED) {
      console.error('[StompService] Cannot subscribe, not connected');
      return null;
    }

    const subscription = this._client.subscribe(destination, callback);
    const subId = subscription?.id || destination;
    this._subscriptions.set(subId, { destination, subscription });
    return subId;
  }

  /**
   * Subscribe with a specific ID (useful for STOMP idempotent subscriptions).
   * @param {string} destination
   * @param {string} subscriptionId
   * @param {Function} callback
   * @returns {string|null}
   */
  subscribeWithId(destination, subscriptionId, callback) {
    if (!this._client || this._state !== STATE.CONNECTED) {
      console.error('[StompService] Cannot subscribe, not connected');
      return null;
    }

    const subscription = this._client.subscribe(destination, callback, { id: subscriptionId });
    this._subscriptions.set(subscriptionId, { destination, subscription });
    return subscriptionId;
  }

  /**
   * Unsubscribe from a destination by subscription ID.
   * @param {string} subscriptionId
   */
  unsubscribe(subscriptionId) {
    const entry = this._subscriptions.get(subscriptionId);
    if (entry) {
      try { entry.subscription.unsubscribe(); } catch { /* ignore */ }
      this._subscriptions.delete(subscriptionId);
    }
  }

  /**
   * Remove all subscriptions (called on disconnect).
   */
  _clearSubscriptions() {
    for (const [id, entry] of this._subscriptions) {
      try { entry.subscription.unsubscribe(); } catch { /* ignore */ }
    }
    this._subscriptions.clear();
  }

  // ── Callbacks ────────────────────────────────────────────

  /**
   * Register a callback for when connection is established.
   * @param {Function} cb
   * @returns {Function} Unsubscribe function
   */
  onConnect(cb) {
    this._onConnectCallbacks.push(cb);
    return () => {
      this._onConnectCallbacks = this._onConnectCallbacks.filter(fn => fn !== cb);
    };
  }

  /**
   * Register a callback for when connection is lost.
   * @param {Function} cb
   * @returns {Function} Unsubscribe function
   */
  onDisconnect(cb) {
    this._onDisconnectCallbacks.push(cb);
    return () => {
      this._onDisconnectCallbacks = this._onDisconnectCallbacks.filter(fn => fn !== cb);
    };
  }

  // ── Cleanup ────────────────────────────────────────────

  destroy() {
    this.disconnect();
    this._clearSubscriptions();
    this._onConnectCallbacks = [];
    this._onDisconnectCallbacks = [];
  }

  // ── Private methods ────────────────────────────────────────────

  _setState(newState) {
    const prev = this._state;
    this._state = newState;

    if (prev !== newState) {
      emit(EVENT.STOMP_STATE_CHANGED, { from: prev, to: newState });

      if (newState === STATE.CONNECTED) {
        emit(EVENT.STOMP_CONNECTED, { timestamp: Date.now() });
        this._onConnectCallbacks.forEach(cb => cb());
      } else if (newState === STATE.DISCONNECTED) {
        emit(EVENT.STOMP_DISCONNECTED, {
          reason: this._disconnectReason || 'server',
          code: undefined,
        });
        this._disconnectReason = null;
        this._onDisconnectCallbacks.forEach(cb => cb());
      } else if (newState === STATE.RECONNECTING) {
        emit(EVENT.STOMP_RECONNECTING, {
          delay: this._reconnectDelay,
          attempt: this._reconnectAttempts,
        });
      }
    }
  }

  _handleConnectionError(error) {
    if (this._explicitDisconnect) {
      this._setState(STATE.DISCONNECTED);
      return;
    }

    this._disconnectReason = 'network';
    this._reconnectAttempts++;
    this._setState(STATE.RECONNECTING);
    this._scheduleReconnect();
  }

  _scheduleReconnect() {
    this._clearReconnectTimer();
    this._reconnectTimer = setTimeout(() => {
      this._client = null;
      this._reconnectDelay = Math.min(this._reconnectDelay * 2, stompConfig.maxReconnectDelay);
      this.connect();
    }, this._reconnectDelay);
  }

  _clearReconnectTimer() {
    if (this._reconnectTimer) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = null;
    }
  }

  _clearSubscriptions() {
    for (const [id, entry] of this._subscriptions) {
      try { entry.subscription.unsubscribe(); } catch { /* ignore */ }
    }
    this._subscriptions.clear();
  }
}

/** Singleton instance */
export const StompService = new StompServiceImpl();

export default StompService;
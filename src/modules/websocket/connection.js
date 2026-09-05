import { WebSocketError } from './types.js';

/**
 * WebSocket connection lifecycle manager.
 */
export class ConnectionManager {
  constructor() {
    this._socket = null;
    this._listeners = {
      onopen: [],
      onclose: [],
      onerror: [],
      onmessage: [],
    };
    this._state = 'disconnected';
  }

  /**
   * Establish WebSocket connection.
   * @param {string} url - WebSocket URL
   * @param {object} [options] - Connection options
   * @returns {Promise<void>}
   */
  connect(url, options = {}) {
    return new Promise((resolve, reject) => {
      try {
        this._socket = new WebSocket(url);

        this._socket.onopen = () => {
          this._state = 'connected';
          this._listeners.onopen.forEach((listener) => listener());
          resolve();
        };

        this._socket.onclose = (event) => {
          this._state = 'disconnected';
          this._listeners.onclose.forEach((listener) => listener(event));
        };

        this._socket.onerror = (error) => {
          this._state = 'error';
          this._listeners.onerror.forEach((listener) => listener(error));
        };

        this._socket.onmessage = (event) => {
          this._listeners.onmessage.forEach((listener) => listener(event.data));
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Close WebSocket connection.
   * @param {number} [code] - Close code
   * @param {string} [reason] - Close reason
   */
  disconnect(code, reason) {
    if (this._socket) {
      this._socket.close(code, reason);
      this._socket = null;
    }
    this._state = 'disconnected';
  }

  /**
   * Add an open event listener.
   * @param {function} listener - Callback to invoke on open
   */
  onopen(listener) {
    this._listeners.onopen.push(listener);
  }

  /**
   * Add a close event listener.
   * @param {function} listener - Callback to invoke on close
   */
  onclose(listener) {
    this._listeners.onclose.push(listener);
  }

  /**
   * Add an error event listener.
   * @param {function} listener - Callback to invoke on error
   */
  onerror(listener) {
    this._listeners.onerror.push(listener);
  }

  /**
   * Add a message event listener.
   * @param {function} listener - Callback to invoke on message
   */
  onmessage(listener) {
    this._listeners.onmessage.push(listener);
  }

  /**
   * Get current connection state.
   * @returns {'disconnected' | 'connected' | 'connecting' | 'error'}
   */
  get state() {
    return this._state;
  }
}
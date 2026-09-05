import { WebSocketError } from './types.js';

/**
 * @typedef {Object} StompSubscription
 * @property {function(string): void} unsubscribe - Unsubscribe from a topic
 */

/**
 * Subscription manager for STOMP topics.
 */
export class SubscriptionManager {
  constructor(stompClient) {
    this._stompClient = stompClient;
    this._subscriptions = new Map();
  }

  /**
   * Subscribe to a STOMP topic.
   * @param {string} topic - The topic to subscribe to
   * @param {function} callback - Callback function to invoke on message receipt
   * @returns {StompSubscription} Subscription object with unsubscribe method
   */
  subscribe(topic, callback) {
    const unsub = () => {
      // Placeholder - actual implementation would unsubscribe from STOMP
      this._subscriptions.delete(topic);
    };

    const subscription = {
      unsubscribe,
    };

    this._subscriptions.set(topic, callback);
    return subscription;
  }

  /**
   * Unsubscribe from a topic.
   * @param {string} topic - The topic to unsubscribe from
   */
  unsubscribe(topic) {
    const subscription = this._subscriptions.get(topic);
    if (subscription) {
      subscription.unsubscribe();
    }
  }

  /**
   * Get all subscribed topics.
   * @returns {string[]} List of subscribed topic names
   */
  get subscribedTopics() {
    return Array.from(this._subscriptions.keys());
  }

  /**
   * Publish a message to a topic (internal use).
   * @param {string} topic - The topic to publish to
   * @param {*} message - The message to publish
   */
  publish(topic, message) {
    const callback = this._subscriptions.get(topic);
    if (callback) {
      callback(message);
    }
  }
}
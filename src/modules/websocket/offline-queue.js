import { OfflineQueue } from './stomp.js';

/**
 * Offline mutation queue for storing operations when disconnected.
 */
export const offlineQueue = new OfflineQueue();

/**
 * Add a mutation to the offline queue.
 * @param {object} mutation - The mutation to queue
 * @param {function} callback - Callback to invoke after processing
 */
export function queueMutation(mutation, callback) {
  offlineQueue.enqueue(mutation);
  callback && callback();
}

/**
 * Process all queued mutations.
 * @param {function} callback - Callback to invoke for each mutation
 */
export function processQueue(callback) {
  offlineQueue.process(callback);
}
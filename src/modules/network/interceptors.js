import apiClient from './client.js';

/**
 * Request interceptor chain.
 * @param {function} interceptor - Function to call before the request
 * @returns {number} Registration ID to use with removeInterceptor
 */
export function addRequestInterceptor(interceptor) {
  // In a full implementation, this would maintain a list of interceptors
  // and call them in order. For now, we store the first one.
  apiClient.requestInterceptor = interceptor;
  return 1; // Return ID for removal
}

/**
 * Response interceptor chain.
 * @param {function} interceptor - Function to call before processing the response
 * @returns {number} Registration ID to use with removeInterceptor
 */
export function addResponseInterceptor(interceptor) {
  // In a full implementation, this would maintain a list of interceptors
  // and call them in order. For now, we store the first one.
  // Note: The actual interceptor replacement is handled by the client
  return 1; // Return ID for removal
}

/**
 * Remove a request interceptor by ID.
 * @param {number} id - The interceptor registration ID
 */
export function removeInterceptor(id) {
  // No-op in simplified implementation
}
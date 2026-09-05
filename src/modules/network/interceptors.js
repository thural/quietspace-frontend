import apiClient from './client.js';

/**
 * Add a request interceptor.
 * @param {function} interceptor - Function called with the request config
 * @returns {number} Registration ID to use with removeInterceptor
 */
export function addRequestInterceptor(interceptor) {
  return apiClient.interceptors.request.use(interceptor);
}

/**
 * Add a response interceptor.
 * @param {function} interceptor - Function called with the response
 * @returns {number} Registration ID to use with removeInterceptor
 */
export function addResponseInterceptor(interceptor) {
  return apiClient.interceptors.response.use(interceptor);
}

/**
 * Remove interceptors by ID (ejects from both request and response chains).
 * @param {number} id - The interceptor registration ID
 */
export function removeInterceptor(id) {
  try { apiClient.interceptors.request.eject(id); } catch { /* ignore */ }
  try { apiClient.interceptors.response.eject(id); } catch { /* ignore */ }
}

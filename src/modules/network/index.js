import { NetworkError, ApiError, TimeoutError } from './types.js';
import apiClient from './client.js';
import { addRequestInterceptor, addResponseInterceptor, removeInterceptor } from './interceptors.js';
import { createMockNetworkService } from './mock.js';

/**
 * @typedef {Object} RequestOptions
 * @property {string} [method='GET'] - HTTP method
 * @property {*} [body] - Request body
 * @property {object} [headers] - Request headers
 * @property {object} [params] - URL query params
 */

/**
 * @typedef {Object} NetworkService
 * @property {function(string, RequestOptions=): Promise<any>} get - Make GET request
 * @property {function(string, any, RequestOptions=): Promise<any>} post - Make POST request
 * @property {function(string, any, RequestOptions=): Promise<any>} put - Make PUT request
 * @property {function(string, any, RequestOptions=): Promise<any>} patch - Make PATCH request
 * @property {function(string, RequestOptions=): Promise<any>} delete - Make DELETE request
 * @property {function(string): void} setAuthToken - Set auth token for requests
 * @property {function(function): number} addRequestInterceptor - Add request interceptor
 * @property {function(function): number} addResponseInterceptor - Add response interceptor
 * @property {function(number): void} removeInterceptor - Remove interceptor by ID
 * @property {function(): NetworkService} createMock - Create mock network service
 */

/**
 * Performs an HTTP request through the axios client.
 * Response interceptor unwraps `response.data`; errors arrive as ApiError.
 * @param {string} endpoint - API endpoint
 * @param {RequestOptions} [options] - Request options
 * @returns {Promise<any>} Response data
 */
async function request(endpoint, options = {}) {
  const { method = 'GET', body, headers, params } = options;

  return apiClient.request({
    url: endpoint,
    method,
    headers,
    params,
    ...(body !== undefined ? { data: body } : {}),
  });
}

/**
 * GET request.
 * @param {string} endpoint - API endpoint
 * @param {RequestOptions} [options] - Request options
 * @returns {Promise<any>} Response data
 */
export function get(endpoint, options) {
  return request(endpoint, { ...options, method: 'GET' });
}

/**
 * POST request.
 * @param {string} endpoint - API endpoint
 * @param {*} [body] - Request body
 * @param {RequestOptions} [options] - Additional options
 * @returns {Promise<any>} Response data
 */
export function post(endpoint, body, options) {
  return request(endpoint, { ...options, method: 'POST', body });
}

/**
 * PUT request.
 * @param {string} endpoint - API endpoint
 * @param {*} [body] - Request body
 * @param {RequestOptions} [options] - Additional options
 * @returns {Promise<any>} Response data
 */
export function put(endpoint, body, options) {
  return request(endpoint, { ...options, method: 'PUT', body });
}

/**
 * PATCH request.
 * @param {string} endpoint - API endpoint
 * @param {*} [body] - Request body
 * @param {RequestOptions} [options] - Additional options
 * @returns {Promise<any>} Response data
 */
export function patch(endpoint, body, options) {
  return request(endpoint, { ...options, method: 'PATCH', body });
}

/**
 * DELETE request.
 * @param {string} endpoint - API endpoint
 * @param {RequestOptions} [options] - Request options
 * @returns {Promise<any>} Response data
 */
export function del(endpoint, options) {
  return request(endpoint, { ...options, method: 'DELETE' });
}

/**
 * Set auth token for requests (persisted so the request interceptor picks it up).
 * @param {string|null} token - The auth token, or null to clear it
 */
export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
}

/**
 * Main NetworkService facade export.
 * @type {NetworkService}
 */
export const NetworkService = {
  get,
  post,
  put,
  patch,
  delete: del,
  setAuthToken,
  addRequestInterceptor,
  addResponseInterceptor,
  removeInterceptor,
  createMock: createMockNetworkService,
};

export default NetworkService;

/**
 * Register NetworkService with the ServiceRegistry.
 * @param {import('@/core/ServiceRegistry').ServiceRegistry} registry
 */
export function registerNetworkService(registry) {
  registry.register('network', NetworkService);
}
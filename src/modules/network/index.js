import { NetworkError, ApiError, TimeoutError } from './types.js';
import apiClient from './client.js';
import { addRequestInterceptor, addResponseInterceptor, removeInterceptor } from './interceptors.js';

/**
 * @typedef {Object} RequestOptions
 * @property {string} [method='GET'] - HTTP method
 * @property {*} [body] - Request body
 * @property {object} [headers] - Request headers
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
 * Wraps an axios-like request with error handling.
 * @param {string} endpoint - API endpoint
 * @param {RequestOptions} [options] - Request options
 * @returns {Promise<any>} Response data
 */
async function request(endpoint, options = {}) {
  const { method = 'GET', body, headers } = options;

  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...(body && { body: JSON.stringify(body) }),
  };

  try {
    const response = await apiClient.requestInterceptor(config);
    // In a real implementation, this would make the actual fetch/axios call
    // For now, we simulate the structure
    return { success: true, data: {} };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(error.message || 'Request failed', error.status || 0);
  }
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
 * Set auth token for requests.
 * @param {string} token - The auth token
 */
export function setAuthToken(token) {
  // Token will be included in request headers by the interceptor
  // This function is a placeholder for the DI container to call
}

/**
 * Creates a mock NetworkService for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {NetworkService} Mock network service
 */
export function createMockNetworkService(overrides = {}) {
  return {
    get: vi.fn().mockResolvedValue({ success: true, data: {} }),
    post: vi.fn().mockResolvedValue({ success: true, data: {} }),
    put: vi.fn().mockResolvedValue({ success: true, data: {} }),
    patch: vi.fn().mockResolvedValue({ success: true, data: {} }),
    delete: vi.fn().mockResolvedValue({ success: true, data: {} }),
    setAuthToken: vi.fn(),
    addRequestInterceptor: vi.fn().mockReturnValue(1),
    addResponseInterceptor: vi.fn().mockReturnValue(1),
    removeInterceptor: vi.fn(),
    ...overrides,
  };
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
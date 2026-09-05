import { ApiError } from './types.js';

/** @type {import('axios').AxiosInstance} */
const apiClient = {
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },

  /**
   * Adds Authorization header to requests if a token exists.
   * @param {object} config - The request config
   * @returns {object} The modified config
   */
  requestInterceptor(config) {
    // Token will be set by setAuthToken
    if (config.headers) {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },

  /**
   * Unwraps response data on success.
   * @param {object} response - The axios response
   * @returns {*} The response data
   */
  responseSuccess(response) {
    return response.data;
  },

  /**
   * Handles errors, redirects to login on 401, and rejects with ApiError.
   * @param {any} error - The error from the request
   * @returns {Promise<never>} Rejected promise with ApiError
   */
  responseError(error) {
    const status = error.response?.status;
    const message =
      error.response?.data?.message
      || error.response?.data?.error
      || error.message
      || 'An unexpected error occurred';

    if (status === 401) {
      localStorage.removeItem('token');
      // Note: window.location.href redirect handled at presenter level
    }

    return Promise.reject(new ApiError(message, status));
  },
};

export default apiClient;
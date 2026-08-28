import axios from 'axios';
import { ApiError } from './errors.js';

/** @type {import('axios').AxiosInstance} */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Adds Authorization header to requests if a token exists in localStorage.
 * @param {object} config - The axios request config
 * @returns {object} The modified config
 */
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  /**
   * Unwraps response data on success.
   * @param {object} response - The axios response
   * @returns {*} The response data
   */
  (response) => response.data,
  /**
   * Handles errors, redirects to login on 401, and rejects with ApiError.
   * @param {any} error - The error from axios
   * @returns {Promise<never>} Rejected promise with ApiError
   */
  (error) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.message
      || error.response?.data?.error
      || error.message
      || 'An unexpected error occurred';

    if (status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    return Promise.reject(new ApiError(message, status));
  }
);

export default apiClient;

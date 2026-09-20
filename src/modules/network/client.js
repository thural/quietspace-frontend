import axios from 'axios';
import { ApiError } from './types.js';
import { authService } from '@/domains/auth/services/AuthService.js';

const _importMetaEnv = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};

/** @type {import('axios').AxiosInstance} */
export const apiClient = axios.create({
  baseURL: _importMetaEnv.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

/**
 * Response interceptor for 401 handling with automatic token refresh.
 * Queues failed requests and retries them after token refresh.
 */
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      // Re-run the request. With HttpOnly cookies, the browser handles the new token automatically.
      prom.resolve(apiClient.request(prom.config));
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  response => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue the request and wait for the current refresh to finish
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject, config: originalRequest });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await authService.fetchAndRefreshToken();
        processQueue(null);
        return apiClient.request(originalRequest);
      } catch (err) {
        processQueue(err);
        authService.signout();
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

/**
 * NetworkService facade for making HTTP requests.
 */
export const NetworkService = {
  /** @type {import('axios').AxiosInstance} */
  apiClient,

  async get(url, config = {}) {
    return apiClient.get(url, config);
  },

  async post(url, data, config = {}) {
    return apiClient.post(url, data, config);
  },

  async put(url, data, config = {}) {
    return apiClient.put(url, data, config);
  },

  async patch(url, data, config = {}) {
    return apiClient.patch(url, data, config);
  },

  async delete(url, config = {}) {
    return apiClient.delete(url, config);
  },
};

export default apiClient;
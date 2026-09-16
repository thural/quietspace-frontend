import axios from 'axios';
import { ApiError } from './types.js';

const _importMetaEnv = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};

/** @type {import('axios').AxiosInstance} */
const apiClient = axios.create({
  baseURL: _importMetaEnv.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Adds Authorization header to requests if a token exists in localStorage.
 * @param {object} config - The axios request config
 * @returns {object} The modified config
 */
export function requestInterceptor(config) {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}

/**
 * Unwraps response data on success.
 * @param {object} response - The axios response
 * @returns {*} The response data
 */
export function responseSuccess(response) {
  return response.data;
}

/**
 * Handles errors, redirects to login on 401, and rejects with ApiError.
 * @param {any} error - The error from axios
 * @returns {Promise<never>} Rejected promise with ApiError
 */
export function responseError(error) {
  const status = error.response?.status;
  const data = error.response?.data;
  const message =
    error.response?.data?.message
    || error.response?.data?.error
    || error.message
    || 'An unexpected error occurred';

  if (status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  return Promise.reject(new ApiError(message, status, data));
}

apiClient.interceptors.request.use(requestInterceptor);
apiClient.interceptors.response.use(responseSuccess, responseError);

export default apiClient;

import axios, {AxiosInstance, InternalAxiosRequestConfig} from 'axios';
import {ApiError} from './errors';

// 1. Create client instance
const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// 2. Interceptors for Auth & Error Handling
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response: any) => response.data,
  (error: any) => {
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

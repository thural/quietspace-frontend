import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

// 1. Create client instance
const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api', // Adjust based on your backend URL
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
    if (error.response?.status === 401) {
      // Handle global 401 (e.g., redirect to login or clear token)
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;

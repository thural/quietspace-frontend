/**
 * Network Contracts
 * 
 * Defines interfaces for HTTP client and network operations across all core modules.
 * Provides abstraction for different network implementations and strategies.
 */

/**
 * HTTP methods supported by the network client
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

/**
 * HTTP status code categories
 */
export type HttpStatusCategory = 'success' | 'client_error' | 'server_error' | 'informational' | 'redirection';

/**
 * Content types for requests and responses
 */
export type ContentType =
  | 'application/json'
  | 'application/x-www-form-urlencoded'
  | 'multipart/form-data'
  | 'text/plain'
  | 'text/html'
  | 'application/xml'
  | 'text/xml';

/**
 * Response types for API responses
 */
export type ResponseType = 'json' | 'text' | 'blob' | 'arraybuffer' | 'stream';

/**
 * Request configuration interface
 */
export interface RequestConfig {
  /** HTTP method */
  method?: HttpMethod;
  /** Request headers */
  headers?: Record<string, string>;
  /** Request body data */
  data?: any;
  /** URL parameters */
  params?: Record<string, any>;
  /** Query parameters */
  query?: Record<string, any>;
  /** Timeout in milliseconds */
  timeout?: number;
  /** Response type */
  responseType?: ResponseType;
  /** Content type */
  contentType?: ContentType;
  /** Whether to include credentials */
  withCredentials?: boolean;
  /** Authentication token */
  authToken?: string;
  /** Request identifier for tracking */
  requestId?: string;
  /** Retry configuration */
  retry?: RetryConfig;
  /** Cache configuration */
  cache?: RequestCacheConfig;
  /** Interceptors */
  interceptors?: InterceptorConfig;
}

/**
 * API response interface
 */
export interface ApiResponse<T = any> {
  /** Response data */
  data: T;
  /** HTTP status code */
  status: number;
  /** Status text */
  statusText: string;
  /** Response headers */
  headers: Record<string, string>;
  /** Request configuration */
  config: RequestConfig;
  /** Response metadata */
  metadata?: ResponseMetadata;
}

/**
 * Response metadata
 */
export interface ResponseMetadata {
  /** Response size in bytes */
  size?: number;
  /** Response time in milliseconds */
  responseTime?: number;
  /** Whether response was from cache */
  fromCache?: boolean;
  /** Number of retries attempted */
  retryCount?: number;
  /** Request identifier */
  requestId?: string;
}

/**
 * API error interface
 */
export interface ApiError extends Error {
  /** HTTP status code */
  status?: number;
  /** Status text */
  statusText?: string;
  /** Response data */
  response?: any;
  /** Request configuration */
  config?: RequestConfig;
  /** Whether error is a timeout */
  isTimeout?: boolean;
  /** Whether error is a network error */
  isNetworkError?: boolean;
  /** Whether error is an abort */
  isAbort?: boolean;
}

/**
 * Retry configuration
 */
export interface RetryConfig {
  /** Maximum number of retry attempts */
  maxAttempts: number;
  /** Base delay in milliseconds */
  baseDelay: number;
  /** Maximum delay in milliseconds */
  maxDelay: number;
  /** Backoff strategy */
  strategy: 'exponential' | 'linear' | 'fixed';
  /** Conditions for retry */
  retryCondition?: (error: ApiError) => boolean;
}

/**
 * Cache configuration for requests
 */
export interface RequestCacheConfig {
  /** Whether to cache response */
  enabled: boolean;
  /** Cache TTL in milliseconds */
  ttl?: number;
  /** Cache key generator */
  keyGenerator?: (config: RequestConfig) => string;
  /** Cache invalidation conditions */
  invalidateOn?: HttpMethod[];
}

/**
 * Interceptor configuration
 */
export interface InterceptorConfig {
  /** Request interceptors */
  request?: RequestInterceptor[];
  /** Response interceptors */
  response?: ResponseInterceptor[];
  /** Error interceptors */
  error?: ErrorInterceptor[];
}

/**
 * Request interceptor interface
 */
export interface RequestInterceptor {
  /** Interceptor identifier */
  id: string;
  /** Interceptor function */
  interceptor: (config: RequestConfig) => RequestConfig | Promise<RequestConfig>;
  /** Execution order */
  order?: number;
}

/**
 * Response interceptor interface
 */
export interface ResponseInterceptor {
  /** Interceptor identifier */
  id: string;
  /** Interceptor function */
  interceptor: (response: ApiResponse) => ApiResponse | Promise<ApiResponse>;
  /** Execution order */
  order?: number;
}

/**
 * Error interceptor interface
 */
export interface ErrorInterceptor {
  /** Interceptor identifier */
  id: string;
  /** Interceptor function */
  interceptor: (error: ApiError) => any | Promise<any>;
  /** Execution order */
  order?: number;
}

/**
 * Main network client interface
 */
export interface INetworkClient {
  /**
   * Makes a GET request
   * @param url - Request URL
   * @param config - Optional request configuration
   * @returns Promise resolving to API response
   */
  get<T>(url: string, config?: RequestConfig): Promise<ApiResponse<T>>;

  /**
   * Makes a POST request
   * @param url - Request URL
   * @param data - Request body data
   * @param config - Optional request configuration
   * @returns Promise resolving to API response
   */
  post<T>(url: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>>;

  /**
   * Makes a PUT request
   * @param url - Request URL
   * @param data - Request body data
   * @param config - Optional request configuration
   * @returns Promise resolving to API response
   */
  put<T>(url: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>>;

  /**
   * Makes a DELETE request
   * @param url - Request URL
   * @param config - Optional request configuration
   * @returns Promise resolving to API response
   */
  delete<T>(url: string, config?: RequestConfig): Promise<ApiResponse<T>>;

  /**
   * Makes a PATCH request
   * @param url - Request URL
   * @param data - Request body data
   * @param config - Optional request configuration
   * @returns Promise resolving to API response
   */
  patch<T>(url: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>>;

  /**
   * Makes a HEAD request
   * @param url - Request URL
   * @param config - Optional request configuration
   * @returns Promise resolving to API response
   */
  head<T>(url: string, config?: RequestConfig): Promise<ApiResponse<T>>;

  /**
   * Makes a custom request
   * @param config - Request configuration
   * @returns Promise resolving to API response
   */
  request<T>(config: RequestConfig): Promise<ApiResponse<T>>;

  /**
   * Gets current client configuration
   * @returns Current configuration
   */
  getConfig(): NetworkClientConfig;

  /**
   * Updates client configuration
   * @param newConfig - Partial configuration to merge
   */
  updateConfig(newConfig: Partial<NetworkClientConfig>): void;
}

/**
 * Enhanced HTTP client interface with authentication support
 */
export interface IHttpClient extends INetworkClient {
  /**
   * Sets authentication token
   * @param token - Authentication token
   * @param type - Token type (default: Bearer)
   */
  setAuthToken(token: string, type?: string): void;

  /**
   * Clears authentication token
   */
  clearAuthToken(): void;

  /**
   * Gets current authentication token
   * @returns Current authentication token or null
   */
  getAuthToken(): string | null;

  /**
   * Adds a request interceptor
   * @param interceptor - Request interceptor
   */
  addRequestInterceptor(interceptor: RequestInterceptor): void;

  /**
   * Adds a response interceptor
   * @param interceptor - Response interceptor
   */
  addResponseInterceptor(interceptor: ResponseInterceptor): void;

  /**
   * Adds an error interceptor
   * @param interceptor - Error interceptor
   */
  addErrorInterceptor(interceptor: ErrorInterceptor): void;

  /**
   * Removes a request interceptor
   * @param id - Interceptor identifier
   */
  removeRequestInterceptor(id: string): void;

  /**
   * Removes a response interceptor
   * @param id - Interceptor identifier
   */
  removeResponseInterceptor(id: string): void;

  /**
   * Removes an error interceptor
   * @param id - Interceptor identifier
   */
  removeErrorInterceptor(id: string): void;

  /**
   * Gets client health status
   * @returns Health status information
   */
  getHealthStatus(): NetworkHealthStatus;
}

/**
 * Network client configuration
 */
export interface NetworkClientConfig {
  /** Base URL for requests */
  baseURL?: string;
  /** Default headers */
  headers?: Record<string, string>;
  /** Default timeout in milliseconds */
  timeout?: number;
  /** Default retry configuration */
  retry?: RetryConfig;
  /** Default cache configuration */
  cache?: RequestCacheConfig;
  /** Authentication configuration */
  auth?: AuthConfig;
  /** Whether to validate SSL certificates */
  validateSSL?: boolean;
  /** Proxy configuration */
  proxy?: ProxyConfig;
}

/**
 * Authentication configuration
 */
export interface AuthConfig {
  /** Authentication type */
  type: 'bearer' | 'basic' | 'api-key' | 'custom';
  /** Token storage key */
  storageKey?: string;
  /** Token refresh configuration */
  refresh?: {
    enabled: boolean;
    endpoint: string;
    refreshThreshold: number;
  };
  /** Custom authentication handler */
  handler?: (config: RequestConfig) => RequestConfig;
}

/**
 * Proxy configuration
 */
export interface ProxyConfig {
  /** Proxy host */
  host: string;
  /** Proxy port */
  port: number;
  /** Proxy protocol */
  protocol: 'http' | 'https';
  /** Authentication credentials */
  auth?: {
    username: string;
    password: string;
  };
}

/**
 * Network health status
 */
export interface NetworkHealthStatus {
  /** Overall health status */
  status: 'healthy' | 'degraded' | 'unhealthy';
  /** Last successful request timestamp */
  lastSuccess?: number;
  /** Number of consecutive failures */
  consecutiveFailures: number;
  /** Average response time */
  averageResponseTime: number;
  /** Error rate (0-1) */
  errorRate: number;
  /** Health check details */
  details: {
    connectivity: boolean;
    dns: boolean;
    ssl: boolean;
    authentication: boolean;
  };
}

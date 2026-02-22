/**
 * Network Module Interfaces
 *
 * Defines public interfaces for the network system following Black Box pattern.
 * Internal implementation details are hidden from consumers.
 */

/**
 * HTTP Client Interface
 * 
 * Provides a comprehensive HTTP client with authentication, retry logic,
 * caching, and error handling capabilities. Supports all standard HTTP methods
 * and includes advanced features like request/response interceptors.
 * 
 * @example
 * ```typescript
 * const client = createApiClient({
 *   baseURL: 'https://api.example.com',
 *   timeout: 5000,
 *   headers: { 'Content-Type': 'application/json' }
 * });
 * 
 * const response = await client.get<User>('/users/123');
 * console.log(response.data);
 * ```
 */
export interface IApiClient {
    /**
     * Performs an HTTP GET request
     * 
     * @template T - Expected response data type
     * @param url - The endpoint URL (relative to baseURL)
     * @param config - Optional request configuration
     * @returns Promise resolving to ApiResponse with typed data
     * @throws {ApiError} When the request fails after retries
     * 
     * @example
     * ```typescript
     * const user = await client.get<User>('/users/123', {
     *   headers: { 'Accept': 'application/json' }
     * });
     * ```
     */
    get<T>(url: string, config?: ApiConfig): Promise<ApiResponse<T>>;

    /**
     * Performs an HTTP POST request
     * 
     * @template T - Expected response data type
     * @param url - The endpoint URL (relative to baseURL)
     * @param data - Request body data (will be JSON serialized)
     * @param config - Optional request configuration
     * @returns Promise resolving to ApiResponse with typed data
     * @throws {ApiError} When the request fails after retries
     * 
     * @example
     * ```typescript
     * const newUser = await client.post<User>('/users', {
     *   name: 'John Doe',
     *   email: 'john@example.com'
     * });
     * ```
     */
    post<T>(url: string, data?: unknown, config?: ApiConfig): Promise<ApiResponse<T>>;

    /**
     * Performs an HTTP PUT request
     * 
     * @template T - Expected response data type
     * @param url - The endpoint URL (relative to baseURL)
     * @param data - Request body data (will be JSON serialized)
     * @param config - Optional request configuration
     * @returns Promise resolving to ApiResponse with typed data
     * @throws {ApiError} When the request fails after retries
     * 
     * @example
     * ```typescript
     * const updatedUser = await client.put<User>('/users/123', {
     *   name: 'Jane Doe'
     * });
     * ```
     */
    put<T>(url: string, data?: unknown, config?: ApiConfig): Promise<ApiResponse<T>>;

    /**
     * Performs an HTTP PATCH request
     * 
     * @template T - Expected response data type
     * @param url - The endpoint URL (relative to baseURL)
     * @param data - Request body data (will be JSON serialized)
     * @param config - Optional request configuration
     * @returns Promise resolving to ApiResponse with typed data
     * @throws {ApiError} When the request fails after retries
     * 
     * @example
     * ```typescript
     * const updatedUser = await client.patch<User>('/users/123', {
     *   email: 'jane.doe@example.com'
     * });
     * ```
     */
    patch<T>(url: string, data?: unknown, config?: ApiConfig): Promise<ApiResponse<T>>;

    /**
     * Performs an HTTP DELETE request
     * 
     * @template T - Expected response data type
     * @param url - The endpoint URL (relative to baseURL)
     * @param config - Optional request configuration
     * @returns Promise resolving to ApiResponse with typed data
     * @throws {ApiError} When the request fails after retries
     * 
     * @example
     * ```typescript
     * await client.delete<void>('/users/123');
     * ```
     */
    delete<T>(url: string, config?: ApiConfig): Promise<ApiResponse<T>>;

    /**
     * Sets authentication token for subsequent requests
     * 
     * @param token - Authentication token (JWT, Bearer token, etc.)
     * @returns void
     * 
     * @example
     * ```typescript
     * client.setAuth('Bearer eyJhbGciOiJIUzI1NiIs...');
     * ```
     */
    setAuth(token: string): void;

    /**
     * Clears authentication token from subsequent requests
     * 
     * @returns void
     * 
     * @example
     * ```typescript
     * client.clearAuth(); // Logs out user
     * ```
     */
    clearAuth(): void;

    /**
     * Gets the current authentication token
     * 
     * @returns Current auth token or null if not set
     * 
     * @example
     * ```typescript
     * const token = client.getAuth();
     * if (token) {
     *   console.log('User is authenticated');
     * }
     * ```
     */
    getAuth(): string | null;

    /**
     * Updates the client configuration
     * 
     * @param config - Partial configuration to merge with existing config
     * @returns void
     * 
     * @example
     * ```typescript
     * client.updateConfig({
     *   timeout: 10000,
     *   baseURL: 'https://new-api.example.com'
     * });
     * ```
     */
    updateConfig(config: Partial<IApiClientConfig>): void;

    /**
     * Gets the current client configuration
     * 
     * @returns Current configuration object
     * 
     * @example
     * ```typescript
     * const config = client.getConfig();
     * console.log('Current timeout:', config.timeout);
     * ```
     */
    getConfig(): IApiClientConfig;

    /**
     * Gets the health status of the API client
     * 
     * @returns Health status information including connectivity and metrics
     * 
     * @example
     * ```typescript
     * const health = client.getHealth();
     * if (health.status === 'healthy') {
     *   console.log('API client is healthy');
     * }
     * ```
     */
    getHealth(): ApiHealthStatus;

    /**
     * Gets performance metrics for the API client
     * 
     * @returns Metrics including request counts, response times, and error rates
     * 
     * @example
     * ```typescript
     * const metrics = client.getMetrics();
     * console.log('Total requests:', metrics.totalRequests);
     * console.log('Average response time:', metrics.averageResponseTime);
     * ```
     */
    getMetrics(): ApiMetrics;
}

/**
 * API Client Configuration Interface
 * 
 * Defines the configuration options for the HTTP client. All options are optional
 * and will be merged with sensible defaults.
 * 
 * @example
 * ```typescript
 * const config: IApiClientConfig = {
 *   baseURL: 'https://api.example.com',
 *   timeout: 5000,
 *   headers: {
 *     'Content-Type': 'application/json',
 *     'Accept': 'application/json'
 *   },
 *   retryConfig: {
 *     maxAttempts: 3,
 *     retryDelay: 1000
 *   }
 * };
 * ```
 */
export interface IApiClientConfig {
    /**
     * Base URL for all API requests
     * 
     * @description The base URL that will be prepended to all request URLs.
     * Should not include a trailing slash.
     * 
     * @example
     * ```typescript
     * baseURL: 'https://api.example.com'
     * // Request to '/users' becomes 'https://api.example.com/users'
     * ```
     */
    baseURL?: string;

    /**
     * Request timeout in milliseconds
     * 
     * @description Maximum time to wait for a response before aborting the request.
     * Default is 10000ms (10 seconds).
     * 
     * @example
     * ```typescript
     * timeout: 5000 // 5 seconds
     * ```
     */
    timeout?: number;

    /**
     * Default HTTP headers for all requests
     * 
     * @description Headers that will be included with every request.
     * Can be overridden per request.
     * 
     * @example
     * ```typescript
     * headers: {
     *   'Content-Type': 'application/json',
     *   'Accept': 'application/json',
     *   'X-API-Version': 'v1'
     * }
     * ```
     */
    headers?: Record<string, string>;

    /**
     * Authentication configuration
     * 
     * @description Authentication settings for automatic token handling.
     * Alternative to using setAuth() method.
     * 
     * @example
     * ```typescript
     * auth: {
     *   type: 'bearer',
     *   token: 'your-jwt-token'
     * }
     * ```
     */
    auth?: AuthConfig;

    /**
     * Retry configuration for failed requests
     * 
     * @description Controls how failed requests are retried automatically.
     * Only applies to retryable HTTP status codes (5xx, timeouts, etc.).
     * 
     * @example
     * ```typescript
     * retryConfig: {
     *   maxAttempts: 3,
     *   retryDelay: 1000,
     *   exponentialBackoff: true
     * }
     * ```
     */
    retryConfig?: RetryConfig;

    /**
     * Caching configuration
     * 
     * @description Enables response caching for GET requests.
     * Improves performance for frequently accessed data.
     * 
     * @example
     * ```typescript
     * cacheConfig: {
     *   enabled: true,
     *   ttl: 300000, // 5 minutes
     *   maxSize: 100
     * }
     * ```
     */
    cacheConfig?: CacheConfig;

    /**
     * Request/response interceptor configuration
     * 
     * @description Functions that can modify requests before sending
     * and responses before they're returned to the caller.
     * 
     * @example
     * ```typescript
     * interceptors: {
     *   request: [(config) => { ...; return config; }],
     *   response: [(response) => { ...; return response; }]
     * }
     * ```
     */
    interceptors?: InterceptorConfig;
}

/**
 * API Response Interface
 * 
 * Represents a standardized HTTP response with additional metadata and error handling.
 * All API methods return this interface, providing consistent response handling.
 * 
 * @template T - Type of the response data
 * 
 * @example
 * ```typescript
 * const response: ApiResponse<User> = await client.get<User>('/users/123');
 * 
 * if (response.success) {
 *   console.log('User data:', response.data);
 *   console.log('Status:', response.status);
 * } else {
 *   console.error('API Error:', response.error);
 * }
 * ```
 */
export interface ApiResponse<T> {
    /**
     * Response data payload
     * 
     * @description The parsed response body data. Type is determined by the
     * generic parameter T used when making the request.
     * 
     * @example
     * ```typescript
     * // For a GET request to '/users/123' with type User
     * response.data; // User object
     * ```
     */
    data: T;

    /**
     * HTTP status code
     * 
     * @description The HTTP status code returned by the server.
     * Success responses typically have 2xx status codes.
     * 
     * @example
     * ```typescript
     * if (response.status === 200) {
     *   console.log('Request successful');
     * } else if (response.status === 404) {
     *   console.log('Resource not found');
     * }
     * ```
     */
    status: number;

    /**
     * HTTP status text
     * 
     * @description Human-readable status message from the server.
     * 
     * @example
     * ```typescript
     * console.log(response.statusText); // "OK", "Not Found", etc.
     * ```
     */
    statusText: string;

    /**
     * Response headers
     * 
     * @description All HTTP headers returned by the server.
     * Keys are header names in lowercase.
     * 
     * @example
     * ```typescript
     * const contentType = response.headers['content-type'];
     * const rateLimit = response.headers['x-ratelimit-limit'];
     * ```
     */
    headers: Record<string, string>;

    /**
     * Success flag
     * 
     * @description Boolean indicating if the request was successful.
     * True for 2xx status codes, false otherwise.
     * 
     * @example
     * ```typescript
     * if (response.success) {
     *   // Handle successful response
     * } else {
     *   // Handle error response
     * }
     * ```
     */
    success: boolean;

    /**
     * Error information (if any)
     * 
     * @description Populated when the request fails. Contains detailed
     * error information including code, message, and context.
     * 
     * @example
     * ```typescript
     * if (!response.success && response.error) {
     *   console.error('Error code:', response.error.code);
     *   console.error('Error message:', response.error.message);
     * }
     * ```
     */
    error?: ApiError;

    /**
     * Response metadata
     * 
     * @description Additional metadata about the response including timing,
     * caching information, and request identifiers.
     * 
     * @example
     * ```typescript
     * if (response.metadata) {
     *   console.log('Response time:', response.metadata.responseTime);
     *   console.log('Request ID:', response.metadata.requestId);
     * }
     * ```
     */
    metadata?: ResponseMetadata;
}

export interface ApiError {
    code: string;
    message: string;
    details?: unknown;
    timestamp: number;
    stack?: string;
}

export interface AuthConfig {
    type: 'bearer' | 'basic' | 'custom';
    token?: string;
    username?: string;
    password?: string;
    customHeaders?: Record<string, string>;
}

export interface RetryConfig {
    maxAttempts: number;
    retryDelay: number;
    retryCondition?: (error: ApiError) => boolean;
    exponentialBackoff?: boolean;
}

export interface CacheConfig {
    enabled: boolean;
    ttl: number;
    maxSize?: number;
    keyGenerator?: (url: string, config?: ApiConfig) => string;
}

export interface InterceptorConfig {
    request?: RequestInterceptor[];
    response?: ResponseInterceptor[];
    error?: ErrorInterceptor[];
}

export type RequestInterceptor = (config: ApiConfig) => ApiConfig;

export type ResponseInterceptor = (response: ApiResponse<unknown>) => ApiResponse<unknown>;

export type ErrorInterceptor = (error: ApiError) => ApiError | Promise<ApiError>;

export interface ApiConfig {
    url?: string;
    method?: string;
    headers?: Record<string, string>;
    params?: Record<string, unknown>;
    data?: unknown;
    timeout?: number;
    signal?: AbortSignal;
}

export interface ResponseMetadata {
    duration: number;
    cached: boolean;
    retryCount: number;
    requestId: string;
}

export interface ApiHealthStatus {
    status: 'healthy' | 'degraded' | 'unhealthy';
    lastCheck: number;
    responseTime: number;
    errorRate: number;
    uptime: number;
}

export interface ApiMetrics {
    totalRequests: number;
    successfulRequests: number;
    failedRequests: number;
    averageResponseTime: number;
    cacheHitRate: number;
    retryRate: number;
    errorRate: number;
    requestsByStatus: Record<number, number>;
}

// Token Provider Interface
export interface ITokenProvider {
    getToken(): string | null;
    setToken(token: string): void;
    clearToken(): void;
    isAuthenticated(): boolean;
    refreshToken(): Promise<string | null>;
}

// HTTP Method Types
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

// Content Types
export type ContentType =
    | 'application/json'
    | 'application/x-www-form-urlencoded'
    | 'multipart/form-data'
    | 'text/plain';

// Response Types
export type ResponseType = 'json' | 'text' | 'blob' | 'arrayBuffer' | 'stream';

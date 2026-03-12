/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * HTTP Client Bundle
 *
 * Provides HTTP client services with REST API support.
 * This bundle handles HTTP requests, responses, and basic client functionality.
 */

/**
 * HTTP Client Interface
 */
export interface IHttpClient {
    /**
     * Performs HTTP GET request
     * @param url - Request URL
     * @param config - Request configuration
     * @returns Promise resolving to HTTP response
     */
    get<T>(url: string, config?: HttpRequestConfig): Promise<HttpResponse<T>>;

    /**
     * Performs HTTP POST request
     * @param url - Request URL
     * @param data - Request body
     * @param config - Request configuration
     * @returns Promise resolving to HTTP response
     */
    post<T>(url: string, data?: any, config?: HttpRequestConfig): Promise<HttpResponse<T>>;

    /**
     * Performs HTTP PUT request
     * @param url - Request URL
     * @param data - Request body
     * @param config - Request configuration
     * @returns Promise resolving to HTTP response
     */
    put<T>(url: string, data?: any, config?: HttpRequestConfig): Promise<HttpResponse<T>>;

    /**
     * Performs HTTP DELETE request
     * @param url - Request URL
     * @param config - Request configuration
     * @returns Promise resolving to HTTP response
     */
    delete<T>(url: string, config?: HttpRequestConfig): Promise<HttpResponse<T>>;

    /**
     * Performs HTTP PATCH request
     * @param url - Request URL
     * @param data - Request body
     * @param config - Request configuration
     * @returns Promise resolving to HTTP response
     */
    patch<T>(url: string, data?: any, config?: HttpRequestConfig): Promise<HttpResponse<T>>;

    /**
     * Performs HTTP HEAD request
     * @param url - Request URL
     * @param config - Request configuration
     * @returns Promise resolving to HTTP response
     */
    head(url: string, config?: HttpRequestConfig): Promise<HttpResponse<void>>;

    /**
     * Performs HTTP OPTIONS request
     * @param url - Request URL
     * @param config - Request configuration
     * @returns Promise resolving to HTTP response
     */
    options(url: string, config?: HttpRequestConfig): Promise<HttpResponse<void>>;

    /**
     * Sets default headers for all requests
     * @param headers - Default headers
     */
    setDefaultHeaders(headers: Record<string, string>): void;

    /**
     * Gets default headers
     * @returns Current default headers
     */
    getDefaultHeaders(): Record<string, string>;

    /**
     * Sets base URL for all requests
     * @param baseUrl - Base URL
     */
    setBaseUrl(baseUrl: string): void;

    /**
     * Gets base URL
     * @returns Current base URL
     */
    getBaseUrl(): string;
}

/**
 * HTTP Request Configuration
 */
export interface HttpRequestConfig {
    /** Request headers */
    headers?: Record<string, string>;
    /** Request timeout in milliseconds */
    timeout?: number;
    /** Query parameters */
    params?: Record<string, any>;
    /** Request body */
    data?: any;
    /** Response type */
    responseType?: 'json' | 'text' | 'blob' | 'arrayBuffer';
    /** Request credentials */
    withCredentials?: boolean;
    /** Request mode */
    mode?: 'cors' | 'no-cors' | 'same-origin';
    /** Request cache */
    cache?: 'default' | 'no-store' | 'reload' | 'no-cache' | 'force-cache' | 'only-if-cached';
    /** Request redirect */
    redirect?: 'follow' | 'manual' | 'error';
    /** Request referrer */
    referrer?: string;
    /** Request referrer policy */
    referrerPolicy?: 'no-referrer' | 'no-referrer-when-downgrade' | 'origin' | 'origin-when-cross-origin' | 'same-origin' | 'strict-origin' | 'strict-origin-when-cross-origin' | 'unsafe-url';
}

/**
 * HTTP Response
 */
export interface HttpResponse<T = any> {
    /** Response data */
    data: T;
    /** Response status */
    status: number;
    /** Response status text */
    statusText: string;
    /** Response headers */
    headers: Record<string, string>;
    /** Response URL */
    url: string;
    /** Response type */
    type: string;
    /** Response body */
    body: ReadableStream | null;
    /** Response ok status */
    ok: boolean;
    /** Response redirected status */
    redirected: boolean;
}

/**
 * HTTP Error
 */
export class HttpError extends Error {
    /** Error status */
    status?: number;
    /** Error status text */
    statusText?: string;
    /** Error response */
    response?: HttpResponse;
    /** Error config */
    config?: HttpRequestConfig;

    constructor(message: string) {
        super(message);
        this.name = 'HttpError';
    }
}

/**
 * HTTP Client Configuration
 */
export interface HttpClientConfig {
    /** Base URL for all requests */
    baseUrl?: string;
    /** Default headers */
    defaultHeaders?: Record<string, string>;
    /** Default timeout in milliseconds */
    timeout?: number;
    /** Enable request/response interceptors */
    interceptors?: boolean;
    /** Enable retry logic */
    retry?: boolean;
    /** Retry configuration */
    retryConfig?: {
        maxAttempts: number;
        baseDelay: number;
        maxDelay: number;
        backoffFactor: number;
    };
}

/**
 * Creates HTTP client instance
 * @param config - Client configuration
 * @returns HTTP client instance
 */
export function createHttpClient(config?: HttpClientConfig): IHttpClient {
    return new HttpClient(config);
}

/**
 * HTTP Client Implementation
 */
class HttpClient implements IHttpClient {
    private config: Required<HttpClientConfig>;
    private defaultHeaders: Record<string, string>;

    constructor(config?: HttpClientConfig) {
        this.config = {
            baseUrl: '',
            defaultHeaders: {},
            timeout: 10000,
            interceptors: true,
            retry: true,
            retryConfig: {
                maxAttempts: 3,
                baseDelay: 1000,
                maxDelay: 10000,
                backoffFactor: 2
            },
            ...config
        };

        this.defaultHeaders = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...this.config.defaultHeaders
        };
    }

    async get<T>(url: string, config?: HttpRequestConfig): Promise<HttpResponse<T>> {
        return this.request<T>('GET', url, undefined, config);
    }

    async post<T>(url: string, data?: any, config?: HttpRequestConfig): Promise<HttpResponse<T>> {
        return this.request<T>('POST', url, data, config);
    }

    async put<T>(url: string, data?: any, config?: HttpRequestConfig): Promise<HttpResponse<T>> {
        return this.request<T>('PUT', url, data, config);
    }

    async delete<T>(url: string, config?: HttpRequestConfig): Promise<HttpResponse<T>> {
        return this.request<T>('DELETE', url, undefined, config);
    }

    async patch<T>(url: string, data?: any, config?: HttpRequestConfig): Promise<HttpResponse<T>> {
        return this.request<T>('PATCH', url, data, config);
    }

    async head(url: string, config?: HttpRequestConfig): Promise<HttpResponse<void>> {
        return this.request<void>('HEAD', url, undefined, config);
    }

    async options(url: string, config?: HttpRequestConfig): Promise<HttpResponse<void>> {
        return this.request<void>('OPTIONS', url, undefined, config);
    }

    setDefaultHeaders(headers: Record<string, string>): void {
        this.defaultHeaders = { ...this.defaultHeaders, ...headers };
    }

    getDefaultHeaders(): Record<string, string> {
        return { ...this.defaultHeaders };
    }

    setBaseUrl(baseUrl: string): void {
        this.config.baseUrl = baseUrl;
    }

    getBaseUrl(): string {
        return this.config.baseUrl;
    }

    private async request<T>(
        method: string,
        url: string,
        data?: any,
        config?: HttpRequestConfig
    ): Promise<HttpResponse<T>> {
        try {
            const fullUrl = this.buildUrl(url);
            const mergedHeaders = this.mergeHeaders(config?.headers);
            const timeout = config?.timeout || this.config.timeout;

            // Build fetch options
            const fetchOptions: RequestInit = {
                method,
                headers: mergedHeaders,
                mode: config?.mode || 'cors',
                credentials: config?.withCredentials ? 'include' : 'same-origin',
                cache: config?.cache || 'default',
                redirect: config?.redirect || 'follow',
                referrer: config?.referrer,
                referrerPolicy: config?.referrerPolicy
            };

            // Add body for methods that support it
            if (data && ['POST', 'PUT', 'PATCH'].includes(method)) {
                fetchOptions.body = typeof data === 'string' ? data : JSON.stringify(data);
            }

            // Create abort controller for timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);
            fetchOptions.signal = controller.signal;

            // Make the request
            const response = await fetch(fullUrl, fetchOptions);
            clearTimeout(timeoutId);

            // Parse response
            const responseData = await this.parseResponse<T>(response, config?.responseType);

            // Build response object
            const httpResponse: HttpResponse<T> = {
                data: responseData,
                status: response.status,
                statusText: response.statusText,
                headers: this.parseHeaders(response.headers),
                url: response.url,
                type: response.type,
                body: response.body,
                ok: response.ok,
                redirected: response.redirected
            };

            // Handle errors
            if (!response.ok) {
                throw this.createHttpError(response, httpResponse, config);
            }

            return httpResponse;
        } catch (error) {
            if (error instanceof HttpError) {
                throw error;
            }
            throw this.createHttpError(null, null, config, error instanceof Error ? error.message : 'Unknown error');
        }
    }

    private buildUrl(url: string): string {
        if (!url) return '';

        // Check if URL is absolute
        if (url.startsWith('http://') || url.startsWith('https://')) {
            return url;
        }

        // Combine with base URL
        const baseUrl = this.config.baseUrl.endsWith('/')
            ? this.config.baseUrl.slice(0, -1)
            : this.config.baseUrl;
        const cleanUrl = url.startsWith('/') ? url.slice(1) : url;

        return `${baseUrl}/${cleanUrl}`;
    }

    private mergeHeaders(requestHeaders?: Record<string, string>): Record<string, string> {
        return {
            ...this.defaultHeaders,
            ...(requestHeaders || {})
        };
    }

    private parseHeaders(headers: Headers): Record<string, string> {
        const parsed: Record<string, string> = {};

        headers.forEach((value, key) => {
            parsed[key] = value;
        });

        return parsed;
    }

    private async parseResponse<T>(
        response: Response,
        responseType?: string
    ): Promise<T> {
        try {
            switch (responseType) {
                case 'text':
                    return (await response.text()) as T;
                case 'blob':
                    return (await response.blob()) as T;
                case 'arrayBuffer':
                    return (await response.arrayBuffer()) as T;
                case 'json':
                default:
                    const text = await response.text();
                    return text ? JSON.parse(text) : null as T;
            }
        } catch (error) {
            throw new Error(`Failed to parse response: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    private createHttpError(
        response: Response | null,
        httpResponse: HttpResponse | null,
        config?: HttpRequestConfig,
        message?: string
    ): HttpError {
        const error = new Error(message || 'HTTP request failed') as HttpError;

        if (response) {
            error.status = response.status;
            error.statusText = response.statusText;
        }

        if (httpResponse) {
            error.response = httpResponse;
        }

        if (config) {
            error.config = config;
        }

        return error;
    }
}

/**
 * Default HTTP client configuration
 */
export const DEFAULT_HTTP_CLIENT_CONFIG: HttpClientConfig = {
    baseUrl: '',
    defaultHeaders: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    timeout: 10000,
    interceptors: true,
    retry: true,
    retryConfig: {
        maxAttempts: 3,
        baseDelay: 1000,
        maxDelay: 10000,
        backoffFactor: 2
    }
};

/**
 * Creates default HTTP client
 * @returns HTTP client with default configuration
 */
export function createDefaultHttpClient(): IHttpClient {
    return createHttpClient(DEFAULT_HTTP_CLIENT_CONFIG);
}

// Bundle information
export const HTTP_CLIENT_BUNDLE_VERSION = '1.0.0';
export const HTTP_CLIENT_BUNDLE_INFO = {
    name: 'HTTP Client Bundle',
    version: '1.0.0',
    description: 'HTTP client services with REST API support',
    features: [
        'Full HTTP method support',
        'Request/response handling',
        'Header management',
        'Base URL configuration',
        'Timeout support',
        'Error handling',
        'Type safety',
        'Response parsing'
    ]
};

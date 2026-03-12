/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Interceptors Bundle
 *
 * Provides request/response interceptor functionality.
 * This bundle handles request transformation, response processing, and error handling.
 */

/**
 * Interceptor Class
 */
export abstract class Interceptor {
    /** Interceptor name */
    name: string;
    /** Interceptor priority */
    priority: number;
    /** Interceptor type */
    type: 'request' | 'response' | 'error';

    constructor(name: string, priority: number, type: 'request' | 'response' | 'error') {
        this.name = name;
        this.priority = priority;
        this.type = type;
    }

    /** Interceptor handler function */
    abstract handler(context: InterceptorContext): Promise<InterceptorContext> | InterceptorContext;
}

/**
 * Interceptor Handler Function
 */
export type InterceptorHandler = (
    config: InterceptorContext
) => Promise<InterceptorContext> | InterceptorContext;

/**
 * Interceptor Context
 */
export interface InterceptorContext {
    /** Request configuration */
    request?: RequestConfig;
    /** Response data */
    response?: any;
    /** Error object */
    error?: Error;
    /** Interceptor metadata */
    metadata?: Record<string, any>;
}

/**
 * Request Configuration
 */
export interface RequestConfig {
    /** Request URL */
    url: string;
    /** Request method */
    method: string;
    /** Request headers */
    headers: Record<string, string>;
    /** Request body */
    body?: any;
    /** Request timeout */
    timeout?: number;
    /** Request metadata */
    metadata?: Record<string, any>;
}

/**
 * Interceptor Manager Interface
 */
export interface IInterceptorManager {
    /**
     * Adds interceptor
     * @param interceptor - Interceptor to add
     */
    addInterceptor(interceptor: Interceptor): void;

    /**
     * Removes interceptor
     * @param name - Interceptor name
     */
    removeInterceptor(name: string): void;

    /**
     * Gets interceptors by type
     * @param type - Interceptor type
     * @returns Array of interceptors
     */
    getInterceptors(type: 'request' | 'response' | 'error'): Interceptor[];

    /**
     * Processes request interceptors
     * @param config - Request configuration
     * @returns Processed request configuration
     */
    processRequest(config: RequestConfig): Promise<RequestConfig>;

    /**
     * Processes response interceptors
     * @param response - Response data
     * @param request - Original request configuration
     * @returns Processed response data
     */
    processResponse(response: any, request: RequestConfig): Promise<any>;

    /**
     * Processes error interceptors
     * @param error - Error object
     * @param request - Original request configuration
     * @returns Processed error or rethrown error
     */
    processError(error: Error, request: RequestConfig): Promise<Error>;
}

/**
 * Creates interceptor manager instance
 * @returns Interceptor manager instance
 */
export function createInterceptorManager(): IInterceptorManager {
    return new InterceptorManager();
}

/**
 * Interceptor Manager Implementation
 */
class InterceptorManager implements IInterceptorManager {
    private interceptors: Map<string, Interceptor> = new Map();

    addInterceptor(interceptor: Interceptor): void {
        this.interceptors.set(interceptor.name, interceptor);
    }

    removeInterceptor(name: string): void {
        this.interceptors.delete(name);
    }

    getInterceptors(type: 'request' | 'response' | 'error'): Interceptor[] {
        return Array.from(this.interceptors.values())
            .filter(interceptor => interceptor.type === type)
            .sort((a, b) => b.priority - a.priority);
    }

    async processRequest(config: RequestConfig): Promise<RequestConfig> {
        const requestInterceptors = this.getInterceptors('request');
        let context: InterceptorContext = {
            request: { ...config }
        };

        for (const interceptor of requestInterceptors) {
            try {
                context = await interceptor.handler(context);
                if (context.request) {
                    config = context.request;
                }
            } catch (error) {
                throw new Error(`Request interceptor ${interceptor.name} failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        }

        return config;
    }

    async processResponse(response: any, request: RequestConfig): Promise<any> {
        const responseInterceptors = this.getInterceptors('response');
        let context: InterceptorContext = {
            response,
            request
        };

        for (const interceptor of responseInterceptors) {
            try {
                context = await interceptor.handler(context);
                if (context.response !== undefined) {
                    response = context.response;
                }
            } catch (error) {
                throw new Error(`Response interceptor ${interceptor.name} failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        }

        return response;
    }

    async processError(error: Error, request: RequestConfig): Promise<Error> {
        const errorInterceptors = this.getInterceptors('error');
        let context: InterceptorContext = {
            error,
            request
        };

        for (const interceptor of errorInterceptors) {
            try {
                context = await interceptor.handler(context);
                if (context.error) {
                    error = context.error;
                }
            } catch (interceptorError) {
                // Don't throw interceptor errors in error handling
                console.error(`Error interceptor ${interceptor.name} failed:`, interceptorError);
            }
        }

        return error;
    }
}

/**
 * Common Interceptors
 */
export const CommonInterceptors = {
    /**
     * Authentication interceptor
     */
    authentication: class AuthenticationInterceptor extends Interceptor {
        constructor() {
            super('authentication', 100, 'request');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.request) {
                // Add authentication header if token is available
                const token = localStorage.getItem('auth_token');
                if (token) {
                    context.request.headers = {
                        ...context.request.headers,
                        'Authorization': `Bearer ${token}`
                    };
                }
            }
            return context;
        }
    },

    /**
     * Request logging interceptor
     */
    requestLogging: class RequestLoggingInterceptor extends Interceptor {
        constructor() {
            super('requestLogging', 50, 'request');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.request) {
                console.log(`[HTTP Request] ${context.request.method} ${context.request.url}`, {
                    headers: context.request.headers,
                    body: context.request.body
                });
            }
            return context;
        }
    },

    /**
     * Response logging interceptor
     */
    responseLogging: class ResponseLoggingInterceptor extends Interceptor {
        constructor() {
            super('responseLogging', 50, 'response');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.response && context.request) {
                console.log(`[HTTP Response] ${context.request.method} ${context.request.url}`, {
                    status: context.response.status,
                    data: context.response.data
                });
            }
            return context;
        }
    },

    /**
     * Error logging interceptor
     */
    errorLogging: class ErrorLoggingInterceptor extends Interceptor {
        constructor() {
            super('errorLogging', 100, 'error');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.error && context.request) {
                console.error(`[HTTP Error] ${context.request.method} ${context.request.url}`, {
                    error: context.error.message,
                    stack: context.error.stack
                });
            }
            return context;
        }
    },

    /**
     * Request ID interceptor
     */
    requestId: class RequestIdInterceptor extends Interceptor {
        constructor() {
            super('requestId', 200, 'request');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.request) {
                const requestId = `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
                context.request.headers = {
                    ...context.request.headers,
                    'X-Request-ID': requestId
                };
                context.request.metadata = {
                    ...context.request.metadata,
                    requestId
                };
            }
            return context;
        }
    },

    /**
     * Response transformation interceptor
     */
    responseTransform: class ResponseTransformInterceptor extends Interceptor {
        constructor() {
            super('responseTransform', 75, 'response');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.response) {
                // Add response timestamp
                context.response.timestamp = Date.now();

                // Add processing time if request metadata exists
                if (context.request?.metadata?.requestId) {
                    context.response.requestId = context.request.metadata.requestId;
                }
            }
            return context;
        }
    },

    /**
     * Error transformation interceptor
     */
    errorTransform: class ErrorTransformInterceptor extends Interceptor {
        constructor() {
            super('errorTransform', 75, 'error');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.error) {
                // Add error timestamp
                (context.error as any).timestamp = Date.now();

                // Add request ID if available
                if (context.request?.metadata?.requestId) {
                    (context.error as any).requestId = context.request.metadata.requestId;
                }
            }
            return context;
        }
    }
};

/**
 * Creates authentication interceptor
 * @param tokenProvider - Token provider function
 * @returns Authentication interceptor
 */
export function createAuthenticationInterceptor(tokenProvider: () => string | null): Interceptor {
    return new class AuthenticationInterceptor extends Interceptor {
        constructor() {
            super('authentication', 100, 'request');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.request) {
                const token = tokenProvider();
                if (token) {
                    context.request.headers = {
                        ...context.request.headers,
                        'Authorization': `Bearer ${token}`
                    };
                }
            }
            return context;
        }
    };
}

/**
 * Creates rate limiting interceptor
 * @param maxRequests - Maximum requests per window
 * @param windowMs - Window duration in milliseconds
 * @returns Rate limiting interceptor
 */
export function createRateLimitInterceptor(maxRequests: number, windowMs: number): Interceptor {
    return new class RateLimitInterceptor extends Interceptor {
        private requests = new Map<string, number>();

        constructor() {
            super('rateLimit', 150, 'request');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.request) {
                const key = context.request.url;
                const now = Date.now();
                const windowStart = now - windowMs;

                // Clean old requests
                for (const [requestKey, timestamp] of this.requests.entries()) {
                    if (timestamp < windowStart) {
                        this.requests.delete(requestKey);
                    }
                }

                // Check rate limit
                const requestCount = this.requests.get(key) || 0;
                if (requestCount >= maxRequests) {
                    throw new Error(`Rate limit exceeded for ${key}. Maximum ${maxRequests} requests per ${windowMs}ms.`);
                }

                // Record request
                this.requests.set(key, now);
            }
            return context;
        }
    };
}

/**
 * Creates caching interceptor
 * @param cache - Cache storage
 * @param ttl - Cache TTL in milliseconds
 * @returns Caching interceptor
 */
export function createCachingInterceptor(cache: Map<string, any>, ttl: number): Interceptor {
    return new class CachingInterceptor extends Interceptor {
        constructor() {
            super('caching', 25, 'request');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.request && context.request.method === 'GET') {
                const key = context.request.url;
                const cached = cache.get(key);

                if (cached && cached.timestamp > Date.now() - ttl) {
                    // Return cached response
                    context.response = cached.response;
                    return context;
                }
            }
            return context;
        }
    };
}

/**
 * Creates retry interceptor
 * @param maxAttempts - Maximum retry attempts
 * @param baseDelay - Base delay in milliseconds
 * @returns Retry interceptor
 */
export function createRetryInterceptor(maxAttempts: number, baseDelay: number): Interceptor {
    return new class RetryInterceptor extends Interceptor {
        constructor() {
            super('retry', 200, 'error');
        }

        async handler(context: InterceptorContext): Promise<InterceptorContext> {
            if (context.error && context.request) {
                const attempt = (context.request.metadata?.retryAttempt || 0) + 1;

                if (attempt <= maxAttempts && this.shouldRetry(context.error)) {
                    // Add retry metadata
                    context.request.metadata = {
                        ...context.request.metadata,
                        retryAttempt: attempt
                    };

                    // Wait before retry
                    await new Promise(resolve => setTimeout(resolve, baseDelay * Math.pow(2, attempt - 1)));

                    // Retry the request
                    throw new Error(`Retry attempt ${attempt} for ${context.request.url}`);
                }
            }
            return context;
        }

        private shouldRetry(error: Error): boolean {
            // Retry on network errors and 5xx server errors
            return error.message.includes('fetch') ||
                error.message.includes('network') ||
                (error as any).status >= 500;
        }
    };
}

// Bundle information
export const INTERCEPTORS_BUNDLE_VERSION = '1.0.0';
export const INTERCEPTORS_BUNDLE_INFO = {
    name: 'Interceptors Bundle',
    version: '1.0.0',
    description: 'Request/response interceptor functionality',
    features: [
        'Request transformation',
        'Response processing',
        'Error handling',
        'Authentication',
        'Logging',
        'Rate limiting',
        'Caching',
        'Retry logic'
    ]
};

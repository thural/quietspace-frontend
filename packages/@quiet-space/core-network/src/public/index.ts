/**
 * Network Module Public API
 *
 * Clean public interface for network system following Black Box pattern.
 * Only essential exports are exposed - internal implementation hidden.
 */

// Public interfaces - Clean API for consumers
export type {
    IApiClient,
    IApiClientConfig,
    ApiResponse,
    ApiError,
    AuthConfig,
    RetryConfig,
    CacheConfig,
    InterceptorConfig,
    RequestInterceptor,
    ResponseInterceptor,
    ErrorInterceptor,
    ApiConfig,
    ResponseMetadata,
    ApiHealthStatus,
    ApiMetrics,
    HttpMethod,
    ContentType,
    ResponseType
} from './interfaces';

// Contract-based factory functions - Dependency inversion support
export {
    createContractBasedApiClient,
    createApiClientFromDI,
    createContractBasedRestClient,
    createRestClientFromDI,
    type ContractBasedApiClientConfig
} from './factory';

// Authenticated factory functions - Pre-configured with authentication
export {
    createAuthenticatedApiClient,
    createAuthenticatedApiClientFromDI,
    createTokenProvider,
    createAutoAuthApiClient,
    SimpleTokenProvider
} from './authenticatedFactory';

// Token provider interface
export type { ITokenProvider } from './authenticatedFactory';

// Constants and utilities - Public API
export {
    HTTP_METHODS,
    HTTP_STATUS,
    ERROR_CODES,
    CONTENT_TYPES,
    COMMON_HEADERS,
    TIMEOUTS,
    RETRY_CONFIG,
    CACHE_CONFIG,
    RATE_LIMITS,
    REQUEST_PRIORITIES,
    ENVIRONMENT_CONFIG,
    DEFAULT_API_CONFIG,
    DEFAULT_REQUEST_HEADERS,
    DEFAULT_RESPONSE_HEADERS
} from './constants';

// Utility functions - Public API
export {
    createApiError,
    createNetworkError,
    createTimeoutError,
    createAuthenticationError,
    createAuthorizationError,
    createValidationError,
    createNotFoundError,
    createServerError,
    isApiError,
    isApiResponse,
    isSuccessStatus,
    isClientError,
    isServerError,
    getErrorMessage,
    getStatusCode,
    shouldRetryError,
    generateRequestId,
    buildQueryString,
    parseQueryString,
    mergeHeaders,
    getContentType,
    isJsonContent,
    parseJsonResponse,
    createSuccessResponse,
    createErrorResponse
} from './utils';

// Type guards and enums - Public API
export {
    RequestState,
    CacheStrategy,
    RetryStrategy,
    AuthType,
    Environment,
    LogLevel,
    RequestPriority,
    STATUS_CATEGORIES
} from './types';

// Module information
export const NETWORK_MODULE_VERSION = '1.0.0';

export const NETWORK_MODULE_INFO = {
    name: 'Enterprise Network Module',
    version: NETWORK_MODULE_VERSION,
    description: 'Centralized network management with enterprise patterns and dependency inversion',
    features: [
        'HTTP client with full REST support',
        'Authentication management',
        'Error handling and retry logic',
        'Request/response interceptors',
        'Environment-specific configurations',
        'Dependency injection support',
        'Contract-based abstractions',
        'Type safety throughout',
        'Timeout and cancellation support',
        'Response parsing for multiple formats',
        'Bundle splitting for optimized loading',
        'WebSocket support',
        'Circuit breaker patterns'
    ]
};

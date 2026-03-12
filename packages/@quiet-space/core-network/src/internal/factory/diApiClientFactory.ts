/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * DI-based API Client Factory
 *
 * Creates API clients with DI-based authentication instead of direct store access.
 * This follows the Black Box pattern and maintains proper separation of concerns.
 */

import { createApiClient } from '../factory';
import type { IApiClient, IApiClientConfig, ITokenProvider } from '../interfaces';
import { SimpleTokenProvider } from '../authenticatedFactory';

// Interceptor interfaces for type safety
interface IInterceptors {
    request?: {
        use: (onFulfilled: (config: unknown) => unknown, onRejected: (error: unknown) => unknown) => void;
    };
    response?: {
        use: (onFulfilled: (response: unknown) => unknown, onRejected: (error: unknown) => unknown) => void;
    };
}

interface IApiClientWithInterceptors {
    interceptors?: IInterceptors;
    setAuth?: (token: string) => void;
}

interface IErrorWithConfig {
    response?: { status: number };
    config: { _retry?: boolean; headers?: Record<string, string> } & (() => unknown);
}

/**
 * Creates an API client with DI-based authentication
 *
 * @param container - DI container instance
 * @param config - Optional API client configuration
 * @returns API client with DI-based authentication
 */
export function createDIAuthenticatedApiClient(
    config?: Partial<IApiClientConfig>
): IApiClient {
    // Create token provider from DI container
    const tokenProvider = new SimpleTokenProvider();

    // Create API client
    const client = createApiClient(config);

    // Set up authentication using token provider
    const token = tokenProvider.getToken();
    if (token) {
        client.setAuth(token);
    }

    // Set up token refresh interceptor
    const originalRequest = client as IApiClientWithInterceptors;
    if (originalRequest.interceptors) {
        originalRequest.interceptors.response?.use(
            (response: unknown) => response,
            async (error: unknown) => {
                const originalRequest = (error as IErrorWithConfig).config;

                // Handle 401 Unauthorized - Token expired
                if ((error as IErrorWithConfig).response?.status === 401 && !originalRequest._retry) {
                    originalRequest._retry = true;

                    try {
                        // SimpleTokenProvider doesn't support refresh, so we just clear the token
                        // In a real implementation, you would call tokenProvider.refreshToken() here
                        console.warn('Token expired but refresh not supported by SimpleTokenProvider');
                        tokenProvider.clearToken();
                    } catch (refreshError) {
                        console.error('Token refresh failed:', refreshError);
                        tokenProvider.clearToken();
                    }
                }

                return Promise.reject(error);
            }
        );
    }

    return client;
}

/**
 * Creates an API client with automatic DI-based token injection
 *
 * @param container - DI container instance
 * @param config - Optional API client configuration
 * @returns API client with automatic token management
 */
export function createAutoAuthApiClient(
    config?: Partial<IApiClientConfig>
): IApiClient {
    // Create token provider from DI container
    const tokenProvider = new SimpleTokenProvider();

    // Create API client
    const client = createApiClient(config);

    // Set up request interceptor for automatic token injection
    const originalRequest = client as IApiClientWithInterceptors;
    if (originalRequest.interceptors) {
        originalRequest.interceptors.request?.use(
            (requestConfig: unknown) => {
                const config = requestConfig as { headers: Record<string, string> };
                const token = tokenProvider.getToken();
                if (token && config.headers) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return requestConfig;
            },
            (error: unknown) => Promise.reject(error)
        );
    }

    return client;
}

/**
 * Creates a token provider from DI container
 *
 * @param container - DI container instance
 * @returns Token provider instance
 */
export function createTokenProvider(): ITokenProvider {
    return new SimpleTokenProvider();
}

/**
 * Creates an API client factory function that uses DI
 *
 * @param container - DI container instance
 * @returns Factory function for creating authenticated API clients
 */
export function createApiClientFactory() {
    return {
        createAuthenticated: (config?: Partial<IApiClientConfig>) =>
            createDIAuthenticatedApiClient(config),
        createAutoAuth: (config?: Partial<IApiClientConfig>) =>
            createAutoAuthApiClient(config),
        createTokenProvider: () => createTokenProvider()
    };
}

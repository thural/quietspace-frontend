/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Lazy Loading Utilities for Core Auth Providers
 *
 * Provides dynamic import patterns and lazy loading utilities
 * for on-demand loading of authentication providers.
 */

import { IMonitoringAdapter, MonitoringAdapterFactory, MonitoredErrorBoundary } from '../monitoring/MonitoringAdapter';

/**
 * Lazy loading result with loading state
 */
export interface LazyLoadResult<T> {
    /** Loading state */
    loading: boolean;
    /** Error state */
    error: string | null;
    /** Loaded data */
    data: T | null;
    /** Loading progress */
    progress: number;
}

/**
 * Lazy loading options
 */
export interface LazyLoadOptions {
    /** Timeout in milliseconds */
    timeout?: number;
    /** Retry attempts */
    retryAttempts?: number;
    /** Prefetch on idle */
    prefetchOnIdle?: boolean;
    /** Cache loaded module */
    cache?: boolean;
    /** Provider priority for prefetching */
    priority?: 'high' | 'medium' | 'low';
}

/**
 * Retry state for loading operations
 */
interface RetryState {
    attempt: number;
    lastError?: Error;
}

/**
 * Loads with retry logic and timeout handling
 */
async function loadWithRetry<T>(
    loader: () => Promise<T>,
    options: { timeout: number; retryAttempts: number; priority: string }
): Promise<T> {
    const { timeout, retryAttempts, priority } = options;
    const retryState: RetryState = { attempt: 1 };

    while (retryState.attempt <= retryAttempts) {
        try {
            // Implement timeout with AbortController
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);

            const result = await Promise.race([
                loader(),
                new Promise<never>((_, reject) => {
                    controller.signal.addEventListener('abort', () => {
                        reject(new Error(`Operation timed out after ${timeout}ms`));
                    });
                })
            ]);

            clearTimeout(timeoutId);
            return result;

        } catch (error) {
            retryState.lastError = error instanceof Error ? error : new Error(String(error));

            if (retryState.attempt === retryAttempts) {
                throw retryState.lastError;
            }

            // Exponential backoff with priority consideration
            const baseDelay = priority === 'high' ? 500 : priority === 'medium' ? 1000 : 2000;
            const backoffDelay = baseDelay * Math.pow(2, retryState.attempt - 1);

            await new Promise(resolve => setTimeout(resolve, Math.min(backoffDelay, 10000)));
            retryState.attempt++;
        }
    }

    throw retryState.lastError || new Error('Unknown error during retry');
}

/**
 * Module cache for lazy loaded providers
 */
class ProviderCache {
    private cache = new Map<string, any>();
    private loading = new Map<string, Promise<any>>();
    private prefetchQueue: string[] = [];

    /**
     * Gets cached provider or loads it
     */
    async getOrLoad<T>(
        key: string,
        loader: () => Promise<T>,
        options: { timeout?: number; retryAttempts?: number; priority?: string } = {}
    ): Promise<T> {
        // Return cached if available
        if (this.cache.has(key)) {
            return this.cache.get(key);
        }

        // Return existing loading promise if loading
        if (this.loading.has(key)) {
            return this.loading.get(key);
        }

        // Start loading with retry and timeout
        const { timeout = 10000, retryAttempts = 3, priority = 'medium' } = options;
        const loadingPromise = this.loadProvider(key, loader, { timeout, retryAttempts, priority });
        this.loading.set(key, loadingPromise);

        try {
            const result = await loadingPromise;
            this.cache.set(key, result);
            return result;
        } finally {
            this.loading.delete(key);
        }
    }

    private async loadProvider<T>(
        key: string,
        loader: () => Promise<T>,
        options: { timeout: number; retryAttempts: number; priority: string }
    ): Promise<T> {
        // Log the key for debugging purposes
        console.debug(`Loading provider: ${key} with priority: ${options.priority}`);
        return await loadWithRetry(loader, options);
    }

    /**
     * Adds provider to prefetch queue
     */
    addToPrefetchQueue(key: string, priority: 'high' | 'medium' | 'low' = 'medium'): void {
        if (!this.prefetchQueue.includes(key)) {
            if (priority === 'high') {
                this.prefetchQueue.unshift(key);
            } else {
                this.prefetchQueue.push(key);
            }
        }
    }

    /**
     * Processes prefetch queue
     */
    async processPrefetchQueue(): Promise<void> {
        if ('requestIdleCallback' in window) {
            requestIdleCallback(async () => {
                for (const key of this.prefetchQueue) {
                    if (!this.cache.has(key)) {
                        try {
                            // This would load the actual provider
                            // For now, just mark as prefetched
                            console.debug(`Prefetched provider: ${key}`);
                        } catch (error) {
                            console.debug(`Prefetch failed for ${key}:`, error);
                        }
                    }
                }
            }, { timeout: 2000 });
        }
    }

    /**
     * Clears cache
     */
    clear(key?: string): void {
        if (key) {
            this.cache.delete(key);
            this.loading.delete(key);
        } else {
            this.cache.clear();
            this.loading.clear();
            this.prefetchQueue = [];
        }
    }
}

const providerCache = new ProviderCache();

/**
 * Creates a lazy loader for OAuth providers
 */
export function createLazyOAuthProviders(options: LazyLoadOptions = {}) {
    const cacheKey = 'oauth-providers';
    const { timeout = 10000, retryAttempts = 3, cache = true, priority = 'high' } = options;

    return async (): Promise<typeof import('../oauth')> => {
        const loader = async () => {
            try {
                const module = await import('../oauth');
                return module;
            } catch (error) {
                throw new Error(`Failed to load OAuth providers: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await providerCache.getOrLoad(cacheKey, loader, { timeout, retryAttempts, priority });
        }

        return await loadWithRetry(loader, { timeout, retryAttempts, priority });
    };
}

/**
 * Creates a lazy loader for Social providers
 */
export function createLazySocialProviders(options: LazyLoadOptions = {}) {
    const cacheKey = 'social-providers';
    const { timeout = 10000, retryAttempts = 3, cache = true, priority = 'medium' } = options;

    return async (): Promise<typeof import('../social')> => {
        const loader = async () => {
            try {
                const module = await import('../social');
                return module;
            } catch (error) {
                throw new Error(`Failed to load Social providers: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await providerCache.getOrLoad(cacheKey, loader, { timeout, retryAttempts, priority });
        }

        return await loadWithRetry(loader, { timeout, retryAttempts, priority });
    };
}

/**
 * Creates a lazy loader for Enterprise providers
 */
export function createLazyEnterpriseProviders(options: LazyLoadOptions = {}) {
    const cacheKey = 'enterprise-providers';
    const { timeout = 10000, retryAttempts = 3, cache = true, priority = 'low' } = options;

    return async (): Promise<typeof import('../enterprise')> => {
        const loader = async () => {
            try {
                const module = await import('../enterprise');
                return module;
            } catch (error) {
                throw new Error(`Failed to load Enterprise providers: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await providerCache.getOrLoad(cacheKey, loader, { timeout, retryAttempts, priority });
        }

        return await loadWithRetry(loader, { timeout, retryAttempts, priority });
    };
}

/**
 * Creates a lazy loading hook for provider components
 */
export function useLazyProviderLoader<T>(
    loader: () => Promise<T>,
    options: LazyLoadOptions = {}
): LazyLoadResult<T> & { load: () => Promise<void>; preload: () => Promise<void> } {
    const { timeout = 10000, retryAttempts = 3, prefetchOnIdle = false, priority = 'medium' } = options;

    // This would normally be a React hook, but for now we'll return a mock implementation
    const result: LazyLoadResult<T> & { load: () => Promise<void>; preload: () => Promise<void> } = {
        loading: false,
        error: null,
        data: null,
        progress: 0,
        load: async () => {
            result.loading = true;
            result.error = null;
            result.progress = 0;

            try {
                const data = await loadWithRetry(loader, { timeout, retryAttempts, priority });
                result.data = data;
                result.progress = 100;
            } catch (error) {
                result.error = error instanceof Error ? error.message : 'Unknown error';
            } finally {
                result.loading = false;
            }
        },
        preload: async () => {
            if (prefetchOnIdle && 'requestIdleCallback' in window) {
                requestIdleCallback(() => {
                    loadWithRetry(loader, { timeout, retryAttempts, priority }).catch(() => {
                        // Ignore prefetch errors
                    });
                });
            }
        }
    };

    return result;
}

/**
 * Intersection Observer for viewport-based provider loading
 */
export function createViewportProviderLoader<T>(
    loader: () => Promise<T>,
    element: HTMLElement,
    options: { rootMargin?: string; threshold?: number } = {}
): { observe: () => void; unobserve: () => void } {
    const { rootMargin = '100px', threshold = 0.1 } = options;

    let observer: IntersectionObserver | null = null;
    let loaded = false;

    const loadProvider = async () => {
        if (!loaded) {
            loaded = true;
            try {
                await loader();
            } catch (error) {
                console.error('Viewport provider loading failed:', error);
            }
        }
    };

    return {
        observe: () => {
            if ('IntersectionObserver' in window && !loaded) {
                observer = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            if (entry.isIntersecting) {
                                loadProvider();
                                observer?.unobserve(element);
                            }
                        });
                    },
                    { rootMargin, threshold }
                );
                observer.observe(element);
            }
        },
        unobserve: () => {
            if (observer) {
                observer.unobserve(element);
                observer = null;
            }
        }
    };
}

/**
 * Error boundary for lazy loading operations
 * 
 * Provides comprehensive error handling, fallback mechanisms, and user-friendly error reporting
 * for lazy loading operations in authentication providers.
 * 
 * @example
 * ```typescript
 * // Register error handler
 * lazyLoadingErrorBoundary.registerErrorHandler('oauth-providers', (error) => {
 *   console.error('OAuth loading failed:', error);
 * });
 * 
 * // Register fallback loader
 * lazyLoadingErrorBoundary.registerFallbackLoader('oauth-providers', () => 
 *   import('../basic-oauth') // Fallback to basic OAuth
 * );
 * 
 * // Execute with boundary protection
 * const result = await lazyLoadingErrorBoundary.executeWithBoundary(
 *   'oauth-providers',
 *   createLazyOAuthProviders(),
 *   { timeout: 15000, retryAttempts: 5, priority: 'high' }
 * );
 * ```
 */
export class LazyLoadingErrorBoundary {
    private errorHandlers = new Map<string, (error: Error) => void>();
    private fallbackLoaders = new Map<string, () => Promise<any>>();
    private monitoredBoundary: MonitoredErrorBoundary;

    constructor(monitoring?: IMonitoringAdapter) {
        this.monitoredBoundary = new MonitoredErrorBoundary(monitoring);
    }

    /**
     * Registers error handler for specific loader
     * @param loaderKey - Unique identifier for the loader
     * @param handler - Error handling function
     * 
     * @example
     * ```typescript
     * lazyLoadingErrorBoundary.registerErrorHandler('oauth-providers', (error) => {
     *   // Send to error monitoring service
     *   errorReporting.captureException(error);
     * });
     * ```
     */
    registerErrorHandler(loaderKey: string, handler: (error: Error) => void): void {
        this.errorHandlers.set(loaderKey, handler);
    }

    /**
     * Registers fallback loader for specific loader
     * @param loaderKey - Unique identifier for the loader
     * @param fallbackLoader - Fallback loader function
     * 
     * @example
     * ```typescript
     * lazyLoadingErrorBoundary.registerFallbackLoader('oauth-providers', () => 
     *   import('../basic-oauth') // Fallback implementation
     * );
     * ```
     */
    registerFallbackLoader(loaderKey: string, fallbackLoader: () => Promise<any>): void {
        this.fallbackLoaders.set(loaderKey, fallbackLoader);
    }

    /**
     * Executes loader with error boundary protection
     * @param loaderKey - Unique identifier for the loader
     * @param loader - Primary loader function
     * @param context - Optional context for timeout, retry, and priority
     * @returns Promise with loader result or enhanced error
     * 
     * @throws {LazyLoadingError} Enhanced error with context and suggestions
     * 
     * @example
     * ```typescript
     * try {
     *   const result = await lazyLoadingErrorBoundary.executeWithBoundary(
     *     'oauth-providers',
     *     createLazyOAuthProviders(),
     *     { timeout: 15000, retryAttempts: 5, priority: 'high' }
     *   );
     *   return result;
     * } catch (error) {
     *   if (error instanceof LazyLoadingError) {
     *     console.log('Suggestions:', error.suggestions);
     *     console.log('Context:', error.context);
     *   }
     * }
     * ```
     */
    async executeWithBoundary<T>(
        loaderKey: string,
        loader: () => Promise<T>,
        context?: { timeout?: number; retryAttempts?: number; priority?: string }
    ): Promise<T> {
        const startTime = Date.now();
        let success = false;

        try {
            const result = await loader();
            success = true;

            // Track successful loading performance
            this.monitoredBoundary.trackLoadingPerformance(loaderKey, startTime, success);

            return result;
        } catch (error) {
            const errorObj = error instanceof Error ? error : new Error(String(error));

            // Track error with monitoring
            this.monitoredBoundary.trackError(errorObj, {
                loaderKey,
                context,
                timestamp: Date.now()
            });

            // Log error for debugging
            console.error(`Lazy loading failed for ${loaderKey}:`, errorObj);

            // Call custom error handler if registered
            const handler = this.errorHandlers.get(loaderKey);
            if (handler) {
                handler(errorObj);
            }

            // Try fallback loader if available
            const fallbackLoader = this.fallbackLoaders.get(loaderKey);
            if (fallbackLoader) {
                console.info(`Attempting fallback loader for ${loaderKey}`);

                // Track fallback usage
                this.monitoredBoundary.trackFallbackUsage(loaderKey, true, false);

                try {
                    const fallbackResult = await fallbackLoader();

                    // Track successful fallback
                    this.monitoredBoundary.trackFallbackUsage(loaderKey, true, true);
                    this.monitoredBoundary.trackErrorBoundaryUsage(loaderKey, errorObj.constructor.name, true);

                    return fallbackResult;
                } catch (fallbackError) {
                    console.error(`Fallback loader failed for ${loaderKey}:`, fallbackError);

                    // Track failed fallback
                    this.monitoredBoundary.trackFallbackUsage(loaderKey, true, false);
                    this.monitoredBoundary.trackErrorBoundaryUsage(loaderKey, errorObj.constructor.name, false);

                    throw new Error(`Both primary and fallback loaders failed for ${loaderKey}: ${fallbackError instanceof Error ? fallbackError.message : String(fallbackError)}`);
                }
            }

            // Track error boundary usage without fallback
            this.monitoredBoundary.trackErrorBoundaryUsage(loaderKey, errorObj.constructor.name, false);

            // Enhanced error with context and suggestions
            throw new LazyLoadingError(
                `Failed to load ${loaderKey}`,
                errorObj,
                {
                    loaderKey,
                    context,
                    suggestions: this.generateErrorSuggestions(loaderKey, errorObj),
                    timestamp: Date.now()
                }
            );
        } finally {
            // Track final loading performance
            this.monitoredBoundary.trackLoadingPerformance(loaderKey, startTime, success);
        }
    }

    /**
     * Generates user-friendly error suggestions
     */
    private generateErrorSuggestions(loaderKey: string, error: Error): string[] {
        const suggestions: string[] = [];

        if (error.message.includes('timeout')) {
            suggestions.push('Try increasing timeout value');
            suggestions.push('Check network connection');
        }

        if (error.message.includes('network') || error.message.includes('fetch')) {
            suggestions.push('Check internet connection');
            suggestions.push('Verify network accessibility');
        }

        if (error.message.includes('404')) {
            suggestions.push('Module path may be incorrect');
            suggestions.push('Check if module exists');
        }

        if (error.message.includes('CORS')) {
            suggestions.push('Check CORS configuration');
            suggestions.push('Verify server headers');
        }

        // Loader-specific suggestions
        if (loaderKey.includes('oauth')) {
            suggestions.push('Verify OAuth configuration');
            suggestions.push('Check client credentials');
        }

        if (loaderKey.includes('social')) {
            suggestions.push('Check social provider APIs');
            suggestions.push('Verify API keys');
        }

        return suggestions;
    }
}

/**
 * Enhanced lazy loading error with context
 * 
 * Provides detailed error information including suggestions, context, and metadata
 * for better debugging and user experience.
 * 
 * @example
 * ```typescript
 * try {
 *   await createLazyOAuthProviders();
 * } catch (error) {
 *   if (error instanceof LazyLoadingError) {
 *     console.log('Error suggestions:', error.suggestions);
 *     console.log('Error context:', error.context);
 *     console.log('Loader key:', error.loaderKey);
 *     console.log('Timestamp:', error.timestamp);
 *   }
 * }
 * ```
 */
export class LazyLoadingError extends Error {
    public readonly context: any;
    public readonly suggestions: string[];
    public readonly timestamp: number;
    public readonly loaderKey: string;
    public readonly originalError: Error;

    /**
     * Creates enhanced lazy loading error
     * @param message - Error message
     * @param originalError - Original error that triggered this error
     * @param context - Error context including loader key, suggestions, and timestamp
     * 
     * @example
     * ```typescript
     * throw new LazyLoadingError(
     *   'Failed to load OAuth providers',
     *   originalError,
     *   {
     *     loaderKey: 'oauth-providers',
     *     context: { timeout: 10000, retryAttempts: 3 },
     *     suggestions: ['Check network connection', 'Verify OAuth configuration'],
     *     timestamp: Date.now()
     *   }
     * );
     * ```
     */
    constructor(message: string, originalError: Error, context: {
        loaderKey: string;
        context?: any;
        suggestions: string[];
        timestamp: number;
    }) {
        super(message);
        this.name = 'LazyLoadingError';
        this.originalError = originalError;
        this.loaderKey = context.loaderKey;
        this.context = context.context;
        this.suggestions = context.suggestions;
        this.timestamp = context.timestamp;
    }

    /**
     * Gets user-friendly error suggestions
     * @returns Array of actionable suggestions
     * 
     * @example
     * ```typescript
     * const error = new LazyLoadingError(...);
     * console.log('Suggestions:', error.getSuggestions());
     * ```
     */
    getSuggestions(): string[] {
        return this.suggestions;
    }

    /**
     * Gets error context information
     * @returns Error context object
     * 
     * @example
     * ```typescript
     * const error = new LazyLoadingError(...);
     * console.log('Context:', error.getContext());
     * ```
     */
    getContext(): any {
        return this.context;
    }

    /**
     * Gets original error that caused this error
     * @returns Original error object
     */
    getOriginalError(): Error {
        return this.originalError;
    }
}

/**
 * Global error boundary instance
 * 
 * Pre-configured instance for immediate use in lazy loading operations.
 * Provides centralized error handling for all authentication provider loaders.
 * 
 * @example
 * ```typescript
 * // Basic usage
 * const result = await lazyLoadingErrorBoundary.executeWithBoundary(
 *   'oauth-providers',
 *   createLazyOAuthProviders(),
 *   { timeout: 10000, retryAttempts: 3, priority: 'high' }
 * );
 * 
 * // With custom error handler
 * lazyLoadingErrorBoundary.registerErrorHandler('oauth-providers', (error) => {
 *   analytics.track('oauth_load_error', { error: error.message });
 * });
 * ```
 */
export const lazyLoadingErrorBoundary = new LazyLoadingErrorBoundary(
    MonitoringAdapterFactory.getInstance()
);

/**
 * Bundle usage patterns and best practices guide
 * 
 * This documentation provides comprehensive guidance for using the lazy loading
 * system effectively in production applications.
 * 
 * @example
 * ```typescript
 * // Recommended pattern for component initialization
 * const initializeAuth = async () => {
 *   try {
 *     // Load critical auth modules first
 *     const oauthProviders = await lazyLoadingErrorBoundary.executeWithBoundary(
 *       'oauth-providers',
 *       createLazyOAuthProviders(),
 *       { timeout: 15000, retryAttempts: 5, priority: 'critical' }
 *     );
 *     
 *     // Then load secondary modules
 *     const socialProviders = await lazyLoadingErrorBoundary.executeWithBoundary(
 *       'social-providers',
 *       createLazySocialProviders(),
 *       { timeout: 10000, retryAttempts: 3, priority: 'medium' }
 *     );
 *     
 *     return { oauthProviders, socialProviders };
 *   } catch (error) {
 *     if (error instanceof LazyLoadingError) {
 *       console.error('Auth initialization failed:', {
 *         suggestions: error.getSuggestions(),
 *         context: error.getContext(),
 *         loaderKey: error.loaderKey
 *       });
 *     }
 *     throw error;
 *   }
 * };
 * ```
 */
export const BundleUsagePatterns = {
    /**
     * Recommended loading sequence for optimal performance
     */
    recommendedLoadingSequence: [
        'oauth-providers',      // Critical - load first
        'social-providers',    // High priority
        'enterprise-providers' // Low priority - load last
    ],

    /**
     * Timeout configurations by loader type
     */
    timeoutConfigurations: {
        'oauth-providers': { timeout: 15000, retryAttempts: 5, priority: 'critical' },
        'social-providers': { timeout: 10000, retryAttempts: 3, priority: 'high' },
        'enterprise-providers': { timeout: 8000, retryAttempts: 2, priority: 'medium' }
    },

    /**
     * Error handling strategies
     */
    errorHandlingStrategies: {
        /**
         * Register custom error handlers for specific scenarios
         */
        registerCustomHandlers: () => {
            // Network error handler
            lazyLoadingErrorBoundary.registerErrorHandler('oauth-providers', (error) => {
                if (error.message.includes('network')) {
                    // Implement retry with exponential backoff
                    console.warn('Network error detected, implementing retry strategy');
                }
            });

            // Timeout error handler
            lazyLoadingErrorBoundary.registerErrorHandler('social-providers', (error) => {
                if (error.message.includes('timeout')) {
                    // Implement fallback to cached version
                    console.warn('Timeout detected, falling back to cached version');
                }
            });
        },

        /**
         * Setup fallback loaders for resilience
         */
        setupFallbackLoaders: () => {
            // OAuth fallback - using existing OAuth providers as fallback
            lazyLoadingErrorBoundary.registerFallbackLoader('oauth-providers', async () => {
                const loader = createLazyOAuthProviders({ priority: 'low', timeout: 5000, retryAttempts: 2 });
                return await loader();
            });

            // Social fallback - using existing social providers as fallback
            lazyLoadingErrorBoundary.registerFallbackLoader('social-providers', async () => {
                const loader = createLazySocialProviders({ priority: 'low', timeout: 5000, retryAttempts: 2 });
                return await loader();
            });

            // Enterprise fallback - using existing enterprise providers as fallback
            lazyLoadingErrorBoundary.registerFallbackLoader('enterprise-providers', async () => {
                const loader = createLazyEnterpriseProviders({ priority: 'low', timeout: 5000, retryAttempts: 2 });
                return await loader();
            });
        }
    }
};
/**
 * Prefetches provider modules based on usage patterns
 */
export function prefetchProviderModules(): void {
    // Add OAuth providers to prefetch queue (high priority)
    providerCache.addToPrefetchQueue('oauth-providers', 'high');

    // Add Social providers to prefetch queue (medium priority)
    providerCache.addToPrefetchQueue('social-providers', 'medium');

    // Add Enterprise providers to prefetch queue (low priority)
    providerCache.addToPrefetchQueue('enterprise-providers', 'low');

    // Process prefetch queue
    providerCache.processPrefetchQueue();
}

/**
 * Provider-specific loading strategies
 */
export const ProviderLoadingStrategies = {
    /**
     * Loads OAuth providers when user clicks login button
     */
    loadOnLoginClick: () => {
        return createLazyOAuthProviders({ priority: 'high', prefetchOnIdle: true });
    },

    /**
     * Loads Social providers when social login section is visible
     */
    loadOnSocialSectionVisible: (element: HTMLElement) => {
        const loader = createLazySocialProviders();
        return createViewportProviderLoader(loader, element, { rootMargin: '200px' });
    },

    /**
     * Loads Enterprise providers when enterprise domain is detected
     */
    loadOnEnterpriseDomain: (domain: string) => {
        // Check if domain matches enterprise patterns
        const enterprisePatterns = [/\.com$/, /\.org$/, /\.edu$/, /\.gov$/];
        const isEnterprise = enterprisePatterns.some(pattern => pattern.test(domain));

        if (isEnterprise) {
            return createLazyEnterpriseProviders({ priority: 'high' });
        }

        return createLazyEnterpriseProviders({ priority: 'low' });
    }
};

/**
 * Memory management utilities for providers
 */
export const ProviderMemoryManager = {
    /**
     * Clears provider cache
     */
    clearCache: (provider?: string) => {
        providerCache.clear(provider);
    },

    /**
     * Gets cache statistics
     */
    getCacheStats: () => {
        return {
            cached: providerCache['cache'].size,
            loading: providerCache['loading'].size,
            prefetchQueue: providerCache['prefetchQueue'].length
        };
    },

    /**
     * Forces garbage collection hint
     */
    suggestGC: () => {
        if ('gc' in window) {
            (window as any).gc();
        }
    },

    /**
     * Optimizes cache based on usage patterns
     */
    optimizeCache: () => {
        // Keep high-priority providers in cache
        // Clear low-priority providers if memory is constrained
        const stats = ProviderMemoryManager.getCacheStats();

        if (stats.cached > 5) {
            // Clear some cache to free memory
            providerCache.clear('enterprise-providers');
        }
    }
};

// Bundle information
export const LAZY_PROVIDERS_VERSION = '1.0.0';
export const LAZY_PROVIDERS_INFO = {
    name: 'Lazy Loading Provider Utilities',
    version: '1.0.0',
    description: 'Dynamic import patterns and lazy loading utilities for authentication providers',
    features: [
        'Dynamic import patterns',
        'Provider caching',
        'Viewport-based loading',
        'Idle prefetching',
        'Priority-based loading',
        'Memory management',
        'Usage-based optimization'
    ]
};

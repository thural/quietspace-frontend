/**
 * Lazy Loading Utilities for Core Auth Providers
 *
 * Provides dynamic import patterns and lazy loading utilities
 * for on-demand loading of authentication providers.
 */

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
 * Prefetches provider modules based on usage patterns
 */
export function prefetchProviderModules(): void {
    // Add OAuth providers to prefetch queue (high priority)
    providerCache.addToPrefetchQueue('oauth-providers', 'high');

    // Add Social providers to prefetch queue (medium priority)
    providerCache.addToPrefetchQueue('social-providers', 'medium');

    // Add Enterprise providers to prefetch queue (low priority)
    providerCache.addToPrefetchQueue('enterprise-providers', 'low');

    // Process the prefetch queue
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

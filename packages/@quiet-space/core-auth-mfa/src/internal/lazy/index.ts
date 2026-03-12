/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Lazy Loading Utilities for Core Auth MFA
 *
 * Provides dynamic import patterns and lazy loading utilities
 * for on-demand loading of MFA functionality.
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
}

/**
 * Module cache for lazy loaded modules
 */
class ModuleCache {
    private cache = new Map<string, any>();
    private loading = new Map<string, Promise<any>>();

    /**
     * Gets cached module or loads it
     */
    async getOrLoad<T>(key: string, loader: () => Promise<T>): Promise<T> {
        // Return cached if available
        if (this.cache.has(key)) {
            return this.cache.get(key);
        }

        // Return existing loading promise if loading
        if (this.loading.has(key)) {
            return this.loading.get(key);
        }

        // Start loading
        const loadingPromise = this.loadModule(key, loader);
        this.loading.set(key, loadingPromise);

        try {
            const result = await loadingPromise;
            this.cache.set(key, result);
            return result;
        } finally {
            this.loading.delete(key);
        }
    }

    private async loadModule<T>(_key: string, loader: () => Promise<T>): Promise<T> {
        return await loader();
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
        }
    }
}

const moduleCache = new ModuleCache();

/**
 * Creates a lazy loader for MFA orchestrator
 */
export function createLazyMFAOrchestrator(options: LazyLoadOptions = {}) {
    const cacheKey = 'mfa-orchestrator';
    const { timeout: _timeout = 10000, retryAttempts: _retryAttempts = 3, cache = true } = options;

    return async (): Promise<typeof import('../orchestrator')> => {
        const startTime = Date.now();
        const loader = async () => {
            try {
                const module = await import('../orchestrator');
                const loadTime = Date.now() - startTime;
                console.log(`MFA orchestrator loaded in ${loadTime}ms`);
                return module;
            } catch (error) {
                throw new Error(`Failed to load MFA orchestrator: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await moduleCache.getOrLoad(cacheKey, loader);
        }

        return await loader();
    };
}

/**
 * Creates a lazy loader for TOTP service
 */
export function createLazyTOTPService(options: LazyLoadOptions = {}) {
    const cacheKey = 'totp-service';
    const { timeout: _timeout = 10000, retryAttempts: _retryAttempts = 3, cache = true } = options;

    return async (): Promise<typeof import('../totp')> => {
        const loader = async () => {
            try {
                const module = await import('../totp');
                return module;
            } catch (error) {
                throw new Error(`Failed to load TOTP service: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await moduleCache.getOrLoad(cacheKey, loader);
        }

        return await loader();
    };
}

/**
 * Creates a lazy loader for SMS service
 */
export function createLazySMSService(options: LazyLoadOptions = {}) {
    const cacheKey = 'sms-service';
    const { timeout: _timeout = 10000, retryAttempts: _retryAttempts = 3, cache = true } = options;

    return async (): Promise<typeof import('../sms')> => {
        const loader = async () => {
            try {
                const module = await import('../sms');
                return module;
            } catch (error) {
                throw new Error(`Failed to load SMS service: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await moduleCache.getOrLoad(cacheKey, loader);
        }

        return await loader();
    };
}

/**
 * Creates a lazy loading hook for React components
 */
export function useLazyLoader<T>(
    loader: () => Promise<T>,
    options: LazyLoadOptions = {}
): LazyLoadResult<T> & { load: () => Promise<void>; preload: () => Promise<void> } {
    const { timeout: _timeout = 10000, prefetchOnIdle = false } = options;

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
                const data = await loader();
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
                    loader().catch(() => {
                        // Ignore prefetch errors
                    });
                });
            }
        }
    };

    return result;
}

/**
 * Intersection Observer for viewport-based lazy loading
 */
export function createViewportLoader<T>(
    loader: () => Promise<T>,
    element: HTMLElement,
    options: { rootMargin?: string; threshold?: number } = {}
): { observe: () => void; unobserve: () => void } {
    const { rootMargin = '50px', threshold = 0.1 } = options;

    let observer: IntersectionObserver | null = null;
    let loaded = false;

    const loadModule = async () => {
        if (!loaded) {
            loaded = true;
            try {
                await loader();
            } catch (error) {
                console.error('Viewport loading failed:', error);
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
                                loadModule();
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
 * Prefetches MFA modules during idle time
 */
export function prefetchMFAModules(): void {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(async () => {
            try {
                // Prefetch orchestrator
                await import('../orchestrator');
                // Prefetch TOTP
                await import('../totp');
                // Prefetch SMS
                await import('../sms');
            } catch (error) {
                // Ignore prefetch errors
                console.debug('Prefetch failed:', error);
            }
        }, { timeout: 2000 });
    }
}

/**
 * Memory management utilities
 */
export const MemoryManager = {
    /**
     * Clears module cache
     */
    clearCache: (module?: string) => {
        moduleCache.clear(module);
    },

    /**
     * Gets cache statistics
     */
    getCacheStats: () => {
        return {
            cached: moduleCache['cache'].size,
            loading: moduleCache['loading'].size
        };
    },

    /**
     * Forces garbage collection hint
     */
    suggestGC: () => {
        if ('gc' in window) {
            (window as any).gc();
        }
    }
};

// Bundle information
export const LAZY_MFA_VERSION = '1.0.0';
export const LAZY_MFA_INFO = {
    name: 'Lazy Loading MFA Utilities',
    version: '1.0.0',
    description: 'Dynamic import patterns and lazy loading utilities for MFA modules',
    features: [
        'Dynamic import patterns',
        'Module caching',
        'Viewport-based loading',
        'Idle prefetching',
        'Memory management',
        'Loading states'
    ]
};

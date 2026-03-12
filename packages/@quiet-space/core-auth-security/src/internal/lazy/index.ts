/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Lazy Loading Utilities for Core Auth Security
 *
 * Provides dynamic import patterns and lazy loading utilities
 * for on-demand loading of security modules.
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
    /** Security priority for loading */
    securityPriority?: 'critical' | 'high' | 'medium' | 'low';
}

/**
 * Retry state for security loading operations
 */
interface RetryState {
    attempt: number;
    lastError?: Error;
}

/**
 * Loads with retry logic and timeout handling for security modules
 */
async function loadWithRetry<T>(
    loader: () => Promise<T>,
    options: { timeout: number; retryAttempts: number; securityPriority: string }
): Promise<T> {
    const { timeout, retryAttempts, securityPriority } = options;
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
                        reject(new Error(`Security module loading timed out after ${timeout}ms`));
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

            // Exponential backoff with security priority consideration
            const baseDelay = securityPriority === 'critical' ? 200 :
                securityPriority === 'high' ? 500 :
                    securityPriority === 'medium' ? 1000 : 2000;
            const backoffDelay = baseDelay * Math.pow(2, retryState.attempt - 1);

            await new Promise(resolve => setTimeout(resolve, Math.min(backoffDelay, 10000)));
            retryState.attempt++;
        }
    }

    throw retryState.lastError || new Error('Unknown error during security module retry');
}

/**
 * Module cache for lazy loaded security modules
 */
class SecurityCache {
    private cache = new Map<string, any>();
    private loading = new Map<string, Promise<any>>();
    private criticalModules = new Set<string>(['rate-limiter']);

    /**
     * Gets cached security module or loads it
     */
    async getOrLoad<T>(
        key: string,
        loader: () => Promise<T>,
        options: { timeout?: number; retryAttempts?: number; securityPriority?: string } = {}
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
        const { timeout = 10000, retryAttempts = 3, securityPriority = 'medium' } = options;
        const loadingPromise = this.loadSecurityModule(key, loader, { timeout, retryAttempts, securityPriority });
        this.loading.set(key, loadingPromise);

        try {
            const result = await loadingPromise;
            this.cache.set(key, result);
            return result;
        } finally {
            this.loading.delete(key);
        }
    }

    private async loadSecurityModule<T>(
        key: string,
        loader: () => Promise<T>,
        options: { timeout: number; retryAttempts: number; securityPriority: string }
    ): Promise<T> {
        // Log security module loading for debugging
        console.debug(`Loading security module: ${key} with priority: ${options.securityPriority}`);
        return await loadWithRetry(loader, options);
    }

    /**
     * Checks if module is critical for security
     */
    isCritical(key: string): boolean {
        return this.criticalModules.has(key);
    }

    /**
     * Clears cache (except critical modules)
     */
    clear(key?: string): void {
        if (key) {
            if (!this.isCritical(key)) {
                this.cache.delete(key);
                this.loading.delete(key);
            }
        } else {
            // Keep critical modules in cache
            const criticalEntries = Array.from(this.cache.entries()).filter(([k]) => this.isCritical(k));
            this.cache.clear();
            criticalEntries.forEach(([k, v]) => this.cache.set(k, v));
            this.loading.clear();
        }
    }
}

const securityCache = new SecurityCache();

/**
 * Creates a lazy loader for Rate Limiter
 */
export function createLazyRateLimiter(options: LazyLoadOptions = {}) {
    const cacheKey = 'rate-limiter';
    const { timeout = 5000, retryAttempts = 3, cache = true, securityPriority = 'critical' } = options;

    return async (): Promise<typeof import('../rate-limiter')> => {
        const loader = async () => {
            try {
                const module = await import('../rate-limiter');
                return module;
            } catch (error) {
                throw new Error(`Failed to load Rate Limiter: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await securityCache.getOrLoad(cacheKey, loader, { timeout, retryAttempts, securityPriority });
        }

        return await loadWithRetry(loader, { timeout, retryAttempts, securityPriority });
    };
}

/**
 * Creates a lazy loader for Encryption service
 */
export function createLazyEncryptionService(options: LazyLoadOptions = {}) {
    const cacheKey = 'encryption-service';
    const { timeout = 10000, retryAttempts = 3, cache = true, securityPriority = 'high' } = options;

    return async (): Promise<typeof import('../encryption')> => {
        const loader = async () => {
            try {
                const module = await import('../encryption');
                return module;
            } catch (error) {
                throw new Error(`Failed to load Encryption service: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await securityCache.getOrLoad(cacheKey, loader, { timeout, retryAttempts, securityPriority });
        }

        return await loadWithRetry(loader, { timeout, retryAttempts, securityPriority });
    };
}

/**
 * Creates a lazy loader for Audit service
 */
export function createLazyAuditService(options: LazyLoadOptions = {}) {
    const cacheKey = 'audit-service';
    const { timeout = 15000, retryAttempts = 3, cache = true, securityPriority = 'medium' } = options;

    return async (): Promise<typeof import('../audit')> => {
        const loader = async () => {
            try {
                const module = await import('../audit');
                return module;
            } catch (error) {
                throw new Error(`Failed to load Audit service: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        };

        if (cache) {
            return await securityCache.getOrLoad(cacheKey, loader, { timeout, retryAttempts, securityPriority });
        }

        return await loadWithRetry(loader, { timeout, retryAttempts, securityPriority });
    };
}

/**
 * Creates a lazy loading hook for security components
 */
export function useLazySecurityLoader<T>(
    loader: () => Promise<T>,
    options: LazyLoadOptions = {}
): LazyLoadResult<T> & { load: () => Promise<void>; preload: () => Promise<void> } {
    const { timeout = 10000, retryAttempts = 3, prefetchOnIdle = false, securityPriority = 'medium' } = options;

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
                const data = await loadWithRetry(loader, { timeout, retryAttempts, securityPriority });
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
                    loadWithRetry(loader, { timeout, retryAttempts, securityPriority }).catch(() => {
                        // Ignore prefetch errors
                    });
                });
            }
        }
    };

    return result;
}

/**
 * Intersection Observer for viewport-based security loading
 */
export function createViewportSecurityLoader<T>(
    loader: () => Promise<T>,
    element: HTMLElement,
    options: { rootMargin?: string; threshold?: number } = {}
): { observe: () => void; unobserve: () => void } {
    const { rootMargin = '150px', threshold = 0.1 } = options;

    let observer: IntersectionObserver | null = null;
    let loaded = false;

    const loadSecurityModule = async () => {
        if (!loaded) {
            loaded = true;
            try {
                await loader();
            } catch (error) {
                console.error('Viewport security loading failed:', error);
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
                                loadSecurityModule();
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
 * Prefetches security modules based on security priority
 */
export function prefetchSecurityModules(): void {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(async () => {
            try {
                // Prefetch rate limiter first (critical)
                await import('../rate-limiter');

                // Then prefetch encryption (high priority)
                await import('../encryption');

                // Finally prefetch audit (medium priority)
                await import('../audit');
            } catch (error) {
                // Ignore prefetch errors
                console.debug('Security prefetch failed:', error);
            }
        }, { timeout: 1000 }); // Shorter timeout for security modules
    }
}

/**
 * Security-specific loading strategies
 */
export const SecurityLoadingStrategies = {
    /**
     * Loads rate limiter immediately on app start (critical)
     */
    loadRateLimiterImmediately: () => {
        return createLazyRateLimiter({ securityPriority: 'critical', prefetchOnIdle: false });
    },

    /**
     * Loads encryption when sensitive operations are needed
     */
    loadEncryptionOnDemand: (trigger: 'login' | 'signup' | 'password-change') => {
        const priority = trigger === 'login' ? 'high' : 'medium';
        return createLazyEncryptionService({ securityPriority: priority });
    },

    /**
     * Loads audit service when admin features are accessed
     */
    loadAuditOnAdminAccess: (userRole: string) => {
        const isAdmin = ['admin', 'superadmin', 'security'].includes(userRole.toLowerCase());
        const priority = isAdmin ? 'high' : 'low';
        return createLazyAuditService({ securityPriority: priority });
    },

    /**
     * Loads all security modules when security events occur
     */
    loadOnSecurityEvent: (eventType: 'suspicious-login' | 'failed-attempt' | 'security-alert') => {
        const priority = eventType === 'suspicious-login' ? 'critical' : 'high';

        return {
            rateLimiter: createLazyRateLimiter({ securityPriority: priority }),
            encryption: createLazyEncryptionService({ securityPriority: priority }),
            audit: createLazyAuditService({ securityPriority: priority })
        };
    }
};

/**
 * Memory management utilities for security modules
 */
export const SecurityMemoryManager = {
    /**
     * Clears security cache (preserves critical modules)
     */
    clearCache: (module?: string) => {
        securityCache.clear(module);
    },

    /**
     * Gets cache statistics
     */
    getCacheStats: () => {
        return {
            cached: securityCache['cache'].size,
            loading: securityCache['loading'].size,
            criticalModules: Array.from(securityCache['criticalModules'])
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
     * Optimizes security cache based on security policies
     */
    optimizeCache: () => {
        const stats = SecurityMemoryManager.getCacheStats();

        // Always keep rate limiter in cache
        // Keep encryption if recently used
        // Clear audit if memory is constrained (non-critical)
        if (stats.cached > 3) {
            securityCache.clear('audit-service');
        }
    },

    /**
     * Validates security of cached modules
     */
    validateCacheSecurity: () => {
        const stats = SecurityMemoryManager.getCacheStats();
        const issues: string[] = [];

        // Check if critical modules are cached
        if (!stats.cached || !stats.criticalModules.includes('rate-limiter')) {
            issues.push('Rate limiter not cached - security risk');
        }

        return {
            secure: issues.length === 0,
            issues
        };
    }
};

/**
 * Error boundary for security lazy loading operations
 */
export class SecurityLoadingErrorBoundary {
    private errorHandlers = new Map<string, (error: Error) => void>();
    private fallbackLoaders = new Map<string, () => Promise<any>>();

    /**
     * Registers error handler for specific security loader
     */
    registerErrorHandler(loaderKey: string, handler: (error: Error) => void): void {
        this.errorHandlers.set(loaderKey, handler);
    }

    /**
     * Registers fallback loader for specific security loader
     */
    registerFallbackLoader(loaderKey: string, fallbackLoader: () => Promise<any>): void {
        this.fallbackLoaders.set(loaderKey, fallbackLoader);
    }

    /**
     * Executes security loader with error boundary protection
     */
    async executeWithBoundary<T>(
        loaderKey: string,
        loader: () => Promise<T>,
        context?: { timeout?: number; retryAttempts?: number; securityPriority?: string }
    ): Promise<T> {
        try {
            return await loader();
        } catch (error) {
            const errorObj = error instanceof Error ? error : new Error(String(error));

            // Log error for debugging
            console.error(`Security module loading failed for ${loaderKey}:`, errorObj);

            // Call custom error handler if registered
            const handler = this.errorHandlers.get(loaderKey);
            if (handler) {
                handler(errorObj);
            }

            // Try fallback loader if available
            const fallbackLoader = this.fallbackLoaders.get(loaderKey);
            if (fallbackLoader) {
                console.info(`Attempting fallback security loader for ${loaderKey}`);
                try {
                    return await fallbackLoader();
                } catch (fallbackError) {
                    console.error(`Fallback security loader failed for ${loaderKey}:`, fallbackError);
                    throw new Error(`Both primary and fallback security loaders failed for ${loaderKey}: ${fallbackError instanceof Error ? fallbackError.message : String(fallbackError)}`);
                }
            }

            // Enhanced error with context and suggestions
            throw new SecurityLoadingError(
                `Failed to load security module ${loaderKey}`,
                errorObj,
                {
                    loaderKey,
                    context,
                    suggestions: this.generateErrorSuggestions(loaderKey, errorObj),
                    timestamp: Date.now()
                }
            );
        }
    }

    /**
     * Generates user-friendly error suggestions for security modules
     */
    private generateErrorSuggestions(loaderKey: string, error: Error): string[] {
        const suggestions: string[] = [];

        if (error.message.includes('timeout')) {
            suggestions.push('Try increasing timeout for security modules');
            suggestions.push('Check network connectivity');
        }

        if (error.message.includes('network') || error.message.includes('fetch')) {
            suggestions.push('Verify network security settings');
            suggestions.push('Check firewall and proxy configurations');
        }

        if (error.message.includes('404')) {
            suggestions.push('Security module path may be incorrect');
            suggestions.push('Verify security module deployment');
        }

        if (error.message.includes('CORS')) {
            suggestions.push('Check security CORS configuration');
            suggestions.push('Verify security headers');
        }

        // Security-specific suggestions
        if (loaderKey.includes('rate-limiter')) {
            suggestions.push('Check rate limiter configuration');
            suggestions.push('Verify rate limit thresholds');
        }

        if (loaderKey.includes('encryption')) {
            suggestions.push('Verify encryption keys');
            suggestions.push('Check encryption algorithm support');
        }

        if (loaderKey.includes('audit')) {
            suggestions.push('Check audit service configuration');
            suggestions.push('Verify audit permissions');
        }

        return suggestions;
    }
}

/**
 * Enhanced security loading error with context
 */
export class SecurityLoadingError extends Error {
    public readonly context: any;
    public readonly suggestions: string[];
    public readonly timestamp: number;
    public readonly loaderKey: string;
    public readonly originalError: Error;

    constructor(message: string, originalError: Error, context: {
        loaderKey: string;
        context?: any;
        suggestions: string[];
        timestamp: number;
    }) {
        super(message);
        this.name = 'SecurityLoadingError';
        this.originalError = originalError;
        this.loaderKey = context.loaderKey;
        this.context = context.context;
        this.suggestions = context.suggestions;
        this.timestamp = context.timestamp;
    }
}

/**
 * Global security error boundary instance
 */
export const securityLoadingErrorBoundary = new SecurityLoadingErrorBoundary();

/**
 * Security monitoring for lazy loading
 */
export const SecurityMonitor = {
    /**
     * Monitors loading performance
     */
    monitorLoadingPerformance: (loaderName: string, startTime: number) => {
        const loadTime = Date.now() - startTime;

        if (loadTime > 5000) {
            console.warn(`Slow security module loading detected: ${loaderName} took ${loadTime}ms`);
        }

        return {
            loadTime,
            performance: loadTime < 1000 ? 'excellent' : loadTime < 3000 ? 'good' : 'poor'
        };
    },

    /**
     * Tracks security module usage
     */
    trackUsage: (moduleName: string, operation: string) => {
        console.debug(`Security module usage: ${moduleName} - ${operation}`);

        // This would normally send to analytics/monitoring service
        return {
            module: moduleName,
            operation,
            timestamp: Date.now()
        };
    }
};

// Bundle information
export const LAZY_SECURITY_VERSION = '1.0.0';
export const LAZY_SECURITY_INFO = {
    name: 'Lazy Loading Security Utilities',
    version: '1.0.0',
    description: 'Dynamic import patterns and lazy loading utilities for security modules',
    features: [
        'Dynamic import patterns',
        'Security-aware caching',
        'Priority-based loading',
        'Viewport-based loading',
        'Idle prefetching',
        'Memory management',
        'Security monitoring',
        'Performance tracking'
    ]
};

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Query Bundle
 *
 * Provides query services for data operations.
 * This bundle handles query execution, caching, and optimization.
 */

/**
 * Query Interface
 */
export interface IQuery<T, P = any> {
    /**
     * Executes query with parameters
     * @param params - Query parameters
     * @returns Promise resolving to query result
     */
    execute(params?: P): Promise<T>;

    /**
     * Gets query cache key
     * @param params - Query parameters
     * @returns Cache key string
     */
    getCacheKey(params?: P): string;

    /**
     * Checks if query is cached
     * @param params - Query parameters
     * @returns Whether query result is cached
     */
    isCached(params?: P): boolean;

    /**
     * Invalidates query cache
     * @param params - Query parameters
     */
    invalidateCache(params?: P): void;
}

/**
 * Query Configuration
 */
export interface QueryConfig {
    /** Cache enabled */
    cache?: boolean;
    /** Cache TTL in milliseconds */
    cacheTTL?: number;
    /** Retry attempts */
    retryAttempts?: number;
    /** Retry delay in milliseconds */
    retryDelay?: number;
    /** Query timeout in milliseconds */
    timeout?: number;
}

/**
 * Creates query instance
 * @param executor - Query executor function
 * @param config - Query configuration
 * @returns Query instance
 */
export function createQuery<T, P = any>(
    executor: (params?: P) => Promise<T>,
    config?: QueryConfig
): IQuery<T, P> {
    return new Query<T, P>(executor, config);
}

/**
 * Query Implementation
 */
class Query<T, P = any> implements IQuery<T, P> {
    private cache = new Map<string, { data: T; timestamp: number }>();
    private config: Required<QueryConfig>;
    private executor: (params?: P) => Promise<T>;

    constructor(executor: (params?: P) => Promise<T>, config?: QueryConfig) {
        this.executor = executor;
        this.config = {
            cache: true,
            cacheTTL: 5 * 60 * 1000, // 5 minutes
            retryAttempts: 3,
            retryDelay: 1000,
            timeout: 10000,
            ...config
        };
    }

    async execute(params?: P): Promise<T> {
        const cacheKey = this.getCacheKey(params);

        // Check cache first
        if (this.config.cache) {
            const cached = this.cache.get(cacheKey);
            if (cached && Date.now() - cached.timestamp < this.config.cacheTTL) {
                return cached.data;
            }
        }

        // Execute query with retry logic
        const result = await this.executeWithRetry(params);

        // Update cache
        if (this.config.cache) {
            this.cache.set(cacheKey, {
                data: result,
                timestamp: Date.now()
            });
        }

        return result;
    }

    getCacheKey(params?: P): string {
        return `query:${JSON.stringify(params || {})}`;
    }

    isCached(params?: P): boolean {
        if (!this.config.cache) return false;

        const cacheKey = this.getCacheKey(params);
        const cached = this.cache.get(cacheKey);

        return !!(cached && Date.now() - cached.timestamp < this.config.cacheTTL);
    }

    invalidateCache(params?: P): void {
        const cacheKey = this.getCacheKey(params);
        this.cache.delete(cacheKey);
    }

    private async executeWithRetry(params?: P): Promise<T> {
        let lastError: Error | null = null;

        for (let attempt = 1; attempt <= this.config.retryAttempts; attempt++) {
            try {
                const result = await this.executeWithTimeout(params);
                return result;
            } catch (error) {
                lastError = error instanceof Error ? error : new Error(String(error));

                if (attempt === this.config.retryAttempts) {
                    throw lastError;
                }

                // Wait before retry
                await new Promise(resolve => setTimeout(resolve, this.config.retryDelay));
            }
        }

        throw lastError || new Error('Query execution failed');
    }

    private async executeWithTimeout(params?: P): Promise<T> {
        const timeoutPromise = new Promise<never>((_, reject) => {
            setTimeout(() => reject(new Error('Query timeout')), this.config.timeout);
        });

        const queryPromise = this.executor(params);

        return Promise.race([queryPromise, timeoutPromise]);
    }

    /**
     * Clears all cache
     */
    clearCache(): void {
        this.cache.clear();
    }

    /**
     * Gets cache statistics
     * @returns Cache statistics
     */
    getCacheStats(): { size: number; keys: string[] } {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys())
        };
    }
}

/**
 * Default query configuration
 */
export const DEFAULT_QUERY_CONFIG: QueryConfig = {
    cache: true,
    cacheTTL: 5 * 60 * 1000, // 5 minutes
    retryAttempts: 3,
    retryDelay: 1000,
    timeout: 10000
};

/**
 * Creates default query
 * @param executor - Query executor function
 * @returns Query with default configuration
 */
export function createDefaultQuery<T, P = any>(
    executor: (params?: P) => Promise<T>
): IQuery<T, P> {
    return createQuery(executor, DEFAULT_QUERY_CONFIG);
}

// Bundle information
export const QUERY_BUNDLE_VERSION = '1.0.0';
export const QUERY_BUNDLE_INFO = {
    name: 'Query Bundle',
    version: '1.0.0',
    description: 'Query services for data operations',
    features: [
        'Query execution',
        'Caching support',
        'Retry logic',
        'Timeout handling',
        'Cache invalidation',
        'Type safety'
    ]
};

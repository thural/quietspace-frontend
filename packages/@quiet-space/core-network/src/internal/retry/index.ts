/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Retry Bundle
 *
 * Provides retry logic and strategies for HTTP requests.
 * This bundle handles automatic retry logic with exponential backoff and circuit breaker patterns.
 */

/**
 * Retry Strategy
 */
export enum RetryStrategy {
    /** No retry */
    NONE = 'none',
    /** Fixed delay */
    FIXED = 'fixed',
    /** Exponential backoff */
    EXPONENTIAL_BACKOFF = 'exponential_backoff',
    /** Linear backoff */
    LINEAR_BACKOFF = 'linear_backoff',
    /** Adaptive backoff */
    ADAPTIVE = 'adaptive'
}

/**
 * Retry Configuration
 */
export interface RetryConfig {
    /** Maximum retry attempts */
    maxAttempts: number;
    /** Base delay in milliseconds */
    baseDelay: number;
    /** Maximum delay in milliseconds */
    maxDelay: number;
    /** Backoff factor */
    backoffFactor: number;
    /** Retry strategy */
    strategy: RetryStrategy;
    /** Retry condition function */
    shouldRetry?: (error: Error, attempt: number) => boolean;
    /** On retry callback */
    onRetry?: (error: Error, attempt: number) => void;
    /** Circuit breaker configuration */
    circuitBreaker?: CircuitBreakerConfig;
}

/**
 * Circuit Breaker State
 */
export enum CircuitBreakerState {
    /** Circuit is closed (normal operation) */
    CLOSED = 'closed',
    /** Circuit is open (failing fast) */
    OPEN = 'open',
    /** Circuit is half-open (testing recovery) */
    HALF_OPEN = 'half_open'
}

/**
 * Circuit Breaker Configuration
 */
export interface CircuitBreakerConfig {
    /** Failure threshold to open circuit */
    failureThreshold: number;
    /** Success threshold to close circuit */
    successThreshold: number;
    /** Timeout to reset circuit */
    timeout: number;
    /** Reset timeout in milliseconds */
    resetTimeout: number;
}

/**
 * Retry Manager Interface
 */
export interface IRetryManager {
    /**
     * Executes function with retry logic
     * @param fn - Function to execute
     * @param config - Retry configuration
     * @returns Promise resolving to function result
     */
    execute<T>(fn: () => Promise<T>, config?: RetryConfig): Promise<T>;

    /**
     * Gets retry statistics
     * @returns Retry statistics
     */
    getStats(): RetryStats;

    /**
     * Gets circuit breaker state
     * @returns Circuit breaker state
     */
    getCircuitBreakerState(): CircuitBreakerState;

    /**
     * Resets circuit breaker
     */
    resetCircuitBreaker(): void;
}

/**
 * Retry Statistics
 */
export interface RetryStats {
    /** Total requests */
    totalRequests: number;
    /** Successful requests */
    successfulRequests: number;
    /** Failed requests */
    failedRequests: number;
    /** Retry attempts */
    retryAttempts: number;
    /** Average retry attempts */
    avgRetryAttempts: number;
    /** Success rate percentage */
    successRate: number;
    /** Failure rate percentage */
    failureRate: number;
}

/**
 * Creates retry manager instance
 * @param config - Retry configuration
 * @returns Retry manager instance
 */
export function createRetryManager(config?: RetryConfig): IRetryManager {
    return new RetryManager(config);
}

/**
 * Retry Manager Implementation
 */
class RetryManager implements IRetryManager {
    private config: Required<RetryConfig>;
    private stats = {
        totalRequests: 0,
        successfulRequests: 0,
        failedRequests: 0,
        retryAttempts: 0
    };
    private circuitBreakerState: CircuitBreakerState = CircuitBreakerState.CLOSED;
    private failureCount = 0;
    private _lastFailureTime = 0;
    private _lastSuccessTime = 0;

    constructor(config?: RetryConfig) {
        this.config = {
            maxAttempts: 3,
            baseDelay: 1000,
            maxDelay: 10000,
            backoffFactor: 2,
            strategy: RetryStrategy.EXPONENTIAL_BACKOFF,
            shouldRetry: (error: Error, _attempt: number) => {
                return error.name === 'TypeError' ||
                    error.name === 'NetworkError' ||
                    (error as any).status >= 500;
            },
            onRetry: () => { },
            circuitBreaker: {
                failureThreshold: 5,
                successThreshold: 3,
                timeout: 60000,
                resetTimeout: 60000
            },
            ...config
        } as Required<RetryConfig>;

        // Override optional properties with defaults if not provided
        if (!config?.shouldRetry) {
            this.config.shouldRetry = (error: Error, _attempt: number) => {
                return error.name === 'TypeError' ||
                    error.name === 'NetworkError' ||
                    (error as any).status >= 500;
            };
        }

        if (!config?.onRetry) {
            this.config.onRetry = () => { };
        }
    }

    async execute<T>(fn: () => Promise<T>, config?: RetryConfig): Promise<T> {
        const finalConfig = { ...this.config, ...config };
        let attempt = 0;
        let lastError: Error | null = null;

        while (attempt <= finalConfig.maxAttempts) {
            try {
                // Check if circuit breaker allows request
                if (!this.shouldAllowRequest()) {
                    throw new Error(`Circuit breaker is ${this.circuitBreakerState} - request blocked`);
                }

                this.stats.totalRequests++;
                const result = await fn();

                // Success - reset failure count and circuit breaker
                this.onSuccess();

                return result;
            } catch (error) {
                lastError = error instanceof Error ? error : new Error(String(error));
                this.stats.failedRequests++;
                this.failureCount++;
                this._lastFailureTime = Date.now();

                // Check circuit breaker
                this.onFailure();

                attempt++;

                // Check if should retry
                if (attempt <= finalConfig.maxAttempts && finalConfig.shouldRetry(lastError, attempt)) {
                    // Call onRetry callback
                    if (finalConfig.onRetry) {
                        finalConfig.onRetry(lastError, attempt);
                    }

                    // Calculate delay based on strategy
                    const delay = this.calculateDelay(attempt, finalConfig);
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw lastError;
                }
            }
        }

        // If we get here, all retries failed
        throw lastError || new Error('All retry attempts failed');
    }

    /**
     * Checks if circuit breaker should allow requests
     */
    private shouldAllowRequest(): boolean {
        const now = Date.now();
        const timeSinceLastFailure = now - this._lastFailureTime;
        const timeSinceLastSuccess = now - this._lastSuccessTime;

        switch (this.circuitBreakerState) {
            case CircuitBreakerState.CLOSED:
                return true;

            case CircuitBreakerState.OPEN:
                // Check if timeout period has passed
                if (timeSinceLastFailure > this.config.circuitBreaker.resetTimeout) {
                    this.circuitBreakerState = CircuitBreakerState.HALF_OPEN;
                    return true;
                }
                return false;

            case CircuitBreakerState.HALF_OPEN:
                // Allow one request to test the waters
                return true;
        }
    }

    /**
     * Handles successful request
     */
    private onSuccess(): void {
        this._lastSuccessTime = Date.now();
        this.stats.successfulRequests++;
        this.failureCount = 0;
        this.circuitBreakerState = CircuitBreakerState.CLOSED;
    }

    /**
     * Handles failed request
     */
    private onFailure(): void {
        this._lastFailureTime = Date.now();
        this.failureCount++;

        if (this.failureCount >= this.config.circuitBreaker.failureThreshold) {
            this.circuitBreakerState = CircuitBreakerState.OPEN;
        }
    }

    getStats(): RetryStats {
        const total = this.stats.totalRequests;
        const success = this.stats.successfulRequests;
        const failed = this.stats.failedRequests;
        const retries = this.stats.retryAttempts;

        return {
            totalRequests: total,
            successfulRequests: success,
            failedRequests: failed,
            retryAttempts: retries,
            avgRetryAttempts: total > 0 ? retries / total : 0,
            successRate: total > 0 ? (success / total) * 100 : 0,
            failureRate: total > 0 ? (failed / total) * 100 : 0
        };
    }

    getCircuitBreakerState(): CircuitBreakerState {
        return this.circuitBreakerState;
    }

    resetCircuitBreaker(): void {
        this.circuitBreakerState = CircuitBreakerState.CLOSED;
        this.failureCount = 0;
        this._lastFailureTime = 0;
        this._lastSuccessTime = 0;
    }

    private calculateDelay(attempt: number, config: Required<RetryConfig>): number {
        switch (config.strategy) {
            case RetryStrategy.FIXED:
                return config.baseDelay;
            case RetryStrategy.LINEAR_BACKOFF:
                return config.baseDelay * attempt;
            case RetryStrategy.EXPONENTIAL_BACKOFF:
                return Math.min(config.baseDelay * Math.pow(config.backoffFactor, attempt - 1), config.maxDelay);
            case RetryStrategy.ADAPTIVE:
                // Adaptive strategy: increase delay on consecutive failures
                const baseDelay = config.baseDelay;
                const adaptiveMultiplier = Math.min(attempt, 10); // Cap at 10x
                return baseDelay * adaptiveMultiplier;
            default:
                return config.baseDelay;
        }
    }
}

/**
 * Default retry configuration
 */
export const DEFAULT_RETRY_CONFIG: RetryConfig = {
    maxAttempts: 3,
    baseDelay: 1000,
    maxDelay: 10000,
    backoffFactor: 2,
    strategy: RetryStrategy.EXPONENTIAL_BACKOFF,
    shouldRetry: (error: Error, _attempt: number) => {
        // Default retry condition: retry on network errors and 5xx server errors
        return error.name === 'TypeError' ||
            error.name === 'NetworkError' ||
            (error as any).status >= 500;
    },
    onRetry: () => { },
    circuitBreaker: {
        failureThreshold: 5,
        successThreshold: 3,
        timeout: 60000,
        resetTimeout: 60000
    }
};

/**
 * Creates default retry manager
 * @returns Retry manager with default configuration
 */
export function createDefaultRetryManager(): IRetryManager {
    return createRetryManager(DEFAULT_RETRY_CONFIG);
}

/**
 * Retry utility functions
 */
export const RetryUtils = {
    /**
     * Checks if error is retryable
     * @param error - Error to check
     * @returns Whether error is retryable
     */
    isRetryable: (error: Error): boolean => {
        return error.name === 'TypeError' ||
            error.name === 'NetworkError' ||
            (error as any).status >= 500;
    },

    /**
     * Calculates delay for retry attempt
     * @param attempt - Current retry attempt
     * @param config - Retry configuration
     * @returns Delay in milliseconds
     */
    calculateDelay: (attempt: number, config: RetryConfig): number => {
        switch (config.strategy) {
            case RetryStrategy.FIXED:
                return config.baseDelay;
            case RetryStrategy.LINEAR_BACKOFF:
                return config.baseDelay * attempt;
            case RetryStrategy.EXPONENTIAL_BACKOFF:
                return Math.min(config.baseDelay * Math.pow(config.backoffFactor, attempt - 1), config.maxDelay);
            case RetryStrategy.ADAPTIVE:
                return config.baseDelay * Math.min(attempt, 10);
            default:
                return config.baseDelay;
        }
    },

    /**
     * Creates retry configuration with custom strategy
     * @param maxAttempts - Maximum retry attempts
     * @param baseDelay - Base delay in milliseconds
     * @param strategy - Retry strategy
     * @returns Retry configuration
     */
    createConfig: (
        maxAttempts: number,
        baseDelay: number,
        strategy: RetryStrategy,
        shouldRetry?: (error: Error, attempt: number) => boolean,
        onRetry?: (error: Error, attempt: number) => void
    ): RetryConfig => {
        return {
            maxAttempts,
            baseDelay,
            maxDelay: Math.min(baseDelay * 10, 30000), // Cap at 30 seconds
            backoffFactor: 2,
            strategy,
            shouldRetry,
            onRetry,
            circuitBreaker: DEFAULT_RETRY_CONFIG.circuitBreaker
        };
    },

    /**
     * Creates exponential backoff configuration
     * @param maxAttempts - Maximum retry attempts
     * @param baseDelay - Base delay in milliseconds
     * @param maxDelay - Maximum delay in milliseconds
     * @param backoffFactor - Backoff multiplier
     * @returns Retry configuration
     */
    exponentialBackoff: (
        maxAttempts: number,
        baseDelay: number,
        maxDelay: number,
        backoffFactor: number
    ): RetryConfig => {
        return {
            maxAttempts,
            baseDelay,
            maxDelay,
            backoffFactor,
            strategy: RetryStrategy.EXPONENTIAL_BACKOFF,
            shouldRetry: DEFAULT_RETRY_CONFIG.shouldRetry,
            onRetry: DEFAULT_RETRY_CONFIG.onRetry,
            circuitBreaker: DEFAULT_RETRY_CONFIG.circuitBreaker
        };
    },

    /**
     * Creates linear backoff configuration
     * @param maxAttempts - Maximum retry attempts
     * @param baseDelay - Base delay in milliseconds
     * @param maxDelay - Maximum delay in milliseconds
     * @returns Retry configuration
     */
    linearBackoff: (
        maxAttempts: number,
        baseDelay: number,
        maxDelay: number
    ): RetryConfig => {
        return {
            maxAttempts,
            baseDelay,
            maxDelay,
            backoffFactor: 1,
            strategy: RetryStrategy.LINEAR_BACKOFF,
            shouldRetry: DEFAULT_RETRY_CONFIG.shouldRetry,
            onRetry: DEFAULT_RETRY_CONFIG.onRetry,
            circuitBreaker: DEFAULT_RETRY_CONFIG.circuitBreaker
        };
    },

    /**
     * Creates adaptive backoff configuration
     * @param maxAttempts - Maximum retry attempts
     * @param baseDelay - Base delay in milliseconds
     * @param maxDelay - Maximum delay in milliseconds
     * @returns Retry configuration
     */
    adaptiveBackoff: (
        maxAttempts: number,
        baseDelay: number,
        maxDelay: number
    ): RetryConfig => {
        return {
            maxAttempts,
            baseDelay,
            maxDelay,
            backoffFactor: 1.5,
            strategy: RetryStrategy.ADAPTIVE,
            shouldRetry: DEFAULT_RETRY_CONFIG.shouldRetry,
            onRetry: DEFAULT_RETRY_CONFIG.onRetry,
            circuitBreaker: DEFAULT_RETRY_CONFIG.circuitBreaker
        };
    }
};

/**
 * Circuit Breaker utility functions
 */
export const CircuitBreakerUtils = {
    /**
     * Creates circuit breaker configuration
     * @param failureThreshold - Failure threshold to open circuit
     * @param successThreshold - Success threshold to close circuit
     * @param _timeout - Reset timeout in milliseconds
     * @param resetTimeout - Reset timeout in milliseconds
     * @returns Circuit breaker configuration
     */
    createConfig: (
        failureThreshold: number,
        successThreshold: number,
        _timeout: number,
        resetTimeout?: number
    ): CircuitBreakerConfig => {
        return {
            failureThreshold,
            successThreshold,
            timeout: resetTimeout || 60000, // 1 minute
            resetTimeout: resetTimeout || 60000
        };
    },

    /**
     * Checks if circuit should be opened
     * @param failureCount - Current failure count
     * @param config - Circuit breaker configuration
     * @returns Whether circuit should be opened
     */
    shouldOpenCircuit: (failureCount: number, config: CircuitBreakerConfig): boolean => {
        return failureCount >= config.failureThreshold;
    },

    /**
     * Checks if circuit should be closed
     * @param successCount - Current success count
     * @param config - Circuit breaker configuration
     * @returns Whether circuit should be closed
     */
    shouldCloseCircuit: (successCount: number, config: CircuitBreakerConfig): boolean => {
        return successCount >= config.successThreshold;
    }
};

// Bundle information
export const RETRY_BUNDLE_VERSION = '1.0.0';
export const RETRY_BUNDLE_INFO = {
    name: 'Retry Bundle',
    version: '1.0.0',
    description: 'Retry logic and strategies for HTTP requests',
    features: [
        'Multiple retry strategies',
        'Exponential backoff',
        'Circuit breaker pattern',
        'Adaptive retry',
        'Statistics tracking',
        'Error classification',
        'Retry configuration'
    ]
};

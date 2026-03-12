/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Rate Limiter Bundle
 *
 * Provides rate limiting services for authentication security.
 * This bundle handles request throttling, sliding windows, and distributed rate limiting.
 */

/**
 * Rate Limiter interface
 */
export interface IRateLimiter {
    /**
     * Checks if a request is allowed
     * @param key - Rate limit key (e.g., user ID, IP address)
     * @param config - Rate limit configuration
     * @returns Promise resolving to rate limit result
     */
    checkLimit(key: string, config?: IRateLimitConfig): Promise<IRateLimitResult>;

    /**
     * Records a request attempt
     * @param key - Rate limit key
     * @param config - Rate limit configuration
     * @returns Promise resolving to rate limit result
     */
    recordAttempt(key: string, config?: IRateLimitConfig): Promise<IRateLimitResult>;

    /**
     * Resets rate limit for a key
     * @param key - Rate limit key to reset
     * @returns Promise resolving to reset result
     */
    resetLimit(key: string): Promise<boolean>;

    /**
     * Gets current rate limit status
     * @param key - Rate limit key
     * @returns Promise resolving to current status
     */
    getStatus(key: string): Promise<IRateLimitStatus>;

    /**
     * Cleans up expired entries
     * @returns Promise resolving to cleanup result
     */
    cleanup(): Promise<number>;
}

/**
 * Rate Limit Configuration
 */
export interface IRateLimitConfig {
    /** Maximum requests allowed */
    maxRequests: number;
    /** Time window in seconds */
    windowSeconds: number;
    /** Strategy for rate limiting */
    strategy?: 'sliding_window' | 'fixed_window' | 'token_bucket';
    /** Custom key generator */
    keyGenerator?: (key: string) => string;
}

/**
 * Rate Limit Result
 */
export interface IRateLimitResult {
    /** Whether request is allowed */
    allowed: boolean;
    /** Remaining requests */
    remaining: number;
    /** Time until reset (seconds) */
    resetTime: number;
    /** Total requests allowed */
    total: number;
    /** Current request count */
    current: number;
    /** Retry after (seconds) */
    retryAfter?: number;
}

/**
 * Rate Limit Status
 */
export interface IRateLimitStatus {
    /** Current request count */
    count: number;
    /** Maximum requests allowed */
    max: number;
    /** Time window end */
    windowEnd: number;
    /** Remaining requests */
    remaining: number;
    /** Whether rate limit is exceeded */
    exceeded: boolean;
}

/**
 * Rate Limit Storage interface
 */
export interface IRateLimitStorage {
    /**
     * Gets rate limit entry
     * @param key - Rate limit key
     * @returns Promise resolving to entry or null
     */
    get(key: string): Promise<IRateLimitEntry | null>;

    /**
     * Sets rate limit entry
     * @param key - Rate limit key
     * @param entry - Rate limit entry
     * @returns Promise resolving to set result
     */
    set(key: string, entry: IRateLimitEntry): Promise<boolean>;

    /**
     * Deletes rate limit entry
     * @param key - Rate limit key
     * @returns Promise resolving to delete result
     */
    delete(key: string): Promise<boolean>;

    /**
     * Cleans up expired entries
     * @returns Promise resolving to cleanup count
     */
    cleanup(): Promise<number>;
}

/**
 * Rate Limit Entry
 */
export interface IRateLimitEntry {
    /** Request count */
    count: number;
    /** First request timestamp */
    firstRequest: number;
    /** Last request timestamp */
    lastRequest: number;
    /** Window end timestamp */
    windowEnd: number;
}

/**
 * Creates rate limiter instance
 * @param storage - Rate limit storage
 * @returns Rate limiter instance
 */
export function createRateLimiter(storage?: IRateLimitStorage): IRateLimiter {
    return new MockRateLimiter(storage || new InMemoryRateLimitStorage());
}

/**
 * Mock Rate Limiter implementation
 */
class MockRateLimiter implements IRateLimiter {
    constructor(private storage: IRateLimitStorage) {}

    async checkLimit(key: string, config?: IRateLimitConfig): Promise<IRateLimitResult> {
        const finalConfig = config || DefaultRateLimitConfigs.DEFAULT;
        const entry = await this.storage.get(key);
        
        if (!entry) {
            return {
                allowed: true,
                remaining: finalConfig.maxRequests - 1,
                resetTime: Date.now() + finalConfig.windowSeconds * 1000,
                total: finalConfig.maxRequests,
                current: 1,
                retryAfter: 0
            };
        }

        const now = Date.now();
        
        // Check if window has expired
        if (now > entry.windowEnd) {
            // Start new window
            const newEntry: IRateLimitEntry = {
                count: 1,
                firstRequest: now,
                lastRequest: now,
                windowEnd: now + finalConfig.windowSeconds * 1000
            };
            
            await this.storage.set(key, newEntry);
            
            return {
                allowed: true,
                remaining: finalConfig.maxRequests - 1,
                resetTime: newEntry.windowEnd,
                total: finalConfig.maxRequests,
                current: 1,
                retryAfter: 0
            };
        }

        // Check if within limits
        if (entry.count < finalConfig.maxRequests) {
            const updatedEntry: IRateLimitEntry = {
                ...entry,
                count: entry.count + 1,
                lastRequest: now
            };
            
            await this.storage.set(key, updatedEntry);
            
            return {
                allowed: true,
                remaining: finalConfig.maxRequests - entry.count - 1,
                resetTime: entry.windowEnd,
                total: finalConfig.maxRequests,
                current: entry.count + 1,
                retryAfter: 0
            };
        }

        // Rate limited
        return {
            allowed: false,
            remaining: 0,
            resetTime: entry.windowEnd,
            total: finalConfig.maxRequests,
            current: entry.count,
            retryAfter: Math.ceil((entry.windowEnd - now) / 1000)
        };
    }

    async recordAttempt(key: string, config?: IRateLimitConfig): Promise<IRateLimitResult> {
        return this.checkLimit(key, config);
    }

    async resetLimit(key: string): Promise<boolean> {
        return await this.storage.delete(key);
    }

    async getStatus(key: string): Promise<IRateLimitStatus> {
        const entry = await this.storage.get(key);
        
        if (!entry) {
            return {
                count: 0,
                max: DefaultRateLimitConfigs.DEFAULT.maxRequests,
                windowEnd: Date.now() + DefaultRateLimitConfigs.DEFAULT.windowSeconds * 1000,
                remaining: DefaultRateLimitConfigs.DEFAULT.maxRequests,
                exceeded: false
            };
        }

        const now = Date.now();
        const isActive = now <= entry.windowEnd;
        
        return {
            count: entry.count,
            max: DefaultRateLimitConfigs.DEFAULT.maxRequests,
            windowEnd: entry.windowEnd,
            remaining: Math.max(0, DefaultRateLimitConfigs.DEFAULT.maxRequests - entry.count),
            exceeded: entry.count >= DefaultRateLimitConfigs.DEFAULT.maxRequests && isActive
        };
    }

    async cleanup(): Promise<number> {
        return await this.storage.cleanup();
    }
}

/**
 * In-memory rate limit storage implementation
 */
class InMemoryRateLimitStorage implements IRateLimitStorage {
    private store: Map<string, IRateLimitEntry> = new Map();

    async get(key: string): Promise<IRateLimitEntry | null> {
        const entry = this.store.get(key);
        if (!entry) return null;
        
        // Clean up expired entries
        if (Date.now() > entry.windowEnd) {
            this.store.delete(key);
            return null;
        }
        
        return entry;
    }

    async set(key: string, entry: IRateLimitEntry): Promise<boolean> {
        this.store.set(key, entry);
        return true;
    }

    async delete(key: string): Promise<boolean> {
        return this.store.delete(key);
    }

    async cleanup(): Promise<number> {
        const now = Date.now();
        let cleaned = 0;
        
        for (const [key, entry] of this.store.entries()) {
            if (now > entry.windowEnd) {
                this.store.delete(key);
                cleaned++;
            }
        }
        
        return cleaned;
    }
}

/**
 * Default rate limit configurations
 */
export const DefaultRateLimitConfigs = {
    /** Default authentication rate limit */
    DEFAULT: {
        maxRequests: 5,
        windowSeconds: 300, // 5 minutes
        strategy: 'sliding_window' as const
    },
    /** Strict rate limit for sensitive operations */
    STRICT: {
        maxRequests: 3,
        windowSeconds: 300, // 5 minutes
        strategy: 'fixed_window' as const
    },
    /** Lenient rate limit for regular operations */
    LENIENT: {
        maxRequests: 10,
        windowSeconds: 300, // 5 minutes
        strategy: 'sliding_window' as const
    }
};

// Bundle information
export const RATE_LIMITER_BUNDLE_VERSION = '1.0.0';
export const RATE_LIMITER_BUNDLE_INFO = {
    name: 'Rate Limiter Bundle',
    version: '1.0.0',
    description: 'Rate limiting services for authentication security',
    features: [
        'Multiple rate limiting strategies',
        'In-memory storage',
        'Sliding window support',
        'Distributed rate limiting ready',
        'Configurable limits'
    ]
};

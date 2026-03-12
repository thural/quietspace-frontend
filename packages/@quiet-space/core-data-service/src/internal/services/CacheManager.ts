/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Cache Manager Implementation
 *
 * Implements cache operations with intelligent key management
 */

import type { ICacheManager } from './ICacheManager';
import type { ICacheProvider } from '@quiet-space/core-caching';

export class CacheManager implements ICacheManager {
  constructor(private readonly cache: ICacheProvider) { }

  async get<T>(key: string): Promise<T | undefined> {
    const result = await this.cache.get<T>(key);
    return result || undefined;
  }

  async set<T>(key: string, data: T, ttl?: number): Promise<void> {
    await this.cache.set(key, data, ttl);
  }

  async invalidate(key: string): Promise<void> {
    await this.cache.invalidate(key);
  }

  async getEntry(key: string): Promise<{ data: any; timestamp: number; ttl?: number } | undefined> {
    const entry = await this.cache.getEntry(key);
    if (entry) {
      return {
        data: entry.data,
        timestamp: entry.timestamp,
        ttl: entry.ttl
      };
    }
    return undefined;
  }

  async isStale(key: string, staleTime: number): Promise<boolean> {
    const entry = await this.getEntry(key);
    if (!entry) return true;

    const cacheAge = Date.now() - entry.timestamp;
    return cacheAge > staleTime;
  }

  async getStats(): Promise<any> {
    return await this.cache.getStats();
  }

  generateKey(base: string, params: Record<string, any> = {}): string {
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${key}:${params[key]}`)
      .join(':');

    return sortedParams ? `${base}:${sortedParams}` : base;
  }
}

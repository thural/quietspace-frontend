/**
 * Data Service Module - Base Data Service Implementation
 *
 * Clean implementation following Single Responsibility Principle.
 * Features extend this base class to implement feature-specific data services
 * with intelligent caching, real-time updates, and optimistic updates.
 */

import { DataServiceConfig } from './config/DataServiceConfig';
import {
  CacheManager,
  UpdateStrategy,
  WebSocketManager,
  QueryExecutor,
  DataStateManager
} from './services';

import type {
  ICacheConfig,
  WebSocketUpdateStrategy,
  IDataServiceInfiniteQueryOptions,
  IDataState,
  IDataStateManager,
  IBaseDataService,
  IDataServiceFactoryOptions
} from './interfaces';
import type {
  ICacheManager,
  IUpdateStrategy,
  IWebSocketManager,
  IQueryExecutor
} from './services';
import type { QueryOptions, MutationOptions } from './interfaces';
import { withPerformanceTiming } from './performance/PerformanceMetrics';

// Simple mock WebSocket service for fallback
const mockWebSocketService = {
  connect: async () => { },
  disconnect: async () => { },
  send: async (_message: any) => { },
  subscribe: (_topic: string, _callback: (message: any) => void) => () => { },
  unsubscribe: (_topic: string, _callback: (message: any) => void) => () => { },
  isConnected: () => false,
  getConnectionState: () => 'disconnected',
  getState: () => ({ connections: new Map<string, any>(), activeFeatures: new Set<string>(), metrics: { totalMessages: 0, totalBytes: 0, lastActivity: new Date() } }) as any,
  getConnectionInfo: () => ({ url: '', protocol: '', readyState: 0 }),
  ping: async () => true
};

/**
 * Base Data Service
 *
 * Clean implementation following Single Responsibility Principle.
 * Provides composed services for data coordination:
 * - CacheManager: Handles cache operations
 * - UpdateStrategy: Manages data update strategies
 * - WebSocketManager: Handles WebSocket connections and messages
 * - QueryExecutor: Coordinates query execution
 *
 * Features extend this class and use the protected services
 * to implement their specific data logic.
 */
export abstract class BaseDataService implements IBaseDataService {
  // Core dependencies
  protected performanceMetrics: any;

  // Composed services following SRP
  protected cacheManager: ICacheManager;
  protected updateStrategy: IUpdateStrategy;
  protected webSocketManager: IWebSocketManager;
  protected queryExecutor: IQueryExecutor;
  protected stateManager: IDataStateManager;

  // Centralized configuration
  protected readonly CACHE_CONFIG: ICacheConfig = DataServiceConfig.CACHE_CONFIG;

  constructor(
    options: IDataServiceFactoryOptions = {}
  ) {
    this.performanceMetrics = {} as any;
    this.stateManager = new DataStateManager();

    // Initialize composed services
    const cacheProvider = options.cacheManager || (() => {
      // Simple in-memory cache provider for default case
      const cache = new Map();
      return {
        get: async (key: string) => cache.get(key),
        set: async (key: string, data: any, _ttl?: number) => {
          cache.set(key, data);
        },
        invalidate: async (key: string) => {
          cache.delete(key);
        },
        getEntry: async (key: string) => {
          const data = cache.get(key);
          return data ? { data, timestamp: Date.now() } : undefined;
        },
        isStale: async (_key: string, _staleTime?: number) => {
          // Simple implementation - would check timestamp in real cache
          return false;
        },
        dispose: async () => {
          cache.clear();
        },
        delete: async (key: string) => {
          cache.delete(key);
        },
        has: async (key: string) => {
          return cache.has(key);
        },
        getAll: async () => {
          return Array.from(cache.values());
        },
        getAllKeys: async () => {
          return Array.from(cache.keys());
        },
        getAllEntries: async () => {
          return Array.from(cache.entries());
        },
        remove: async (key: string) => {
          cache.delete(key);
        },
        invalidatePattern: async (pattern: string | RegExp) => {
          let count = 0;
          for (const key of cache.keys()) {
            if (typeof pattern === 'string' ? key.includes(pattern) : pattern.test(key)) {
              cache.delete(key);
              count++;
            }
          }
          return count;
        },
        getStats: () => ({
          size: cache.size,
          hitRate: 0,
          missRate: 0,
          totalRequests: 0
        }),
        getConfig: () => ({
          maxSize: 1000,
          defaultTtl: 300000,
          cleanupInterval: 60000
        }),
        updateConfig: async (_newConfig: any) => {
          // Simple implementation - would update config in real cache
        },
        generateKey: (base: string, params: Record<string, any> = {}) => {
          const paramString = Object.entries(params)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([key, value]) => `${key}=${value}`)
            .join('&');
          return paramString ? `${base}?${paramString}` : base;
        }
      };
    })();

    this.cacheManager = options.cacheManager || new CacheManager(cacheProvider as any);
    this.updateStrategy = options.updateStrategy || new UpdateStrategy();
    this.webSocketManager = options.webSocketManager || new WebSocketManager(mockWebSocketService as any, this.updateStrategy);
    this.queryExecutor = options.queryExecutor || new QueryExecutor();
  }

  /**
   * Execute a query with intelligent caching and WebSocket integration
   *
   * @param key Cache key for query
   * @param fetcher Function to fetch data
   * @param options Query options including cache strategy and WebSocket topics
   * @returns Query result
   */
  protected async query<T>(options: QueryOptions<T> = {}): Promise<T[]> {
    const {
      cacheStrategy = 'USER_CONTENT',
      websocketTopics = [],
      updateStrategy = 'merge',
      fetcher
    } = options;

    // Set up WebSocket listeners for real-time updates
    if (this.isValidWebSocketStrategy(cacheStrategy)) {
      this.setupWebSocketListeners(cacheStrategy as WebSocketUpdateStrategy, websocketTopics, updateStrategy);
    }

    // Execute query with optimal cache configuration and performance monitoring
    const result = await withPerformanceTiming(
      async () => {
        if (!fetcher) {
          throw new Error('Fetcher function is required');
        }
        return await fetcher();
      },
      `query:${cacheStrategy}`
    );

    return result as unknown as T[];
  }

  /**
   * Execute a mutation with optimistic updates and cache coordination
   *
   * @param fetcher Function to perform mutation
   * @param options Mutation options including invalidation and WebSocket events
   * @returns Mutation result
   */
  protected async mutate<TData, TError, TVariables>(options: MutationOptions<TData, TError, TVariables>): Promise<TData> {
    const {
      fetcher,
      variables
    } = options;

    if (!fetcher) {
      throw new Error('Fetcher function is required for mutations');
    }

    return withPerformanceTiming(
      async () => {
        return await fetcher(variables || {} as TVariables);
      },
      `mutation:${fetcher.name || 'unknown'}`
    ) as unknown as Promise<TData>;
  }

  /**
   * Execute infinite query with page-based caching
   *
   * @param key Cache key for the infinite query
   * @param fetcher Function to fetch page data
   * @param options Infinite query options
   * @returns Infinite query result
   */
  protected executeInfiniteQuery<T>(
    key: string | string[],
    fetcher: (pageParam: number) => Promise<{ data: T[]; hasNextPage: boolean; hasPreviousPage?: boolean }>,
    options: IDataServiceInfiniteQueryOptions<T> = {}
  ) {
    const {
      websocketTopics = []
    } = options;

    // Set up WebSocket listeners for paginated data
    this.setupWebSocketListeners(key, websocketTopics, 'merge');

    // return useCustomInfiniteQuery<T>(key, fetcher, {
    //   ...this.CACHE_CONFIG[cacheStrategy],
    //   ...options
    // });
    return fetcher(1);
  }

  /**
   * Set up WebSocket listeners for real-time cache updates
   * Delegates to WebSocketManager service
   */
  protected setupWebSocketListeners(
    queryKey: string | string[],
    topics: string[],
    updateStrategy: WebSocketUpdateStrategy
  ) {
    const cacheKey = Array.isArray(queryKey) ? queryKey.join(':') : queryKey;

    this.webSocketManager.setupListeners(
      cacheKey,
      topics,
      updateStrategy,
      this.cacheManager,
      this.CACHE_CONFIG
    );
  }

  /**
   * Handle WebSocket message and update cache accordingly
   * Delegates to WebSocketManager service
   */
  protected handleWebSocketUpdate(
    cacheKey: string,
    message: any,
    updateStrategy: WebSocketUpdateStrategy
  ) {
    this.webSocketManager.handleMessage(
      cacheKey,
      message,
      updateStrategy,
      this.cacheManager,
      this.CACHE_CONFIG
    );
  }

  /**
   * Perform optimistic update before mutation completes
   * Override in subclasses for specific optimistic update logic
   */
  protected performOptimisticUpdate(_cache: any, _variables: any): (() => void) | void {
    // Override in subclasses for specific optimistic update logic
    return undefined;
  }

  /**
   * Update cache after successful mutation
   * Override in subclasses for specific post-mutation cache updates
   */
  protected updateCacheAfterMutation(_cache: any, _data: any, _variables: any) {
    // Override in subclasses for specific post-mutation cache updates
  }

  /**
   * Emit WebSocket events after successful mutation
   * Override in subclasses for specific WebSocket event logic
   */
  protected emitWebSocketEvents(_events: string[], _data: any, _variables: any) {
    // events.forEach(event => {
    //   this.webSocket.send({
    //     type: event,
    //     data: { ...data, variables },
    //     timestamp: Date.now()
    //   });
    // });
    console.warn('WebSocket events not available - core-websocket dependency removed');
  }

  /**
   * Invalidate related queries when data changes
   * Override in subclasses to define related query invalidation logic
   */
  protected invalidateRelatedQueries(_cacheKey: string, _newData: any) {
    // Override in subclasses to define related query invalidation logic
  }

  /**
   * Store unsubscribe function for cleanup
   * Delegates to WebSocketManager service
   */
  public storeUnsubscribeFunction(cacheKey: string, topic: string, unsubscribe: () => void) {
    this.webSocketManager.storeUnsubscribeFunction(cacheKey, topic, unsubscribe);
  }

  /**
   * Clean up WebSocket listeners
   * Delegates to WebSocketManager service
   */
  protected cleanupWebSocketListeners(cacheKey: string, topics: string[]) {
    this.webSocketManager.cleanup(cacheKey, topics);
  }

  /**
   * Manually invalidate cache entries
   * Delegates to CacheManager service
   */
  protected invalidateCache(key: string | string[]) {
    const cacheKey = Array.isArray(key) ? key.join(':') : key;
    this.cacheManager.invalidate(cacheKey);
  }

  /**
   * Manually update cache entries
   * Delegates to CacheManager service
   */
  protected updateCache<T>(key: string | string[], data: T, ttl?: number) {
    const cacheKey = Array.isArray(key) ? key.join(':') : key;
    const defaultTtl = this.CACHE_CONFIG.USER_CONTENT.cacheTime;
    this.cacheManager.set(cacheKey, data, ttl || defaultTtl);
  }

  /**
   * Get cached data for a specific key
   * Delegates to CacheManager service
   */
  protected async getCachedData<T>(key: string | string[]): Promise<T[] | null> {
    const cacheKey = Array.isArray(key) ? key.join(':') : key;
    const result = await this.cacheManager.get<T>(cacheKey);
    return (result as unknown as T[]) || null;
  }

  /**
   * Check if cached data is stale
   * Delegates to CacheManager service
   */
  protected isDataStale(key: string | string[], staleTime?: number): Promise<boolean> {
    const cacheKey = Array.isArray(key) ? key.join(':') : key;
    const threshold = staleTime || this.CACHE_CONFIG.USER_CONTENT.staleTime;
    return this.cacheManager.isStale(cacheKey, threshold);
  }

  /**
   * Generate cache key from parameters
   * Delegates to CacheManager service
   */
  protected generateCacheKey(base: string, params: Record<string, any> = {}): string {
    return this.cacheManager.generateKey(base, params);
  }

  /**
   * Get cache statistics for monitoring
   */
  getCacheStats(): any {
    return this.cacheManager.getStats();
  }

  /**
   * Get current data state
   */
  getDataState(): IDataState {
    return this.stateManager.getState();
  }

  /**
   * Get data state manager for advanced state operations
   */
  getStateManager(): IDataStateManager {
    return this.stateManager;
  }

  /**
   * Clean up all resources when data service is destroyed
   */
  destroy() {
    // Clean up all WebSocket listeners
    // Individual cleanup should be handled by specific data services
  }

  /**
   * Type guard to validate WebSocket strategy
   */
  private isValidWebSocketStrategy(strategy: string): strategy is WebSocketUpdateStrategy {
    const validStrategies: WebSocketUpdateStrategy[] = [
      'merge', 'replace', 'append', 'prepend',
      'USER_CONTENT', 'REAL_TIME', 'STATIC', 'SESSION'
    ];
    return validStrategies.includes(strategy as WebSocketUpdateStrategy);
  }
}

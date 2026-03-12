/**
 * Data Service Module - Public Interfaces
 *
 * Following Black Box Module pattern with clean public API
 * and hidden implementation details.
 */

import type { ICacheProvider } from '@quiet-space/core-caching';
// TODO: Fix core-hooks imports when module is available
// import type { InfiniteQueryOptions } from '@quiet-space/core-hooks';
// import type { MutationOptions } from '@quiet-space/core-hooks';
// import type { QueryOptions } from '@quiet-space/core-hooks';
import type { IWebSocketService } from '@quiet-space/core-websocket';
import type { ICacheManager } from './services/ICacheManager';
import type { IUpdateStrategy } from './services/IUpdateStrategy';
import type { IWebSocketManager } from './services/IWebSocketManager';
import type { IQueryExecutor } from './services/IQueryExecutor';
import type { DataStateManager } from './services/DataStateManager';

// Temporary type definitions until core-hooks module is available
export interface QueryOptions<T = any> {
  enabled?: boolean;
  retry?: boolean | number;
  retryDelay?: number;
  staleTime?: number;
  cacheTime?: number;
  refetchOnWindowFocus?: boolean;
  refetchOnReconnect?: boolean;
  onSuccess?: (data: T) => void;
  onError?: (error: any) => void;
  // Extended properties for data service
  cacheStrategy?: string;
  websocketTopics?: string[];
  updateStrategy?: string;
  fetcher?: (variables?: any) => Promise<T>;
}

export interface MutationOptions<TData, TError, TVariables> {
  fetcher: (variables?: TVariables) => Promise<TData>;
  onSuccess?: (data: TData, variables: TVariables) => void;
  onError?: (error: TError, variables: TVariables) => void;
  onSettled?: (data: TData | undefined, error: TError | null, variables: TVariables) => void;
  retry?: boolean | number;
  retryDelay?: number;
  variables?: TVariables;
  // Extended properties for data service
  optimisticUpdate?: boolean;
  invalidateQueries?: any[];
  websocketEvents?: string[];
}

export interface InfiniteQueryOptions<T = any> extends QueryOptions<T> {
  getNextPageParam?: (lastPage: T, allPages: T[]) => any;
  initialPageParam?: any;
  keepPreviousData?: boolean;
}

/**
 * Data state interface for tracking operation status
 */
export interface IDataState {
  /**
   * Whether the data is currently being loaded
   */
  isLoading: boolean;

  /**
   * Whether the data is currently being fetched (first load)
   */
  isFetching: boolean;

  /**
   * Whether there was an error during the last operation
   */
  isError: boolean;

  /**
   * Whether the data was successfully loaded
   */
  isSuccess: boolean;

  /**
   * Error information if isError is true
   */
  error: Error | null;

  /**
   * Timestamp of the last data update
   */
  lastUpdated: number | null;

  /**
   * Number of times the data has been refetched
   */
  refetchCount: number;
}

/**
 * Extended data state with additional metadata
 */
export interface IDataStateWithMetadata<T = any> extends IDataState {
  /**
   * The actual data payload
   */
  data: T | null;

  /**
   * Additional metadata about the operation
   */
  metadata?: {
    source: 'cache' | 'network' | 'websocket';
    cacheHit: boolean;
    requestDuration: number;
    retryCount: number;
  };
}

/**
 * Data state manager interface for state operations
 */
export interface IDataStateManager {
  /**
   * Get current data state
   */
  getState(): IDataState;

  /**
   * Get data state with data payload
   */
  getStateWithData<T>(): IDataStateWithMetadata<T>;

  /**
   * Set loading state
   */
  setLoading(isFetching?: boolean): void;

  /**
   * Set success state with data
   */
  setSuccess<T>(data: T, metadata?: Partial<IDataStateWithMetadata<T>['metadata']>): void;

  /**
   * Set error state
   */
  setError(error: Error): void;

  /**
   * Reset state to initial
   */
  reset(): void;

  /**
   * Subscribe to state changes
   */
  subscribe(callback: (state: IDataState) => void): () => void;
}

/**
 * Base interface for all data services
 */
export interface IBaseDataService {
  /**
   * Get cache statistics for monitoring
   */
  getCacheStats(): any;

  /**
   * Get current data state
   */
  getDataState(): IDataState;

  /**
   * Get data state manager for advanced state operations
   */
  getStateManager(): IDataStateManager;

  /**
   * Clean up resources when data service is destroyed
   */
  destroy(): void;
}

/**
 * Cache configuration strategies
 */
export interface ICacheConfig {
  REALTIME: {
    staleTime: number;
    cacheTime: number;
    refetchInterval?: number; // Made optional to support all strategies
  };
  USER_CONTENT: {
    staleTime: number;
    cacheTime: number;
    refetchInterval?: number; // Made optional to support all strategies
  };
  STATIC: {
    staleTime: number;
    cacheTime: number;
    refetchInterval?: number; // Made optional to support all strategies
  };
  CRITICAL: {
    staleTime: number;
    cacheTime: number;
    refetchInterval: number; // Required for critical data
  };
}

/**
 * WebSocket update strategies
 */
export type WebSocketUpdateStrategy = 'merge' | 'replace' | 'append' | 'prepend' | 'USER_CONTENT' | 'REAL_TIME' | 'STATIC' | 'SESSION';

/**
 * Extended query options with data service features
 */
export interface IDataServiceQueryOptions<T> extends QueryOptions<T> {
  cacheStrategy?: keyof ICacheConfig;
  websocketTopics?: string[];
  updateStrategy?: WebSocketUpdateStrategy;
}

/**
 * Extended mutation options with data service features
 */
export interface IDataServiceMutationOptions<TData, TError, TVariables> extends MutationOptions<TData, TError, TVariables> {
  invalidateQueries?: string[];
  optimisticUpdateFn?: (cache: ICacheProvider, variables: TVariables) => (() => void) | void;
  websocketEvents?: string[];
}

/**
 * Extended infinite query options with data service features
 */
export interface IDataServiceInfiniteQueryOptions<T> extends InfiniteQueryOptions<T> {
  cacheStrategy?: keyof ICacheConfig;
  websocketTopics?: string[];
}

/**
 * Data service factory options
 */
export interface IDataServiceFactoryOptions {
  cacheManager?: ICacheManager;
  updateStrategy?: IUpdateStrategy;
  webSocketManager?: IWebSocketManager;
  queryExecutor?: IQueryExecutor;
  stateManager?: DataStateManager;
  cache?: ICacheProvider;
  webSocket?: IWebSocketService;
  customCacheConfig?: Partial<ICacheConfig>;
}

/**
 * Repository interface for data service implementations
 */
export interface IDataRepository {
  // Base repository methods - to be extended by specific repositories
  getData?(options: any): Promise<any>;
  createData?(data: any): Promise<any>;
  updateData?(id: string, data: any): Promise<any>;
  deleteData?(id: string): Promise<boolean>;
}

/**
 * Data service statistics
 */
export interface IDataServiceStats {
  cache: any;
  webSocket: {
    connected: boolean;
    subscriptions: number;
    topics: string[];
  };
  performance: {
    averageResponseTime: number;
    requestCount: number;
    errorRate: number;
  };
}

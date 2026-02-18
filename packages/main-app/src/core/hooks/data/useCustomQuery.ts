import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Enterprise-grade query options interface
 */
export interface QueryOptions<T = unknown> {
  enabled?: boolean;
  staleTime?: number;
  cacheTime?: number;
  refetchInterval?: number;
  refetchOnMount?: boolean;
  refetchOnWindowFocus?: boolean;
  retry?: number;
  retryDelay?: number;
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
  onSettled?: (data: T | undefined, error: Error | null) => void;
  select?: (data: unknown) => T;
  initialData?: T;
  placeholderData?: T;
}

/**
 * Query state interface
 */
export interface QueryState<T = unknown> {
  data: T | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isSuccess: boolean;
  isFetching: boolean;
  isRefetching: boolean;
  refetch: () => void;
}

/**
 * Simple cache interface for query caching
 */
interface QueryCache {
  get<T>(key: string): { data: T; timestamp: number } | null;
  set<T>(key: string, value: { data: T; timestamp: number }, ttl: number): void;
  clear(): void;
}

/**
 * In-memory query cache implementation
 */
class SimpleQueryCache implements QueryCache {
  private cache = new Map<string, { data: unknown; timestamp: number; ttl: number }>();

  get<T>(key: string): { data: T; timestamp: number } | null {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return null;
    }

    return { data: item.data as T, timestamp: item.timestamp };
  }

  set<T>(key: string, value: { data: T; timestamp: number }, ttl: number): void {
    this.cache.set(key, { ...value, ttl });
  }

  clear(): void {
    this.cache.clear();
  }
}

// Global cache instance
const queryCache = new SimpleQueryCache();

/**
 * Custom query hook for enterprise applications
 * 
 * Provides a React Query-like interface with enterprise features:
 * - Simple caching integration
 * - Error handling and retry logic
 * - Performance optimizations
 */
export function useCustomQuery<T = unknown>(
  queryKey: string[],
  queryFn: () => Promise<T>,
  options: QueryOptions<T> = {}
): QueryState<T> {
  const {
    enabled = true,
    staleTime = 5 * 60 * 1000, // 5 minutes
    cacheTime = 10 * 60 * 1000, // 10 minutes
    refetchInterval,
    refetchOnMount = true,
    refetchOnWindowFocus = true,
    retry = 3,
    retryDelay = 1000,
    onSuccess,
    onError,
    onSettled,
    select,
    initialData,
    placeholderData
  } = options;

  // State management
  const [state, setState] = useState<QueryState<T>>({
    data: initialData,
    isLoading: enabled,
    isError: false,
    error: null,
    isSuccess: false,
    isFetching: enabled,
    isRefetching: false,
    refetch: () => { }
  });

  // Refs for tracking
  const mountedRef = useRef(true);
  const retryCountRef = useRef(0);
  const lastFetchTimeRef = useRef(0);

  // Execute query function
  const executeQuery = useCallback(async (isRefetch = false) => {
    if (!enabled || !mountedRef.current) return;

    setState(prev => ({
      ...prev,
      isLoading: !isRefetch,
      isFetching: true,
      isRefetching: isRefetch,
      isError: false,
      error: null
    }));

    try {
      // Check cache first
      const cacheKey = queryKey.join(':');
      const cached = queryCache.get(cacheKey);

      if (cached && !isRefetch && (Date.now() - cached.timestamp) < staleTime) {
        const data = select ? select(cached.data) : cached.data;

        setState(prev => ({
          ...prev,
          data: data as T,
          isLoading: false,
          isFetching: false,
          isRefetching: false,
          isSuccess: true
        }));

        onSuccess?.(data as T);
        onSettled?.(data as T, null);
        return;
      }

      // Fetch fresh data
      const result = await queryFn();
      const processedData = select ? select(result) : result;

      // Update cache
      queryCache.set(cacheKey, {
        data: result,
        timestamp: Date.now()
      }, cacheTime);

      // Update state
      if (mountedRef.current) {
        setState(prev => ({
          ...prev,
          data: processedData,
          isLoading: false,
          isFetching: false,
          isRefetching: false,
          isSuccess: true
        }));

        retryCountRef.current = 0;
        onSuccess?.(processedData);
        onSettled?.(processedData, null);
      }
    } catch (error) {
      if (!mountedRef.current) return;

      const err = error instanceof Error ? error : new Error(String(error));

      // Retry logic
      if (retryCountRef.current < retry) {
        retryCountRef.current++;
        setTimeout(() => executeQuery(isRefetch), retryDelay * retryCountRef.current);
        return;
      }

      setState(prev => ({
        ...prev,
        isLoading: false,
        isFetching: false,
        isRefetching: false,
        isError: true,
        error: err,
        data: placeholderData
      }));

      onError?.(err);
      onSettled?.(undefined, err);
    }
  }, [enabled, queryKey, queryFn, staleTime, cacheTime, retry, retryDelay, onSuccess, onError, onSettled, select, placeholderData]);

  // Refetch function
  const refetch = useCallback(() => {
    lastFetchTimeRef.current = Date.now();
    executeQuery(true);
  }, [executeQuery]);

  // Initial fetch
  useEffect(() => {
    if (enabled && refetchOnMount) {
      executeQuery();
    }
  }, [enabled, refetchOnMount, executeQuery]);

  // Refetch interval
  useEffect(() => {
    if (!refetchInterval || !enabled) return;

    const interval = setInterval(() => {
      executeQuery();
    }, refetchInterval);

    return () => clearInterval(interval);
  }, [refetchInterval, enabled, executeQuery]);

  // Window focus refetch
  useEffect(() => {
    if (!refetchOnWindowFocus || !enabled) return;

    const handleFocus = () => {
      if (Date.now() - lastFetchTimeRef.current > staleTime) {
        executeQuery();
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [refetchOnWindowFocus, staleTime, executeQuery, enabled]);

  // Cleanup
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  return {
    ...state,
    refetch
  };
}

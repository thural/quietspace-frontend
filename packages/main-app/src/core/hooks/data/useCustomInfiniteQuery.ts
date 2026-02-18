import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Infinite query page interface
 */
export interface InfiniteQueryPage<T = unknown> {
  data: T[];
  pageParam: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  isFetchingNextPage: boolean;
  isFetchingPreviousPage: boolean;
}

/**
 * Enterprise-grade infinite query options interface
 */
export interface InfiniteQueryOptions<T = unknown> {
  enabled?: boolean;
  staleTime?: number;
  cacheTime?: number;
  refetchInterval?: number;
  refetchOnMount?: boolean;
  refetchOnWindowFocus?: boolean;
  retry?: number;
  retryDelay?: number;
  onSuccess?: (data: InfiniteQueryPage<T>) => void;
  onError?: (error: Error) => void;
  onSettled?: (data: InfiniteQueryPage<T> | undefined, error: Error | null) => void;
  select?: (data: unknown) => InfiniteQueryPage<T>;
  initialData?: InfiniteQueryPage<T>;
  placeholderData?: InfiniteQueryPage<T>;
}

/**
 * Infinite query state interface
 */
export interface InfiniteQueryState<T = unknown> {
  data: InfiniteQueryPage<T> | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isSuccess: boolean;
  isFetching: boolean;
  isFetchingNextPage: boolean;
  isFetchingPreviousPage: boolean;
  hasNextPage: boolean | undefined;
  hasPreviousPage: boolean | undefined;
  refetch: () => void;
  fetchNextPage: () => void;
  fetchPreviousPage: () => void;
}

/**
 * Simple cache interface for infinite query caching
 */
interface InfiniteQueryCache {
  get<T>(key: string): { data: InfiniteQueryPage<T>; timestamp: number } | null;
  set<T>(key: string, value: { data: InfiniteQueryPage<T>; timestamp: number }, ttl: number): void;
  clear(): void;
}

/**
 * In-memory infinite query cache implementation
 */
class SimpleInfiniteQueryCache implements InfiniteQueryCache {
  private cache = new Map<string, { data: unknown; timestamp: number; ttl: number }>();

  get<T>(key: string): { data: InfiniteQueryPage<T>; timestamp: number } | null {
    const item = this.cache.get(key);
    if (!item) return null;
    
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return { data: item.data as InfiniteQueryPage<T>, timestamp: item.timestamp };
  }

  set<T>(key: string, value: { data: InfiniteQueryPage<T>; timestamp: number }, ttl: number): void {
    this.cache.set(key, { ...value, ttl });
  }

  clear(): void {
    this.cache.clear();
  }
}

// Global cache instance
const infiniteQueryCache = new SimpleInfiniteQueryCache();

/**
 * Custom infinite query hook for enterprise applications
 * 
 * Provides a React Query-like interface for infinite scrolling with enterprise features:
 * - Simple caching integration
 * - Error handling and retry logic
 * - Performance optimizations
 * - Next/Previous page navigation
 */
export function useCustomInfiniteQuery<T = unknown>(
  queryKey: string[],
  queryFn: (pageParam: number) => Promise<InfiniteQueryPage<T>>,
  options: InfiniteQueryOptions<T> = {}
): InfiniteQueryState<T> {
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
  const [state, setState] = useState<InfiniteQueryState<T>>(() => ({
    data: initialData,
    isLoading: enabled,
    isError: false,
    error: null,
    isSuccess: false,
    isFetching: enabled,
    isFetchingNextPage: false,
    isFetchingPreviousPage: false,
    hasNextPage: undefined,
    hasPreviousPage: undefined,
    refetch: () => {},
    fetchNextPage: () => {},
    fetchPreviousPage: () => {}
  }));

  // Refs for tracking
  const mountedRef = useRef(true);
  const retryCountRef = useRef(0);
  const lastFetchTimeRef = useRef(0);
  const pageParamRef = useRef(1);

  // Execute query function
  const executeQuery = useCallback(async (pageParam?: number, direction?: 'next' | 'previous') => {
    if (!enabled || !mountedRef.current) return;

    const isRefetch = !direction;
    const isFetchingNext = direction === 'next';
    const isFetchingPrevious = direction === 'previous';

    setState(prev => ({
      ...prev,
      isLoading: !isRefetch,
      isFetching: true,
      isFetchingNextPage: isFetchingNext,
      isFetchingPreviousPage: isFetchingPrevious,
      isError: false,
      error: null
    }));

    try {
      // Check cache first (only for initial fetch)
      if (isRefetch) {
        const cacheKey = queryKey.join(':');
        const cached = infiniteQueryCache.get<T>(cacheKey);
        
        if (cached && (Date.now() - cached.timestamp) < staleTime) {
          const data = select ? select(cached.data) : cached.data;
          
          setState(prev => ({
            ...prev,
            data,
            isLoading: false,
            isFetching: false,
            isFetchingNextPage: false,
            isFetchingPreviousPage: false,
            isSuccess: true,
            hasNextPage: data.hasNextPage,
            hasPreviousPage: data.hasPreviousPage
          }));
          
          onSuccess?.(data);
          onSettled?.(data, null);
          return;
        }
      }

      // Fetch fresh data
      const result = await queryFn(pageParam || pageParamRef.current);
      const processedData = select ? select(result) : result;

      // Update cache (only for initial fetch)
      if (isRefetch) {
        const cacheKey = queryKey.join(':');
        infiniteQueryCache.set(cacheKey, {
          data: result,
          timestamp: Date.now()
        }, cacheTime);
      }

      // Update state
      if (mountedRef.current) {
        setState(prev => ({
          ...prev,
          data: processedData,
          isLoading: false,
          isFetching: false,
          isFetchingNextPage: false,
          isFetchingPreviousPage: false,
          isSuccess: true,
          hasNextPage: processedData.hasNextPage,
          hasPreviousPage: processedData.hasPreviousPage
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
        setTimeout(() => executeQuery(pageParam, direction), retryDelay * retryCountRef.current);
        return;
      }

      setState(prev => ({
        ...prev,
        isLoading: false,
        isFetching: false,
        isFetchingNextPage: false,
        isFetchingPreviousPage: false,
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
    pageParamRef.current = 1;
    executeQuery();
  }, [executeQuery]);

  // Fetch next page
  const fetchNextPage = useCallback(() => {
    if (state.data?.hasNextPage) {
      pageParamRef.current = (state.data.pageParam || 1) + 1;
      executeQuery(pageParamRef.current, 'next');
    }
  }, [state.data, executeQuery]);

  // Fetch previous page
  const fetchPreviousPage = useCallback(() => {
    if (state.data?.hasPreviousPage && (state.data.pageParam || 1) > 1) {
      pageParamRef.current = (state.data.pageParam || 1) - 1;
      executeQuery(pageParamRef.current, 'previous');
    }
  }, [state.data, executeQuery]);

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
    refetch,
    fetchNextPage,
    fetchPreviousPage
  };
}

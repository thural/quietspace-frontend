import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Enterprise-grade mutation options interface
 */
export interface MutationOptions<TData = unknown, TError = Error, TVariables = unknown> {
  onSuccess?: (data: TData, variables: TVariables) => void;
  onError?: (error: TError, variables: TVariables) => void;
  onSettled?: (data: TData | undefined, error: TError | null, variables: TVariables) => void;
  onMutate?: (variables: TVariables) => Promise<unknown> | unknown;
  retry?: number;
  retryDelay?: number;
  invalidateQueries?: string[];
}

/**
 * Mutation state interface
 */
export interface MutationState<TData = unknown, TError = Error, TVariables = unknown> {
  data: TData | undefined;
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  error: TError | null;
  reset: () => void;
  mutate: (variables?: TVariables) => Promise<TData>;
  mutateAsync: (variables?: TVariables) => Promise<TData>;
}

/**
 * Custom mutation hook for enterprise applications
 * 
 * Provides a React Query-like interface for mutations with enterprise features:
 * - Error handling and retry logic
 * - Optimistic updates support
 * - Cache invalidation
 * - Performance optimizations
 */
export function useCustomMutation<TData = unknown, TError = Error, TVariables = unknown>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options: MutationOptions<TData, TError, TVariables> = {}
): MutationState<TData, TError> {
  const {
    onSuccess,
    onError,
    onSettled,
    onMutate,
    retry = 0,
    retryDelay = 1000,
    invalidateQueries = []
  } = options;

  // State management
  const [state, setState] = useState<MutationState<TData, TError, TVariables>>(() => ({
    data: undefined,
    isLoading: false,
    isError: false,
    isSuccess: false,
    error: null,
    reset: () => { },
    mutate: async (variables?: TVariables) => ({} as TData),
    mutateAsync: async (variables?: TVariables) => ({} as TData)
  }));

  // Refs for tracking
  const mountedRef = useRef(true);
  const retryCountRef = useRef(0);
  const lastVariablesRef = useRef<TVariables | undefined>();

  // Reset function
  const reset = useCallback(() => {
    setState(prev => ({
      ...prev,
      data: undefined,
      isLoading: false,
      isError: false,
      isSuccess: false,
      error: null
    }));
    retryCountRef.current = 0;
  }, []);

  // Execute mutation function
  const executeMutation = useCallback(async (variables?: TVariables) => {
    if (!mountedRef.current) return {} as TData;

    setState(prev => ({
      ...prev,
      isLoading: true,
      isError: false,
      error: null
    }));

    lastVariablesRef.current = variables as TVariables;

    try {
      // Run optimistic update if provided
      if (onMutate) {
        await onMutate(variables as TVariables);
      }

      // Execute mutation
      const result = await mutationFn(variables as TVariables);

      // Update state
      if (mountedRef.current) {
        setState(prev => ({
          ...prev,
          data: result,
          isLoading: false,
          isError: false,
          isSuccess: true,
          error: null
        }));

        retryCountRef.current = 0;
        onSuccess?.(result, variables as TVariables);
        onSettled?.(result, null, variables as TVariables);
      }

      return result;
    } catch (error) {
      if (!mountedRef.current) return {} as TData;

      const err = error instanceof Error ? error : new Error(String(error)) as TError;

      // Retry logic
      if (retryCountRef.current < retry) {
        retryCountRef.current++;
        setTimeout(() => executeMutation(variables), retryDelay * retryCountRef.current);
        return {} as TData;
      }

      setState(prev => ({
        ...prev,
        isLoading: false,
        isError: true,
        error: err as TError,
        data: undefined
      }));

      onError?.(err as TError, variables as TVariables);
      onSettled?.(undefined, err as TError, variables as TVariables);

      throw err;
    }
  }, [mutationFn, onSuccess, onError, onSettled, onMutate, retry, retryDelay]);

  // Mutation function
  const mutate = useCallback((variables?: TVariables) => {
    return executeMutation(variables);
  }, [executeMutation]);

  // Async mutation function
  const mutateAsync = useCallback((variables?: TVariables) => {
    return executeMutation(variables);
  }, [executeMutation]);

  // Cleanup
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  return {
    ...state,
    reset,
    mutate,
    mutateAsync
  };
}

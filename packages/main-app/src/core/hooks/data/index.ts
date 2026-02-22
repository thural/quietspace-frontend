/**
 * Data Hooks Index
 * 
 * Exports all data-related hooks for React integration.
 */

export { useCustomQuery } from './useCustomQuery';
export { useCustomMutation } from './useCustomMutation';
export { useCustomInfiniteQuery } from './useCustomInfiniteQuery';

export type { QueryOptions, QueryState } from './useCustomQuery';
export type { MutationOptions, MutationState } from './useCustomMutation';
export type { InfiniteQueryOptions, InfiniteQueryState, InfiniteQueryPage } from './useCustomInfiniteQuery';

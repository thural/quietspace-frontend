/**
 * Main App Core Hooks Index
 * 
 * Exports all React hooks for integration with core modules.
 */

// Authentication hooks
export { useFeatureAuth, useReactiveFeatureAuth, useEnterpriseAuth } from './authentication';
export { default } from './authentication';

// Data service hooks
export { useCustomQuery, useCustomMutation, useCustomInfiniteQuery } from './data';

// Dependency injection hooks
export { useDIContainer, useDIContext, DIProvider, ReactDIContext } from './di';

// Type exports
export type { QueryOptions, QueryState } from './data';
export type { MutationOptions, MutationState } from './data';
export type { InfiniteQueryOptions, InfiniteQueryState, InfiniteQueryPage } from './data';

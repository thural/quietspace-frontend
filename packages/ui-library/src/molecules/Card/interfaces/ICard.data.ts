/**
 * Data Card Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type {
    IStateConfig,
    ILoadingConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseCardProps } from './ICard.base';

/**
 * Data state object provided by external service
 * Completely decoupled from data logic
 */
export interface ICardDataState {
  /** Current loading state */
  isLoading?: boolean;
  
  /** Error state from external service */
  error?: string | null;
  
  /** Data object from external service */
  data?: any;
  
  /** Retry count for retry logic */
  retryCount?: number;
  
  /** Whether auto-refresh is active */
  isAutoRefreshing?: boolean;
}

/**
 * Data fetching callback function signature
 * Completely abstract - can be any function from any service
 */
export type CardDataFetchCallback = () => Promise<any> | void;

/**
 * Data Card Component Props - Single Responsibility: Data-Aware Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseCardProps with abstract data capabilities
 * - IBaseCardProps: All display functionality including state, accessibility, and icon config
 * - IStateConfig: Additional state management for data display
 * - ILoadingConfig: Loading behavior configuration
 * - Component-specific: onDataFetch, dataState, data, auto-refresh, retry logic
 */
export interface IDataCardProps extends
    IBaseCardProps,
    IStateConfig,
    ILoadingConfig {
    // Inherits ALL state functionality from generalized interfaces
    // Inherits ALL loading functionality from ILoadingConfig

    // Component-specific data extensions (fully decoupled)
    /** Data fetching callback - completely abstract function from external service */
    onDataFetch?: CardDataFetchCallback;

    /** Data state object provided by external service */
    dataState?: ICardDataState;

    /** Optional data object for display purposes */
    data?: any;

    /** Whether to auto-refresh (external service handles timing) */
    autoRefresh?: boolean;

    /** Auto-refresh interval in milliseconds (external service handles execution) */
    refreshInterval?: number;

    /** Whether to retry on error (external service handles retry logic) */
    retryOnError?: boolean;

    /** Maximum retry attempts (external service handles retry count) */
    maxRetries?: number;

    /** Retry delay in milliseconds (external service handles retry timing) */
    retryDelay?: number;

    /** Whether to show retry button when error occurs */
    showRetryButton?: boolean;

    /** Retry callback - external service handles retry logic */
    onRetry?: () => void;

    /** Data update callback - called when external data changes */
    onDataUpdate?: (data: any) => void;

    /** Data success callback - called when fetch succeeds */
    onDataSuccess?: (data: any) => void;

    /** Data error callback - called when fetch fails */
    onDataError?: (error: string) => void;

    /** Data fetch start callback - called when fetch begins */
    onDataFetchStart?: () => void;

    /** Data fetch complete callback - called when fetch ends */
    onDataFetchComplete?: () => void;

    /** Whether to disable card during data loading */
    disableOnDataLoading?: boolean;

    /** Whether to show loading state during data fetch */
    showDataLoading?: boolean;

    /** Custom loading indicator for data operations */
    dataLoadingIndicator?: 'spinner' | 'skeleton' | 'pulse' | 'overlay' | 'custom';

    /** Custom error message display */
    showDataError?: boolean;

    /** Whether to fetch data on card click */
    fetchOnClick?: boolean;

    /** Whether to fetch data on component mount */
    fetchOnMount?: boolean;

    /** Whether to fetch data on card hover */
    fetchOnHover?: boolean;

    /** Data transformation function */
    transformData?: (rawData: any) => any;

    /** Whether to cache fetched data */
    cacheData?: boolean;

    /** Cache timeout in milliseconds */
    cacheTimeout?: number;

    /** Whether to show data freshness indicator */
    showFreshnessIndicator?: boolean;

    /** Freshness threshold in milliseconds */
    freshnessThreshold?: number;

    /** Custom data rendering function */
    renderData?: (data: any) => ReactNode;

    /** Custom error rendering function */
    renderError?: (error: string) => ReactNode;

    /** Custom loading rendering function */
    renderLoading?: () => ReactNode;

    /** Whether to animate data changes */
    animateDataChanges?: boolean;

    /** Data change animation duration in milliseconds */
    dataChangeAnimationDuration?: number;
}

/**
 * Data Button Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    ILoadingConfig,
    IStateConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseButtonProps } from './IButton.base';

/**
 * Data state object provided by external service
 * Completely decoupled from fetching logic
 */
export interface IDataState {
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
export type DataFetchCallback = () => Promise<any> | void;

/**
 * Data Button Component Props - Single Responsibility: Data-Aware Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseButtonProps with abstract data capabilities
 * - IBaseButtonProps: All display functionality including state and accessibility
 * - IStateConfig: Additional state management for data display
 * - ILoadingConfig: Loading behavior configuration
 * - Component-specific: onDataFetch, dataState, data, autoRefresh, retry logic
 */
export interface IDataButtonProps extends
    IBaseButtonProps,
    IStateConfig,
    ILoadingConfig {
    // Inherits ALL state functionality from generalized interfaces
    // Inherits ALL loading functionality from ILoadingConfig

    // Component-specific data extensions (fully decoupled)
    /** Data fetching callback - completely abstract function from external service */
    onDataFetch?: DataFetchCallback;

    /** Data state object provided by external service */
    dataState?: IDataState;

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

    /** Whether to disable button during data loading */
    disableOnDataLoading?: boolean;

    /** Whether to show loading state during data fetch */
    showDataLoading?: boolean;

    /** Custom loading indicator for data operations */
    dataLoadingIndicator?: 'spinner' | 'dots' | 'pulse' | 'skeleton' | 'custom';

    /** Custom error message display */
    showDataError?: boolean;

    /** Whether to fetch data on button click */
    fetchOnClick?: boolean;

    /** Whether to fetch data on component mount */
    fetchOnMount?: boolean;
}

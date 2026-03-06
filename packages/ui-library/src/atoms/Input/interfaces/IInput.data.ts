/**
 * Data Input Component Interface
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
import type { IBaseInputProps } from './IInput.base';

/**
 * Data state object provided by external service
 * Completely decoupled from data logic
 */
export interface IInputDataState {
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
export type InputDataFetchCallback = (value: string | number) => Promise<any> | void;

/**
 * Data Input Component Props - Single Responsibility: Data-Aware Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseInputProps with abstract data capabilities
 * - IBaseInputProps: All display functionality including state, accessibility, and icon config
 * - IStateConfig: Additional state management for data display
 * - ILoadingConfig: Loading behavior configuration
 * - Component-specific: onDataFetch, dataState, data, auto-refresh, suggestions
 */
export interface IDataInputProps extends
    IBaseInputProps,
    IStateConfig,
    ILoadingConfig {
    // Inherits ALL state functionality from generalized interfaces
    // Inherits ALL loading functionality from ILoadingConfig

    // Component-specific data extensions (fully decoupled)
    /** Data fetching callback - completely abstract function from external service */
    onDataFetch?: InputDataFetchCallback;

    /** Data state object provided by external service */
    dataState?: IInputDataState;

    /** Optional data object for display purposes */
    data?: any;

    /** Whether to auto-fetch data on value change */
    autoFetch?: boolean;

    /** Auto-fetch debounce time in milliseconds */
    autoFetchDebounce?: number;

    /** Whether to show suggestions from external service */
    showSuggestions?: boolean;

    /** Suggestions data from external service */
    suggestions?: string[];

    /** Whether to show loading state during data fetch */
    showDataLoading?: boolean;

    /** Whether to disable input during data loading */
    disableOnDataLoading?: boolean;

    /** Custom loading indicator for data operations */
    dataLoadingIndicator?: 'spinner' | 'dots' | 'pulse' | 'skeleton' | 'custom';

    /** Custom error message display */
    showDataError?: boolean;

    /** Whether to fetch data on input focus */
    fetchOnFocus?: boolean;

    /** Whether to fetch data on input blur */
    fetchOnBlur?: boolean;

    /** Whether to fetch data on input change */
    fetchOnChange?: boolean;

    /** Minimum characters before fetching data */
    minFetchLength?: number;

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

    /** Suggestion selection callback */
    onSuggestionSelect?: (suggestion: string) => void;

    /** Whether to show retry button when error occurs */
    showRetryButton?: boolean;

    /** Retry callback - external service handles retry logic */
    onRetry?: () => void;

    /** Whether to cache fetched data */
    cacheData?: boolean;

    /** Cache timeout in milliseconds */
    cacheTimeout?: number;

    /** Whether to clear cache on new input */
    clearCacheOnNewInput?: boolean;
}

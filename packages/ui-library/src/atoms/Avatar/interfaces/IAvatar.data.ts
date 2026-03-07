/**
 * Data Avatar Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IStateConfig,
    ILoadingConfig,
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseAvatarProps } from './IAvatar.base';
import type { IBaseAvatarState } from '../Avatar.base';

/**
 * Avatar data state object provided by external service
 * Completely decoupled from data logic
 */
export interface IAvatarDataState {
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
export type AvatarDataFetchCallback = () => Promise<any> | void;

/**
 * Data Avatar Component Props - Single Responsibility: Data-Aware Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseAvatarProps with abstract data capabilities
 * - IBaseAvatarProps: All display functionality including state, accessibility, and icon config
 * - IStateConfig: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
 * - ILoadingConfig: loading, showLoading, loadingText, loadingIndicator, onLoadingStart, onLoadingComplete
 * - IClickInteractionConfig: clickAnimation, preventDefault, stopPropagation, debounceMs, throttleMs
 * - Component-specific: Abstract data callbacks for enterprise decoupling
 */
export interface IDataAvatarProps extends
    IBaseAvatarProps,
    IStateConfig,
    ILoadingConfig,
    IClickInteractionConfig {
    // Inherits ALL display functionality from IBaseAvatarProps
    // Inherits ALL state functionality from IStateConfig
    // Inherits ALL loading functionality from ILoadingConfig

    // Abstract data callbacks - Enterprise Decoupling Pattern
    /** Data fetching callback - completely abstract */
    onDataFetch?: AvatarDataFetchCallback;

    /** Data fetch start callback */
    onDataFetchStart?: () => void;

    /** Data fetch complete callback */
    onDataFetchComplete?: () => void;

    /** Data success callback */
    onDataSuccess?: (data: any) => void;

    /** Data error callback */
    onDataError?: (error: string) => void;

    /** Data update callback */
    onDataUpdate?: (data: any) => void;

    /** Data state change callback */
    onDataStateChange?: (dataState: IAvatarDataState) => void;

    /** Retry callback */
    onRetry?: () => void;

    /** Error callback */
    onError?: (error: string) => void;

    // External data state - Enterprise Pattern
    /** External data state object */
    dataState?: IAvatarDataState;

    /** Direct data prop */
    data?: any;

    /** Error prop */
    error?: string | null;

    // Data fetching configuration
    /** Whether to fetch data on mount */
    fetchOnMount?: boolean;

    /** Whether to auto-refresh data */
    autoRefresh?: boolean;

    /** Auto-refresh interval in milliseconds */
    refreshInterval?: number;

    /** Whether to retry on error */
    retryOnError?: boolean;

    /** Maximum retry attempts */
    maxRetries?: number;

    /** Retry delay in milliseconds */
    retryDelay?: number;

    // Data caching and performance
    /** Whether to cache data */
    cacheData?: boolean;

    /** Cache timeout in milliseconds */
    cacheTimeout?: number;

    /** Whether to disable component during data loading */
    disableOnDataLoading?: boolean;

    /** Whether to show data loading indicator */
    showDataLoading?: boolean;

    /** Data loading indicator type */
    dataLoadingIndicator?: 'spinner' | 'skeleton' | 'pulse' | 'overlay' | 'custom';

    /** Whether to show data error */
    showDataError?: boolean;

    /** Whether to show retry button */
    showRetryButton?: boolean;

    // Data transformation and processing
    /** Data transformation function */
    transformData?: (data: any) => any;

    /** Data validation function */
    validateData?: (data: any) => boolean;

    /** Data formatting function */
    formatData?: (data: any) => string;

    /** Custom data renderer */
    renderData?: (data: any) => ReactNode;

    /** Custom loading renderer */
    renderLoading?: () => ReactNode;

    /** Custom error renderer */
    renderError?: (error: string) => ReactNode;

    // Override theme for proper typing
    theme: ThemeTokens;
}

/**
 * Data Avatar Component State - Extension
 * Following hybrid architecture: Extend base state with data-specific features
 */
export interface IDataAvatarState extends IBaseAvatarState {
    /** Whether data fetching is in progress */
    isDataLoading: boolean;

    /** Data cache for performance */
    dataCache: Map<string, any>;

    /** Cache timestamps */
    cacheTimestamps: Map<string, number>;

    /** Last data fetch timestamp */
    lastFetchTime?: number;

    /** Current data being processed */
    currentData?: any;

    /** Current error being displayed */
    currentError?: string | null;

    /** Retry attempt count */
    retryCount: number;
}

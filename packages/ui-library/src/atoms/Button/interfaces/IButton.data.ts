/**
 * Data Button Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
    IStateConfig,
    ILoadingConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseButtonProps } from './IButton.base';

/**
 * Data Button Component Props - Single Responsibility: Data-Driven Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseButtonProps with data capabilities
 * - IBaseButtonProps: All display functionality including state and accessibility
 * - IStateConfig: state, active, disabled, readonly, visible, error, success, warning, info, onStateChange
 * - ILoadingConfig: isLoading, loadingText, loadingIndicator, showOverlay, disableInteractions, timeout, onLoadingStart, onLoadingEnd
 * - Component-specific: dataSource, autoRefresh, refreshInterval, onDataUpdate, data, dataError
 */
export interface IDataButtonProps extends
    IBaseButtonProps,
    IStateConfig,
    ILoadingConfig {
    // Inherits ALL state functionality from generalized interfaces
    // Inherits ALL loading functionality from ILoadingConfig

    // Component-specific data extensions
    /** Data source URL or endpoint */
    dataSource?: string;

    /** Whether to auto-refresh data */
    autoRefresh?: boolean;

    /** Refresh interval in milliseconds */
    refreshInterval?: number;

    /** Data update callback */
    onDataUpdate?: (data: any) => void;

    /** Current data */
    data?: any;

    /** Data error */
    dataError?: string | null;

    /** Whether to fetch data on mount */
    fetchOnMount?: boolean;

    /** Data fetch method */
    fetchMethod?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

    /** Request headers */
    headers?: Record<string, string>;

    /** Request body */
    body?: any;

    /** Data transformation function */
    transformData?: (rawData: any) => any;

    /** Whether to show loading state during data fetch */
    showDataLoading?: boolean;

    /** Whether to disable button during data fetch */
    disableOnDataLoading?: boolean;

    /** Data fetch success callback */
    onDataSuccess?: (data: any) => void;

    /** Data fetch error callback */
    onDataError?: (error: Error) => void;

    /** Data fetch start callback */
    onDataFetchStart?: () => void;

    /** Data fetch complete callback */
    onDataFetchComplete?: () => void;

    /** Whether to retry on error */
    retryOnError?: boolean;

    /** Maximum retry attempts */
    maxRetries?: number;

    /** Retry delay in milliseconds */
    retryDelay?: number;

    /** Retry callback */
    onRetry?: (attempt: number) => void;
}

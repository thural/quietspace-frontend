/**
 * Data Card Component - Data Extension
 * 
 * Following hybrid component architecture principles:
 * - Extends BaseCard for universal functionality
 * - Adds data-specific state and behavior
 * - Uses generic inheritance with zero type casting
 * - Reuses base functionality through super calls
 * - Enterprise data decoupling with abstract callbacks
 * - Perfect type safety throughout
 * 
 * Data Features Added:
 * - State: isDataLoading, dataCache, cacheTimestamps, lastFetchTime
 * - Logic: Data fetching, caching, retry logic, freshness tracking
 * - UI: Loading indicators, error messages, freshness indicators
 * - Events: Data callbacks, retry handling, transformation
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Final Hybrid Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseCard, type IBaseCardState } from './Card.base';
import type { IDataCardProps, ICardDataState, CardDataFetchCallback } from './interfaces/ICard.data';

/**
 * Data Card Component State - Extension
 * Following hybrid architecture: Extend base state with data-specific features
 */
export interface IDataCardState extends IBaseCardState {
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

/**
 * Data Card Component - Data Extension (Generic)
 * Following hybrid architecture: Generic inheritance with zero type casting
 */
export class DataCard extends BaseCard<IDataCardProps, IDataCardState> {
    static displayName = 'DataCard';

    private fetchTimeoutId: NodeJS.Timeout | null = null;
    private retryTimeoutId: NodeJS.Timeout | null = null;

    /**
     * Extended state initialization
     * Following hybrid architecture: Merge with super.getInitialState()
     */
    protected getInitialState(): Partial<IDataCardState> {
        return {
            ...super.getInitialState(), // ✅ Reuse base state
            isDataLoading: false,
            dataCache: new Map(),
            cacheTimestamps: new Map(),
            retryCount: 0
        };
    }

    /**
     * Component did mount for initial data fetch
     * Following hybrid architecture: Handle mount-time data fetching
     */
    public componentDidMount(): void {
        super.componentDidMount?.();

        const { fetchOnMount = false, onDataFetch } = this.props; // ✅ Properly typed!

        if (fetchOnMount === true && onDataFetch) {
            this.executeDataFetch();
        }
    }

    /**
     * Component will unmount cleanup
     * Following hybrid architecture: Proper cleanup
     */
    public componentWillUnmount(): void {
        if (this.fetchTimeoutId) {
            clearTimeout(this.fetchTimeoutId);
            this.fetchTimeoutId = null;
        }

        if (this.retryTimeoutId) {
            clearTimeout(this.retryTimeoutId);
            this.retryTimeoutId = null;
        }

        super.componentWillUnmount?.();
    }

    /**
     * Component did update for prop changes
     * Following hybrid architecture: Handle external data changes
     */
    public componentDidUpdate(prevProps: IDataCardProps, prevState: IDataCardState): void {
        const { dataState, data, autoRefresh, refreshInterval } = this.props; // ✅ Properly typed!

        // Handle external data state changes
        if (dataState !== prevProps.dataState) {
            this.handleExternalDataStateChange(dataState);
        }

        // Handle direct data prop changes
        if (data !== prevProps.data && data !== undefined) {
            this.handleExternalDataChange(data);
        }

        // Handle auto-refresh changes
        if (autoRefresh !== prevProps.autoRefresh) {
            this.handleAutoRefreshChange(autoRefresh === true ? autoRefresh : false, refreshInterval);
        }
    }

    /**
     * Handle external data state changes
     * Following hybrid architecture: External state management
     */
    private handleExternalDataStateChange = (dataState: ICardDataState | undefined): void => {
        if (!dataState) return;

        const { isLoading, error, data: externalData, retryCount } = dataState; // ✅ Properly typed!

        // Update internal state based on external state
        this.setState({
            isDataLoading: isLoading ?? false,
            currentData: externalData,
            currentError: error,
            retryCount: retryCount ?? 0
        }); // ✅ Automatically typed!

        // Call appropriate callbacks
        if (error && this.props.onDataError) {
            this.props.onDataError(error);
        }

        if (externalData && this.props.onDataSuccess) {
            this.props.onDataSuccess(externalData);
        }

        if (externalData && this.props.onDataUpdate) {
            this.props.onDataUpdate(externalData);
        }
    };

    /**
     * Handle external data changes
     * Following hybrid architecture: Direct data prop changes
     */
    private handleExternalDataChange = (data: any): void => {
        const { onDataUpdate, onDataSuccess, transformData } = this.props; // ✅ Properly typed!

        // Transform data if transformation function provided
        const processedData = transformData ? transformData(data) : data;

        // Update internal state
        this.setState({
            currentData: processedData,
            currentError: null,
            lastFetchTime: Date.now()
        }); // ✅ Automatically typed!

        // Call appropriate callbacks
        if (onDataSuccess) {
            onDataSuccess(processedData);
        }

        if (onDataUpdate) {
            onDataUpdate(processedData);
        }
    };

    /**
     * Handle auto-refresh changes
     * Following hybrid architecture: Auto-refresh management
     */
    private handleAutoRefreshChange = (autoRefresh: boolean, refreshInterval?: number): void => {
        // Clear existing interval
        if (this.fetchTimeoutId) {
            clearInterval(this.fetchTimeoutId);
            this.fetchTimeoutId = null;
        }

        // Set up new interval if auto-refresh is enabled
        if (autoRefresh && refreshInterval && this.props.onDataFetch) {
            this.fetchTimeoutId = setInterval(() => {
                this.executeDataFetch();
            }, refreshInterval);
        }
    };

    /**
     * Execute data fetch using abstract callback
     * Following hybrid architecture: Enterprise data decoupling
     */
    private executeDataFetch = async (): Promise<void> => {
        const {
            onDataFetch,
            onDataFetchStart,
            onDataFetchComplete,
            onDataSuccess,
            onDataError,
            onDataUpdate,
            showDataLoading = true,
            disableOnDataLoading = false,
            cacheData = false,
            cacheTimeout = 300000, // 5 minutes default
            transformData
        } = this.props; // ✅ Properly typed!

        if (!onDataFetch) return;

        // Call fetch start callback
        if (onDataFetchStart) {
            onDataFetchStart();
        }

        // Update internal loading state
        if (showDataLoading) {
            this.setState({
                isDataLoading: true,
                isDisabled: disableOnDataLoading ? true : this.state.isDisabled
            }); // ✅ Automatically typed!
        }

        try {
            // Execute abstract callback - completely decoupled
            const result = await onDataFetch();

            // Transform data if transformation function provided
            const processedData = transformData ? transformData(result) : result;

            // Cache the result
            if (cacheData) {
                this.setCachedData('default', processedData, cacheTimeout);
            }

            // Update internal state
            this.setState({
                currentData: processedData,
                currentError: null,
                lastFetchTime: Date.now(),
                retryCount: 0
            }); // ✅ Automatically typed!

            // Handle successful fetch
            if (onDataSuccess && processedData !== undefined) {
                onDataSuccess(processedData);
            }

            if (onDataUpdate && processedData !== undefined) {
                onDataUpdate(processedData);
            }

        } catch (error) {
            // Handle error from external service
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

            // Update internal state
            this.setState({
                currentData: undefined,
                currentError: errorMessage,
                retryCount: this.state.retryCount + 1
            }); // ✅ Automatically typed!

            // Handle retry logic
            const { retryOnError = true, maxRetries = 3, retryDelay = 1000 } = this.props; // ✅ Properly typed!

            if (retryOnError && this.state.retryCount < maxRetries) {
                this.retryTimeoutId = setTimeout(() => {
                    this.executeDataFetch();
                }, retryDelay * Math.pow(2, this.state.retryCount)); // Exponential backoff
            }

            if (onDataError) {
                onDataError(errorMessage);
            }
        } finally {
            // Reset internal loading state
            if (showDataLoading) {
                this.setState({
                    isDataLoading: false,
                    isDisabled: disableOnDataLoading ? false : this.state.isDisabled
                }); // ✅ Automatically typed!
            }

            // Call complete callback
            if (onDataFetchComplete) {
                onDataFetchComplete();
            }
        }
    };

    /**
     * Set cached data with timestamp
     * Following hybrid architecture: Performance optimization
     */
    private setCachedData = (key: string, data: any, timeout: number): void => {
        const { dataCache, cacheTimestamps } = this.state; // ✅ Properly typed!

        dataCache.set(key, data);
        cacheTimestamps.set(key, Date.now());

        this.setState({ dataCache, cacheTimestamps }); // ✅ Automatically typed!

        // Auto-remove cache after timeout
        setTimeout(() => {
            const currentCache = this.state.dataCache;
            const currentTimestamps = this.state.cacheTimestamps;
            currentCache.delete(key);
            currentTimestamps.delete(key);
            this.setState({ dataCache: currentCache, cacheTimestamps: currentTimestamps });
        }, timeout);
    };

    /**
     * Handle click event with data fetching
     * Following hybrid architecture: Add data logic before base click
     */
    protected handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { fetchOnClick = false, onDataFetch } = this.props; // ✅ Properly typed!

        // Fetch data on click if configured
        if (fetchOnClick && onDataFetch) {
            this.executeDataFetch();
        }

        // Reuse base click handling - call public base method
        this.baseHandleClick(event); // ✅ Works with generic inheritance!
    };

    /**
     * Handle mouse enter with data fetching
     * Following hybrid architecture: Add data logic before base mouse enter
     */
    protected handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { fetchOnHover = false, onDataFetch } = this.props; // ✅ Properly typed!

        // Fetch data on hover if configured
        if (fetchOnHover && onDataFetch) {
            this.executeDataFetch();
        }

        // Reuse base mouse enter handling - call public base method
        this.baseHandleMouseEnter(event); // ✅ Works with generic inheritance!
    };

    /**
     * Handle retry using external callback
     * Following hybrid architecture: Retry logic
     */
    private handleRetry = (): void => {
        const { onRetry, onDataFetch } = this.props; // ✅ Properly typed!

        if (onRetry) {
            onRetry();
        } else if (onDataFetch) {
            this.executeDataFetch();
        }
    };

    /**
     * Get current loading state
     * Following hybrid architecture: Combined loading state
     */
    private getLoadingState = (): boolean => {
        const { dataState, isLoading } = this.props; // ✅ Properly typed!
        const { isDataLoading, isLoading: baseLoading } = this.state; // ✅ Properly typed!

        return (
            isLoading ||
            baseLoading ||
            isDataLoading ||
            (dataState?.isLoading ?? false)
        );
    };

    /**
     * Get current error state
     * Following hybrid architecture: Combined error state
     */
    private getErrorState = (): string | null => {
        const { error } = this.props; // ✅ Properly typed!
        const { dataState } = this.props; // ✅ Properly typed!

        return error ?? dataState?.error ?? this.state.currentError ?? null;
    };

    /**
     * Get current data state
     * Following hybrid architecture: Combined data state
     */
    private getCurrentData = (): any => {
        const { data, dataState } = this.props; // ✅ Properly typed!
        const { currentData } = this.state; // ✅ Properly typed!

        return data ?? dataState?.data ?? currentData;
    };

    /**
     * Render loading indicator
     * Following hybrid architecture: Loading UI
     */
    private renderLoadingIndicator = (): ReactNode => {
        const { dataLoadingIndicator = 'spinner', renderLoading } = this.props; // ✅ Properly typed!
        const isLoading = this.getLoadingState();

        if (!isLoading) return null;

        // Use custom render function if provided
        if (renderLoading) {
            return renderLoading();
        }

        // Default loading indicators
        const indicators: Record<string, ReactNode> = {
            spinner: <div className="card-loading-spinner">⟳</div>,
            skeleton: <div className="card-loading-skeleton">▬▬▬</div>,
            pulse: <div className="card-loading-pulse">◉</div>,
            overlay: (
                <div className="card-loading-overlay">
                    <div className="card-loading-spinner">⟳</div>
                </div>
            ),
            custom: null
        };

        return indicators[dataLoadingIndicator] || null;
    };

    /**
     * Render error message
     * Following hybrid architecture: Error UI
     */
    private renderErrorMessage = (): ReactNode => {
        const error = this.getErrorState();
        const { showRetryButton = true, showDataError = true, renderError } = this.props; // ✅ Properly typed!
        const { retryCount } = this.state; // ✅ Properly typed!

        if (!error || showDataError === false) return null;

        // Use custom render function if provided
        if (renderError) {
            return renderError(error);
        }

        const canRetry = showRetryButton && retryCount < (this.props.maxRetries ?? 3);

        return (
            <div className="card-error-message">
                <span>{error}</span>
                {canRetry && (
                    <button
                        className="card-retry-button"
                        onClick={this.handleRetry}
                        type="button"
                    >
                        Retry
                    </button>
                )}
            </div>
        );
    };

    /**
     * Get base classes with data styling
     * Following hybrid architecture: Extend base classes with data
     */
    protected getBaseClasses(): string {
        const baseClasses = super.getBaseClasses(); // ✅ Reuse base classes
        const { dataState } = this.props; // ✅ Properly typed!
        const { isDataLoading } = this.state; // ✅ Properly typed!

        const dataClasses = [
            isDataLoading && 'card-data-loading',
            this.getErrorState() && 'card-data-error',
            dataState?.isAutoRefreshing && 'card-auto-refreshing'
        ].filter(Boolean).join(' ');

        return `${baseClasses} ${dataClasses}`.trim();
    }

    /**
     * Render data card content
     * Following hybrid architecture: Reuse base render with data additions
     */
    protected renderContent(): ReactNode {
        const baseRender = super.renderContent(); // ✅ Reuse base render
        const { disableOnDataLoading = false, renderData } = this.props; // ✅ Properly typed!
        const { isDataLoading } = this.state; // ✅ Properly typed!

        const isLoading = this.getLoadingState();
        const isDisabled = this.state.isDisabled || (disableOnDataLoading && isLoading);
        const currentData = this.getCurrentData();

        // Use custom data render function if provided
        if (renderData && currentData !== undefined) {
            return (
                <div className="card-data-container">
                    {baseRender}
                    <div className="card-data-content">
                        {renderData(currentData)}
                    </div>
                    {this.renderLoadingIndicator()}
                    {this.renderErrorMessage()}
                </div>
            );
        }

        // Default data rendering
        return (
            <div className="card-data-container">
                <div className={`card-data-wrapper ${isDisabled ? 'disabled' : ''} ${isLoading ? 'loading' : ''}`}>
                    {baseRender}
                </div>

                {this.renderLoadingIndicator()}
                {this.renderErrorMessage()}
            </div>
        );
    }
}

export default DataCard;

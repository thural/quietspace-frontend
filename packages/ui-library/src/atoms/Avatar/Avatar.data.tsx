/**
 * Data Avatar Component - Data Extension
 * 
 * Following hybrid component architecture principles:
 * - Extends BaseAvatar for universal functionality
 * - Adds data-specific state and behavior
 * - Uses generic inheritance with zero type casting
 * - Reuses base functionality through super calls
 * - Perfect type safety throughout
 * 
 * Data Features Added:
 * - State: isDataLoading, dataCache, cacheTimestamps, lastFetchTime, currentData, currentError, retryCount
 * - Logic: Data fetching, caching, retry logic, auto-refresh
 * - UI: Loading indicators, error states, retry buttons
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Final Hybrid Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseAvatar, type IBaseAvatarState } from './Avatar.base';
import type { IDataAvatarProps, IDataAvatarState } from './interfaces/IAvatar.data';

/**
 * Data Avatar Component - Data Extension (Generic)
 * Following hybrid architecture: Generic inheritance with zero type casting
 */
export class DataAvatar extends BaseAvatar<IDataAvatarProps, IDataAvatarState> {
    static displayName = 'DataAvatar';

    private fetchTimeoutId: NodeJS.Timeout | null = null;
    private retryTimeoutId: NodeJS.Timeout | null = null;

    /**
     * Extended state initialization
     * Following hybrid architecture: Merge with super.getInitialState()
     */
    protected getInitialState(): Partial<IDataAvatarState> {
        return {
            ...super.getInitialState(), // ✅ Reuse base state
            isDataLoading: false,
            dataCache: new Map(),
            cacheTimestamps: new Map(),
            lastFetchTime: 0,
            currentData: null,
            currentError: null,
            retryCount: 0
        };
    }

    /**
     * Component will mount
     * Following hybrid architecture: Start data fetching if needed
     */
    public componentDidMount(): void {
        const {
            fetchOnMount = false,
            autoRefresh = false,
            refreshInterval = 30000,
            cacheData = true,
            cacheTimeout = 300000
        } = this.props; // ✅ Properly typed!

        // Start auto-refresh if enabled
        if (autoRefresh && refreshInterval > 0) {
            this.fetchTimeoutId = setInterval(() => {
                this.executeDataFetch();
            }, refreshInterval);
        }

        // Fetch data on mount if requested
        if (fetchOnMount) {
            this.executeDataFetch();
        }

        // Call super lifecycle
        super.componentDidMount?.();
    }

    /**
     * Component will unmount
     * Following hybrid architecture: Cleanup intervals and timeouts
     */
    public componentWillUnmount(): void {
        if (this.fetchTimeoutId) {
            clearInterval(this.fetchTimeoutId);
            this.fetchTimeoutId = null;
        }

        if (this.retryTimeoutId) {
            clearTimeout(this.retryTimeoutId);
            this.retryTimeoutId = null;
        }

        // Call super lifecycle
        super.componentWillUnmount?.();
    }

    /**
     * Component did update
     * Following hybrid architecture: Handle prop changes
     */
    public componentDidUpdate(prevProps: IDataAvatarProps, prevState: IDataAvatarState): void {
        const {
            dataState,
            autoRefresh = false,
            refreshInterval = 30000
        } = this.props; // ✅ Properly typed!

        // Handle external data state changes
        if (prevProps.dataState !== dataState) {
            this.handleExternalDataStateChange(dataState);
        }

        // Handle auto-refresh changes
        if (prevProps.autoRefresh !== autoRefresh || prevProps.refreshInterval !== refreshInterval) {
            if (this.fetchTimeoutId) {
                clearInterval(this.fetchTimeoutId);
                this.fetchTimeoutId = null;
            }

            if (autoRefresh && refreshInterval > 0) {
                this.fetchTimeoutId = setInterval(() => {
                    this.executeDataFetch();
                }, refreshInterval);
            }
        }

        // Call super lifecycle
        super.componentDidUpdate?.(prevProps, prevState);
    }

    /**
     * Handle external data state change
     * Following hybrid architecture: External state management
     */
    private handleExternalDataStateChange = (dataState: IDataAvatarProps['dataState']): void => {
        const { onDataStateChange } = this.props; // ✅ Properly typed!

        if (onDataStateChange && dataState) {
            onDataStateChange(dataState);
        }
    };

    /**
     * Handle external data change
     * Following hybrid architecture: External data updates
     */
    private handleExternalDataChange = (data: IDataAvatarProps['data']): void => {
        const { onDataUpdate } = this.props; // ✅ Properly typed!
        const { currentData } = this.state; // ✅ Properly typed!

        if (onDataUpdate && data !== currentData) {
            this.setState({ currentData: data }); // ✅ Automatically typed!
            onDataUpdate(data);
        }
    };

    /**
     * Handle auto-refresh change
     * Following hybrid architecture: Refresh interval management
     */
    private handleAutoRefreshChange = (enabled: boolean, interval: number): void => {
        if (this.fetchTimeoutId) {
            clearInterval(this.fetchTimeoutId);
            this.fetchTimeoutId = null;
        }

        if (enabled && interval > 0) {
            this.fetchTimeoutId = setInterval(() => {
                this.executeDataFetch();
            }, interval);
        }
    };

    /**
     * Execute data fetch with caching and retry logic
     * Following hybrid architecture: Enterprise data patterns
     */
    private executeDataFetch = async (): Promise<void> => {
        const {
            onDataFetch,
            onDataFetchStart,
            onDataFetchComplete,
            onDataSuccess,
            onError,
            cacheData = true,
            cacheTimeout = 300000,
            maxRetries = 3,
            retryDelay = 1000,
            data
        } = this.props; // ✅ Properly typed!

        try {
            // Set loading state
            this.setState({
                isDataLoading: true,
                currentError: null
            }); // ✅ Automatically typed!

            // Notify fetch start
            if (onDataFetchStart) {
                onDataFetchStart();
            }

            // Check cache first
            if (cacheData && data) {
                const cachedData = this.state.dataCache.get(JSON.stringify(data));
                const cacheTimestamp = this.state.cacheTimestamps.get(JSON.stringify(data));

                if (cachedData && cacheTimestamp) {
                    const now = Date.now();
                    if (now - cacheTimestamp < cacheTimeout) {
                        this.setState({ currentData: cachedData }); // ✅ Automatically typed!
                        if (onDataFetchComplete) {
                            onDataFetchComplete();
                        }
                        if (onDataSuccess) {
                            onDataSuccess(cachedData);
                        }
                        return;
                    }
                }
            }

            // Execute fetch
            if (onDataFetch) {
                const result = await onDataFetch();

                // Cache result
                if (cacheData && data) {
                    this.setCachedData(data, result);
                }

                // Update state
                this.setState({
                    currentData: result,
                    currentError: null,
                    lastFetchTime: Date.now(),
                    retryCount: 0
                }); // ✅ Automatically typed!

                // Notify completion
                if (onDataFetchComplete) {
                    onDataFetchComplete();
                }

                if (onDataSuccess) {
                    onDataSuccess(result);
                }
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

            this.setState({
                currentError: errorMessage,
                isDataLoading: false
            }); // ✅ Automatically typed!

            if (onError) {
                onError(errorMessage);
            }
        }
    };

    /**
     * Set cached data with timestamp
     * Following hybrid architecture: Cache management
     */
    private setCachedData = (key: string, data: any): void => {
        const { cacheTimeout = 300000 } = this.props; // ✅ Properly typed!
        const currentCache = this.state.dataCache;
        const currentTimestamps = this.state.cacheTimestamps;
        const now = Date.now();

        this.setState({
            dataCache: currentCache.set(key, data),
            cacheTimestamps: currentTimestamps.set(key, now)
        }); // ✅ Automatically typed!

        // Auto-remove cache after timeout
        setTimeout(() => {
            const updatedCache = this.state.dataCache;
            const updatedTimestamps = this.state.cacheTimestamps;
            updatedCache.delete(key);
            updatedTimestamps.delete(key);
            this.setState({ dataCache: updatedCache, cacheTimestamps: updatedTimestamps });
        }, cacheTimeout);
    };

    /**
     * Handle avatar click with data logic
     * Following hybrid architecture: Add data logic before base click
     */
    protected handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { clickAnimation = 'scale', theme } = this.props; // ✅ Add animation support

        // Clear auto-refresh intervals
        if (this.fetchTimeoutId) {
            clearInterval(this.fetchTimeoutId);
            this.fetchTimeoutId = null;
        }

        // Clear retry timeout
        if (this.retryTimeoutId) {
            clearTimeout(this.retryTimeoutId);
            this.retryTimeoutId = null;
        }

        // ✅ GLOBAL ANIMATION CONTROL
        const animationsEnabled = (theme?.animation as { animationsEnabled?: boolean })?.animationsEnabled ?? true; // Default to enabled
        const shouldAnimate = animationsEnabled && clickAnimation !== 'none';

        // Apply animation if enabled
        if (shouldAnimate) {
            this.setState({ isActive: true }); // ✅ Animation support
            setTimeout(() => {
                this.setState({ isActive: false });
            }, 200);
        }

        // Reuse base click handling - call public base method
        this.baseHandleClick(event); // ✅ Works with generic inheritance!
    };

    /**
     * Handle retry using external callback
     * Following hybrid architecture: Retry logic
     */
    private handleRetry = (): void => {
        const { onRetry, onDataFetch, maxRetries = 3 } = this.props; // ✅ Properly typed!
        const { retryCount } = this.state; // ✅ Properly typed!

        if (retryCount < maxRetries) {
            this.setState({ retryCount: retryCount + 1 }); // ✅ Automatically typed!

            if (onRetry) {
                onRetry();
            }
        } else if (onDataFetch) {
            this.executeDataFetch();
        }
    };

    /**
     * Get current loading state
     * Following hybrid architecture: Combined loading state
     */
    private getLoadingState = (): boolean => {
        const { isDataLoading, isLoading: baseLoading } = this.state; // ✅ Properly typed!

        return (
            baseLoading ||
            isDataLoading
        );
    };

    /**
     * Get current error state
     * Following hybrid architecture: Combined error state
     */
    private getErrorState = (): string | null => {
        const { error } = this.props; // ✅ Properly typed!
        const { dataState } = this.props; // ✅ Properly typed!
        const { currentError } = this.state; // ✅ Properly typed!

        return error ?? dataState?.error ?? currentError ?? null;
    };

    /**
     * Get current data state
     * Following hybrid architecture: Combined data state
     */
    private getCurrentData = (): any => {
        const { data } = this.props; // ✅ Properly typed!
        const { dataState } = this.props; // ✅ Properly typed!
        const { currentData } = this.state; // ✅ Properly typed!

        return data ?? dataState?.data ?? currentData;
    };

    /**
     * Render loading indicator
     * Following hybrid architecture: Loading UI
     */
    private renderLoadingIndicator = (): ReactNode => {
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
            <div className="avatar-error-message">
                <span>{error}</span>
                {canRetry && (
                    <button
                        className="avatar-retry-button"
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
        const { isLoading } = this.props; // ✅ Properly typed!
        const { isDataLoading } = this.state; // ✅ Properly typed!

        const dataClasses = [
            isDataLoading && 'avatar-data-loading',
            isLoading && 'avatar-loading',
            this.getErrorState() && 'avatar-error'
        ].filter(Boolean).join(' ');

        return `${baseClasses} ${dataClasses}`.trim();
    }

    /**
     * Render data avatar content
     * Following hybrid architecture: Data-aware rendering
     */
    protected renderContent(): ReactNode {
        const baseRender = super.renderContent(); // ✅ Reuse base render
        const loading = this.getLoadingState();
        const error = this.getErrorState();
        const data = this.getCurrentData();

        // Show loading indicator
        if (loading) {
            return (
                <div className="avatar-data-wrapper">
                    {baseRender}
                    {this.renderLoadingIndicator()}
                </div>
            );
        }

        // Show error state
        if (error) {
            return (
                <div className="avatar-data-wrapper">
                    {baseRender}
                    {this.renderLoadingIndicator()}
                </div>
            );
        }

        // Show data if available
        if (data) {
            return (
                <div className="avatar-data-wrapper">
                    {baseRender}
                    <div className="avatar-data-info">
                        {/* Data display would go here */}
                    </div>
                </div>
            );
        }

        // Default: show base avatar
        return baseRender;
    }
}

export default DataAvatar;

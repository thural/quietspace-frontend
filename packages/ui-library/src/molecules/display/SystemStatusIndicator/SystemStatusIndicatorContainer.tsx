/**
 * SystemStatusIndicator Container Component
 * 
 * Enterprise container component that manages system status indicator state and business logic.
 * Handles refresh timers, real-time updates, and user interactions while keeping the
 * SystemStatusIndicator component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import SystemStatusIndicator, { ISystemStatusIndicatorProps, ISystemStatusItem, SystemStatusType } from './SystemStatusIndicator';

/**
 * SystemStatusIndicator Container Props Interface
 */
export interface ISystemStatusIndicatorContainerProps extends Omit<ISystemStatusIndicatorProps, 'mounted' | 'isRefreshing' | 'lastRefresh' | 'handleRefresh'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable auto-refresh */
  enableAutoRefresh?: boolean;
  /** Auto-refresh interval in milliseconds */
  autoRefreshInterval?: number;
  /** Show refresh controls */
  showRefreshControls?: boolean;
  /** Data fetch handler */
  onDataFetch?: () => Promise<void>;
  /** Analytics handler */
  onAnalytics?: (action: string, data: any) => void;
  /** Real-time updates handler */
  onRealTimeUpdate?: (items: ISystemStatusItem[]) => void;
}

/**
 * SystemStatusIndicator Container State Interface
 */
export interface ISystemStatusIndicatorContainerState {
  mounted: boolean;
  isRefreshing: boolean;
  lastRefresh: Date | null;
  refreshTimer: NodeJS.Timeout | null;
  error: Error | null;
  realTimeUpdates: boolean;
}

/**
 * SystemStatusIndicator Container Component
 * 
 * Enterprise container component that manages all system status indicator business logic
 * including refresh timers, real-time updates, and user interactions.
 */
export class SystemStatusIndicatorContainer extends PureComponent<ISystemStatusIndicatorContainerProps, ISystemStatusIndicatorContainerState> {

  static defaultProps: Partial<ISystemStatusIndicatorContainerProps> = {
    variant: 'dots',
    size: 'md',
    showLabels: true,
    showDetails: false,
    showLastChecked: true,
    compact: false,
    orientation: 'horizontal',
    enableAutoRefresh: false,
    autoRefreshInterval: 30000, // 30 seconds
    showRefreshControls: true,
    testId: 'system-status-indicator-container',
    className: '',
  };

  constructor(props: ISystemStatusIndicatorContainerProps) {
    super(props);
    
    this.state = {
      mounted: false,
      isRefreshing: false,
      lastRefresh: null,
      refreshTimer: null,
      error: null,
      realTimeUpdates: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true, lastRefresh: new Date() });
    
    if (this.props.enableAutoRefresh) {
      this.startRefreshTimer();
    }
    
    // Initial data fetch
    this.fetchData();
  }

  /**
   * Component did update lifecycle
   * @param {ISystemStatusIndicatorContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: ISystemStatusIndicatorContainerProps): void {
    const { enableAutoRefresh, autoRefreshInterval } = this.props;
    const { enableAutoRefresh: prevAutoRefresh, autoRefreshInterval: prevRefreshInterval } = this.props;

    // Handle auto-refresh changes
    if (enableAutoRefresh !== prevAutoRefresh) {
      if (enableAutoRefresh) {
        this.startRefreshTimer();
      } else {
        this.stopRefreshTimer();
      }
    }

    // Handle refresh interval changes
    if (autoRefreshInterval !== prevRefreshInterval && enableAutoRefresh) {
      this.stopRefreshTimer();
      this.startRefreshTimer();
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    this.stopRefreshTimer();
  };

  /**
   * Start refresh timer
   */
  private startRefreshTimer = (): void => {
    const { autoRefreshInterval } = this.props;
    
    this.stopRefreshTimer(); // Clear any existing timer
    
    const timer = setInterval(() => {
      this.handleRefresh();
    }, autoRefreshInterval || 30000);
    
    this.setState({ refreshTimer: timer });
  };

  /**
   * Stop refresh timer
   */
  private stopRefreshTimer = (): void => {
    const { refreshTimer } = this.state;
    
    if (refreshTimer) {
      clearInterval(refreshTimer);
      this.setState({ refreshTimer: null });
    }
  };

  /**
   * Fetch data
   */
  private fetchData = async (): Promise<void> => {
    const { onDataFetch } = this.props;
    
    this.setState({ isRefreshing: true, error: null });
    
    try {
      if (onDataFetch) {
        await onDataFetch();
      }
      
      this.setState({ 
        isRefreshing: false, 
        lastRefresh: new Date() 
      });
      
    } catch (error) {
      this.setState({ 
        isRefreshing: false, 
        error: error as Error 
      });
    }
  };

  /**
   * Handle refresh
   */
  private handleRefresh = (): void => {
    const { onRefresh, onAnalytics } = this.props;
    
    this.setState({ isRefreshing: true, error: null });
    
    if (onAnalytics) {
      onAnalytics('refresh_start', {
        timestamp: new Date(),
        auto: !!this.state.refreshTimer
      });
    }
    
    if (onRefresh) {
      onRefresh();
    }
    
    // Simulate refresh completion
    setTimeout(() => {
      this.setState({
        isRefreshing: false,
        lastRefresh: new Date()
      });
      
      if (onAnalytics) {
        onAnalytics('refresh_complete', {
          timestamp: new Date(),
          auto: !!this.state.refreshTimer
        });
      }
    }, 1000);
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: ISystemStatusItem): void => {
    const { onItemClick, onAnalytics } = this.props;
    
    if (onItemClick) {
      onItemClick(item);
    }
    
    if (onAnalytics) {
      onAnalytics('item_click', {
        timestamp: new Date(),
        itemId: item.id,
        itemStatus: item.status,
        itemLabel: item.label
      });
    }
  };

  /**
   * Handle error retry
   */
  private handleRetry = (): void => {
    this.fetchData();
  };

  /**
   * Get current refresh status
   */
  public getRefreshStatus = (): { enabled: boolean; interval: number | null; lastRefresh: Date | null } => {
    return {
      enabled: !!this.state.refreshTimer,
      interval: this.props.autoRefreshInterval || null,
      lastRefresh: this.state.lastRefresh
    };
  };

  /**
   * Force refresh
   */
  public forceRefresh = (): void => {
    this.handleRefresh();
  };

  /**
   * Toggle auto-refresh
   */
  public toggleAutoRefresh = (): void => {
    if (this.state.refreshTimer) {
      this.stopRefreshTimer();
    } else {
      this.startRefreshTimer();
    }
  };

  /**
   * Get system health summary
   */
  public getSystemHealth = (): { healthy: number; degraded: number; down: number; unknown: number; total: number } => {
    const { items } = this.props;
    
    return items.reduce((acc, item) => {
      acc[item.status]++;
      acc.total++;
      return acc;
    }, { healthy: 0, degraded: 0, down: 0, unknown: 0, total: 0 });
  };

  /**
   * Get overall system status
   */
  public getOverallStatus = (): SystemStatusType => {
    const health = this.getSystemHealth();
    
    if (health.down > 0) return 'down';
    if (health.degraded > 0) return 'degraded';
    if (health.unknown > 0) return 'unknown';
    return 'healthy';
  };

  /**
   * Get items by status
   */
  public getItemsByStatus = (status: SystemStatusType): ISystemStatusItem[] => {
    return this.props.items.filter(item => item.status === status);
  };

  /**
   * Get critical items (down or degraded)
   */
  public getCriticalItems = (): ISystemStatusItem[] => {
    return this.props.items.filter(item => item.status === 'down' || item.status === 'degraded');
  };

  /**
   * Get current loading state
   */
  public getLoadingState = (): boolean => {
    return this.state.isRefreshing;
  };

  /**
   * Get current error state
   */
  public getErrorState = (): Error | null => {
    return this.state.error;
  };

  /**
   * Enable real-time updates
   */
  public enableRealTimeUpdates = (): void => {
    this.setState({ realTimeUpdates: true });
  };

  /**
   * Disable real-time updates
   */
  public disableRealTimeUpdates = (): void => {
    this.setState({ realTimeUpdates: false });
  };

  /**
   * Update items (for real-time updates)
   */
  public updateItems = (items: ISystemStatusItem[]): void => {
    const { onRealTimeUpdate } = this.props;
    
    if (onRealTimeUpdate) {
      onRealTimeUpdate(items);
    }
  };

  /**
   * Render SystemStatusIndicator container
   */
  override render(): ReactNode {
    const { theme, testId, className, enableAutoRefresh, autoRefreshInterval, showRefreshControls, onDataFetch, onAnalytics, onRealTimeUpdate, ...indicatorProps } = this.props;
    const { mounted, isRefreshing, lastRefresh, error } = this.state;

    if (!theme) {
      throw new Error('SystemStatusIndicatorContainer component requires a theme prop');
    }

    return (
      <div className="system-status-indicator-container-wrapper">
        <SystemStatusIndicator
          {...indicatorProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          isRefreshing={isRefreshing}
          lastRefresh={lastRefresh}
          handleRefresh={this.handleRefresh}
          onItemClick={this.handleItemClick}
        />

        {/* Dashboard Controls */}
        {showRefreshControls && (
          <div className="dashboard-controls">
            <div className="refresh-status">
              {enableAutoRefresh && (
                <span className="auto-refresh-indicator">
                  {this.state.refreshTimer ? '🔄 Auto-refreshing' : '⏸️ Paused'}
                </span>
              )}
              <span className="last-refresh">
                Last: {lastRefresh?.toLocaleTimeString()}
              </span>
            </div>
            <div className="control-buttons">
              {enableAutoRefresh && (
                <button 
                  className="toggle-auto-refresh"
                  onClick={this.toggleAutoRefresh}
                >
                  {this.state.refreshTimer ? '⏸️ Pause' : '▶️ Resume'}
                </button>
              )}
              <button 
                className="force-refresh"
                onClick={this.forceRefresh}
                disabled={isRefreshing}
              >
                {isRefreshing ? '🔄 Refreshing...' : '🔄 Refresh'}
              </button>
            </div>
          </div>
        )}

        {/* System Health Summary */}
        <div className="system-health-summary">
          <div className="health-stats">
            <span className="health-label">System Health:</span>
            <span className={`health-status ${this.getOverallStatus()}`}>
              {this.getOverallStatus().toUpperCase()}
            </span>
            <div className="health-breakdown">
              <span className="healthy">✅ {this.getSystemHealth().healthy}</span>
              <span className="degraded">⚠️ {this.getSystemHealth().degraded}</span>
              <span className="down">❌ {this.getSystemHealth().down}</span>
              <span className="unknown">❓ {this.getSystemHealth().unknown}</span>
            </div>
          </div>
        </div>

        {/* Error Recovery */}
        {error && (
          <div className="dashboard-error-recovery">
            <div className="error-message">
              Failed to load system status: {error.message}
            </div>
            <button 
              className="retry-button"
              onClick={this.handleRetry}
            >
              Retry
            </button>
          </div>
        )}

        {/* Real-time Updates Indicator */}
        {this.state.realTimeUpdates && (
          <div className="real-time-indicator">
            <span className="real-time-badge">🔴 LIVE</span>
            <span className="real-time-text">Real-time updates enabled</span>
          </div>
        )}
      </div>
    );
  }
}

export default SystemStatusIndicatorContainer;

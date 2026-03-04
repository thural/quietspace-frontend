/**
 * MetricsDashboard Container Component
 * 
 * Enterprise container component that manages metrics dashboard state and business logic.
 * Handles refresh timers, data loading, and user interactions while keeping the
 * MetricsDashboard component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import MetricsDashboard, { IMetricsDashboardProps, IDashboardMetric, IDashboardSection } from './MetricsDashboard';

/**
 * MetricsDashboard Container Props Interface
 */
export interface IMetricsDashboardContainerProps extends Omit<IMetricsDashboardProps, 'mounted' | 'isRefreshing' | 'lastRefreshTime' | 'handleRefresh'> {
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
}

/**
 * MetricsDashboard Container State Interface
 */
export interface IMetricsDashboardContainerState {
  mounted: boolean;
  isRefreshing: boolean;
  lastRefreshTime: Date | null;
  refreshTimer: NodeJS.Timeout | null;
  error: Error | null;
  loading: boolean;
}

/**
 * MetricsDashboard Container Component
 * 
 * Enterprise container component that manages all metrics dashboard business logic
 * including refresh timers, data loading, and user interactions.
 */
export class MetricsDashboardContainer extends PureComponent<IMetricsDashboardContainerProps, IMetricsDashboardContainerState> {

  static defaultProps: Partial<IMetricsDashboardContainerProps> = {
    variant: 'default',
    size: 'md',
    gridColumns: 3,
    showSectionHeaders: true,
    loading: false,
    enableAutoRefresh: false,
    autoRefreshInterval: 30000, // 30 seconds
    showRefreshControls: true,
    testId: 'metrics-dashboard-container',
    className: '',
  };

  constructor(props: IMetricsDashboardContainerProps) {
    super(props);

    this.state = {
      mounted: false,
      isRefreshing: false,
      lastRefreshTime: null,
      refreshTimer: null,
      error: null,
      loading: false
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true, lastRefreshTime: new Date() });

    if (this.props.enableAutoRefresh) {
      this.startRefreshTimer();
    }

    // Initial data fetch
    this.fetchData();
  }

  /**
   * Component did update lifecycle
   * @param {IMetricsDashboardContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IMetricsDashboardContainerProps): void {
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

    this.setState({ loading: true, error: null });

    try {
      if (onDataFetch) {
        await onDataFetch();
      }

      this.setState({
        loading: false,
        lastRefreshTime: new Date()
      });

    } catch (error) {
      this.setState({
        loading: false,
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
        lastRefreshTime: new Date()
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
   * Handle metric click
   */
  private handleMetricClick = (metric: IDashboardMetric): void => {
    const { onMetricClick, onAnalytics } = this.props;

    if (onMetricClick) {
      onMetricClick(metric);
    }

    if (onAnalytics) {
      onAnalytics('metric_click', {
        timestamp: new Date(),
        metricId: metric.id,
        metricLabel: metric.label,
        metricValue: metric.value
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
      lastRefresh: this.state.lastRefreshTime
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
   * Get current loading state
   */
  public getLoadingState = (): boolean => {
    return this.state.loading;
  };

  /**
   * Get current error state
   */
  public getErrorState = (): Error | null => {
    return this.state.error;
  };

  /**
   * Get dashboard metrics count
   */
  public getMetricsCount = (): number => {
    const { sections } = this.props;
    return sections.reduce((total, section) => total + section.metrics.length, 0);
  };

  /**
   * Get sections count
   */
  public getSectionsCount = (): number => {
    return this.props.sections.length;
  };

  /**
   * Render MetricsDashboard container
   */
  override render(): ReactNode {
    const { theme, testId, className, enableAutoRefresh, autoRefreshInterval, showRefreshControls, onDataFetch, onAnalytics, ...dashboardProps } = this.props;
    const { mounted, isRefreshing, lastRefreshTime, error, loading } = this.state;

    if (!theme) {
      throw new Error('MetricsDashboardContainer component requires a theme prop');
    }

    return (
      <div className="metrics-dashboard-container-wrapper">
        <MetricsDashboard
          {...dashboardProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          isRefreshing={isRefreshing}
          lastRefreshTime={lastRefreshTime || undefined}
          handleRefresh={this.handleRefresh}
          onMetricClick={this.handleMetricClick}
          loading={loading}
          error={error ? error.message : undefined}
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
                Last: {lastRefreshTime?.toLocaleTimeString()}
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

        {/* Error Recovery */}
        {error && (
          <div className="dashboard-error-recovery">
            <div className="error-message">
              Failed to load dashboard: {error.message}
            </div>
            <button
              className="retry-button"
              onClick={this.handleRetry}
            >
              Retry
            </button>
          </div>
        )}
      </div>
    );
  }
}

export default MetricsDashboardContainer;

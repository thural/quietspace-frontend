/**
 * MetricCard Container Component
 * 
 * Enterprise container component that manages metric card state and business logic.
 * Handles hover states, interactions, and user events while keeping the
 * MetricCard component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import MetricCard, { IMetricCardProps, IMetricChange } from './MetricCard';

/**
 * MetricCard Container Props Interface
 */
export interface IMetricCardContainerProps extends Omit<IMetricCardProps, 'mounted' | 'isHovered' | 'onMouseEnter' | 'onMouseLeave'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Enable hover effects */
  enableHover?: boolean;
  /** Auto-refresh interval in milliseconds */
  autoRefresh?: boolean;
  /** Refresh interval duration */
  refreshInterval?: number;
  /** Click analytics handler */
  onAnalytics?: (action: string, data: any) => void;
}

/**
 * MetricCard Container State Interface
 */
export interface IMetricCardContainerState {
  mounted: boolean;
  isHovered: boolean;
  lastUpdated: Date | null;
  refreshTimer: NodeJS.Timeout | null;
}

/**
 * MetricCard Container Component
 * 
 * Enterprise container component that manages all metric card business logic
 * including hover states, auto-refresh, and analytics tracking.
 */
export class MetricCardContainer extends PureComponent<IMetricCardContainerProps, IMetricCardContainerState> {

  static defaultProps: Partial<IMetricCardContainerProps> = {
    variant: 'default',
    size: 'md',
    color: 'blue',
    loading: false,
    enableHover: true,
    autoRefresh: false,
    refreshInterval: 30000, // 30 seconds
    testId: 'metric-card-container',
    className: '',
  };

  constructor(props: IMetricCardContainerProps) {
    super(props);
    
    this.state = {
      mounted: false,
      isHovered: false,
      lastUpdated: null,
      refreshTimer: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true, lastUpdated: new Date() });
    
    if (this.props.autoRefresh) {
      this.startAutoRefresh();
    }
  }

  /**
   * Component did update lifecycle
   * @param {IMetricCardContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IMetricCardContainerProps): void {
    const { autoRefresh, refreshInterval } = this.props;
    const { autoRefresh: prevAutoRefresh, refreshInterval: prevRefreshInterval } = prevProps;

    // Handle auto-refresh changes
    if (autoRefresh !== prevAutoRefresh) {
      if (autoRefresh) {
        this.startAutoRefresh();
      } else {
        this.stopAutoRefresh();
      }
    }

    // Handle refresh interval changes
    if (refreshInterval !== prevRefreshInterval && autoRefresh) {
      this.stopAutoRefresh();
      this.startAutoRefresh();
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
    this.stopAutoRefresh();
  };

  /**
   * Start auto-refresh timer
   */
  private startAutoRefresh = (): void => {
    const { refreshInterval } = this.props;
    
    this.stopAutoRefresh(); // Clear any existing timer
    
    const timer = setInterval(() => {
      this.setState({ lastUpdated: new Date() });
      // Trigger refresh callback if provided
      if (this.props.onAnalytics) {
        this.props.onAnalytics('auto_refresh', {
          timestamp: new Date(),
          interval: refreshInterval
        });
      }
    }, refreshInterval || 30000);
    
    this.setState({ refreshTimer: timer });
  };

  /**
   * Stop auto-refresh timer
   */
  private stopAutoRefresh = (): void => {
    const { refreshTimer } = this.state;
    
    if (refreshTimer) {
      clearInterval(refreshTimer);
      this.setState({ refreshTimer: null });
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { enableHover, onAnalytics } = this.props;
    
    if (enableHover) {
      this.setState({ isHovered: true });
      
      if (onAnalytics) {
        onAnalytics('hover_start', {
          timestamp: new Date(),
          metric: this.props.label
        });
      }
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { enableHover, onAnalytics } = this.props;
    
    if (enableHover) {
      this.setState({ isHovered: false });
      
      if (onAnalytics) {
        onAnalytics('hover_end', {
          timestamp: new Date(),
          metric: this.props.label,
          duration: Date.now() - (this.state.lastUpdated?.getTime() || Date.now())
        });
      }
    }
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    const { onClick, onAnalytics } = this.props;
    
    if (onClick) {
      onClick();
    }
    
    if (onAnalytics) {
      onAnalytics('click', {
        timestamp: new Date(),
        metric: this.props.label,
        value: this.props.value
      });
    }
  };

  /**
   * Get current hover state
   */
  public getHoverState = (): boolean => {
    return this.state.isHovered;
  };

  /**
   * Get last updated timestamp
   */
  public getLastUpdated = (): Date | null => {
    return this.state.lastUpdated;
  };

  /**
   * Force refresh
   */
  public forceRefresh = (): void => {
    this.setState({ lastUpdated: new Date() });
    
    if (this.props.onAnalytics) {
      this.props.onAnalytics('manual_refresh', {
        timestamp: new Date(),
        metric: this.props.label
      });
    }
  };

  /**
   * Toggle auto-refresh
   */
  public toggleAutoRefresh = (): void => {
    const { autoRefresh } = this.props;
    
    if (autoRefresh) {
      this.stopAutoRefresh();
    } else {
      this.startAutoRefresh();
    }
  };

  /**
   * Get refresh status
   */
  public getRefreshStatus = (): { enabled: boolean; interval: number | null } => {
    return {
      enabled: !!this.state.refreshTimer,
      interval: this.props.refreshInterval || null
    };
  };

  /**
   * Render MetricCard container
   */
  override render(): ReactNode {
    const { theme, testId, className, enableHover, autoRefresh, refreshInterval, onAnalytics, ...metricCardProps } = this.props;
    const { mounted, isHovered } = this.state;

    if (!theme) {
      throw new Error('MetricCardContainer component requires a theme prop');
    }

    return (
      <div className="metric-card-container-wrapper">
        <MetricCard
          {...metricCardProps}
          theme={theme}
          testId={testId}
          className={className}
          mounted={mounted}
          isHovered={isHovered}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
          onClick={this.handleClick}
        />

        {/* Refresh Indicator */}
        {autoRefresh && (
          <div className="metric-card-refresh-indicator">
            <span className="refresh-status">
              {this.state.refreshTimer ? '🔄 Auto-refreshing' : '⏸️ Paused'}
            </span>
            <span className="last-updated">
              Last: {this.state.lastUpdated?.toLocaleTimeString()}
            </span>
          </div>
        )}
      </div>
    );
  }
}

export default MetricCardContainer;

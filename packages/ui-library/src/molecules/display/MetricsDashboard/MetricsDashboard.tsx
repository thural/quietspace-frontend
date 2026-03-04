/**
 * Metrics Dashboard Component - Pure UI Component
 * 
 * Pure metrics dashboard component that renders UI without internal state management.
 * All business logic is handled by MetricsDashboardContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { MetricCard } from '../index';
import {
  createDashboardStyles,
  createSectionStyles,
  createSectionHeaderStyles,
  createGridStyles,
  createLoadingContainerStyles,
  createErrorContainerStyles,
  createRefreshButtonStyles
} from './styles';

/**
 * Dashboard Metric interface
 */
export interface IDashboardMetric {
  id: string;
  label: string;
  value: string | number;
  change?: {
    value: string;
    type: 'increase' | 'decrease' | 'neutral';
    trend?: 'up' | 'down' | 'stable';
  };
  icon?: string;
  description?: string;
  trend?: 'up' | 'down' | 'stable';
  loading?: boolean;
  error?: string;
  variant?: 'default' | 'compact' | 'detailed';
  size?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray';
  onClick?: (metric: IDashboardMetric) => void;
}

/**
 * Dashboard Section interface
 */
export interface IDashboardSection {
  id: string;
  title: string;
  description?: string;
  metrics: IDashboardMetric[];
  columns?: number;
}

/**
 * Metrics Dashboard component props interface
 */
export interface IMetricsDashboardProps {
  sections: IDashboardSection[];
  loading?: boolean;
  error?: string;
  variant?: 'default' | 'compact' | 'detailed';
  size?: 'sm' | 'md' | 'lg';
  gridColumns?: number;
  showSectionHeaders?: boolean;
  refreshInterval?: number;
  onRefresh?: () => void;
  onMetricClick?: (metric: IDashboardMetric) => void;
  className?: string;
  testId?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Refresh state from container */
  isRefreshing?: boolean;
  /** Last refresh time from container */
  lastRefreshTime?: Date;
  /** Refresh handler from container */
  handleRefresh?: () => void;
}

/**
 * Pure MetricsDashboard Component
 * 
 * Renders metrics dashboard UI without internal state management.
 * All business logic is handled by MetricsDashboardContainer.
 */
class MetricsDashboard extends PureComponent<IMetricsDashboardProps> {

  static defaultProps: Partial<IMetricsDashboardProps> = {
    variant: 'default',
    size: 'md',
    gridColumns: 3,
    showSectionHeaders: true,
    loading: false,
    mounted: false,
    isRefreshing: false,
  };

  /**
   * Handle metric click
   */
  private handleMetricClick = (metric: IDashboardMetric): void => {
    const { onMetricClick } = this.props;

    if (onMetricClick) {
      onMetricClick(metric);
    }
  };

  /**
   * Handle refresh
   */
  private handleRefresh = (): void => {
    const { handleRefresh } = this.props;

    if (handleRefresh) {
      handleRefresh();
    }
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('MetricsDashboard component requires a theme prop');
    }

    return (
      <div className={createLoadingContainerStyles(theme)}>
        <div className="loading-spinner">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
        <div className="loading-text">Loading dashboard...</div>
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (): ReactNode => {
    const { theme, error } = this.props;

    if (!theme) {
      throw new Error('MetricsDashboard component requires a theme prop');
    }

    return (
      <div className={createErrorContainerStyles(theme)}>
        <div className="error-icon">⚠️</div>
        <div className="error-message">
          {error || 'Failed to load dashboard data'}
        </div>
        <button
          className={createRefreshButtonStyles(theme)}
          onClick={this.handleRefresh}
        >
          Retry
        </button>
      </div>
    );
  };

  /**
   * Render refresh button
   */
  private renderRefreshButton = (): ReactNode => {
    const { theme, isRefreshing } = this.props;

    if (!theme) {
      throw new Error('MetricsDashboard component requires a theme prop');
    }

    return (
      <button
        className={createRefreshButtonStyles(theme)}
        onClick={this.handleRefresh}
        disabled={isRefreshing}
      >
        {isRefreshing ? '🔄 Refreshing...' : '🔄 Refresh'}
      </button>
    );
  };

  /**
   * Render section header
   */
  private renderSectionHeader = (section: IDashboardSection): ReactNode => {
    const { theme, showSectionHeaders } = this.props;

    if (!theme) {
      throw new Error('MetricsDashboard component requires a theme prop');
    }

    if (!showSectionHeaders) {
      return null;
    }

    return (
      <div className={createSectionHeaderStyles(theme)}>
        <div className="section-title">{section.title}</div>
        {section.description && (
          <div className="section-description">{section.description}</div>
        )}
      </div>
    );
  };

  /**
   * Render metric card
   */
  private renderMetricCard = (metric: IDashboardMetric): ReactNode => {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('MetricsDashboard component requires a theme prop');
    }

    return (
      <MetricCard
        key={metric.id}
        theme={theme}
        label={metric.label}
        value={metric.value}
        change={metric.change}
        icon={metric.icon}
        description={metric.description}
        trend={metric.trend}
        loading={metric.loading}
        error={metric.error}
        variant={metric.variant}
        size={metric.size}
        color={metric.color}
        onClick={() => this.handleMetricClick(metric)}
      />
    );
  };

  /**
   * Render dashboard section
   */
  private renderSection = (section: IDashboardSection): ReactNode => {
    const { theme, gridColumns = 3, size = 'md' } = this.props;

    if (!theme) {
      throw new Error('MetricsDashboard component requires a theme prop');
    }

    return (
      <div key={section.id} className={createSectionStyles(theme, { showSectionHeaders: true })}>
        {this.renderSectionHeader(section)}
        <div className={createGridStyles(theme, { columns: gridColumns, size })}>
          {section.metrics.map((metric) => this.renderMetricCard(metric))}
        </div>
      </div>
    );
  };

  /**
   * Render last refresh info
   */
  private renderLastRefreshInfo = (): ReactNode => {
    const { lastRefreshTime } = this.props;

    if (!lastRefreshTime) {
      return null;
    }

    return (
      <div className="last-refresh-info">
        <span className="refresh-label">Last updated:</span>
        <span className="refresh-time">
          {lastRefreshTime.toLocaleTimeString()}
        </span>
      </div>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      sections,
      loading,
      error,
      variant = 'default',
      size = 'md',
      gridColumns = 3,
      showSectionHeaders = true,
      onRefresh,
      onMetricClick,
      className,
      testId,
      theme,
      mounted,
      isRefreshing,
      lastRefreshTime,
      handleRefresh,
      ...restProps
    } = this.props;

    if (!mounted) {
      return (
        <div className={cx('metrics-dashboard-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!theme) {
      throw new Error('MetricsDashboard component requires a theme prop');
    }

    if (loading) {
      return this.renderLoading();
    }

    if (error) {
      return this.renderError();
    }

    return (
      <div
        className={cx(
          'metrics-dashboard',
          `metrics-dashboard--${variant}`,
          `metrics-dashboard--${size}`,
          className
        )}
        data-testid={testId}
        {...restProps}
      >
        {/* Dashboard Header */}
        <div className="dashboard-header">
          <h2 className="dashboard-title">Metrics Dashboard</h2>
          <div className="dashboard-controls">
            {onRefresh && this.renderRefreshButton()}
            {this.renderLastRefreshInfo()}
          </div>
        </div>

        {/* Dashboard Content */}
        <div className={createDashboardStyles(theme)}>
          {sections.map((section) => this.renderSection(section))}
        </div>

        {/* Empty State */}
        {sections.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <div className="empty-message">No metrics to display</div>
          </div>
        )}
      </div>
    );
  }
}

export default MetricsDashboard;

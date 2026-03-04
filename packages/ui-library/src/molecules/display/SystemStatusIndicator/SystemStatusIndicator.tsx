/**
 * System Status Indicator Component - Pure UI Component
 * 
 * Pure system status indicator component that renders UI without internal state management.
 * All business logic is handled by SystemStatusIndicatorContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  getStatusColor,
  getStatusText,
  createContainerStyles,
  createStatusDotStyles,
  createStatusCardStyles,
  createStatusListStyles,
  createLabelStyles,
  createDetailsStyles,
  createLastCheckedStyles
} from './styles';

/**
 * System Status type
 */
export type SystemStatusType = 'healthy' | 'degraded' | 'down' | 'unknown';

/**
 * System Status Item interface
 */
export interface ISystemStatusItem {
  id: string;
  label: string;
  status: SystemStatusType;
  lastChecked?: Date;
  details?: string;
}

/**
 * System Status Indicator component props interface
 */
export interface ISystemStatusIndicatorProps {
  items: ISystemStatusItem[];
  variant?: 'dots' | 'cards' | 'list';
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  showDetails?: boolean;
  showLastChecked?: boolean;
  compact?: boolean;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  testId?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;
  onItemClick?: (item: ISystemStatusItem) => void;
  refreshInterval?: number;
  onRefresh?: () => void;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Refresh state from container */
  isRefreshing?: boolean;
  /** Last refresh time from container */
  lastRefresh?: Date | null;
  /** Refresh handler from container */
  handleRefresh?: () => void;
}

/**
 * Pure SystemStatusIndicator Component
 * 
 * Renders system status indicator UI without internal state management.
 * All business logic is handled by SystemStatusIndicatorContainer.
 */
class SystemStatusIndicator extends PureComponent<ISystemStatusIndicatorProps> {

  static defaultProps: Partial<ISystemStatusIndicatorProps> = {
    variant: 'dots',
    size: 'md',
    showLabels: true,
    showDetails: false,
    showLastChecked: true,
    compact: false,
    orientation: 'horizontal',
    mounted: false,
    isRefreshing: false,
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: ISystemStatusItem): void => {
    const { onItemClick } = this.props;

    if (onItemClick) {
      onItemClick(item);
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
   * Render status dot
   */
  private renderStatusDot = (item: ISystemStatusItem): ReactNode => {
    const { theme, size = 'md', showLabels } = this.props;

    if (!theme) {
      throw new Error('SystemStatusIndicator component requires a theme prop');
    }

    return (
      <div
        className={createStatusDotStyles(theme, item.status, { size })}
        onClick={() => this.handleItemClick(item)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleItemClick(item);
          }
        }}
        aria-label={`${item.label}: ${item.status}`}
      >
        <div className="status-dot" />
        {showLabels && (
          <div className={createLabelStyles(theme, { size })}>
            {item.label}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render status card
   */
  private renderStatusCard = (item: ISystemStatusItem): ReactNode => {
    const { theme, size = 'md', showDetails, showLastChecked } = this.props;

    if (!theme) {
      throw new Error('SystemStatusIndicator component requires a theme prop');
    }

    return (
      <div
        className={createStatusCardStyles(theme, item.status, { size })}
        onClick={() => this.handleItemClick(item)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleItemClick(item);
          }
        }}
        aria-label={`${item.label}: ${item.status}`}
      >
        <div className="card-header">
          <div className="status-dot" />
          <div className="card-title">{item.label}</div>
        </div>
        <div className="card-status">
          {getStatusText(item.status)}
        </div>
        {showDetails && item.details && (
          <div className={createDetailsStyles(theme)}>
            {item.details}
          </div>
        )}
        {showLastChecked && item.lastChecked && (
          <div className={createLastCheckedStyles(theme)}>
            Last checked: {item.lastChecked.toLocaleTimeString()}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render status list item
   */
  private renderStatusListItem = (item: ISystemStatusItem): ReactNode => {
    const { theme, size = 'md', showDetails, showLastChecked } = this.props;

    if (!theme) {
      throw new Error('SystemStatusIndicator component requires a theme prop');
    }

    return (
      <div
        className={createStatusListStyles(theme, { size })}
        onClick={() => this.handleItemClick(item)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleItemClick(item);
          }
        }}
        aria-label={`${item.label}: ${item.status}`}
      >
        <div className="list-item">
          <div className="status-dot" />
          <div className="list-content">
            <div className="list-title">{item.label}</div>
            <div className="list-status">{getStatusText(item.status)}</div>
            {showDetails && item.details && (
              <div className={createDetailsStyles(theme)}>
                {item.details}
              </div>
            )}
            {showLastChecked && item.lastChecked && (
              <div className={createLastCheckedStyles(theme)}>
                Last checked: {item.lastChecked.toLocaleTimeString()}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  /**
   * Render refresh button
   */
  private renderRefreshButton = (): ReactNode => {
    const { theme, isRefreshing, refreshInterval } = this.props;

    if (!refreshInterval) {
      return null;
    }

    if (!theme) {
      throw new Error('SystemStatusIndicator component requires a theme prop');
    }

    return (
      <button
        className="refresh-button"
        onClick={this.handleRefresh}
        disabled={isRefreshing}
        aria-label="Refresh status"
      >
        {isRefreshing ? '🔄' : '🔄'}
      </button>
    );
  };

  /**
   * Render last refresh info
   */
  private renderLastRefreshInfo = (): ReactNode => {
    const { theme, lastRefresh, refreshInterval } = this.props;

    if (!refreshInterval || !lastRefresh) {
      return null;
    }

    if (!theme) {
      throw new Error('SystemStatusIndicator component requires a theme prop');
    }

    return (
      <div className="last-refresh-info">
        <span className="refresh-label">Last refresh:</span>
        <span className="refresh-time">{lastRefresh.toLocaleTimeString()}</span>
      </div>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      items,
      variant = 'dots',
      size = 'md',
      showLabels = true,
      showDetails = false,
      showLastChecked = true,
      compact = false,
      orientation = 'horizontal',
      className,
      testId,
      theme,
      onItemClick,
      refreshInterval,
      onRefresh,
      mounted,
      isRefreshing,
      lastRefresh,
      handleRefresh,
      ...restProps
    } = this.props;

    if (!mounted) {
      return (
        <div className={cx('system-status-indicator-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!theme) {
      throw new Error('SystemStatusIndicator component requires a theme prop');
    }

    return (
      <div
        className={cx(
          'system-status-indicator',
          `system-status-indicator--${variant}`,
          `system-status-indicator--${size}`,
          `system-status-indicator--${orientation}`,
          {
            'system-status-indicator--compact': compact,
            'system-status-indicator--refreshing': isRefreshing
          },
          className
        )}
        data-testid={testId}
        {...restProps}
      >
        <div className={createContainerStyles(theme, { variant, orientation, compact })}>
          {variant === 'dots' && (
            <div className="status-dots">
              {items.map((item) => (
                <div key={item.id}>
                  {this.renderStatusDot(item)}
                </div>
              ))}
            </div>
          )}

          {variant === 'cards' && (
            <div className="status-cards">
              {items.map((item) => (
                <div key={item.id}>
                  {this.renderStatusCard(item)}
                </div>
              ))}
            </div>
          )}

          {variant === 'list' && (
            <div className="status-list">
              {items.map((item) => (
                <div key={item.id}>
                  {this.renderStatusListItem(item)}
                </div>
              ))}
            </div>
          )}

          {/* Refresh Controls */}
          {(refreshInterval || onRefresh) && (
            <div className="refresh-controls">
              {this.renderRefreshButton()}
              {this.renderLastRefreshInfo()}
            </div>
          )}

          {/* Empty State */}
          {items.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📊</div>
              <div className="empty-message">No status items to display</div>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default SystemStatusIndicator;

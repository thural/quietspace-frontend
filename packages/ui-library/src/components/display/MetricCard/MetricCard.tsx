/**
 * Metric Card Component - Pure UI Component
 * 
 * Pure metric display component that renders UI without internal state management.
 * All business logic is handled by MetricCardContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  createChangeColor,
  getTrendIcon,
  createCardStyles,
  createValueStyles,
  createLabelStyles,
  createLoadingStyles,
  createErrorStyles,
  createContainerStyles,
  createHeaderStyles,
  createIconStyles,
  createContentGroupStyles,
  createDescriptionStyles,
  createChangeIndicatorStyles,
  createCompactLabelStyles,
  createCompactValueStyles,
  createDetailedHeaderStyles
} from './styles';

/**
 * Metric Change interface
 */
export interface IMetricChange {
  value: string;
  type: 'increase' | 'decrease' | 'neutral';
  trend?: 'up' | 'down' | 'stable';
}

/**
 * Metric Card component props interface
 */
export interface IMetricCardProps {
  label: string;
  value: string | number;
  change?: IMetricChange;
  icon?: string;
  description?: string;
  trend?: 'up' | 'down' | 'stable';
  loading?: boolean;
  error?: string;
  variant?: 'default' | 'compact' | 'detailed';
  size?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray';
  onClick?: () => void;
  className?: string;
  testId?: string;
  /** Theme tokens object */
  theme?: ThemeTokens;

  // Container-managed props
  /** Component mounted state from container */
  mounted?: boolean;
  /** Hover state from container */
  isHovered?: boolean;
  /** Mouse enter handler from container */
  onMouseEnter?: () => void;
  /** Mouse leave handler from container */
  onMouseLeave?: () => void;
}

/**
 * Pure MetricCard Component
 * 
 * Renders metric display UI without internal state management.
 * All business logic is handled by MetricCardContainer.
 */
class MetricCard extends PureComponent<IMetricCardProps> {

  static defaultProps: Partial<IMetricCardProps> = {
    variant: 'default',
    size: 'md',
    loading: false,
    mounted: false,
    isHovered: false,
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    const { onClick } = this.props;

    if (onClick) {
      onClick();
    }
  };

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    const { onMouseEnter } = this.props;

    if (onMouseEnter) {
      onMouseEnter();
    }
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    const { onMouseLeave } = this.props;

    if (onMouseLeave) {
      onMouseLeave();
    }
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('MetricCard component requires a theme prop');
    }

    return (
      <div className={createLoadingStyles(theme)}>
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (): ReactNode => {
    const { theme, error } = this.props;

    if (!theme) {
      throw new Error('MetricCard component requires a theme prop');
    }

    return (
      <div className={createErrorStyles(theme)}>
        <div>Error</div>
        {error && <div className="error-message">{error}</div>}
      </div>
    );
  };

  /**
   * Render change indicator
   */
  private renderChangeIndicator = (): ReactNode => {
    const { theme, change, trend } = this.props;

    if (!theme) {
      throw new Error('MetricCard component requires a theme prop');
    }

    if (!change && !trend) {
      return null;
    }

    const changeColor = change ? createChangeColor(theme, change.type) : undefined;
    const trendIcon = trend ? getTrendIcon(trend) : undefined;

    return (
      <div className={createChangeIndicatorStyles(theme)}>
        {trend && <span className="text-xs">{trendIcon}</span>}
        {change && (
          <span
            className="text-sm font-medium"
            style={{ color: changeColor }}
          >
            {change.value}
          </span>
        )}
      </div>
    );
  };

  /**
   * Render default variant
   */
  private renderDefault = (): ReactNode => {
    const { theme, label, value, icon, description, size = 'md', color = 'blue', isHovered } = this.props;

    if (!theme) {
      throw new Error('MetricCard component requires a theme prop');
    }

    return (
      <div className={createCardStyles(theme, { variant: 'default', size, color, interactive: !!this.props.onClick, hovered: isHovered })}>
        <div className={createHeaderStyles(theme)}>
          {icon && (
            <div className={createIconStyles(theme, { placement: 'header', size: 'md' })}>
              {icon}
            </div>
          )}
          <div className={createLabelStyles(theme, size)}>
            {label}
          </div>
        </div>
        <div className={createValueStyles(theme, size)}>
          {value}
        </div>
        {this.renderChangeIndicator()}
        {description && (
          <div className={createDescriptionStyles(theme)}>
            {description}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render compact variant
   */
  private renderCompact = (): ReactNode => {
    const { theme, label, value, change, size = 'md', color = 'blue', isHovered } = this.props;

    if (!theme) {
      throw new Error('MetricCard component requires a theme prop');
    }

    return (
      <div className={createCardStyles(theme, { variant: 'compact', size, color, interactive: !!this.props.onClick, hovered: isHovered })}>
        <div className={createContentGroupStyles(theme)}>
          <div className={createCompactLabelStyles(theme)}>
            {label}
          </div>
          <div className={createCompactValueStyles(theme)}>
            {value}
          </div>
        </div>
        {change && this.renderChangeIndicator()}
      </div>
    );
  };

  /**
   * Render detailed variant
   */
  private renderDetailed = (): ReactNode => {
    const { theme, label, value, icon, description, change, size = 'md', color = 'blue', isHovered } = this.props;

    if (!theme) {
      throw new Error('MetricCard component requires a theme prop');
    }

    return (
      <div className={createCardStyles(theme, { variant: 'detailed', size, color, interactive: !!this.props.onClick, hovered: isHovered })}>
        <div className={createDetailedHeaderStyles(theme)}>
          {icon && (
            <div className={createIconStyles(theme, { placement: 'header', size: 'md' })}>
              {icon}
            </div>
          )}
          <div className={createLabelStyles(theme, size)}>
            {label}
          </div>
        </div>
        <div className={createValueStyles(theme, size)}>
          {value}
        </div>
        {change && this.renderChangeIndicator()}
        {description && (
          <div className={createDescriptionStyles(theme)}>
            {description}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      label,
      value,
      change,
      icon,
      description,
      trend,
      loading,
      error,
      variant = 'default',
      size = 'md',
      color = 'blue',
      onClick,
      className,
      testId,
      theme,
      mounted,
      isHovered,
      onMouseEnter,
      onMouseLeave,
      ...restProps
    } = this.props;

    if (!mounted) {
      return (
        <div className={cx('metric-card-loading', className)} data-testid={testId}>
          <div className="loading-placeholder">...</div>
        </div>
      );
    }

    if (!theme) {
      throw new Error('MetricCard component requires a theme prop');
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
          'metric-card',
          `metric-card--${variant}`,
          `metric-card--${size}`,
          `metric-card--${color}`,
          {
            'metric-card--hovered': isHovered,
            'metric-card--clickable': !!onClick
          },
          className
        )}
        data-testid={testId}
        onClick={this.handleClick}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        {...restProps}
      >
        {variant === 'compact' && this.renderCompact()}
        {variant === 'detailed' && this.renderDetailed()}
        {variant === 'default' && this.renderDefault()}
      </div>
    );
  }
}

export default MetricCard;

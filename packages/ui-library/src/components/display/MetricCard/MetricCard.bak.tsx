/**
 * Metric Card Component
 * 
 * A reusable metric display component with labels, values, and change indicators.
 * Provides flexible metric visualization with various styling options.
 */

import React from 'react';
import { BaseClassComponent } from '../../base/BaseClassComponent';
import { IMetricCardProps, IMetricCardState } from './interfaces';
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
 * Metric Card Component
 * 
 * Provides metric display with:
 * - Flexible value and change indicators
 * - Multiple variants (default, compact, detailed)
 * - Color-coded change indicators
 * - Loading and error states
 * - Click interactions and hover effects
 * - Responsive design and accessibility
 * 
 * Built using enterprise BaseClassComponent pattern with lifecycle management.
 */
export class MetricCard extends BaseClassComponent<IMetricCardProps, IMetricCardState> {

  protected override getInitialState(): Partial<IMetricCardState> {
    return {
      isHovered: false
    };
  }

  /**
   * Handle mouse enter
   */
  private handleMouseEnter = (): void => {
    this.safeSetState({ isHovered: true });
  };

  /**
   * Handle mouse leave
   */
  private handleMouseLeave = (): void => {
    this.safeSetState({ isHovered: false });
  };

  /**
   * Handle click
   */
  private handleClick = (): void => {
    if (this.props.onClick) {
      this.props.onClick();
    }
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    return (
      <div className={createLoadingStyles(this.props.theme)}>
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
      </div>
    );
  };

  /**
   * Render error state
   */
  protected renderError = (): React.ReactNode => {
    const { error } = this.props;

    return (
      <div className={createErrorStyles(this.props.theme)}>
        <div>Error</div>
        {error && <div className="error-message">{error}</div>}
      </div>
    );
  };

  /**
   * Render change indicator
   */
  private renderChange = (): React.ReactNode => {
    const { change, trend } = this.props;

    if (!change && !trend) {
      return null;
    }

    if (change) {
      return (
        <div className={createChangeIndicatorStyles(this.props.theme)}>
          {trend && <span className="text-xs">{getTrendIcon(trend)}</span>}
          <span className="text-sm font-medium">{change.value}</span>
        </div>
      );
    }

    if (trend) {
      return (
        <div className={createChangeIndicatorStyles(this.props.theme)}>
          <span className="text-sm">{getTrendIcon(trend)}</span>
        </div>
      );
    }

    return null;
  };

  /**
   * Render default variant
   */
  private renderDefault = (): React.ReactNode => {
    const { label, value, icon, description } = this.props;

    return (
      <div className={createContainerStyles(this.props.theme, { variant: 'default' })}>
        {/* Header */}
        <div className={createHeaderStyles(this.props.theme)}>
          <div className={createLabelStyles(this.props.theme, this.props.size || 'md')}>
            {label}
          </div>
          {icon && <span className={createIconStyles(this.props.theme, { placement: 'header', size: 'md' })}>{icon}</span>}
        </div>

        {/* Value */}
        <div className={createValueStyles(this.props.theme, this.props.size || 'md')}>
          {value}
        </div>

        {/* Change */}
        {this.renderChange()}

        {/* Description */}
        {description && (
          <div className={createDescriptionStyles(this.props.theme)}>
            {description}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render compact variant
   */
  private renderCompact = (): React.ReactNode => {
    const { label, value, change, icon } = this.props;

    return (
      <div className={createContainerStyles(this.props.theme, { variant: 'compact' })}>
        <div className={createContentGroupStyles(this.props.theme, { direction: 'horizontal' })}>
          {icon && <span className={createIconStyles(this.props.theme, { placement: 'inline', size: 'md' })}>{icon}</span>}
          <div>
            <div className={createCompactLabelStyles(this.props.theme)}>
              {label}
            </div>
            <div className={createCompactValueStyles(this.props.theme)}>
              {value}
            </div>
          </div>
        </div>
        {change && (
          <div className={`text-sm font-medium ${createChangeColor(this.props.theme, change.type)}`}>
            {change.value}
          </div>
        )}
      </div>
    );
  };

  /**
   * Render detailed variant
   */
  private renderDetailed = (): React.ReactNode => {
    const { label, value, icon, description } = this.props;

    return (
      <div className={createContainerStyles(this.props.theme, { variant: 'detailed' })}>
        {/* Header with icon */}
        <div className={createDetailedHeaderStyles(this.props.theme)}>
          <div className={createContentGroupStyles(this.props.theme, { direction: 'horizontal' })}>
            {icon && <span className={createIconStyles(this.props.theme, { placement: 'inline', size: 'lg' })}>{icon}</span>}
            <div>
              <div className={createLabelStyles(this.props.theme, this.props.size || 'md')}>
                {label}
              </div>
              {description && (
                <div className={createDescriptionStyles(this.props.theme)}>
                  {description}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Value */}
        <div className={`${createValueStyles(this.props.theme, this.props.size || 'md')} text-gray-900`}>
          {value}
        </div>

        {/* Change with trend */}
        {this.renderChange()}
      </div>
    );
  };

  protected override renderContent(): React.ReactNode {
    const { loading = false, error, variant = 'default', onClick } = this.props;
    const { isHovered } = this.state;

    const cardContent = (
      <div
        className={createCardStyles(
          this.props.theme,
          {
            variant,
            size: this.props.size || 'md',
            color: this.props.color || 'blue',
            interactive: !!onClick,
            hovered: isHovered
          }
        ) + (this.props.className || '')}
        onMouseEnter={this.handleMouseEnter}
        onMouseLeave={this.handleMouseLeave}
        onClick={this.handleClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      >
        {/* Loading State */}
        {loading && this.renderLoading()}

        {/* Error State */}
        {error && !loading && this.renderError()}

        {/* Normal State */}
        {!loading && !error && (
          <>
            {variant === 'default' && this.renderDefault()}
            {variant === 'compact' && this.renderCompact()}
            {variant === 'detailed' && this.renderDetailed()}
          </>
        )}
      </div>
    );

    return cardContent;
  }
}

export default MetricCard;

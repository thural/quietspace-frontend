/**
 * KPI Grid Component
 * 
 * Enterprise-grade KPI grid with responsive layouts,
 * trend indicators, and comprehensive metric displays.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IKPIGridProps,
  KPIValue,
  StatCardVariant
} from './interfaces/StatsDashboard.types';
import { createDashboardGridStyles, createMetricDisplayStyles } from './styles/StatsDashboard.styles';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * KPI Grid Component
 * 
 * A comprehensive KPI grid that provides responsive metric displays
 * with trend indicators, change percentages, and various visual styles.
 * Follows atomic design principles as an organism component.
 */
export class KPIGrid extends React.PureComponent<IKPIGridProps> {
  static defaultProps: Partial<IKPIGridProps> = {
    columns: 4,
    gap: 'md',
    responsive: true,
    testId: 'kpi-grid'
  };

  /**
   * Handle item click
   */
  private handleItemClick = (item: any): void => {
    const { onItemClick } = this.props;
    
    if (onItemClick) {
      onItemClick(item);
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IKPIGridProps): boolean => {
    if (!props.items || props.items.length === 0) {
      console.warn('KPIGrid: items prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('KPIGrid component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Format KPI value
   */
  private formatKPIValue = (value: KPIValue): string => {
    if (value.formatted) {
      return value.formatted;
    }
    
    // Format with unit if provided
    if (value.unit) {
      return `${value.current.toLocaleString()} ${value.unit}`;
    }
    
    return value.current.toLocaleString();
  };

  /**
   * Get trend direction
   */
  private getTrendDirection = (value: KPIValue): 'up' | 'down' | 'neutral' => {
    if (!value.previous || value.previous === value.current) {
      return 'neutral';
    }
    
    return value.current > value.previous ? 'up' : 'down';
  };

  /**
   * Get change percentage
   */
  private getChangePercentage = (value: KPIValue): number => {
    if (!value.previous || value.previous === 0) {
      return 0;
    }
    
    return ((value.current - value.previous) / value.previous) * 100;
  };

  /**
   * Get target achievement
   */
  private getTargetAchievement = (value: KPIValue): number => {
    if (!value.target) {
      return 0;
    }
    
    return (value.current / value.target) * 100;
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      items,
      columns,
      gap,
      responsive,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const kpiTheme = this.getTheme();

    // Generate styles
    const gridStyles = createDashboardGridStyles(kpiTheme, {
      layout: 'grid',
      columns,
      gap,
      responsive
    });

    // Combine class names
    const combinedClassName = [
      gridStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
      >
        {items.map((item, index) => {
          const value = item.value;
          const variant = item.variant || 'default';
          const config = item.config || {};
          
          return (
            <div
              key={item.id}
              onClick={() => this.handleItemClick(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className="metric-display" style={{ height: '100%' }}>
                {/* Title */}
                {item.title && (
                  <Text 
                    theme={kpiTheme}
                    variant="h4"
                    weight="semibold"
                    color={variant}
                    style={{ marginBottom: kpiTheme.spacing.sm }}
                  >
                    {item.title}
                  </Text>
                )}
                
                {/* Subtitle */}
                {item.subtitle && (
                  <Text 
                    theme={kpiTheme}
                    variant="body2"
                    color={variant === 'default' ? 'secondary' : 'inverse'}
                    style={{ marginBottom: kpiTheme.spacing.md }}
                  >
                    {item.subtitle}
                  </Text>
                )}
                
                {/* KPI Value */}
                <div className="kpi-value" style={{ marginBottom: kpiTheme.spacing.sm }}>
                  {item.icon && (
                    <div style={{ 
                      marginRight: kpiTheme.spacing.sm, 
                      fontSize: '2rem',
                      color: variant === 'default' ? kpiTheme.colors.text.primary : kpiTheme.colors.text.inverse 
                    }}>
                      {item.icon}
                    </div>
                  )}
                  
                  <div style={{ fontSize: '2.5rem', fontWeight: kpiTheme.typography.fontWeight.bold }}>
                    {this.formatKPIValue(value)}
                  </div>
                  
                  {/* Unit */}
                  {value.unit && (
                    <div style={{ 
                      fontSize: kpiTheme.typography.fontSize.sm,
                      color: variant === 'default' ? kpiTheme.colors.text.secondary : kpiTheme.colors.text.inverse,
                      marginLeft: kpiTheme.spacing.xs 
                    }}>
                      {value.unit}
                    </div>
                  )}
                </div>
                
                {/* Trend and Change */}
                {(config.showTrend || config.showChange) && (
                  <div className="kpi-trend">
                    {config.showTrend && (
                      <span className={this.getTrendDirection(value)}>
                        {config.showTrend === true ? (this.getTrendDirection(value) === 'up' ? '↑' : this.getTrendDirection(value) === 'down' ? '↓' : '→') : ''}
                      </span>
                    )}
                    
                    {config.showChange && (
                      <span className={this.getChangePercentage(value) >= 0 ? 'positive' : 'negative'}>
                        {this.getChangePercentage(value) >= 0 ? '+' : ''}{Math.abs(this.getChangePercentage(value)).toFixed(1)}%
                      </span>
                    )}
                  </div>
                )}
                
                {/* Target */}
                {config.showTarget && (
                  <div className="kpi-target">
                    <div style={{ 
                      width: '80px', 
                      height: '6px', 
                      background: kpiTheme.colors.background.secondary, 
                      borderRadius: kpiTheme.radius.full,
                      overflow: 'hidden' 
                    }}>
                      <div 
                        style={{ 
                          width: `${this.getTargetAchievement(value)}%`, 
                          height: '100%', 
                          background: kpiTheme.colors.semantic?.success || '#10b981' 
                        }} 
                      />
                    </div>
                    <span style={{ marginLeft: kpiTheme.spacing.xs, fontSize: kpiTheme.typography.fontSize.xs }}>
                      {this.getTargetAchievement(value).toFixed(0)}% of target
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
}

export default KPIGrid;

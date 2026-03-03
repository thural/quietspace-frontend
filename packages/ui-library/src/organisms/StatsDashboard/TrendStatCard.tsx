/**
 * Trend Stat Card Component
 * 
 * Enterprise-grade trend stat card with trend visualization
 * and comprehensive theming for dashboard displays.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITrendStatCardProps, ExtendedStatCardSize } from '../interfaces/ExtendedStats.types';
import { createTrendStatCardStyles } from '../styles/ExtendedStats.styles';

// Import atoms for composition
import Text from '../../atoms/Text';

/**
 * Trend Stat Card Component
 * 
 * A comprehensive trend stat card that provides trend visualization
 * with chart display and flexible configuration.
 * Follows atomic design principles as an organism component.
 */
export class TrendStatCard extends React.PureComponent<ITrendStatCardProps> {
  static defaultProps: Partial<ITrendStatCardProps> = {
    size: 'md',
    showChart: true,
    testId: 'trend-stat-card'
  };

  /**
   * Calculate trend statistics
   */
  private calculateTrendStats = (): { current: number; change: number; direction: 'up' | 'down' | 'neutral' } => {
    const { data } = this.props;
    
    if (!data || data.length === 0) {
      return { current: 0, change: 0, direction: 'neutral' };
    }
    
    const current = data[data.length - 1].value;
    const previous = data.length > 1 ? data[data.length - 2].value : current;
    const change = current - previous;
    const direction = change > 0 ? 'up' : change < 0 ? 'down' : 'neutral';
    
    return { current, change, direction };
  };

  /**
   * Generate SVG path for trend chart
   */
  private generateChartPath = (): string => {
    const { data } = this.props;
    
    if (!data || data.length === 0) {
      return '';
    }
    
    const width = 200;
    const height = 100;
    const padding = 10;
    
    // Find min and max values
    const values = data.map(d => d.value);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const range = maxValue - minValue || 1;
    
    // Generate path points
    const points = data.map((point, index) => {
      const x = padding + (index / (data.length - 1)) * (width - 2 * padding);
      const y = padding + (1 - (point.value - minValue) / range) * (height - 2 * padding);
      return `${x},${y}`;
    });
    
    return `M ${points.join(' L ')}`;
  };

  /**
   * Generate SVG area path for trend chart
   */
  private generateAreaPath = (): string => {
    const { data } = this.props;
    
    if (!data || data.length === 0) {
      return '';
    }
    
    const width = 200;
    const height = 100;
    const padding = 10;
    
    // Find min and max values
    const values = data.map(d => d.value);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const range = maxValue - minValue || 1;
    
    // Generate path points
    const points = data.map((point, index) => {
      const x = padding + (index / (data.length - 1)) * (width - 2 * padding);
      const y = padding + (1 - (point.value - minValue) / range) * (height - 2 * padding);
      return `${x},${y}`;
    });
    
    // Create area path
    const areaPath = [
      `M ${points[0]}`,
      ...points.slice(1).map(point => `L ${point}`),
      `L ${width - padding},${height - padding}`,
      `L ${padding},${height - padding}`,
      'Z'
    ].join(' ');
    
    return areaPath;
  };

  /**
   * Validates component props
   */
  private validateProps = (props: ITrendStatCardProps): boolean => {
    if (!props.title) {
      console.warn('TrendStatCard: title prop is required');
      return false;
    }
    
    if (!props.data || props.data.length === 0) {
      console.warn('TrendStatCard: data prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('TrendStatCard component requires a theme prop');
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
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      title,
      data,
      period,
      size = 'md',
      showChart = true,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const cardTheme = this.getTheme();

    // Calculate trend statistics
    const { current, change, direction } = this.calculateTrendStats();

    // Generate chart paths
    const chartPath = this.generateChartPath();
    const areaPath = this.generateAreaPath();

    // Generate styles
    const cardStyles = createTrendStatCardStyles(cardTheme, {
      showChart
    });

    // Combine class names
    const combinedClassName = [
      cardStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        className={combinedClassName}
        data-testid={testId}
        role="region"
        aria-label={`${title} trend`}
      >
        {/* Title */}
        <Text 
          theme={cardTheme}
          variant="h4"
          weight="semibold"
          color="primary"
        >
          {title}
        </Text>
        
        {/* Current Value */}
        <div style={{ 
          fontSize: cardTheme.typography.fontSize['2xl'],
          fontWeight: cardTheme.typography.fontWeight.bold,
          color: cardTheme.colors.text.primary 
        }}>
          {current.toLocaleString()}
        </div>
        
        {/* Change Indicator */}
        <div style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: cardTheme.spacing.xs,
          fontSize: cardTheme.typography.fontSize.sm,
          color: direction === 'up' ? cardTheme.colors.semantic?.success : 
                direction === 'down' ? cardTheme.colors.semantic?.error : 
                cardTheme.colors.text.secondary 
        }}>
          <span>{direction === 'up' ? '↑' : direction === 'down' ? '↓' : '→'}</span>
          <span>{change > 0 ? '+' : ''}{change.toLocaleString()}</span>
        </div>
        
        {/* Trend Chart */}
        {showChart && (
          <div className="trend-chart">
            <svg viewBox="0 0 200 100" style={{ width: '100%', height: '100px' }}>
              {/* Area */}
              <path
                className="chart-area"
                d={areaPath}
              />
              
              {/* Line */}
              <path
                className="chart-line"
                d={chartPath}
                fill="none"
              />
            </svg>
          </div>
        )}
        
        {/* Period */}
        {period && (
          <div className="trend-period">
            {period}
          </div>
        )}
      </div>
    );
  }
}

export default TrendStatCard;

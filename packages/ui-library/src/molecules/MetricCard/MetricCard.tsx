import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for MetricCard component
 */
export interface IMetricCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: {
    value: string;
    direction: 'up' | 'down' | 'stable';
    color: 'positive' | 'negative' | 'neutral';
  };
  theme: ThemeTokens;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * MetricCard component - Pure UI for displaying analytics metrics
 * 
 * This is a reusable component that can be used across any feature requiring
 * metric display cards. It contains no business logic and is purely presentational.
 */
export class MetricCard extends PureComponent<IMetricCardProps> {
  static defaultProps: Partial<IMetricCardProps> = {
    trend: undefined,
    className: '',
    style: {}
  };

  private getTrendIcon = (direction: 'up' | 'down' | 'stable'): string => {
    switch (direction) {
      case 'up': return '📈';
      case 'down': return '📉';
      case 'stable': return '➡️';
      default: return '📊';
    }
  };

  private getTrendColor = (color: 'positive' | 'negative' | 'neutral', theme: ThemeTokens): string => {
    switch (color) {
      case 'positive': return theme.colors.semantic.success || '#10b981';
      case 'negative': return theme.colors.semantic.error || '#dc2626';
      case 'neutral': return theme.colors.text.secondary || '#6b7280';
      default: return theme.colors.text.secondary || '#6b7280';
    }
  };

  public override render(): ReactNode {
    const { title, value, icon, trend, theme, className, style } = this.props;

    return (
      <Container 
        className={`metric-card ${className}`}
        style={{
          backgroundColor: theme.colors.background.primary || '#ffffff',
          border: `1px solid ${theme.colors.border.light || '#e5e7eb'}`,
          borderRadius: '8px',
          padding: '20px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          ...style
        }}
      >
        <Container 
          className="metric-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px'
          }}
        >
          <Text 
            variant="body2"
            style={{
              fontSize: '14px',
              color: theme.colors.text.secondary || '#6b7280',
              margin: 0
            }}
          >
            {title}
          </Text>
          <Text 
            variant="body1"
            style={{
              fontSize: '20px',
              margin: 0
            }}
          >
            {icon}
          </Text>
        </Container>
        
        <Text 
          variant="h3"
          style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: theme.colors.text.primary || '#1f2937',
            marginBottom: '4px',
            margin: '0 0 4px 0'
          }}
        >
          {value}
        </Text>
        
        {trend && (
          <Text 
            variant="caption"
            style={{
              fontSize: '12px',
              color: this.getTrendColor(trend.color, theme),
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {this.getTrendIcon(trend.direction)} {trend.value}
          </Text>
        )}
      </Container>
    );
  }
}

export default MetricCard;

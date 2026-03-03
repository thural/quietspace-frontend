import React, { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Props for Alert/Insight item
 */
export interface IAlertItem {
  id: string;
  title: string;
  impact: 'critical' | 'high' | 'medium' | 'low';
  trend: 'increasing' | 'decreasing' | 'stable';
  changePercentage: number;
  timeframe: string;
  description: string;
  recommendations: string[];
}

/**
 * Props for AlertsPanel component
 */
export interface IAlertsPanelProps {
  insights: IAlertItem[];
  theme: ThemeTokens;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
  showEmptyState?: boolean;
}

/**
 * AlertsPanel component - Pure UI for displaying insights and alerts
 * 
 * This is a reusable component that can be used across any feature requiring
 * insights and alerts display. It contains no business logic and is purely presentational.
 */
export class AlertsPanel extends PureComponent<IAlertsPanelProps> {
  static defaultProps: Partial<IAlertsPanelProps> = {
    className: '',
    style: {},
    title: 'AI Insights',
    showEmptyState: true
  };

  private getTrendIcon = (trend: string): string => {
    switch (trend) {
      case 'increasing': return '📈';
      case 'decreasing': return '📉';
      case 'stable': return '➡️';
      default: return '📊';
    }
  };

  private getImpactColor = (impact: string, theme: ThemeTokens): string => {
    switch (impact) {
      case 'critical': return theme.colors.semantic.error || '#dc2626';
      case 'high': return theme.colors.semantic.warning || '#f59e0b';
      case 'medium': return theme.colors.brand[500] || '#3b82f6';
      case 'low': return theme.colors.semantic.success || '#10b981';
      default: return theme.colors.text.secondary || '#6b7280';
    }
  };

  private formatPercentage = (num: number): string => {
    const sign = num >= 0 ? '+' : '';
    return `${sign}${num.toFixed(1)}%`;
  };

  private getAlertCardStyles = (theme: ThemeTokens): React.CSSProperties => ({
    backgroundColor: theme.colors.background.primary || '#ffffff',
    border: `1px solid ${theme.colors.border.light || '#e5e7eb'}`,
    borderRadius: '8px',
    padding: '16px',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
  });

  private getImpactBadgeStyles = (impact: string, theme: ThemeTokens): React.CSSProperties => {
    const color = this.getImpactColor(impact, theme);
    return {
      padding: '2px 8px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500',
      backgroundColor: `${color}20`,
      color: color
    };
  };

  public override render(): ReactNode {
    const { insights, theme, className, style, title, showEmptyState } = this.props;

    if (insights.length === 0 && showEmptyState) {
      return (
        <Container 
          className={`alerts-panel empty ${className}`}
          style={{
            marginBottom: '32px',
            ...style
          }}
        >
          <Text 
            variant="h3"
            style={{
              fontSize: '20px',
              fontWeight: '600',
              color: theme.colors.text.primary || '#1f2937',
              margin: '0 0 16px 0'
            }}
          >
            {title}
          </Text>
          <Container 
            className="empty-state"
            style={{
              backgroundColor: theme.colors.background.secondary || '#f9fafb',
              border: `1px solid ${theme.colors.border.light || '#e5e7eb'}`,
              borderRadius: '8px',
              padding: '32px',
              textAlign: 'center'
            }}
          >
            <Text 
              variant="body1"
              style={{
                color: theme.colors.text.secondary || '#6b7280',
                margin: 0
              }}
            >
              No insights available at this time.
            </Text>
          </Container>
        </Container>
      );
    }

    return (
      <Container 
        className={`alerts-panel ${className}`}
        style={{
          marginBottom: '32px',
          ...style
        }}
      >
        <Text 
          variant="h3"
          style={{
            fontSize: '20px',
            fontWeight: '600',
            color: theme.colors.text.primary || '#1f2937',
            margin: '0 0 16px 0'
          }}
        >
          {title}
        </Text>
        
        <Container 
          className="insights-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '16px'
          }}
        >
          {insights.map(insight => (
            <Container 
              key={insight.id}
              className="insight-card"
              style={this.getAlertCardStyles(theme)}
            >
              <Container 
                className="insight-header"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '8px'
                }}
              >
                <Text 
                  variant="body1"
                  style={{
                    fontWeight: '600',
                    color: theme.colors.text.primary || '#1f2937',
                    margin: 0,
                    flex: 1
                  }}
                >
                  {insight.title}
                </Text>
                <span style={this.getImpactBadgeStyles(insight.impact, theme)}>
                  {insight.impact}
                </span>
              </Container>
              
              <Container 
                className="insight-trend"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '8px'
                }}
              >
                <Text 
                  variant="caption"
                  style={{
                    fontSize: '12px',
                    color: theme.colors.text.secondary || '#6b7280',
                    margin: 0
                  }}
                >
                  {this.getTrendIcon(insight.trend)}
                </Text>
                <Text 
                  variant="caption"
                  style={{
                    fontSize: '12px',
                    color: theme.colors.text.secondary || '#6b7280',
                    margin: 0
                  }}
                >
                  {this.formatPercentage(insight.changePercentage)}
                </Text>
                <Text 
                  variant="caption"
                  style={{
                    fontSize: '12px',
                    color: theme.colors.text.secondary || '#6b7280',
                    margin: 0
                  }}
                >
                  {insight.timeframe}
                </Text>
              </Container>
              
              <Text 
                variant="body2"
                style={{
                  color: theme.colors.text.secondary || '#374151',
                  fontSize: '14px',
                  marginBottom: '12px',
                  margin: '0 0 12px 0'
                }}
              >
                {insight.description}
              </Text>
              
              {insight.recommendations.length > 0 && (
                <Container 
                  className="recommendations"
                  style={{
                    marginTop: '12px'
                  }}
                >
                  <Text 
                    variant="body2"
                    style={{
                      fontWeight: '600',
                      color: theme.colors.text.primary || '#1f2937',
                      fontSize: '14px',
                      marginBottom: '8px',
                      margin: '0 0 8px 0'
                    }}
                  >
                    Recommendations:
                  </Text>
                  <ul style={{
                    margin: 0,
                    paddingLeft: '16px',
                    color: theme.colors.text.secondary || '#374151',
                    fontSize: '14px'
                  }}>
                    {insight.recommendations.map((rec: string, index: number) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </Container>
              )}
            </Container>
          ))}
        </Container>
      </Container>
    );
  }
}

export default AlertsPanel;

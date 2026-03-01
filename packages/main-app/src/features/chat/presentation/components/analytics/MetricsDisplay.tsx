/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock components for now - in real implementation these would be actual components
const MockContainer = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={`${css`
    padding: 16px;
    border-radius: 8px;
    border: 1px solid #e5e7eb;
    transition: box-shadow 0.2s ease;
    
    &:hover {
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
  `} ${className || ''}`}>
    {children}
  </div>
);

const MockTypography = ({ children, type, className }: { 
  children: ReactNode; 
  type?: string;
  className?: string;
}) => (
  <div className={`${css`
    font-size: ${type === 'h4' || type === 'h5' ? '20px' : '14px'};
    font-weight: ${type === 'h4' || type === 'h5' ? '600' : '400'};
    color: ${type === 'h4' || type === 'h5' ? '#111827' : '#4b5563'};
    margin-bottom: ${type === 'h4' || type === 'h5' ? '10px' : '5px'};
  `} ${className || ''}`}>
    {children}
  </div>
);

// Mock icons
const MockTrendingUpIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #10b981;
  `}>📈</div>
);

const MockTrendingDownIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #ef4444;
  `}>📉</div>
);

const MockActivityIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #8b5cf6;
  `}>⚡</div>
);

const MockZapIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #f59e0b;
  `}>⚡</div>
);

const MockUsersIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #10b981;
  `}>👥</div>
);

const MockMessageCircleIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #3b82f6;
  `}>💬</div>
);

const MockClockIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #f59e0b;
  `}>⏰</div>
);

const MockCheckCircleIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #10b981;
  `}>✅</div>
);

const MockAlertCircleIcon = () => (
  <div className={css`
    font-size: 20px;
    color: #ef4444;
  `}>⚠️</div>
);

const MockBarChartIcon = () => (
  <div className={css`
    font-size: 24px;
    color: #6b7280;
  `}>📊</div>
);

// Mock analytics hook
const mockUseAnalytics = () => ({
  state: { 
    metrics: {}, 
    lastUpdated: new Date(),
    isLoading: false 
  },
  getMetrics: () => ({
    totalMessages: 15420,
    activeUsers: 342,
    engagementRate: 87,
    performanceScore: 94,
    averageResponseTime: 245,
    cacheHitRate: 92,
    errorRate: 1.2
  })
});

interface IMetricsDisplayProps {
  className?: string;
  showTrends?: boolean;
  compact?: boolean;
  refreshInterval?: number;
}

interface IMetricCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  status?: 'good' | 'warning' | 'error';
  color?: string;
}

/**
 * Individual metric card component
 */
class MetricCard extends PureComponent<IMetricCardProps> {
  private getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return `text-${status}-600 bg-${status}-100`;
    }
  };

  private getTrendIcon = (isPositive: boolean) => {
    return isPositive ? (
      <MockTrendingUpIcon />
    ) : (
      <MockTrendingDownIcon />
    );
  };

  public override render(): ReactNode {
    const { title, value, icon, trend, status = 'good', color = 'blue' } = this.props;

    return (
      <MockContainer>
        <div className={css`
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            gap: 8px;
          `}>
            <div className={css`
              padding: 8px;
              border-radius: 8px;
              ${status === 'good' ? 'color: #059669; background: #d1fae5;' :
                status === 'warning' ? 'color: #d97706; background: #fef3c7;' :
                'color: #dc2626; background: #fee2e2;'}
            `}>
              {icon}
            </div>
            <MockTypography className={css`
              font-size: 14px;
              color: #6b7280;
            `}>{title}</MockTypography>
          </div>

          {trend && (
            <div className={css`
              display: flex;
              align-items: center;
              gap: 4px;
            `}>
              {this.getTrendIcon(trend.isPositive)}
              <MockTypography className={css`
                font-size: 14px;
                font-weight: 500;
                ${trend.isPositive ? 'color: #059669;' : 'color: #dc2626;'}
              `}>
                {trend.isPositive ? '+' : ''}{trend.value}%
              </MockTypography>
            </div>
          )}
        </div>

        <MockTypography className={css`
          font-size: 24px;
          font-weight: bold;
          color: #111827;
        `}>{value}</MockTypography>
      </MockContainer>
    );
  }
}

/**
 * Metrics Display component that shows real-time chat metrics
 */
export class MetricsDisplay extends PureComponent<IMetricsDisplayProps> {
  private state = {
    previousMetrics: null as any,
    trends: {} as Record<string, any>
  };

  public override componentDidMount(): void {
    // Initialize trends calculation
    this.calculateTrends();
  }

  public override componentDidUpdate(prevProps: IMetricsDisplayProps): void {
    // Recalculate trends if refresh interval changes
    if (prevProps.refreshInterval !== this.props.refreshInterval) {
      this.calculateTrends();
    }
  }

  private calculateTrends = (): void => {
    const analytics = mockUseAnalytics();
    const currentMetrics = analytics.getMetrics();
    const { previousMetrics } = this.state;

    if (previousMetrics) {
      const newTrends: Record<string, any> = {};

      // Calculate percentage changes
      Object.keys(currentMetrics).forEach(key => {
        const currentValue = currentMetrics[key as keyof typeof currentMetrics];
        const previousValue = previousMetrics[key];

        if (typeof currentValue === 'number' && typeof previousValue === 'number' && previousValue > 0) {
          const change = ((currentValue - previousValue) / previousValue) * 100;
          newTrends[key] = {
            value: Math.abs(Math.round(change * 10) / 10),
            isPositive: change >= 0
          };
        }
      });

      this.setState({ trends: newTrends });
    }

    this.setState({ previousMetrics: currentMetrics });
  };

  private getPerformanceStatus = (score: number): 'good' | 'warning' | 'error' => {
    if (score >= 90) return 'good';
    if (score >= 75) return 'warning';
    return 'error';
  };

  private getErrorStatus = (rate: number): 'good' | 'warning' | 'error' => {
    if (rate <= 2) return 'good';
    if (rate <= 5) return 'warning';
    return 'error';
  };

  private getCacheStatus = (rate: number): 'good' | 'warning' | 'error' => {
    if (rate >= 90) return 'good';
    if (rate >= 75) return 'warning';
    return 'error';
  };

  public override render(): ReactNode {
    const { className = '', showTrends = true, compact = false } = this.props;
    const { trends } = this.state;
    const analytics = mockUseAnalytics();
    const metrics = analytics.getMetrics();

    if (compact) {
      return (
        <div className={`${css`
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          
          @media (min-width: 768px) {
            grid-template-columns: repeat(4, 1fr);
          }
        `} ${className}`}>
          <div className={css`
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px;
            background: #eff6ff;
            border-radius: 8px;
          `}>
            <MockMessageCircleIcon />
            <div>
              <MockTypography className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Messages</MockTypography>
              <MockTypography className={css`
                font-size: 14px;
                font-weight: bold;
              `}>{metrics.totalMessages.toLocaleString()}</MockTypography>
            </div>
          </div>

          <div className={css`
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px;
            background: #f0fdf4;
            border-radius: 8px;
          `}>
            <MockUsersIcon />
            <div>
              <MockTypography className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Active</MockTypography>
              <MockTypography className={css`
                font-size: 14px;
                font-weight: bold;
              `}>{metrics.activeUsers}</MockTypography>
            </div>
          </div>

          <div className={css`
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px;
            background: #faf5ff;
            border-radius: 8px;
          `}>
            <MockActivityIcon />
            <div>
              <MockTypography className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Performance</MockTypography>
              <MockTypography className={css`
                font-size: 14px;
                font-weight: bold;
              `}>{metrics.performanceScore}%</MockTypography>
            </div>
          </div>

          <div className={css`
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px;
            background: #fefce8;
            border-radius: 8px;
          `}>
            <MockZapIcon />
            <div>
              <MockTypography className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Cache</MockTypography>
              <MockTypography className={css`
                font-size: 14px;
                font-weight: bold;
              `}>{metrics.cacheHitRate}%</MockTypography>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`${css`
        display: flex;
        flex-direction: column;
        gap: 24px;
      `} ${className}`}>
        {/* Header */}
        <div className={css`
          display: flex;
          align-items: center;
          justify-content: space-between;
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            gap: 12px;
          `}>
            <MockBarChartIcon />
            <div>
              <MockTypography type="h4">Real-time Metrics</MockTypography>
              <MockTypography className={css`
                font-size: 14px;
                color: #6b7280;
              `}>
                Last updated: {analytics.state.lastUpdated?.toLocaleTimeString() || 'Never'}
              </MockTypography>
            </div>
          </div>

          {analytics.state.isLoading && (
            <div className={css`
              display: flex;
              align-items: center;
              gap: 8px;
              color: #2563eb;
            `}>
              <MockActivityIcon />
              <MockTypography className={css`
                font-size: 14px;
              `}>Updating...</MockTypography>
            </div>
          )}
        </div>

        {/* Primary Metrics */}
        <div className={css`
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          
          @media (min-width: 768px) {
            grid-template-columns: repeat(2, 1fr);
          }
          
          @media (min-width: 1024px) {
            grid-template-columns: repeat(4, 1fr);
          }
        `}>
          <MetricCard
            title="Total Messages"
            value={metrics.totalMessages.toLocaleString()}
            icon={<MockMessageCircleIcon />}
            trend={showTrends ? trends.totalMessages : undefined}
            color="blue"
          />

          <MetricCard
            title="Active Users"
            value={metrics.activeUsers}
            icon={<MockUsersIcon />}
            trend={showTrends ? trends.activeUsers : undefined}
            color="green"
          />

          <MetricCard
            title="Engagement Rate"
            value={`${metrics.engagementRate}%`}
            icon={<MockTrendingUpIcon />}
            trend={showTrends ? trends.engagementRate : undefined}
            color="purple"
          />

          <MetricCard
            title="Performance Score"
            value={`${metrics.performanceScore}%`}
            icon={<MockActivityIcon />}
            trend={showTrends ? trends.performanceScore : undefined}
            status={this.getPerformanceStatus(metrics.performanceScore)}
          />
        </div>

        {/* Secondary Metrics */}
        <div className={css`
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          
          @media (min-width: 768px) {
            grid-template-columns: repeat(3, 1fr);
          }
        `}>
          <MetricCard
            title="Avg Response Time"
            value={`${metrics.averageResponseTime}ms`}
            icon={<MockClockIcon />}
            trend={showTrends ? trends.averageResponseTime : undefined}
            color="yellow"
          />

          <MetricCard
            title="Cache Hit Rate"
            value={`${metrics.cacheHitRate}%`}
            icon={<MockZapIcon />}
            trend={showTrends ? trends.cacheHitRate : undefined}
            status={this.getCacheStatus(metrics.cacheHitRate)}
          />

          <MetricCard
            title="Error Rate"
            value={`${metrics.errorRate}%`}
            icon={<MockAlertCircleIcon />}
            trend={showTrends ? trends.errorRate : undefined}
            status={this.getErrorStatus(metrics.errorRate)}
          />
        </div>

        {/* Status Summary */}
        <div className={css`
          background: #f9fafb;
          padding: 16px;
          border-radius: 8px;
        `}>
          <MockTypography type="h5" className={css`
            margin-bottom: 12px;
          `}>System Status</MockTypography>
          <div className={css`
            display: grid;
            grid-template-columns: 1fr;
            gap: 16px;
            
            @media (min-width: 768px) {
              grid-template-columns: repeat(2, 1fr);
            }
          `}>
            <div className={css`
              display: flex;
              align-items: center;
              gap: 12px;
            `}>
              <div className={css`
                width: 12px;
                height: 12px;
                border-radius: 50%;
                ${metrics.performanceScore >= 90 ? 'background: #10b981;' :
                  metrics.performanceScore >= 75 ? 'background: #f59e0b;' : 'background: #ef4444;'}
              `} />
              <MockTypography className={css`
                font-size: 14px;
              `}>
                Performance: {
                  metrics.performanceScore >= 90 ? 'Excellent' :
                  metrics.performanceScore >= 75 ? 'Good' : 'Needs Attention'
                }
              </MockTypography>
            </div>

            <div className={css`
              display: flex;
              align-items: center;
              gap: 12px;
            `}>
              <div className={css`
                width: 12px;
                height: 12px;
                border-radius: 50%;
                ${metrics.cacheHitRate >= 90 ? 'background: #10b981;' :
                  metrics.cacheHitRate >= 75 ? 'background: #f59e0b;' : 'background: #ef4444;'}
              `} />
              <MockTypography className={css`
                font-size: 14px;
              `}>
                Cache: {
                  metrics.cacheHitRate >= 90 ? 'Optimal' :
                  metrics.cacheHitRate >= 75 ? 'Good' : 'Needs Optimization'
                }
              </MockTypography>
            </div>

            <div className={css`
              display: flex;
              align-items: center;
              gap: 12px;
            `}>
              <div className={css`
                width: 12px;
                height: 12px;
                border-radius: 50%;
                ${metrics.errorRate <= 2 ? 'background: #10b981;' :
                  metrics.errorRate <= 5 ? 'background: #f59e0b;' : 'background: #ef4444;'}
              `} />
              <MockTypography className={css`
                font-size: 14px;
              `}>
                Errors: {
                  metrics.errorRate <= 2 ? 'Minimal' :
                  metrics.errorRate <= 5 ? 'Acceptable' : 'High'
                }
              </MockTypography>
            </div>

            <div className={css`
              display: flex;
              align-items: center;
              gap: 12px;
            `}>
              <div className={css`
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: #10b981;
              `} />
              <MockTypography className={css`
                font-size: 14px;
              `}>
                System: Operational
              </MockTypography>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default MetricsDisplay;

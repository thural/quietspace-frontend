/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock analytics service
const MockAnalyticsService = {
  metrics: {
    totalEvents: 12543,
    uniqueUsers: 3421,
    pageViews: 45678,
    userEngagement: 0.67,
    bounceRate: 0.32,
    errorRate: 0.02,
    averageSessionDuration: 245,
    performanceScore: 0.89,
    conversionRate: 0.12,
    totalSessions: 8901
  },
  loading: false,
  error: null,
  fetchMetrics: () => { },
  getInsights: async () => [
    {
      id: '1',
      title: 'High Engagement Detected',
      impact: 'high',
      trend: 'increasing',
      changePercentage: 0.15,
      timeframe: 'last 7 days',
      description: 'User engagement has increased significantly in the past week.',
      recommendations: [
        'Consider adding more interactive features',
        'Optimize content for higher engagement',
        'Monitor server capacity for increased load'
      ]
    }
  ]
};

interface IAnalyticsDashboardProps {
  userId: string;
  className?: string;
}

interface IAnalyticsDashboardState {
  insights: any[];
  selectedTimeframe: 'today' | 'yesterday' | 'last_7_days' | 'last_30_days';
  autoRefresh: boolean;
  refreshInterval: NodeJS.Timeout | null;
}

/**
 * Analytics Dashboard Component
 */
class AnalyticsDashboard extends PureComponent<IAnalyticsDashboardProps, IAnalyticsDashboardState> {
  private analyticsService = MockAnalyticsService;

  constructor(props: IAnalyticsDashboardProps) {
    super(props);
    this.state = {
      insights: [],
      selectedTimeframe: 'last_7_days',
      autoRefresh: true,
      refreshInterval: null
    };
  }

  public override componentDidMount(): void {
    this.loadInsights();
    this.setupAutoRefresh();
  }

  public override componentWillUnmount(): void {
    if (this.state.refreshInterval) {
      clearInterval(this.state.refreshInterval);
    }
  }

  public override componentDidUpdate(_prevProps: IAnalyticsDashboardProps, prevState: IAnalyticsDashboardState): void {
    if (prevState.autoRefresh !== this.state.autoRefresh) {
      this.setupAutoRefresh();
    }
  }

  private loadInsights = async (): Promise<void> => {
    try {
      const insightsData = await this.analyticsService.getInsights();
      this.setState({ insights: insightsData });
    } catch (err) {
      console.error('Failed to load insights:', err);
    }
  };

  private setupAutoRefresh = (): void => {
    // Clear existing interval
    if (this.state.refreshInterval) {
      clearInterval(this.state.refreshInterval);
      this.setState({ refreshInterval: null });
    }

    // Setup new interval if auto-refresh is enabled
    if (this.state.autoRefresh) {
      const interval = setInterval(() => {
        this.analyticsService.fetchMetrics();
      }, 30000); // Refresh every 30 seconds

      this.setState({ refreshInterval: interval });
    }
  };

  private handleTimeframeChange = (timeframe: typeof this.state.selectedTimeframe): void => {
    this.setState({ selectedTimeframe: timeframe });
    this.analyticsService.fetchMetrics();
  };

  private toggleAutoRefresh = (): void => {
    this.setState(prev => ({ autoRefresh: !prev.autoRefresh }));
  };

  private formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  private formatPercentage = (num: number): string => {
    return num.toFixed(1) + '%';
  };

  private getTrendIcon = (trend: string): string => {
    switch (trend) {
      case 'increasing': return '📈';
      case 'decreasing': return '📉';
      case 'stable': return '➡️';
      default: return '📊';
    }
  };

  private getImpactColor = (impact: string): string => {
    switch (impact) {
      case 'critical': return '#dc3545';
      case 'high': return '#fd7e14';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { insights, selectedTimeframe, autoRefresh } = this.state;
    const { metrics, loading, error } = this.analyticsService;

    if (loading && !metrics) {
      return (
        <div className={`analytics-dashboard ${className}`}>
          <div className={css`
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 48px;
            color: #6b7280;
          `}>
            <div className={css`
              width: 24px;
              height: 24px;
              border: 2px solid #e5e7eb;
              border-top: 2px solid #3b82f6;
              border-radius: 50%;
              animation: spin 1s linear infinite;
              margin-right: 12px;
            `}></div>
            Loading analytics...
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className={`analytics-dashboard ${className}`}>
          <div className={css`
            padding: 48px;
            text-align: center;
            color: #dc2626;
          `}>
            ❌ {error}
            <button
              className={css`
                margin-left: 12px;
                padding: 8px 16px;
                background: #3b82f6;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                
                &:hover {
                  background: #2563eb;
                }
              `}
              onClick={() => this.analyticsService.fetchMetrics()}
            >
              Retry
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className={`analytics-dashboard ${className}`}>
        {/* Header */}
        <div className={css`
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e5e7eb;
        `}>
          <div>
            <h2 className={css`
              font-size: 24px;
              font-weight: bold;
              color: #1f2937;
              margin: 0;
            `}>Analytics Dashboard</h2>
            <span className={css`
              color: #6b7280;
              font-size: 14px;
            `}>
              Real-time analytics and insights
            </span>
          </div>
          <div>
            <label className={css`
              display: flex;
              align-items: center;
              cursor: pointer;
              font-size: 14px;
            `}>
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={this.toggleAutoRefresh}
                className={css`
                  margin-right: 8px;
                `}
              />
              Auto-refresh
            </label>
          </div>
        </div>

        {/* Timeframe Selector */}
        <div className={css`
          margin-bottom: 24px;
        `}>
          <div className={css`
            display: flex;
            gap: 8px;
          `}>
            {(['today', 'yesterday', 'last_7_days', 'last_30_days'] as const).map(timeframe => (
              <button
                key={timeframe}
                className={css`
                  padding: 8px 16px;
                  border: 1px solid #d1d5db;
                  background: ${selectedTimeframe === timeframe ? '#3b82f6' : 'white'};
                  color: ${selectedTimeframe === timeframe ? 'white' : '#374151'};
                  border-radius: 4px;
                  cursor: pointer;
                  font-size: 14px;
                  
                  &:hover {
                    background: ${selectedTimeframe === timeframe ? '#2563eb' : '#f9fafb'};
                  }
                `}
                onClick={() => this.handleTimeframeChange(timeframe)}
              >
                {timeframe === 'today' && 'Today'}
                {timeframe === 'yesterday' && 'Yesterday'}
                {timeframe === 'last_7_days' && 'Last 7 Days'}
                {timeframe === 'last_30_days' && 'Last 30 Days'}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Grid */}
        {metrics && (
          <div className={css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 16px;
            margin-bottom: 32px;
          `}>
            <div className={css`
              padding: 20px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Total Events</span>
                <span className={css`
                  font-size: 20px;
                `}>📊</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{this.formatNumber(metrics.totalEvents)}</div>
              <div className={css`
                font-size: 12px;
                color: #10b981;
              `}>+12.5% from last period</div>
            </div>

            <div className={css`
              padding: 20px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Unique Users</span>
                <span className={css`
                  font-size: 20px;
                `}>👥</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{this.formatNumber(metrics.uniqueUsers)}</div>
              <div className={css`
                font-size: 12px;
                color: #10b981;
              `}>+8.3% from last period</div>
            </div>

            <div className={css`
              padding: 20px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Page Views</span>
                <span className={css`
                  font-size: 20px;
                `}>👁️</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{this.formatNumber(metrics.pageViews)}</div>
              <div className={css`
                font-size: 12px;
                color: #10b981;
              `}>+15.7% from last period</div>
            </div>

            <div className={css`
              padding: 20px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Engagement</span>
                <span className={css`
                  font-size: 20px;
                `}>💡</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{this.formatPercentage(metrics.userEngagement)}</div>
              <div className={css`
                font-size: 12px;
                color: #10b981;
              `}>+2.1% from last period</div>
            </div>

            <div className={css`
              padding: 20px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Bounce Rate</span>
                <span className={css`
                  font-size: 20px;
                `}>🏃</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{this.formatPercentage(metrics.bounceRate)}</div>
              <div className={css`
                font-size: 12px;
                color: #10b981;
              `}>-3.2% from last period</div>
            </div>

            <div className={css`
              padding: 20px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            `}>
              <div className={css`
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Error Rate</span>
                <span className={css`
                  font-size: 20px;
                `}>⚠️</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{this.formatPercentage(metrics.errorRate)}</div>
              <div className={css`
                font-size: 12px;
                color: #10b981;
              `}>-1.8% from last period</div>
            </div>
          </div>
        )}

        {/* Charts Section */}
        <div className={css`
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        `}>
          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 20px;
          `}>
            <h3 className={css`
              font-size: 18px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Traffic Overview</h3>
            <div className={css`
              height: 200px;
              display: flex;
              align-items: center;
              justify-content: center;
              background: #f9fafb;
              border-radius: 4px;
              color: #6b7280;
            `}>
              📈 Line chart showing traffic trends over time
            </div>
          </div>

          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 20px;
          `}>
            <h3 className={css`
              font-size: 18px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Event Types</h3>
            <div className={css`
              height: 200px;
              display: flex;
              align-items: center;
              justify-content: center;
              background: #f9fafb;
              border-radius: 4px;
              color: #6b7280;
            `}>
              📊 Bar chart showing event distribution
            </div>
          </div>

          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 20px;
          `}>
            <h3 className={css`
              font-size: 18px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Content Performance</h3>
            <div className={css`
              height: 200px;
              display: flex;
              align-items: center;
              justify-content: center;
              background: #f9fafb;
              border-radius: 4px;
              color: #6b7280;
            `}>
              🥧 Pie chart showing content type distribution
            </div>
          </div>

          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 20px;
          `}>
            <h3 className={css`
              font-size: 18px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Recent Events</h3>
            <div className={css`
              height: 200px;
              display: flex;
              align-items: center;
              justify-content: center;
              background: #f9fafb;
              border-radius: 4px;
              color: #6b7280;
            `}>
              📋 Table showing recent analytics events
            </div>
          </div>
        </div>

        {/* Insights Section */}
        {insights.length > 0 && (
          <div className={css`
            margin-bottom: 32px;
          `}>
            <h3 className={css`
              font-size: 20px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>AI Insights</h3>
            <div className={css`
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
              gap: 16px;
            `}>
              {insights.map(insight => (
                <div key={insight.id} className={css`
                  background: white;
                  border: 1px solid #e5e7eb;
                  border-radius: 8px;
                  padding: 16px;
                `}>
                  <div className={css`
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 8px;
                  `}>
                    <div>
                      <span className={css`
                        font-weight: 600;
                        color: #1f2937;
                      `}>{insight.title}</span>
                    </div>
                    <span className={css`
                      padding: 2px 8px;
                      border-radius: 12px;
                      font-size: 12px;
                      font-weight: 500;
                      background: ${this.getImpactColor(insight.impact)} + '20';
                      color: ${this.getImpactColor(insight.impact)};
                    `}>
                      {insight.impact}
                    </span>
                  </div>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 8px;
                    font-size: 12px;
                    color: #6b7280;
                  `}>
                    <span>{this.getTrendIcon(insight.trend)}</span>
                    <span>{this.formatPercentage(insight.changePercentage)}</span>
                    <span>{insight.timeframe}</span>
                  </div>
                  <div className={css`
                    color: #374151;
                    font-size: 14px;
                    margin-bottom: 12px;
                  `}>
                    {insight.description}
                  </div>
                  {insight.recommendations.length > 0 && (
                    <div>
                      <div className={css`
                        font-weight: 600;
                        color: #1f2937;
                        font-size: 14px;
                        margin-bottom: 8px;
                      `}>Recommendations:</div>
                      <ul className={css`
                        margin: 0;
                        padding-left: 16px;
                        color: #374151;
                        font-size: 14px;
                      `}>
                        {insight.recommendations.map((rec: string, index: number) => (
                          <li key={index}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance Metrics */}
        {metrics && (
          <div>
            <h3 className={css`
              font-size: 20px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Performance Metrics</h3>
            <div className={css`
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 16px;
            `}>
              <div className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
              `}>
                <div className={css`
                  font-size: 14px;
                  color: #6b7280;
                  margin-bottom: 8px;
                `}>Session Duration</div>
                <div className={css`
                  font-size: 18px;
                  font-weight: bold;
                  color: #1f2937;
                `}>
                  {Math.floor(metrics.averageSessionDuration / 60)}m {metrics.averageSessionDuration % 60}s
                </div>
              </div>
              <div className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
              `}>
                <div className={css`
                  font-size: 14px;
                  color: #6b7280;
                  margin-bottom: 8px;
                `}>Performance Score</div>
                <div className={css`
                  font-size: 18px;
                  font-weight: bold;
                  color: #1f2937;
                `}>{this.formatPercentage(metrics.performanceScore)}</div>
              </div>
              <div className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
              `}>
                <div className={css`
                  font-size: 14px;
                  color: #6b7280;
                  margin-bottom: 8px;
                `}>Conversion Rate</div>
                <div className={css`
                  font-size: 18px;
                  font-weight: bold;
                  color: #1f2937;
                `}>{this.formatPercentage(metrics.conversionRate)}</div>
              </div>
              <div className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
              `}>
                <div className={css`
                  font-size: 14px;
                  color: #6b7280;
                  margin-bottom: 8px;
                `}>Total Sessions</div>
                <div className={css`
                  font-size: 18px;
                  font-weight: bold;
                  color: #1f2937;
                `}>{this.formatNumber(metrics.totalSessions)}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default AnalyticsDashboard;

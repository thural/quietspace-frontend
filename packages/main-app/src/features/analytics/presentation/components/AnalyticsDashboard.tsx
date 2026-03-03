/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import { MetricCard, StatusIndicator, TimeframeSelector, AlertsPanel } from '@quiet-space/ui-library';
import type { ThemeTokens } from '@quiet-space/core-theming';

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
  theme?: ThemeTokens;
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

  public override render(): ReactNode {
    const { className, theme } = this.props;
    const { insights, selectedTimeframe, autoRefresh } = this.state;
    const { metrics, loading, error } = this.analyticsService;

    // Default theme if not provided
    const defaultTheme = {
      colors: {
        primary: '#3b82f6',
        secondary: '#6b7280',
        tertiary: '#9ca3af',
        inverse: '#ffffff',
        overlay: '#000000',
        transparent: 'transparent',
        brand: ['#3b82f6', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a'],
        text: {
          primary: '#1f2937',
          secondary: '#6b7280',
          inverse: '#ffffff'
        },
        background: {
          primary: '#ffffff',
          secondary: '#f9fafb',
          tertiary: '#f3f4f6'
        },
        border: {
          light: '#e5e7eb',
          medium: '#d1d5db',
          dark: '#9ca3af'
        },
        semantic: {
          success: '#10b981',
          warning: '#f59e0b',
          error: '#dc2626',
          info: '#3b82f6'
        }
      }
    } as ThemeTokens;

    const currentTheme = theme || defaultTheme;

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
        <TimeframeSelector
          selectedTimeframe={selectedTimeframe}
          onTimeframeChange={this.handleTimeframeChange}
          theme={currentTheme}
        />

        {/* Metrics Grid */}
        {metrics && (
          <div className={css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 16px;
            margin-bottom: 32px;
          `}>
            <MetricCard
              title="Total Events"
              value={this.formatNumber(metrics.totalEvents)}
              icon="📊"
              trend={{
                value: "+12.5% from last period",
                direction: "up",
                color: "positive"
              }}
              theme={currentTheme}
            />

            <MetricCard
              title="Unique Users"
              value={this.formatNumber(metrics.uniqueUsers)}
              icon="👥"
              trend={{
                value: "+8.3% from last period",
                direction: "up",
                color: "positive"
              }}
              theme={currentTheme}
            />

            <MetricCard
              title="Page Views"
              value={this.formatNumber(metrics.pageViews)}
              icon="👁️"
              trend={{
                value: "+15.7% from last period",
                direction: "up",
                color: "positive"
              }}
              theme={currentTheme}
            />

            <MetricCard
              title="Engagement"
              value={this.formatPercentage(metrics.userEngagement)}
              icon="💡"
              trend={{
                value: "+2.1% from last period",
                direction: "up",
                color: "positive"
              }}
              theme={currentTheme}
            />

            <MetricCard
              title="Bounce Rate"
              value={this.formatPercentage(metrics.bounceRate)}
              icon="🏃"
              trend={{
                value: "-3.2% from last period",
                direction: "down",
                color: "positive"
              }}
              theme={currentTheme}
            />

            <MetricCard
              title="Error Rate"
              value={this.formatPercentage(metrics.errorRate)}
              icon="⚠️"
              trend={{
                value: "-1.8% from last period",
                direction: "down",
                color: "positive"
              }}
              theme={currentTheme}
            />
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
        <AlertsPanel
          insights={insights}
          theme={currentTheme}
        />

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
              <MetricCard
                title="Session Duration"
                value={`${Math.floor(metrics.averageSessionDuration / 60)}m ${metrics.averageSessionDuration % 60}s`}
                icon="⏱️"
                theme={currentTheme}
              />
              <MetricCard
                title="Performance Score"
                value={this.formatPercentage(metrics.performanceScore)}
                icon="⚡"
                trend={{
                  value: "+5.2% from last period",
                  direction: "up",
                  color: "positive"
                }}
                theme={currentTheme}
              />
              <MetricCard
                title="Conversion Rate"
                value={this.formatPercentage(metrics.conversionRate)}
                icon="🎯"
                trend={{
                  value: "+1.8% from last period",
                  direction: "up",
                  color: "positive"
                }}
                theme={currentTheme}
              />
              <MetricCard
                title="Total Sessions"
                value={this.formatNumber(metrics.totalSessions)}
                icon="🔄"
                trend={{
                  value: "+6.4% from last period",
                  direction: "up",
                  color: "positive"
                }}
                theme={currentTheme}
              />
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default AnalyticsDashboard;

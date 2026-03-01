/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

interface IErrorTrackerProps {
  userId: string;
  className?: string;
}

interface IErrorEvent {
  id: string;
  timestamp: Date;
  level: 'error' | 'warning' | 'info';
  message: string;
  stack?: string;
  feature: string;
  userId?: string;
  sessionId: string;
  userAgent: string;
  url: string;
  resolved: boolean;
  resolvedAt?: Date;
  resolvedBy?: string;
  recoveryAction?: string;
}

interface IErrorStats {
  totalErrors: number;
  criticalErrors: number;
  warnings: number;
  resolvedErrors: number;
  avgResolutionTime: number;
  errorRate: number;
  topFeatures: Array<{ feature: string; count: number }>;
  errorTrend: Array<{ date: Date; count: number }>;
}

interface IRecoveryStrategy {
  name: string;
  description: string;
  enabled: boolean;
  maxRetries?: number;
  backoffMultiplier?: number;
  timeoutThreshold?: number;
  fallbackUrl?: string;
  criticalFeatures?: string[];
  disabledFeatures?: string[];
  maxCacheAge?: number;
  staleWhileRevalidate?: boolean;
}

interface IErrorTrackerState {
  selectedTimeframe: '1h' | '6h' | '24h' | '7d';
  selectedLevel: 'all' | 'error' | 'warning' | 'info';
  isTracking: boolean;
  errorEvents: IErrorEvent[];
  errorStats: IErrorStats;
  recoveryStrategies: IRecoveryStrategy[];
  updateInterval: NodeJS.Timeout | null;
}

// Mock analytics service
const MockAnalyticsService = {
  trackEvent: (_eventName: string, _data?: any) => {},
  metrics: {
    userEngagement: 0.67
  }
};

/**
 * Error Tracker Component
 */
class ErrorTracker extends PureComponent<IErrorTrackerProps, IErrorTrackerState> {
  private analyticsService = MockAnalyticsService;

  constructor(props: IErrorTrackerProps) {
    super(props);
    this.state = {
      selectedTimeframe: '24h',
      selectedLevel: 'all',
      isTracking: true,
      errorEvents: [
        {
          id: 'error-001',
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          level: 'error',
          message: 'Failed to load analytics dashboard data',
          stack: 'TypeError: Cannot read property "data" of undefined',
          feature: 'Analytics',
          userId: 'user-123',
          sessionId: 'session-456',
          userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
          url: '/analytics/dashboard',
          resolved: false
        },
        {
          id: 'error-002',
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          level: 'warning',
          message: 'High memory usage detected in content editor',
          feature: 'Content Management',
          userId: 'user-789',
          sessionId: 'session-123',
          userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
          url: '/content/editor',
          resolved: true,
          resolvedAt: new Date(Date.now() - 10 * 60 * 1000),
          resolvedBy: 'system',
          recoveryAction: 'Automatic memory cleanup'
        },
        {
          id: 'error-003',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          level: 'error',
          message: 'Database connection timeout',
          feature: 'Search',
          userId: 'user-456',
          sessionId: 'session-789',
          userAgent: 'Mozilla/5.0 (X11; Linux x86_64)',
          url: '/search/results',
          resolved: true,
          resolvedAt: new Date(Date.now() - 25 * 60 * 1000),
          resolvedBy: 'auto-recovery',
          recoveryAction: 'Connection retry with exponential backoff'
        },
        {
          id: 'error-004',
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          level: 'info',
          message: 'User session expired, redirecting to login',
          feature: 'Authentication',
          userId: 'user-234',
          sessionId: 'session-567',
          userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X)',
          url: '/profile/settings',
          resolved: true,
          resolvedAt: new Date(Date.now() - 44 * 60 * 1000),
          resolvedBy: 'system',
          recoveryAction: 'Automatic session refresh'
        }
      ],
      errorStats: {
        totalErrors: 127,
        criticalErrors: 23,
        warnings: 89,
        resolvedErrors: 98,
        avgResolutionTime: 12.5,
        errorRate: 0.8,
        topFeatures: [
          { feature: 'Analytics', count: 34 },
          { feature: 'Content Management', count: 28 },
          { feature: 'Search', count: 22 },
          { feature: 'Notifications', count: 18 },
          { feature: 'Profile', count: 15 }
        ],
        errorTrend: Array.from({ length: 7 }, (_, i) => ({
          date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000),
          count: Math.floor(15 + Math.random() * 10)
        }))
      },
      recoveryStrategies: [
        {
          name: 'Auto-Retry',
          description: 'Automatically retry failed requests with exponential backoff',
          enabled: true,
          maxRetries: 3,
          backoffMultiplier: 2
        },
        {
          name: 'Fallback Service',
          description: 'Switch to backup service when primary fails',
          enabled: true,
          timeoutThreshold: 5000,
          fallbackUrl: 'https://backup-api.example.com'
        },
        {
          name: 'Cache Recovery',
          description: 'Serve cached data when service is unavailable',
          enabled: true,
          maxCacheAge: 3600,
          staleWhileRevalidate: true
        },
        {
          name: 'Graceful Degradation',
          description: 'Reduce functionality to maintain core operations',
          enabled: true,
          criticalFeatures: ['authentication', 'core-data'],
          disabledFeatures: ['analytics', 'reports']
        }
      ],
      updateInterval: null
    };
  }

  public override componentDidMount(): void {
    this.setupRealTimeUpdates();
  }

  public override componentWillUnmount(): void {
    if (this.state.updateInterval) {
      clearInterval(this.state.updateInterval);
    }
  }

  public override componentDidUpdate(_prevProps: IErrorTrackerProps, prevState: IErrorTrackerState): void {
    if (prevState.isTracking !== this.state.isTracking) {
      this.setupRealTimeUpdates();
    }
  }

  private setupRealTimeUpdates = (): void => {
    // Clear existing interval
    if (this.state.updateInterval) {
      clearInterval(this.state.updateInterval);
      this.setState({ updateInterval: null });
    }

    // Setup new interval if tracking
    if (this.state.isTracking) {
      const interval = setInterval(() => {
        // Simulate new error occasionally
        if (Math.random() < 0.1) {
          const newError: IErrorEvent = {
            id: `error-${Date.now()}`,
            timestamp: new Date(),
            level: Math.random() < 0.7 ? 'error' : Math.random() < 0.5 ? 'warning' : 'info',
            message: 'Simulated error for testing',
            feature: ['Analytics', 'Content Management', 'Search', 'Notifications'][Math.floor(Math.random() * 4)],
            userId: `user-${Math.floor(Math.random() * 1000)}`,
            sessionId: `session-${Date.now()}`,
            userAgent: navigator.userAgent,
            url: window.location.pathname,
            resolved: false
          };
          
          this.setState(prev => ({
            errorEvents: [newError, ...prev.errorEvents.slice(0, 49)],
            errorStats: {
              ...prev.errorStats,
              totalErrors: prev.errorStats.totalErrors + 1,
              errorRate: prev.errorStats.errorRate + 0.01
            }
          }));
        }
      }, 10000);

      this.setState({ updateInterval: interval });
    }
  };

  private handleResolveError = (errorId: string, recoveryAction: string): void => {
    this.setState(prev => ({
      errorEvents: prev.errorEvents.map(error => 
        error.id === errorId 
          ? { 
            ...error, 
            resolved: true, 
            resolvedAt: new Date(),
            resolvedBy: 'manual',
            recoveryAction 
          }
        : error
      )
    }));
  };

  private handleUpdateStrategy = (index: number, updates: Partial<IRecoveryStrategy>): void => {
    this.setState(prev => ({
      recoveryStrategies: prev.recoveryStrategies.map((strategy, i) => 
        i === index ? { ...strategy, ...updates } : strategy
      )
    }));
  };

  private getLevelColor = (level: string): string => {
    switch (level) {
      case 'error': return '#dc3545';
      case 'warning': return '#ffc107';
      case 'info': return '#17a2b8';
      default: return '#6c757d';
    }
  };

  private getLevelIcon = (level: string): string => {
    switch (level) {
      case 'error': return '🚨';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return 'ℹ️';
    }
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { selectedTimeframe, selectedLevel, isTracking, errorEvents, errorStats, recoveryStrategies } = this.state;

    const filteredErrors = errorEvents.filter(error => 
      selectedLevel === 'all' || error.level === selectedLevel
    );

    return (
      <div className={`error-tracker ${className}`}>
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
            `}>Error Tracking & Recovery</h2>
            <span className={css`
              color: #6b7280;
              font-size: 14px;
            `}>
              Comprehensive error monitoring and automatic recovery
            </span>
          </div>
          <div>
            <button
              className={css`
                padding: 8px 16px;
                border: 1px solid #d1d5db;
                background: ${isTracking ? '#3b82f6' : 'white'};
                color: ${isTracking ? 'white' : '#374151'};
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                
                &:hover {
                  background: ${isTracking ? '#2563eb' : '#f9fafb'};
                }
              `}
              onClick={() => this.setState(prev => ({ isTracking: !prev.isTracking }))}
            >
              {isTracking ? '🔴 Tracking' : '⚫ Paused'}
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className={css`
          margin-bottom: 24px;
        `}>
          <div className={css`
            display: flex;
            gap: 24px;
            align-items: center;
          `}>
            <div className={css`
              display: flex;
              flex-direction: column;
              gap: 8px;
            `}>
              <label className={css`
                font-size: 14px;
                color: #374151;
                font-weight: 500;
              `}>Timeframe:</label>
              <div className={css`
                display: flex;
                gap: 4px;
              `}>
                {(['1h', '6h', '24h', '7d'] as const).map(timeframe => (
                  <button
                    key={timeframe}
                    className={css`
                      padding: 6px 12px;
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
                    onClick={() => this.setState({ selectedTimeframe: timeframe })}
                  >
                    {timeframe === '1h' && '1 Hour'}
                    {timeframe === '6h' && '6 Hours'}
                    {timeframe === '24h' && '24 Hours'}
                    {timeframe === '7d' && '7 Days'}
                  </button>
                ))}
              </div>
            </div>

            <div className={css`
              display: flex;
              flex-direction: column;
              gap: 8px;
            `}>
              <label className={css`
                font-size: 14px;
                color: #374151;
                font-weight: 500;
              `}>Error Level:</label>
              <div className={css`
                display: flex;
                gap: 4px;
              `}>
                {(['all', 'error', 'warning', 'info'] as const).map(level => (
                  <button
                    key={level}
                    className={css`
                      padding: 6px 12px;
                      border: 1px solid #d1d5db;
                      background: ${selectedLevel === level ? '#3b82f6' : 'white'};
                      color: ${selectedLevel === level ? 'white' : '#374151'};
                      border-radius: 4px;
                      cursor: pointer;
                      font-size: 14px;
                      
                      &:hover {
                        background: ${selectedLevel === level ? '#2563eb' : '#f9fafb'};
                      }
                    `}
                    onClick={() => this.setState({ selectedLevel: level })}
                  >
                    {level === 'all' && '📊 All'}
                    {level === 'error' && '🚨 Errors'}
                    {level === 'warning' && '⚠️ Warnings'}
                    {level === 'info' && 'ℹ️ Info'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Error Statistics */}
        <div className={css`
          margin-bottom: 32px;
        `}>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>Error Statistics</h3>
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
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
              `}>
                <span className={css`
                  font-size: 14px;
                  color: #6b7280;
                `}>Total Errors</span>
                <span className={css`
                  font-size: 20px;
                `}>📊</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{errorStats.totalErrors}</div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>All error events</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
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
                `}>Critical Errors</span>
                <span className={css`
                  font-size: 20px;
                `}>🚨</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{errorStats.criticalErrors}</div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>High severity issues</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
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
                `}>Resolved</span>
                <span className={css`
                  font-size: 20px;
                `}>✅</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{errorStats.resolvedErrors}</div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Fixed issues</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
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
                `}>📈</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{errorStats.errorRate.toFixed(2)}%</div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Errors per session</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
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
                `}>Avg Resolution</span>
                <span className={css`
                  font-size: 20px;
                `}>⏱️</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>{errorStats.avgResolutionTime.toFixed(1)}m</div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Time to resolve</div>
            </div>

            <div className={css`
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              padding: 16px;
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
                `}>Resolution Rate</span>
                <span className={css`
                  font-size: 20px;
                `}>🎯</span>
              </div>
              <div className={css`
                font-size: 24px;
                font-weight: bold;
                color: #1f2937;
                margin-bottom: 4px;
              `}>
                {((errorStats.resolvedErrors / errorStats.totalErrors) * 100).toFixed(1)}%
              </div>
              <div className={css`
                font-size: 12px;
                color: #6b7280;
              `}>Successfully resolved</div>
            </div>
          </div>
        </div>

        {/* Error Trend Chart */}
        <div className={css`
          margin-bottom: 32px;
        `}>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>Error Trend</h3>
          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 20px;
            height: 200px;
            display: flex;
            align-items: flex-end;
            gap: 8px;
          `}>
            <div className={css`
              display: flex;
              flex: 1;
              height: 100%;
              align-items: flex-end;
              gap: 4px;
            `}>
              {errorStats.errorTrend.map((point, index) => (
                <div key={index} className={css`
                  flex: 1;
                  background: #f3f4f6;
                  border-radius: 4px 4px 0 0;
                  position: relative;
                  height: 100%;
                  display: flex;
                  align-items: flex-end;
                `}>
                  <div className={css`
                    width: 100%;
                    background: ${point.count > 20 ? '#dc3545' : point.count > 15 ? '#ffc107' : '#17a2b8'};
                    height: ${(point.count / 25) * 100}%;
                    border-radius: 4px 4px 0 0;
                    transition: height 0.3s ease;
                  `}></div>
                  <div className={css`
                    position: absolute;
                    bottom: -20px;
                    left: 0;
                    font-size: 12px;
                    color: #6b7280;
                    white-space: nowrap;
                  `}>
                    {point.date.toLocaleDateString().slice(0, 5)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Error Events List */}
        <div className={css`
          margin-bottom: 32px;
        `}>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>Recent Error Events</h3>
          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            overflow: hidden;
          `}>
            {filteredErrors.slice(0, 10).map(error => (
              <div key={error.id} className={css`
                padding: 16px;
                border-bottom: 1px solid #f3f4f6;
                
                &:last-child {
                  border-bottom: none;
                }
              `}>
                <div className={css`
                  display: flex;
                  justify-content: space-between;
                  align-items: flex-start;
                  margin-bottom: 12px;
                `}>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}>
                    <span className={css`
                      padding: 4px 8px;
                      border-radius: 12px;
                      font-size: 12px;
                      font-weight: 500;
                      background: ${this.getLevelColor(error.level)};
                      color: white;
                    `}>
                      {this.getLevelIcon(error.level)} {error.level.toUpperCase()}
                    </span>
                  </div>
                  <div className={css`
                    font-size: 12px;
                    color: #6b7280;
                    line-height: 1.4;
                  `}>
                    <div className={css`
                      margin-bottom: 4px;
                    `}>
                      {error.timestamp.toLocaleString()}
                    </div>
                    <div className={css`
                      margin-bottom: 4px;
                    `}>
                      📦 {error.feature}
                    </div>
                  </div>
                </div>
                
                <div className={css`
                  font-size: 14px;
                  color: #374151;
                  flex: 1;
                  line-height: 1.4;
                `}>
                  {error.message}
                </div>
              </div>
              
              <div className={css`
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 8px;
                font-size: 12px;
                color: #6b7280;
                margin-bottom: 8px;
              `}>
                <div>
                  <span className={css`
                    font-weight: 500;
                  `}>User:</span>
                  <span>{error.userId}</span>
                </div>
                <div>
                  <span className={css`
                    font-weight: 500;
                  `}>Session:</span>
                  <span>{error.sessionId}</span>
                </div>
                <div>
                  <span className={css`
                    font-weight: 500;
                  `}>URL:</span>
                  <span>{error.url}</span>
                </div>
              </div>
              
              {error.resolved ? (
                <div className={css`
                  display: flex;
                  flex-direction: column;
                  gap: 8px;
                  padding: 12px;
                  background: #f0fdf4;
                  border-radius: 4px;
                  border-left: 4px solid #10b981;
                `}>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}>
                    <span className={css`
                      color: #10b981;
                      font-weight: 500;
                    `}>✅</span>
                    <span className={css`
                      color: #065f46;
                      font-weight: 500;
                    `}>
                      Resolved by {error.resolvedBy}
                    </span>
                  </div>
                  {error.recoveryAction && (
                    <div className={css`
                      font-size: 12px;
                      color: #047857;
                    `}>
                      Action: {error.recoveryAction}
                    </div>
                  )}
                  <div className={css`
                    font-size: 12px;
                    color: #6b7280;
                  `}>
                    {error.resolvedAt?.toLocaleString()}
                  </div>
                </div>
              ) : (
                <div className={css`
                  display: flex;
                  gap: 8px;
                `}>
                  <button
                    className={css`
                      padding: 6px 12px;
                      background: #3b82f6;
                      color: white;
                      border: none;
                      border-radius: 4px;
                      cursor: pointer;
                      font-size: 12px;
                      
                      &:hover {
                        background: #2563eb;
                      }
                    `}
                    onClick={() => this.handleResolveError(error.id, 'Manual resolution')}
                  >
                    🔧 Resolve
                  </button>
                  <button
                    className={css`
                      padding: 6px 12px;
                      background: #6b7280;
                      color: white;
                      border: none;
                      border-radius: 4px;
                      cursor: pointer;
                      font-size: 12px;
                      
                      &:hover {
                        background: #4b5563;
                      }
                    `}
                    onClick={() => console.log(`Investigating error ${error.id}`)}
                  >
                    🔍 Investigate
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Recovery Strategies */}
        <div>
          <h3 className={css`
            font-size: 20px;
            font-weight: 600;
            color: #1f2937;
            margin: 0 0 16px 0;
          `}>Recovery Strategies</h3>
          <div className={css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 16px;
          `}>
            {recoveryStrategies.map((strategy, index) => (
              <div key={index} className={css`
                background: white;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 16px;
              `}>
                <div className={css`
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  margin-bottom: 12px;
                `}>
                  <div className={css`
                    font-weight: 600;
                    color: #1f2937;
                  `}>{strategy.name}</div>
                  <div className={css`
                    display: flex;
                    align-items: center;
                  `}>
                    <input
                      type="checkbox"
                      checked={strategy.enabled}
                      onChange={(e) => this.handleUpdateStrategy(index, { enabled: e.target.checked })}
                      className={css`
                        width: 16px;
                        height: 16px;
                      `}
                    />
                  </div>
                </div>
                <div className={css`
                  font-size: 14px;
                  color: #374151;
                  margin-bottom: 12px;
                  line-height: 1.5;
                `}>
                  {strategy.description}
                </div>
                <div className={css`
                  background: #f9fafb;
                  border-radius: 4px;
                  padding: 12px;
                `}>
                  {/* Strategy-specific configuration */}
                  {strategy.name === 'Auto-Retry' && (
                    <div className={css`
                      display: grid;
                      gap: 8px;
                    `}>
                      <div className={css`
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                      `}>
                        <label className={css`
                          font-size: 14px;
                          color: #374151;
                        `}>Max Retries:</label>
                        <input
                          type="number"
                          value={strategy.maxRetries}
                            font-size: 14px;
                            color: #374151;
                          `}>Max Retries:</label>
                          <input
                            type="number"
                            value={strategy.maxRetries}
                            onChange={(e) => this.handleUpdateStrategy(index, { maxRetries: parseInt(e.target.value) })}
                            className={css`
                              padding: 6px 8px;
                              border: 1px solid #d1d5db;
                              border-radius: 4px;
                              font-size: 14px;
                            `}
                          />
                        </div>
                        <div className={css`
                          display: flex;
                          justify-content: space-between;
                          align-items: center;
                        `}>
                          <label className={css`
                            font-size: 14px;
                            color: #374151;
                          `}>Backoff Multiplier:</label>
                          <input
                            type="number"
                            value={strategy.backoffMultiplier}
                            onChange={(e) => this.handleUpdateStrategy(index, { backoffMultiplier: parseFloat(e.target.value) })}
                            className={css`
                              padding: 6px 8px;
                              border: 1px solid #d1d5db;
                              border-radius: 4px;
                              font-size: 14px;
                            `}
                          />
                        </div>
                      </div>
                    </React.Fragment>
                  )}
                  {strategy.name === 'Fallback Service' && (
                    <React.Fragment>
                      <div className={css`
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                      `}>
                        <label className={css`
                          font-size: 14px;
                          color: #374151;
                        `}>Timeout (ms):</label>
                        <input
                          type="number"
                          value={strategy.timeoutThreshold}
                          onChange={(e) => this.handleUpdateStrategy(index, { timeoutThreshold: parseInt(e.target.value) })}
                          className={css`
                            padding: 6px 8px;
                            border: 1px solid #d1d5db;
                            border-radius: 4px;
                            font-size: 14px;
                          `}
                        />
                      </div>
                    </React.Fragment>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorTracker;

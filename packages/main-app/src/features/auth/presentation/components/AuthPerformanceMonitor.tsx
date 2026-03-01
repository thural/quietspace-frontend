/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock hook for now - in real implementation this would be replaced with HOC
const mockUseAuthServices = () => ({
  authDataService: {
    getCacheStats: () => ({
      hitRate: 85.5,
      size: 1024,
      avgResponseTime: 120,
      totalQueries: 1250,
      errorRate: 2.3,
      memoryUsed: 512,
      memoryTotal: 2048
    }),
    getSecurityStatus: async () => ({
      riskLevel: 'low',
      recentFailedLogins: 0,
      recentSecurityEvents: 2
    })
  }
});

// Supporting types
interface AuthPerformanceMetrics {
  timestamp: Date;
  cacheHitRate: number;
  cacheSize: number;
  queryPerformance: {
    avgResponseTime: number;
    totalQueries: number;
    errorRate: number;
  };
  securityMetrics: {
    riskLevel: string;
    recentFailedLogins: number;
    securityEvents: number;
  };
  memoryUsage: {
    used: number;
    total: number;
  };
}

interface IAuthPerformanceMonitorProps {
  userId?: string;
}

interface IAuthPerformanceMonitorState {
  metrics: AuthPerformanceMetrics | null;
  isMonitoring: boolean;
  intervalId: NodeJS.Timeout | null;
}

/**
 * Auth Performance Monitor Class Component
 * 
 * Provides real-time performance monitoring for authentication operations
 * including cache hit rates, query performance, and security metrics.
 */
export class AuthPerformanceMonitor extends PureComponent<IAuthPerformanceMonitorProps, IAuthPerformanceMonitorState> {
  private authServices: any = null;

  constructor(props: IAuthPerformanceMonitorProps) {
    super(props);
    
    this.state = {
      metrics: null,
      isMonitoring: false,
      intervalId: null
    };
  }

  public override componentDidMount(): void {
    this.authServices = mockUseAuthServices();
    this.startMonitoring();
  }

  public override componentDidUpdate(prevProps: IAuthPerformanceMonitorProps): void {
    if (prevProps.userId !== this.props.userId) {
      this.stopMonitoring();
      this.startMonitoring();
    }
  }

  public override componentWillUnmount(): void {
    this.stopMonitoring();
  }

  public override render(): ReactNode {
    const { userId } = this.props;
    const { metrics, isMonitoring } = this.state;

    if (!userId) {
      return (
        <div className={this.getMonitorStyles()}>
          <div className={this.getWarningStyles()}>
            <p className={this.getWarningTextStyles()}>
              User ID required for performance monitoring
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className={this.getMonitorStyles()}>
        <div className={this.getHeaderStyles()}>
          <h3 className={this.getTitleStyles()}>
            Auth Performance Monitor
          </h3>
          <div className={this.getStatusStyles()}>
            <div className={`${this.getStatusDotStyles()} ${isMonitoring ? this.getActiveDotStyles() : this.getIdleDotStyles()}`} />
            <span className={this.getStatusTextStyles()}>
              {isMonitoring ? 'Monitoring' : 'Idle'}
            </span>
          </div>
        </div>

        {metrics ? this.renderMetrics(metrics) : this.renderLoading()}
      </div>
    );
  }

  private startMonitoring(): void {
    const { userId } = this.props;
    
    if (!userId) return;

    this.setState({ isMonitoring: true });
    
    // Collect performance metrics every 5 seconds
    const intervalId = setInterval(async () => {
      try {
        const cacheStats = this.authServices.authDataService.getCacheStats?.();
        const securityStatus = await this.authServices.authDataService.getSecurityStatus?.(userId);
          
        const newMetrics: AuthPerformanceMetrics = {
          timestamp: new Date(),
          cacheHitRate: cacheStats?.hitRate || 0,
          cacheSize: cacheStats?.size || 0,
          queryPerformance: {
            avgResponseTime: cacheStats?.avgResponseTime || 0,
            totalQueries: cacheStats?.totalQueries || 0,
            errorRate: cacheStats?.errorRate || 0
          },
          securityMetrics: {
            riskLevel: securityStatus?.riskLevel || 'low',
            recentFailedLogins: securityStatus?.recentFailedLogins || 0,
            securityEvents: securityStatus?.recentSecurityEvents || 0
          },
          memoryUsage: {
            used: cacheStats?.memoryUsed || 0,
            total: cacheStats?.memoryTotal || 0
          }
        };
          
        this.setState({ metrics: newMetrics });
      } catch (error) {
        console.error('Error collecting auth performance metrics:', error);
      }
    }, 5000);

    this.setState({ intervalId });
  }

  private stopMonitoring(): void {
    const { intervalId } = this.state;
    
    if (intervalId) {
      clearInterval(intervalId);
    }
    
    this.setState({ 
      isMonitoring: false, 
      intervalId: null 
    });
  }

  private renderMetrics(metrics: AuthPerformanceMetrics): ReactNode {
    return (
      <div className={this.getMetricsStyles()}>
        {/* Cache Performance */}
        <div className={this.getSectionStyles()}>
          <h4 className={this.getSectionTitleStyles()}>
            Cache Performance
          </h4>
          <div className={this.getGridStyles()}>
            <div>
              <p className={this.getLabelStyles()}>Hit Rate</p>
              <p 
                className={this.getValueStyles()}
                style={{ color: this.getCacheHitRateColor(metrics.cacheHitRate) }}
              >
                {metrics.cacheHitRate.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className={this.getLabelStyles()}>Cache Size</p>
              <p className={this.getValueStyles()}>
                {metrics.cacheSize}
              </p>
            </div>
          </div>
        </div>

        {/* Query Performance */}
        <div className={this.getSectionStyles()}>
          <h4 className={this.getSectionTitleStyles()}>
            Query Performance
          </h4>
          <div className={this.getGridStyles()}>
            <div>
              <p className={this.getLabelStyles()}>Avg Response</p>
              <p className={this.getValueStyles()}>
                {metrics.queryPerformance.avgResponseTime.toFixed(0)}ms
              </p>
            </div>
            <div>
              <p className={this.getLabelStyles()}>Total Queries</p>
              <p className={this.getValueStyles()}>
                {metrics.queryPerformance.totalQueries}
              </p>
            </div>
            <div>
              <p className={this.getLabelStyles()}>Error Rate</p>
              <p className={this.getErrorValueStyles()}>
                {metrics.queryPerformance.errorRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        {/* Security Metrics */}
        <div className={this.getSectionStyles()}>
          <h4 className={this.getSectionTitleStyles()}>
            Security Metrics
          </h4>
          <div className={this.getSecurityMetricsStyles()}>
            <div className={this.getSecurityRowStyles()}>
              <span className={this.getLabelStyles()}>Risk Level</span>
              <span 
                className={this.getRiskLevelStyles()}
                style={{ backgroundColor: this.getRiskLevelColor(metrics.securityMetrics.riskLevel) }}
              >
                {metrics.securityMetrics.riskLevel.toUpperCase()}
              </span>
            </div>
            <div className={this.getSecurityRowStyles()}>
              <span className={this.getLabelStyles()}>Recent Failed Logins</span>
              <span className={this.getErrorValueStyles()}>
                {metrics.securityMetrics.recentFailedLogins}
              </span>
            </div>
            <div className={this.getSecurityRowStyles()}>
              <span className={this.getLabelStyles()}>Security Events</span>
              <span className={this.getWarningValueStyles()}>
                {metrics.securityMetrics.securityEvents}
              </span>
            </div>
          </div>
        </div>

        {/* Memory Usage */}
        <div className={this.getSectionStyles()}>
          <h4 className={this.getSectionTitleStyles()}>
            Memory Usage
          </h4>
          <div className={this.getMemoryStyles()}>
            <div className={this.getMemoryRowStyles()}>
              <span className={this.getLabelStyles()}>Used</span>
              <span className={this.getValueStyles()}>
                {(metrics.memoryUsage.used / 1024 / 1024).toFixed(2)} MB
              </span>
            </div>
            <div className={this.getProgressBarStyles()}>
              <div className={this.getProgressBarBackgroundStyles()}>
                <div 
                  className={this.getProgressBarFillStyles()}
                  style={{ 
                    width: `${(metrics.memoryUsage.used / metrics.memoryUsage.total) * 100}%` 
                  }}
                />
              </div>
            </div>
            <div className={this.getMemoryRowStyles()}>
              <span className={this.getSmallTextStyles()}>Total</span>
              <span className={this.getSmallTextStyles()}>
                {(metrics.memoryUsage.total / 1024 / 1024).toFixed(2)} MB
              </span>
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <div className={this.getFooterStyles()}>
          Last updated: {metrics.timestamp.toLocaleTimeString()}
        </div>
      </div>
    );
  }

  private renderLoading(): ReactNode {
    return (
      <div className={this.getLoadingStyles()}>
        <div className={this.getSpinnerStyles()} />
        <p className={this.getLoadingTextStyles()}>
          Loading performance metrics...
        </p>
      </div>
    );
  }

  // Helper methods
  private getRiskLevelColor = (riskLevel: string): string => {
    switch (riskLevel) {
      case 'low': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'high': return '#ef4444';
      case 'critical': return '#dc2626';
      default: return '#6b7280';
    }
  };

  private getCacheHitRateColor = (hitRate: number): string => {
    if (hitRate >= 80) return '#10b981';
    if (hitRate >= 60) return '#f59e0b';
    if (hitRate >= 40) return '#ef4444';
    return '#dc2626';
  };

  // Style methods
  private getMonitorStyles = (): string => css`
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    padding: 24px;
  `;

  private getWarningStyles = (): string => css`
    padding: 16px;
    background-color: #fef3c7;
    border: 1px solid #fbbf24;
    border-radius: 8px;
  `;

  private getWarningTextStyles = (): string => css`
    color: #92400e;
  `;

  private getHeaderStyles = (): string => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  `;

  private getTitleStyles = (): string => css`
    font-size: 18px;
    font-weight: 600;
    color: #111827;
  `;

  private getStatusStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
  `;

  private getStatusDotStyles = (): string => css`
    width: 8px;
    height: 8px;
    border-radius: 50%;
  `;

  private getActiveDotStyles = (): string => css`
    background-color: #10b981;
  `;

  private getIdleDotStyles = (): string => css`
    background-color: #9ca3af;
  `;

  private getStatusTextStyles = (): string => css`
    font-size: 14px;
    color: #6b7280;
  `;

  private getMetricsStyles = (): string => css`
    display: flex;
    flex-direction: column;
    gap: 24px;
  `;

  private getSectionStyles = (): string => css`
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 16px;
  `;

  private getSectionTitleStyles = (): string => css`
    font-weight: 500;
    color: #111827;
    margin-bottom: 12px;
  `;

  private getGridStyles = (): string => css`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  `;

  private getLabelStyles = (): string => css`
    font-size: 14px;
    color: #6b7280;
  `;

  private getValueStyles = (): string => css`
    font-size: 24px;
    font-weight: bold;
    color: #111827;
  `;

  private getErrorValueStyles = (): string => css`
    font-size: 24px;
    font-weight: bold;
    color: #dc2626;
  `;

  private getSecurityMetricsStyles = (): string => css`
    display: flex;
    flex-direction: column;
    gap: 12px;
  `;

  private getSecurityRowStyles = (): string => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
  `;

  private getRiskLevelStyles = (): string => css`
    padding: 4px 12px;
    border-radius: 9999px;
    color: white;
    font-size: 14px;
    font-weight: 500;
  `;

  private getWarningValueStyles = (): string => css`
    font-size: 14px;
    font-weight: 500;
    color: #ea580c;
  `;

  private getMemoryStyles = (): string => css`
    display: flex;
    flex-direction: column;
    gap: 8px;
  `;

  private getMemoryRowStyles = (): string => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
  `;

  private getProgressBarStyles = (): string => css`
    width: 100%;
    background-color: #e5e7eb;
    border-radius: 9999px;
    height: 8px;
    margin: 8px 0;
  `;

  private getProgressBarBackgroundStyles = (): string => css`
    background-color: #e5e7eb;
    border-radius: 9999px;
    height: 100%;
  `;

  private getProgressBarFillStyles = (): string => css`
    background-color: #3b82f6;
    border-radius: 9999px;
    height: 100%;
    transition: width 0.3s ease;
  `;

  private getSmallTextStyles = (): string => css`
    font-size: 12px;
    color: #6b7280;
  `;

  private getFooterStyles = (): string => css`
    text-align: center;
    font-size: 14px;
    color: #6b7280;
  `;

  private getLoadingStyles = (): string => css`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 32px 0;
  `;

  private getSpinnerStyles = (): string => css`
    width: 32px;
    height: 32px;
    border: 2px solid #e5e7eb;
    border-top: 2px solid #3b82f6;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 16px;

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  private getLoadingTextStyles = (): string => css`
    color: #6b7280;
  `;
}

export default AuthPerformanceMonitor;

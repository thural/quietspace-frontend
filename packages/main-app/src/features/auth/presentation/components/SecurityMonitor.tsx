/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock hook for now - in real implementation this would be replaced with HOC
const mockUseSecurityMonitor = (userId?: string, refreshInterval?: number) => ({
  securityData: {
    totalBlockedIPs: 3,
    rateLimitEntries: 12,
    blockedIPs: ['192.168.1.100', '10.0.0.5', '172.16.0.1']
  },
  securityStatus: {
    riskLevel: 'low',
    activeSessions: 2,
    lastActivity: new Date(),
    securityScore: 85
  },
  securitySettings: {
    twoFactorEnabled: true,
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    lockoutDuration: 15
  },
  securityEvents: [
    {
      timestamp: new Date(Date.now() - 3600000),
      type: 'login_attempt',
      severity: 'medium',
      description: 'Failed login attempt from unknown IP',
      resolved: true
    },
    {
      timestamp: new Date(Date.now() - 7200000),
      type: 'suspicious_activity',
      severity: 'high',
      description: 'Multiple failed attempts detected',
      resolved: false
    }
  ],
  loginAttempts: [
    {
      timestamp: new Date(Date.now() - 1800000),
      success: true,
      ip: '192.168.1.100'
    },
    {
      timestamp: new Date(Date.now() - 900000),
      success: false,
      ip: '10.0.0.5'
    }
  ],
  isLoading: false,
  error: null,
  recordSecurityEvent: () => {},
  revokeSession: () => {},
  revokeAllSessions: () => {},
  refreshSecurityData: () => {},
  isRecordingEvent: false,
  isRevokingSession: false,
  isRevokingAllSessions: false
});

interface SecurityAnalyticsProps {
  userId?: string;
  refreshInterval?: number;
  showAdvancedFeatures?: boolean;
  onThreatDetected?: (threat: any) => void;
  onSecurityScoreChange?: (score: any) => void;
}

interface SecurityAnalyticsState {
  selectedTimeframe: '1h' | '24h' | '7d' | '30d';
  autoRefresh: boolean;
  showDetails: boolean;
  intervalId: NodeJS.Timeout | null;
  metrics: {
    totalEvents: number;
    criticalEvents: number;
    highRiskEvents: number;
    failedAttempts: number;
    successfulAttempts: number;
    totalAttempts: number;
    threatScore: number;
    healthScore: number;
    blockedIPs: number;
    rateLimitEntries: number;
  };
}

/**
 * Security Monitor Class Component
 * 
 * Comprehensive security analytics dashboard with enterprise-grade monitoring,
 * threat detection, and security management capabilities.
 */
export class SecurityMonitor extends PureComponent<SecurityAnalyticsProps, SecurityAnalyticsState> {
  private securityHook: any = null;

  constructor(props: SecurityAnalyticsProps) {
    super(props);
    
    this.state = {
      selectedTimeframe: '24h',
      autoRefresh: true,
      showDetails: false,
      intervalId: null,
      metrics: {
        totalEvents: 0,
        criticalEvents: 0,
        highRiskEvents: 0,
        failedAttempts: 0,
        successfulAttempts: 0,
        totalAttempts: 0,
        threatScore: 0,
        healthScore: 100,
        blockedIPs: 0,
        rateLimitEntries: 0
      }
    };
  }

  public override componentDidMount(): void {
    const { userId, refreshInterval = 30000 } = this.props;
    this.securityHook = mockUseSecurityMonitor(userId, refreshInterval);
    this.startAutoRefresh();
  }

  public override componentDidUpdate(prevProps: SecurityAnalyticsProps): void {
    if (prevProps.userId !== this.props.userId || prevProps.refreshInterval !== this.props.refreshInterval) {
      this.stopAutoRefresh();
      this.securityHook = mockUseSecurityMonitor(this.props.userId, this.props.refreshInterval);
      this.startAutoRefresh();
    }
  }

  public override componentWillUnmount(): void {
    this.stopAutoRefresh();
  }

  public override render(): ReactNode {
    const {
      showAdvancedFeatures,
      onThreatDetected,
      onSecurityScoreChange
    } = this.props;

    const {
      securityData,
      securityStatus,
      securitySettings,
      securityEvents,
      loginAttempts,
      isLoading,
      error,
      recordSecurityEvent,
      revokeSession,
      revokeAllSessions,
      refreshSecurityData,
      isRecordingEvent,
      isRevokingSession,
      isRevokingAllSessions
    } = this.securityHook;

    const { selectedTimeframe, autoRefresh, showDetails, metrics } = this.state;

    // Call callbacks when metrics change
    React.useEffect(() => {
      if (onThreatDetected && metrics.threatScore >= 70) {
        onThreatDetected({
          threatLevel: metrics.threatScore,
          type: 'high_threat_level',
          timestamp: new Date().toISOString(),
          details: {
            criticalEvents: metrics.criticalEvents,
            highRiskEvents: metrics.highRiskEvents,
            failedAttempts: metrics.failedAttempts
          }
        });
      }
    }, [metrics.threatScore, onThreatDetected]);

    React.useEffect(() => {
      if (onSecurityScoreChange) {
        onSecurityScoreChange(metrics.healthScore);
      }
    }, [metrics.healthScore, onSecurityScoreChange]);

    if (isLoading && !securityData) {
      return (
        <div className={this.getLoadingStyles()}>
          <div className={this.getLoadingSpinnerStyles()} />
          <p>Loading security analytics...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className={this.getErrorStyles()}>
          <div className={this.getErrorMessageStyles()}>
            <span className={this.getErrorIconStyles()}>⚠️</span>
            <p>Failed to load security analytics: {error}</p>
            <button className={this.getRetryButtonStyles()} onClick={refreshSecurityData}>
              Retry
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className={this.getDashboardStyles()}>
        {/* Header */}
        <div className={this.getHeaderStyles()}>
          <div className={this.getHeaderLeftStyles()}>
            <h2 className={this.getMainTitleStyles()}>Security Analytics Dashboard</h2>
            <p className={this.getSubtitleStyles()}>Real-time security monitoring and threat intelligence</p>
          </div>
          <div className={this.getHeaderControlsStyles()}>
            <div className={this.getTimeframeSelectorStyles()}>
              {(['1h', '24h', '7d', '30d'] as const).map(timeframe => (
                <button
                  key={timeframe}
                  className={`${this.getTimeframeButtonStyles()} ${selectedTimeframe === timeframe ? this.getActiveTimeframeStyles() : ''}`}
                  onClick={() => this.setSelectedTimeframe(timeframe)}
                >
                  {timeframe === '1h' && '1 Hour'}
                  {timeframe === '24h' && '24 Hours'}
                  {timeframe === '7d' && '7 Days'}
                  {timeframe === '30d' && '30 Days'}
                </button>
              ))}
            </div>
            <div className={this.getAutoRefreshToggleStyles()}>
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => this.setAutoRefresh(e.target.checked)}
              />
              <span>Auto-refresh</span>
            </div>
            <button
              className={this.getDetailsToggleStyles()}
              onClick={() => this.setShowDetails(!showDetails)}
            >
              {showDetails ? 'Hide Details' : 'Show Details'}
            </button>
          </div>
        </div>

        {/* Key Security Metrics */}
        <div className={this.getMetricsGridStyles()}>
          <div className={`${this.getMetricCardStyles()} ${this.getThreatLevelVariantStyles()}`}>
            <div className={this.getMetricHeaderStyles()}>
              <h3 className={this.getMetricTitleStyles()}>Threat Level</h3>
              <div className={this.getMetricIconStyles()}>🚨</div>
            </div>
            <div className={this.getMetricValueStyles()} style={{ color: this.getThreatLevelColor(metrics.threatScore) }}>
              {metrics.threatScore}/100
            </div>
            <div className={this.getMetricDescriptionStyles()}>
              {metrics.threatScore >= 80 ? 'Critical' :
                metrics.threatScore >= 60 ? 'High' :
                  metrics.threatScore >= 40 ? 'Medium' : 'Low'}
            </div>
          </div>

          <div className={`${this.getMetricCardStyles()} ${this.getHealthScoreVariantStyles()}`}>
            <div className={this.getMetricHeaderStyles()}>
              <h3 className={this.getMetricTitleStyles()}>Security Health</h3>
              <div className={this.getMetricIconStyles()}>🛡️</div>
            </div>
            <div className={this.getMetricValueStyles()} style={{ color: this.getHealthLevelColor(metrics.healthScore) }}>
              {metrics.healthScore}/100
            </div>
            <div className={this.getMetricDescriptionStyles()}>
              {metrics.healthScore >= 80 ? 'Excellent' :
                metrics.healthScore >= 60 ? 'Good' :
                  metrics.healthScore >= 40 ? 'Fair' : 'Poor'}
            </div>
          </div>

          <div className={`${this.getMetricCardStyles()} ${this.getBlockedIPsVariantStyles()}`}>
            <div className={this.getMetricHeaderStyles()}>
              <h3 className={this.getMetricTitleStyles()}>Blocked IPs</h3>
              <div className={this.getMetricIconStyles()}>🚫</div>
            </div>
            <div className={this.getMetricValueStyles()}>{metrics.blockedIPs}</div>
            <div className={this.getMetricDescriptionStyles()}>Currently blocked</div>
          </div>

          <div className={`${this.getMetricCardStyles()} ${this.getFailedAttemptsVariantStyles()}`}>
            <div className={this.getMetricHeaderStyles()}>
              <h3 className={this.getMetricTitleStyles()}>Failed Attempts</h3>
              <div className={this.getMetricIconStyles()}>❌</div>
            </div>
            <div className={this.getMetricValueStyles()}>{metrics.failedAttempts}</div>
            <div className={this.getMetricDescriptionStyles()}>
              {metrics.totalAttempts > 0 ?
                `${((metrics.failedAttempts / metrics.totalAttempts) * 100).toFixed(1)}% failure rate` :
                'No attempts'
              }
            </div>
          </div>

          <div className={`${this.getMetricCardStyles()} ${this.getSecurityEventsVariantStyles()}`}>
            <div className={this.getMetricHeaderStyles()}>
              <h3 className={this.getMetricTitleStyles()}>Security Events</h3>
              <div className={this.getMetricIconStyles()}>📊</div>
            </div>
            <div className={this.getMetricValueStyles()}>{metrics.totalEvents}</div>
            <div className={this.getMetricDescriptionStyles()}>
              {metrics.criticalEvents} critical, {metrics.highRiskEvents} high risk
            </div>
          </div>

          <div className={`${this.getMetricCardStyles()} ${this.getRateLimitsVariantStyles()}`}>
            <div className={this.getMetricHeaderStyles()}>
              <h3 className={this.getMetricTitleStyles()}>Rate Limits</h3>
              <div className={this.getMetricIconStyles()}>⏱️</div>
            </div>
            <div className={this.getMetricValueStyles()}>{metrics.rateLimitEntries}</div>
            <div className={this.getMetricDescriptionStyles()}>Active rate limits</div>
          </div>
        </div>

        {/* Security Status Overview */}
        {securityStatus && this.renderSecurityStatusOverview(securityStatus)}

        {/* Recent Security Events */}
        {securityEvents.length > 0 && this.renderRecentSecurityEvents(securityEvents)}

        {/* Login Attempts Analysis */}
        {loginAttempts.length > 0 && this.renderLoginAttemptsAnalysis(metrics)}

        {/* IP Blocking Management */}
        {securityData?.blockedIPs && securityData.blockedIPs.length > 0 && this.renderIPBlockingManagement(securityData.blockedIPs)}

        {/* Security Actions Panel */}
        {showAdvancedFeatures && this.renderSecurityActionsPanel(recordSecurityEvent, revokeAllSessions, refreshSecurityData, isRecordingEvent, isRevokingAllSessions)}

        {/* Detailed Security Settings */}
        {showDetails && securitySettings && this.renderDetailedSecuritySettings(securitySettings)}
      </div>
    );
  }

  // Helper methods
  private startAutoRefresh(): void {
    const { refreshInterval = 30000 } = this.props;
    const { autoRefresh } = this.state;
    
    if (!autoRefresh) return;

    const intervalId = setInterval(() => {
      if (this.securityHook?.refreshSecurityData) {
        this.securityHook.refreshSecurityData();
      }
    }, refreshInterval);

    this.setState({ intervalId });
  }

  private stopAutoRefresh(): void {
    const { intervalId } = this.state;
    if (intervalId) {
      clearInterval(intervalId);
      this.setState({ intervalId: null });
    }
  }

  private setSelectedTimeframe = (timeframe: '1h' | '24h' | '7d' | '30d'): void => {
    this.setState({ selectedTimeframe: timeframe });
  };

  private setAutoRefresh = (autoRefresh: boolean): void => {
    this.setState({ autoRefresh }, () => {
      if (autoRefresh) {
        this.startAutoRefresh();
      } else {
        this.stopAutoRefresh();
      }
    });
  };

  private setShowDetails = (showDetails: boolean): void => {
    this.setState({ showDetails });
  };

  private calculateSecurityMetrics = () => {
    const { selectedTimeframe } = this.state;
    const { securityEvents, loginAttempts, securityData } = this.securityHook;
    
    const now = Date.now();
    const timeframes = {
      '1h': now - 60 * 60 * 1000,
      '24h': now - 24 * 60 * 60 * 1000,
      '7d': now - 7 * 24 * 60 * 60 * 1000,
      '30d': now - 30 * 24 * 60 * 60 * 1000
    };

    const cutoff = timeframes[selectedTimeframe];

    const recentEvents = securityEvents?.filter((event: any) =>
      new Date(event.timestamp).getTime() > cutoff
    ) || [];

    const recentAttempts = loginAttempts?.filter((attempt: any) =>
      new Date(attempt.timestamp).getTime() > cutoff
    ) || [];

    const failedAttempts = recentAttempts.filter((attempt: any) => !attempt.success);
    const successfulAttempts = recentAttempts.filter((attempt: any) => attempt.success);

    const criticalEvents = recentEvents.filter((event: any) =>
      event.severity === 'critical'
    );

    const highRiskEvents = recentEvents.filter((event: any) =>
      event.severity === 'high'
    );

    // Calculate threat level
    const threatScore = Math.min(100, (
      (failedAttempts.length * 10) +
      (criticalEvents.length * 25) +
      (highRiskEvents.length * 15) +
      (securityData?.totalBlockedIPs || 0) * 5
    ));

    // Calculate security health
    const healthScore = Math.max(0, 100 - threatScore);

    const metrics = {
      totalEvents: recentEvents.length,
      criticalEvents: criticalEvents.length,
      highRiskEvents: highRiskEvents.length,
      failedAttempts: failedAttempts.length,
      successfulAttempts: successfulAttempts.length,
      totalAttempts: recentAttempts.length,
      threatScore,
      healthScore,
      blockedIPs: securityData?.totalBlockedIPs || 0,
      rateLimitEntries: securityData?.rateLimitEntries || 0
    };

    this.setState({ metrics });
    return metrics;
  };

  private getThreatLevelColor = (score: number): string => {
    if (score >= 80) return '#dc3545'; // Critical
    if (score >= 60) return '#fd7e14'; // High
    if (score >= 40) return '#ffc107'; // Medium
    return '#28a745'; // Low
  };

  private getHealthLevelColor = (score: number): string => {
    if (score >= 80) return '#28a745'; // Excellent
    if (score >= 60) return '#ffc107'; // Good
    if (score >= 40) return '#fd7e14'; // Fair
    return '#dc3545'; // Poor
  };

  // Render methods
  private renderSecurityStatusOverview = (securityStatus: any): ReactNode => (
    <div className={this.getOverviewContainerStyles()}>
      <h3 className={this.getOverviewTitleStyles()}>Security Status Overview</h3>
      <div className={this.getOverviewGridStyles()}>
        <div className={this.getOverviewItemStyles()}>
          <span className={this.getOverviewLabelStyles()}>Risk Level:</span>
          <span className={this.getOverviewValueStyles()} style={{
            color: securityStatus.riskLevel === 'high' ? '#dc3545' : 
                   securityStatus.riskLevel === 'medium' ? '#fd7e14' : '#28a745'
          }}>
            {securityStatus.riskLevel?.toUpperCase()}
          </span>
        </div>
        <div className={this.getOverviewItemStyles()}>
          <span className={this.getOverviewLabelStyles()}>Active Sessions:</span>
          <span className={this.getOverviewValueStyles()}>{securityStatus.activeSessions || 0}</span>
        </div>
        <div className={this.getOverviewItemStyles()}>
          <span className={this.getOverviewLabelStyles()}>Last Activity:</span>
          <span className={this.getOverviewValueStyles()}>
            {securityStatus.lastActivity ?
              new Date(securityStatus.lastActivity).toLocaleString() :
              'No activity'
            }
          </span>
        </div>
        <div className={this.getOverviewItemStyles()}>
          <span className={this.getOverviewLabelStyles()}>Security Score:</span>
          <span className={this.getOverviewValueStyles()}>{securityStatus.securityScore || 0}/100</span>
        </div>
      </div>
    </div>
  );

  private renderRecentSecurityEvents = (securityEvents: any[]): ReactNode => (
    <div className={this.getSectionContainerStyles()}>
      <h3 className={this.getSectionTitleStyles()}>Recent Security Events</h3>
      <div className={this.getEventTableStyles()}>
        <div className={this.getEventHeaderStyles()}>
          <div>Timestamp</div>
          <div>Type</div>
          <div>Severity</div>
          <div>Description</div>
          <div>Status</div>
        </div>
        <div>
          {securityEvents.slice(0, 10).map((event, index) => (
            <div key={index} className={this.getEventRowStyles()}>
              <div className={this.getEventTimestampStyles()}>{new Date(event.timestamp).toLocaleString()}</div>
              <div className={this.getEventTypeStyles()}>{event.type}</div>
              <div className={this.getEventSeverityStyles()} style={{
                color: event.severity === 'critical' ? '#dc3545' : 
                       event.severity === 'high' ? '#fd7e14' : 
                       event.severity === 'medium' ? '#ffc107' : '#28a745'
              }}>{event.severity}</div>
              <div className={this.getEventDescriptionStyles()}>{event.description}</div>
              <div className={this.getEventStatusStyles()} style={{
                color: event.resolved ? '#28a745' : '#dc3545'
              }}>
                {event.resolved ? '✅ Resolved' : '🔴 Active'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  private renderLoginAttemptsAnalysis = (metrics: any): ReactNode => (
    <div className={this.getSectionContainerStyles()}>
      <h3 className={this.getSectionTitleStyles()}>Login Attempts Analysis</h3>
      <div className={this.getAttemptsGridStyles()}>
        <div className={this.getAttemptsCardStyles()}>
          <h4 className={this.getAttemptsCardTitleStyles()}>Total Attempts</h4>
          <span className={this.getAttemptsValueStyles()}>{metrics.totalAttempts}</span>
        </div>
        <div className={this.getAttemptsCardSuccessStyles()}>
          <h4 className={this.getAttemptsCardTitleStyles()}>Successful</h4>
          <span className={this.getAttemptsValueStyles()}>{metrics.successfulAttempts}</span>
        </div>
        <div className={this.getAttemptsCardFailedStyles()}>
          <h4 className={this.getAttemptsCardTitleStyles()}>Failed</h4>
          <span className={this.getAttemptsValueStyles()}>{metrics.failedAttempts}</span>
        </div>
        <div className={this.getAttemptsCardStyles()}>
          <h4 className={this.getAttemptsCardTitleStyles()}>Success Rate</h4>
          <span className={this.getAttemptsValueStyles()}>
            {metrics.totalAttempts > 0 ?
              `${((metrics.successfulAttempts / metrics.totalAttempts) * 100).toFixed(1)}%` :
              'N/A'
            }
          </span>
        </div>
      </div>
    </div>
  );

  private renderIPBlockingManagement = (blockedIPs: string[]): ReactNode => (
    <div className={this.getSectionContainerStyles()}>
      <h3 className={this.getSectionTitleStyles()}>IP Blocking Management</h3>
      <div className={this.getIPTableStyles()}>
        <div className={this.getIPHeaderStyles()}>
          <span>IP Address</span>
          <span>Blocked Since</span>
          <span>Reason</span>
          <span>Actions</span>
        </div>
        <div>
          {blockedIPs.map((ip, index) => (
            <div key={index} className={this.getIPRowStyles()}>
              <span className={this.getIPAddressStyles()}>{ip}</span>
              <span className={this.getIPInfoStyles()}>Recently</span>
              <span className={this.getIPInfoStyles()}>Suspicious activity</span>
              <button className={this.getUnblockButtonStyles()}>
                Unblock
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  private renderSecurityActionsPanel = (recordSecurityEvent: any, revokeAllSessions: any, refreshSecurityData: any, isRecordingEvent: boolean, isRevokingAllSessions: boolean): ReactNode => (
    <div className={this.getSectionContainerStyles()}>
      <h3 className={this.getSectionTitleStyles()}>Security Actions</h3>
      <div className={this.getActionsGridStyles()}>
        <button
          onClick={() => recordSecurityEvent('manual_check', 'Manual security check triggered', 'medium')}
          disabled={isRecordingEvent}
          className={this.getActionButtonStyles()}
        >
          {isRecordingEvent ? 'Recording...' : 'Record Security Event'}
        </button>

        <button
          onClick={() => revokeAllSessions()}
          disabled={isRevokingAllSessions}
          className={this.getDangerButtonStyles()}
        >
          {isRevokingAllSessions ? 'Revoking...' : 'Revoke All Sessions'}
        </button>

        <button
          onClick={refreshSecurityData}
          className={this.getSecondaryButtonStyles()}
        >
          Refresh Data
        </button>
      </div>
    </div>
  );

  private renderDetailedSecuritySettings = (securitySettings: any): ReactNode => (
    <div className={this.getSectionContainerStyles()}>
      <h3 className={this.getSectionTitleStyles()}>Detailed Security Settings</h3>
      <div className={this.getSettingsGridStyles()}>
        <div className={this.getSettingItemStyles()}>
          <span className={this.getSettingLabelStyles()}>Two-Factor Auth:</span>
          <span className={this.getSettingValueStyles()} style={{
            color: securitySettings.twoFactorEnabled ? '#28a745' : '#dc3545'
          }}>
            {securitySettings.twoFactorEnabled ? '✅ Enabled' : '❌ Disabled'}
          </span>
        </div>
        <div className={this.getSettingItemStyles()}>
          <span className={this.getSettingLabelStyles()}>Session Timeout:</span>
          <span className={this.getSettingValueStyles()}>{securitySettings.sessionTimeout || 30} minutes</span>
        </div>
        <div className={this.getSettingItemStyles()}>
          <span className={this.getSettingLabelStyles()}>Max Login Attempts:</span>
          <span className={this.getSettingValueStyles()}>{securitySettings.maxLoginAttempts || 5}</span>
        </div>
        <div className={this.getSettingItemStyles()}>
          <span className={this.getSettingLabelStyles()}>Lockout Duration:</span>
          <span className={this.getSettingValueStyles()}>{securitySettings.lockoutDuration || 15} minutes</span>
        </div>
      </div>
    </div>
  );

  // Style methods
  private getLoadingStyles = (): string => css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px;
  `;

  private getLoadingSpinnerStyles = (): string => css`
    width: 32px;
    height: 32px;
    border: 3px solid #f3f3f3;
    border-top: 3px solid #007bff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 16px;

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  private getErrorStyles = (): string => css`
    padding: 40px;
    text-align: center;
  `;

  private getErrorMessageStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
  `;

  private getErrorIconStyles = (): string => css`
    font-size: 20px;
  `;

  private getRetryButtonStyles = (): string => css`
    padding: 8px 16px;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
  `;

  private getDashboardStyles = (): string => css`
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    padding: 24px;
  `;

  private getHeaderStyles = (): string => css`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 32px;
    flex-wrap: wrap;
    gap: 16px;
  `;

  private getHeaderLeftStyles = (): string => css`
    flex: 1;
  `;

  private getMainTitleStyles = (): string => css`
    margin: 0 0 4px 0;
    color: #333;
    font-size: 24px;
    font-weight: 600;
  `;

  private getSubtitleStyles = (): string => css`
    margin: 0;
    color: #666;
    font-size: 14px;
  `;

  private getHeaderControlsStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  `;

  private getTimeframeSelectorStyles = (): string => css`
    display: flex;
    gap: 4px;
  `;

  private getTimeframeButtonStyles = (): string => css`
    padding: 6px 12px;
    border: 1px solid #ddd;
    background: white;
    cursor: pointer;
    font-size: 12px;
    border-radius: 4px;
    transition: all 0.2s ease;

    &:hover {
      background: #f8f9fa;
    }
  `;

  private getActiveTimeframeStyles = (): string => css`
    background: #007bff;
    color: white;
    border-color: #007bff;
  `;

  private getAutoRefreshToggleStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  `;

  private getDetailsToggleStyles = (): string => css`
    padding: 6px 12px;
    border: 1px solid #ddd;
    background: white;
    cursor: pointer;
    font-size: 12px;
    border-radius: 4px;
    transition: all 0.2s ease;

    &:hover {
      background: #f8f9fa;
    }
  `;

  private getMetricsGridStyles = (): string => css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin-bottom: 32px;
  `;

  private getMetricCardStyles = (): string => css`
    padding: 20px;
    border-radius: 8px;
    background: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    border: 1px solid #eee;
  `;

  private getThreatLevelVariantStyles = (): string => css`
    border-left: 4px solid #dc3545;
  `;

  private getHealthScoreVariantStyles = (): string => css`
    border-left: 4px solid #28a745;
  `;

  private getBlockedIPsVariantStyles = (): string => css`
    border-left: 4px solid #ffc107;
  `;

  private getFailedAttemptsVariantStyles = (): string => css`
    border-left: 4px solid #dc3545;
  `;

  private getSecurityEventsVariantStyles = (): string => css`
    border-left: 4px solid #17a2b8;
  `;

  private getRateLimitsVariantStyles = (): string => css`
    border-left: 4px solid #6f42c1;
  `;

  private getMetricHeaderStyles = (): string => css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  `;

  private getMetricTitleStyles = (): string => css`
    margin: 0;
    color: #333;
    font-size: 16px;
    font-weight: 600;
  `;

  private getMetricIconStyles = (): string => css`
    font-size: 20px;
  `;

  private getMetricValueStyles = (): string => css`
    font-size: 28px;
    font-weight: bold;
    color: #333;
    margin-bottom: 8px;
  `;

  private getMetricDescriptionStyles = (): string => css`
    font-size: 14px;
    color: #666;
  `;

  private getOverviewContainerStyles = (): string => css`
    margin-bottom: 32px;
  `;

  private getOverviewTitleStyles = (): string => css`
    margin: 0 0 16px 0;
    color: #333;
    font-size: 18px;
    font-weight: 600;
  `;

  private getOverviewGridStyles = (): string => css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  `;

  private getOverviewItemStyles = (): string => css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background: #f8f9fa;
    border-radius: 8px;
  `;

  private getOverviewLabelStyles = (): string => css`
    font-weight: 500;
    color: #666;
  `;

  private getOverviewValueStyles = (): string => css`
    font-weight: 600;
    color: #333;
  `;

  private getSectionContainerStyles = (): string => css`
    margin-bottom: 32px;
  `;

  private getSectionTitleStyles = (): string => css`
    margin: 0 0 16px 0;
    color: #333;
    font-size: 18px;
    font-weight: 600;
  `;

  private getEventTableStyles = (): string => css`
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  `;

  private getEventHeaderStyles = (): string => css`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 2fr 1fr;
    gap: 16px;
    padding: 16px;
    background: #f8f9fa;
    font-weight: 600;
    color: #333;
  `;

  private getEventRowStyles = (): string => css`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 2fr 1fr;
    gap: 16px;
    padding: 16px;
    border-bottom: 1px solid #eee;
    align-items: center;
  `;

  private getEventTimestampStyles = (): string => css`
    font-size: 12px;
    color: #666;
  `;

  private getEventTypeStyles = (): string => css`
    font-weight: 500;
    color: #333;
  `;

  private getEventSeverityStyles = (): string => css`
    font-weight: 600;
  `;

  private getEventDescriptionStyles = (): string => css`
    color: #666;
  `;

  private getEventStatusStyles = (): string => css`
    font-weight: 500;
  `;

  private getAttemptsGridStyles = (): string => css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 16px;
  `;

  private getAttemptsCardStyles = (): string => css`
    padding: 16px;
    background: #f8f9fa;
    border-radius: 8px;
    text-align: center;
  `;

  private getAttemptsCardSuccessStyles = (): string => css`
    padding: 16px;
    background: #d4edda;
    border-radius: 8px;
    text-align: center;
  `;

  private getAttemptsCardFailedStyles = (): string => css`
    padding: 16px;
    background: #f8d7da;
    border-radius: 8px;
    text-align: center;
  `;

  private getAttemptsCardTitleStyles = (): string => css`
    margin: 0 0 8px 0;
    color: #333;
    font-size: 14px;
    font-weight: 500;
  `;

  private getAttemptsValueStyles = (): string => css`
    font-size: 24px;
    font-weight: 700;
    color: #333;
  `;

  private getIPTableStyles = (): string => css`
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  `;

  private getIPHeaderStyles = (): string => css`
    display: grid;
    grid-template-columns: 2fr 1fr 2fr 1fr;
    gap: 16px;
    padding: 16px;
    background: #f8f9fa;
    font-weight: 600;
    color: #333;
  `;

  private getIPRowStyles = (): string => css`
    display: grid;
    grid-template-columns: 2fr 1fr 2fr 1fr;
    gap: 16px;
    padding: 16px;
    border-bottom: 1px solid #eee;
    align-items: center;
  `;

  private getIPAddressStyles = (): string => css`
    font-family: monospace;
    color: #333;
  `;

  private getIPInfoStyles = (): string => css`
    color: #666;
  `;

  private getUnblockButtonStyles = (): string => css`
    padding: 4px 12px;
    background: #28a745;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
  `;

  private getActionsGridStyles = (): string => css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  `;

  private getActionButtonStyles = (): string => css`
    padding: 12px 24px;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    opacity: 1;
    transition: opacity 0.2s ease;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `;

  private getDangerButtonStyles = (): string => css`
    padding: 12px 24px;
    background: #dc3545;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    opacity: 1;
    transition: opacity 0.2s ease;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `;

  private getSecondaryButtonStyles = (): string => css`
    padding: 12px 24px;
    background: #6c757d;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
  `;

  private getSettingsGridStyles = (): string => css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 16px;
  `;

  private getSettingItemStyles = (): string => css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    background: #f8f9fa;
    border-radius: 8px;
  `;

  private getSettingLabelStyles = (): string => css`
    font-weight: 500;
    color: #666;
  `;

  private getSettingValueStyles = (): string => css`
    font-weight: 600;
    color: #333;
  `;
}

export default SecurityMonitor;

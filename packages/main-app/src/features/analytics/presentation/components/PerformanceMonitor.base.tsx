/**
 * Base PerformanceMonitor Component
 * 
 * Single responsibility performance monitor with display-only functionality.
 * Extends BaseClassComponent for enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { 
    IBasePerformanceMonitorProps, 
    PerformanceMetricStatus,
    PerformanceMetricTrend,
    PerformanceTimeframe,
    IPerformanceMetric,
    IFeaturePerformance,
    IPerformanceAlert,
    IPerformanceService
} from './interfaces/IPerformanceMonitor.base';

/**
 * Base PerformanceMonitor class component
 * Provides display-only performance monitoring functionality
 */
class BasePerformanceMonitor extends PureComponent<IBasePerformanceMonitorProps, {
    selectedTimeframe: PerformanceTimeframe;
    isMonitoring: boolean;
    performanceMetrics: IPerformanceMetric[];
    featurePerformance: IFeaturePerformance[];
    alerts: IPerformanceAlert[];
    monitoringInterval: NodeJS.Timeout | null;
    error: string | null;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IBasePerformanceMonitorProps> = {
        timeframe: '24h',
        isMonitoring: false,
        showRealTimeUpdates: true,
        showMetricsGrid: true,
        showFeaturePerformance: true,
        showAlertsPanel: true,
        showHistoricalCharts: true,
        showPerformanceTrends: true,
        className: '',
        testId: 'performance-monitor'
    };

    /**
     * Constructor with proper initialization
     * @param {IBasePerformanceMonitorProps} props - Component props
     */
    constructor(props: IBasePerformanceMonitorProps) {
        super(props);

        this.state = {
            selectedTimeframe: props.timeframe || '24h',
            isMonitoring: props.isMonitoring || false,
            performanceMetrics: props.performanceMetrics || [],
            featurePerformance: props.featurePerformance || [],
            alerts: props.alerts || [],
            monitoringInterval: null,
            error: props.error || null
        };
    }

    /**
     * Component lifecycle - start monitoring if enabled
     */
    public override componentDidMount(): void {
        this.loadPerformanceData();
        
        if (this.props.isMonitoring) {
            this.startMonitoring();
        }
    }

    /**
     * Component lifecycle - cleanup
     */
    public override componentWillUnmount(): void {
        this.stopMonitoring();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IBasePerformanceMonitorProps): void {
        if (prevProps.timeframe !== this.props.timeframe) {
            this.setState({ selectedTimeframe: this.props.timeframe || '24h' });
            this.loadPerformanceData();
        }
        
        if (prevProps.isMonitoring !== this.props.isMonitoring) {
            if (this.props.isMonitoring) {
                this.startMonitoring();
            } else {
                this.stopMonitoring();
            }
        }
    }

    /**
     * Starts performance monitoring
     */
    private startMonitoring = (): void => {
        const { performanceService, monitoringConfig } = this.props;
        
        if (this.state.monitoringInterval) {
            return;
        }
        
        const interval = setInterval(() => {
            this.loadPerformanceData();
        }, (monitoringConfig?.refreshInterval || 30) * 1000);
        
        this.setState({ 
            monitoringInterval: interval,
            isMonitoring: true 
        });
        
        if (performanceService) {
            performanceService.startMonitoring(monitoringConfig || {
                refreshInterval: 30,
                thresholds: {
                    responseTime: 1000,
                    errorRate: 5,
                    availability: 99.9,
                    memoryUsage: 80,
                    cpuUsage: 80
                },
                enabledMetrics: ['responseTime', 'throughput', 'errorRate'],
                enabledFeatures: ['api', 'database', 'cache'],
                alertPreferences: {
                    email: true,
                    sms: false,
                    webhook: false,
                    inApp: true
                },
                dataRetentionDays: 30,
                enableRealTime: true,
                enablePredictiveAnalytics: false
            });
        }
    };

    /**
     * Stops performance monitoring
     */
    private stopMonitoring = (): void => {
        if (this.state.monitoringInterval) {
            clearInterval(this.state.monitoringInterval);
            this.setState({ 
                monitoringInterval: null,
                isMonitoring: false 
            });
        }
        
        const { performanceService } = this.props;
        if (performanceService) {
            performanceService.stopMonitoring();
        }
    };

    /**
     * Loads performance data
     */
    private loadPerformanceData = async (): Promise<void> => {
        const { performanceService, timeframe, onDataUpdate } = this.props;
        const { selectedTimeframe } = this.state;
        
        try {
            if (performanceService) {
                const [metrics, features, alerts] = await Promise.all([
                    performanceService.getCurrentMetrics(timeframe || selectedTimeframe),
                    performanceService.getFeaturePerformance(['api', 'database', 'cache']),
                    performanceService.getAlerts()
                ]);
                
                this.setState({
                    performanceMetrics: metrics,
                    featurePerformance: features,
                    alerts: alerts
                });
                
                if (onDataUpdate) {
                    onDataUpdate(metrics);
                }
            } else {
                // Mock data for development
                const mockMetrics: IPerformanceMetric[] = [
                    {
                        id: 'response-time',
                        name: 'Response Time',
                        value: 245,
                        unit: 'ms',
                        threshold: 1000,
                        status: 'good',
                        trend: 'down',
                        history: [
                            { timestamp: new Date(Date.now() - 3600000), value: 280 },
                            { timestamp: new Date(Date.now() - 1800000), value: 260 },
                            { timestamp: new Date(), value: 245 }
                        ],
                        icon: '⚡',
                        color: '#28a745'
                    },
                    {
                        id: 'throughput',
                        name: 'Throughput',
                        value: 1250,
                        unit: 'req/s',
                        threshold: 1000,
                        status: 'good',
                        trend: 'up',
                        history: [
                            { timestamp: new Date(Date.now() - 3600000), value: 1100 },
                            { timestamp: new Date(Date.now() - 1800000), value: 1180 },
                            { timestamp: new Date(), value: 1250 }
                        ],
                        icon: '📊',
                        color: '#007bff'
                    },
                    {
                        id: 'error-rate',
                        name: 'Error Rate',
                        value: 2.3,
                        unit: '%',
                        threshold: 5,
                        status: 'good',
                        trend: 'stable',
                        history: [
                            { timestamp: new Date(Date.now() - 3600000), value: 2.1 },
                            { timestamp: new Date(Date.now() - 1800000), value: 2.2 },
                            { timestamp: new Date(), value: 2.3 }
                        ],
                        icon: '⚠️',
                        color: '#ffc107'
                    }
                ];
                
                const mockFeatures: IFeaturePerformance[] = [
                    {
                        feature: 'API Gateway',
                        responseTime: 245,
                        throughput: 1250,
                        errorRate: 2.3,
                        availability: 99.8,
                        cacheHitRate: 85.2,
                        memoryUsage: 45.6
                    },
                    {
                        feature: 'Database',
                        responseTime: 180,
                        throughput: 2100,
                        errorRate: 0.8,
                        availability: 99.9,
                        cacheHitRate: 92.1,
                        memoryUsage: 67.3
                    }
                ];
                
                const mockAlerts: IPerformanceAlert[] = [
                    {
                        id: 'alert-1',
                        title: 'High Memory Usage',
                        description: 'Memory usage has exceeded 80% threshold',
                        severity: 'warning',
                        timestamp: new Date(Date.now() - 300000),
                        source: 'API Gateway',
                        currentValue: 85.2,
                        threshold: 80,
                        isAcknowledged: false,
                        isResolved: false
                    }
                ];
                
                this.setState({
                    performanceMetrics: mockMetrics,
                    featurePerformance: mockFeatures,
                    alerts: mockAlerts
                });
                
                if (onDataUpdate) {
                    onDataUpdate(mockMetrics);
                }
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to load performance data';
            this.setState({ error: errorMessage });
        }
    };

    /**
     * Handles metric click
     * @param {IPerformanceMetric} metric - Clicked metric
     */
    protected handleMetricClick = (metric: IPerformanceMetric): void => {
        const { onMetricClick } = this.props;
        
        if (onMetricClick) {
            onMetricClick(metric);
        }
    };

    /**
     * Handles alert acknowledge
     * @param {IPerformanceAlert} alert - Alert to acknowledge
     */
    protected handleAlertAcknowledge = (alert: IPerformanceAlert): void => {
        const { onAlertAcknowledge, performanceService } = this.props;
        
        if (onAlertAcknowledge) {
            onAlertAcknowledge(alert);
        }
        
        if (performanceService) {
            performanceService.acknowledgeAlert(alert.id);
        }
        
        // Update local state
        this.setState(prevState => ({
            alerts: prevState.alerts.map(a => 
                a.id === alert.id 
                    ? { ...a, isAcknowledged: true }
                    : a
            )
        }));
    };

    /**
     * Handles alert resolve
     * @param {IPerformanceAlert} alert - Alert to resolve
     */
    protected handleAlertResolve = (alert: IPerformanceAlert): void => {
        const { onAlertResolve, performanceService } = this.props;
        
        if (onAlertResolve) {
            onAlertResolve(alert);
        }
        
        if (performanceService) {
            performanceService.resolveAlert(alert.id);
        }
        
        // Update local state
        this.setState(prevState => ({
            alerts: prevState.alerts.map(a => 
                a.id === alert.id 
                    ? { ...a, isResolved: true, resolvedAt: new Date() }
                    : a
            )
        }));
    };

    /**
     * Handles timeframe change
     * @param {PerformanceTimeframe} timeframe - New timeframe
     */
    protected handleTimeframeChange = (timeframe: PerformanceTimeframe): void => {
        const { onTimeframeChange } = this.props;
        
        this.setState({ selectedTimeframe: timeframe });
        this.loadPerformanceData();
        
        if (onTimeframeChange) {
            onTimeframeChange(timeframe);
        }
    };

    /**
     * Handles monitoring toggle
     * @param {boolean} isMonitoring - Whether monitoring should be active
     */
    protected handleMonitoringToggle = (isMonitoring: boolean): void => {
        const { onMonitoringToggle } = this.props;
        
        if (isMonitoring) {
            this.startMonitoring();
        } else {
            this.stopMonitoring();
        }
        
        if (onMonitoringToggle) {
            onMonitoringToggle(isMonitoring);
        }
    };

    /**
     * Renders metrics grid
     * @returns {ReactNode} Metrics grid component
     */
    protected renderMetricsGrid = (): ReactNode => {
        const { performanceMetrics } = this.state;
        const { showMetricsGrid } = this.props;
        
        if (!showMetricsGrid) {
            return null;
        }

        const gridStyles = css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 16px;
            margin-bottom: 24px;
        `;

        const metricCardStyles = (status: PerformanceMetricStatus) => css`
            padding: 20px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            border-left: 4px solid ${
                status === 'good' ? '#28a745' : 
                status === 'warning' ? '#ffc107' : '#dc3545'
            };
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
            }
        `;

        return (
            <div>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                    Performance Metrics
                </h3>
                <div className={gridStyles}>
                    {performanceMetrics.map(metric => (
                        <div
                            key={metric.id}
                            className={metricCardStyles(metric.status)}
                            onClick={() => this.handleMetricClick(metric)}
                            data-testid={`metric-${metric.id}`}
                        >
                            <div style={{ fontSize: '24px', marginBottom: '8px' }}>
                                {metric.icon}
                            </div>
                            <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '4px' }}>
                                {metric.name}
                            </div>
                            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a' }}>
                                {metric.value}
                                <span style={{ fontSize: '14px', marginLeft: '4px' }}>{metric.unit}</span>
                            </div>
                            <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span>
                                    {metric.trend === 'up' ? '📈' : metric.trend === 'down' ? '📉' : '➡️'}
                                </span>
                                <span style={{ color: metric.status === 'good' ? '#28a745' : '#dc3545' }}>
                                    {metric.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    /**
     * Renders feature performance table
     * @returns {ReactNode} Feature performance component
     */
    protected renderFeaturePerformance = (): ReactNode => {
        const { featurePerformance } = this.state;
        const { showFeaturePerformance } = this.props;
        
        if (!showFeaturePerformance) {
            return null;
        }

        const tableStyles = css`
            width: 100%;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        `;

        const headerStyles = css`
            background: #f8f9fa;
            padding: 12px 16px;
            font-weight: bold;
            border-bottom: 1px solid #e9ecef;
        `;

        const rowStyles = css`
            padding: 12px 16px;
            border-bottom: 1px solid #e9ecef;
            transition: background 0.2s ease;
            
            &:hover {
                background: #f8f9fa;
            }
        `;

        return (
            <div>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                    Feature Performance
                </h3>
                <div className={tableStyles}>
                    <div className={headerStyles}>
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr', gap: '16px' }}>
                            <span>Feature</span>
                            <span>Response Time</span>
                            <span>Throughput</span>
                            <span>Error Rate</span>
                            <span>Availability</span>
                            <span>Memory Usage</span>
                        </div>
                    </div>
                    {featurePerformance.map((feature, index) => (
                        <div key={feature.feature} className={rowStyles}>
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr', gap: '16px' }}>
                                <span style={{ fontWeight: 'bold' }}>{feature.feature}</span>
                                <span>{feature.responseTime}ms</span>
                                <span>{feature.throughput}/s</span>
                                <span>{feature.errorRate}%</span>
                                <span>{feature.availability}%</span>
                                <span>{feature.memoryUsage}MB</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    /**
     * Renders alerts panel
     * @returns {ReactNode} Alerts panel component
     */
    protected renderAlertsPanel = (): ReactNode => {
        const { alerts } = this.state;
        const { showAlertsPanel } = this.props;
        
        if (!showAlertsPanel || alerts.length === 0) {
            return null;
        }

        const panelStyles = css`
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            padding: 20px;
        `;

        const alertStyles = (severity: string) => css`
            padding: 12px;
            border-radius: 4px;
            margin-bottom: 12px;
            border-left: 4px solid ${
                severity === 'critical' ? '#dc3545' :
                severity === 'error' ? '#dc3545' :
                severity === 'warning' ? '#ffc107' : '#17a2b8'
            };
            background: ${
                severity === 'critical' ? '#f8d7da' :
                severity === 'error' ? '#f8d7da' :
                severity === 'warning' ? '#fff3cd' : '#d1ecf1'
            };
        `;

        return (
            <div className={panelStyles}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                    Performance Alerts
                </h3>
                {alerts.map(alert => (
                    <div key={alert.id} className={alertStyles(alert.severity)}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                            <div>
                                <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                                    {alert.title}
                                </div>
                                <div style={{ fontSize: '14px', color: '#6c757d' }}>
                                    {alert.description}
                                </div>
                                <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '4px' }}>
                                    {alert.timestamp.toLocaleString()}
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {!alert.isAcknowledged && (
                                    <button
                                        style={{
                                            padding: '4px 8px',
                                            border: '1px solid #ffc107',
                                            borderRadius: '4px',
                                            background: '#ffffff',
                                            color: '#ffc107',
                                            cursor: 'pointer',
                                            fontSize: '11px'
                                        }}
                                        onClick={() => this.handleAlertAcknowledge(alert)}
                                        type="button"
                                    >
                                        Acknowledge
                                    </button>
                                )}
                                {!alert.isResolved && (
                                    <button
                                        style={{
                                            padding: '4px 8px',
                                            border: '1px solid #28a745',
                                            borderRadius: '4px',
                                            background: '#ffffff',
                                            color: '#28a745',
                                            cursor: 'pointer',
                                            fontSize: '11px'
                                        }}
                                        onClick={() => this.handleAlertResolve(alert)}
                                        type="button"
                                    >
                                        Resolve
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Renders controls
     * @returns {ReactNode} Controls component
     */
    protected renderControls = (): ReactNode => {
        const { selectedTimeframe, isMonitoring } = this.state;

        const controlsStyles = css`
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-bottom: 16px;
        `;

        const buttonStyles = css`
            padding: 8px 16px;
            border: 1px solid #007bff;
            border-radius: 4px;
            background: ${isMonitoring ? '#dc3545' : '#007bff'};
            color: #ffffff;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.2s ease;

            &:hover {
                background: ${isMonitoring ? '#c82333' : '#0056b3'};
            }
        `;

        return (
            <div className={controlsStyles}>
                <div>
                    <label style={{ marginRight: '8px' }}>Timeframe:</label>
                    <select
                        value={selectedTimeframe}
                        onChange={(e) => this.handleTimeframeChange(e.target.value as PerformanceTimeframe)}
                        style={{
                            padding: '8px',
                            borderRadius: '4px',
                            border: '1px solid #e9ecef'
                        }}
                    >
                        <option value="1h">Last Hour</option>
                        <option value="6h">Last 6 Hours</option>
                        <option value="24h">Last 24 Hours</option>
                        <option value="7d">Last 7 Days</option>
                        <option value="30d">Last 30 Days</option>
                    </select>
                </div>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        className={buttonStyles}
                        onClick={() => this.handleMonitoringToggle(!isMonitoring)}
                        type="button"
                    >
                        {isMonitoring ? '⏸️ Stop Monitoring' : '▶️ Start Monitoring'}
                    </button>
                    <button
                        style={{
                            padding: '8px 16px',
                            border: '1px solid #6c757d',
                            borderRadius: '4px',
                            background: '#ffffff',
                            color: '#6c757d',
                            cursor: 'pointer',
                            fontSize: '14px'
                        }}
                        onClick={this.loadPerformanceData}
                        type="button"
                    >
                        🔄 Refresh
                    </button>
                </div>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId } = this.props;
        const { error } = this.state;

        if (error) {
            return (
                <div className={className} data-testid={testId}>
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '16px',
                        padding: '40px',
                        background: '#f8d7da',
                        border: '1px solid #f5c6cb',
                        borderRadius: '8px',
                        color: '#721c24'
                    }}>
                        <div style={{ fontSize: '48px' }}>❌</div>
                        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>Error</div>
                        <div>{error}</div>
                    </div>
                </div>
            );
        }

        const containerStyles = css`
            display: flex;
            flex-direction: column;
            gap: 24px;
            padding: 24px;
            background: #f8f9fa;
            border-radius: 8px;
            min-height: 600px;
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={containerStyles}>
                    {this.renderControls()}
                    {this.renderMetricsGrid()}
                    {this.renderFeaturePerformance()}
                    {this.renderAlertsPanel()}
                </div>
            </div>
        );
    }
}

export default BasePerformanceMonitor;

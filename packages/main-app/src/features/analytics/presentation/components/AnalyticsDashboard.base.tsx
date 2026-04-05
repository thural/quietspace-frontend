/**
 * Base AnalyticsDashboard Component
 * 
 * Single responsibility analytics dashboard with display-only functionality.
 * Extends BaseClassComponent for enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { IBaseAnalyticsDashboardProps, AnalyticsMetricType, AnalyticsTimeframe, IAnalyticsMetric, IAnalyticsInsight } from './interfaces/IAnalyticsDashboard.base';

/**
 * Base AnalyticsDashboard class component
 * Provides display-only analytics dashboard functionality
 */
class BaseAnalyticsDashboard extends PureComponent<IBaseAnalyticsDashboardProps, {
    metrics: IAnalyticsMetric[];
    insights: IAnalyticsInsight[];
    isLoading: boolean;
    error: string | null;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IBaseAnalyticsDashboardProps> = {
        timeframe: 'last_7_days',
        showInsights: true,
        showTrends: true,
        showComparisons: true,
        className: '',
        testId: 'analytics-dashboard'
    };

    /**
     * Constructor with proper initialization
     * @param {IBaseAnalyticsDashboardProps} props - Component props
     */
    constructor(props: IBaseAnalyticsDashboardProps) {
        super(props);

        this.state = {
            metrics: props.availableMetrics || [],
            insights: props.insights || [],
            isLoading: props.isLoading !== false,
            error: props.error || null
        };
    }

    /**
     * Component lifecycle - load data
     */
    public override componentDidMount(): void {
        this.loadDashboardData();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IBaseAnalyticsDashboardProps): void {
        if (prevProps.timeframe !== this.props.timeframe || 
            prevProps.metrics !== this.props.metrics) {
            this.loadDashboardData();
        }
        
        if (prevProps.availableMetrics !== this.props.availableMetrics) {
            this.setState({ metrics: this.props.availableMetrics || [] });
        }
        
        if (prevProps.insights !== this.props.insights) {
            this.setState({ insights: this.props.insights || [] });
        }
        
        if (prevProps.isLoading !== this.props.isLoading) {
            this.setState({ isLoading: this.props.isLoading !== false });
        }
        
        if (prevProps.error !== this.props.error) {
            this.setState({ error: this.props.error });
        }
    }

    /**
     * Loads dashboard data
     */
    private loadDashboardData = async (): Promise<void> => {
        const { analyticsService, timeframe, metrics, onRefresh, onError } = this.props;
        
        try {
            this.setState({ isLoading: true, error: null });
            
            if (analyticsService) {
                const [metricsData, insightsData] = await Promise.all([
                    analyticsService.getMetrics(timeframe || 'last_7_days', metrics),
                    analyticsService.getInsights(timeframe || 'last_7_days', 5)
                ]);
                
                this.setState({
                    metrics: metricsData,
                    insights: insightsData,
                    isLoading: false
                });
            } else {
                // Use mock data for development
                const mockMetrics: IAnalyticsMetric[] = [
                    {
                        type: 'total_events',
                        name: 'Total Events',
                        value: 12543,
                        previousValue: 11234,
                        trend: 'increasing',
                        changePercentage: 0.11,
                        unit: 'events',
                        isPrimary: true,
                        icon: '📊',
                        color: '#007bff'
                    },
                    {
                        type: 'unique_users',
                        name: 'Unique Users',
                        value: 3421,
                        previousValue: 3156,
                        trend: 'increasing',
                        changePercentage: 0.08,
                        unit: 'users',
                        icon: '👥',
                        color: '#28a745'
                    },
                    {
                        type: 'page_views',
                        name: 'Page Views',
                        value: 45678,
                        previousValue: 42345,
                        trend: 'increasing',
                        changePercentage: 0.08,
                        unit: 'views',
                        icon: '👁️',
                        color: '#17a2b8'
                    },
                    {
                        type: 'user_engagement',
                        name: 'User Engagement',
                        value: 0.67,
                        previousValue: 0.62,
                        trend: 'increasing',
                        changePercentage: 0.08,
                        unit: '%',
                        icon: '💡',
                        color: '#ffc107'
                    }
                ];
                
                const mockInsights: IAnalyticsInsight[] = [
                    {
                        id: '1',
                        title: 'High Engagement Detected',
                        description: 'User engagement has increased significantly in the past week.',
                        impact: 'high',
                        trend: 'increasing',
                        changePercentage: 0.15,
                        timeframe: 'last 7 days',
                        recommendations: [
                            'Consider adding more interactive features',
                            'Optimize content for higher engagement',
                            'Monitor server capacity for increased load'
                        ],
                        relatedMetrics: ['user_engagement', 'total_events'],
                        timestamp: new Date(),
                        isActionable: true
                    }
                ];
                
                this.setState({
                    metrics: mockMetrics,
                    insights: mockInsights,
                    isLoading: false
                });
            }
            
            if (onRefresh) {
                await onRefresh();
            }
            
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to load dashboard data';
            this.setState({
                isLoading: false,
                error: errorMessage
            });
            
            if (onError && error instanceof Error) {
                onError(error);
            }
        }
    };

    /**
     * Renders metric card
     * @param {IAnalyticsMetric} metric - Metric data
     * @returns {ReactNode} Metric card component
     */
    protected renderMetricCard = (metric: IAnalyticsMetric): ReactNode => {
        const { onMetricClick } = this.props;
        
        const cardStyles = css`
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 16px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            border-left: 4px solid ${metric.color || '#007bff'};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
            }
        `;

        const iconStyles = css`
            font-size: 24px;
            margin-bottom: 8px;
        `;

        const nameStyles = css`
            font-size: 12px;
            color: #6c757d;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        `;

        const valueStyles = css`
            font-size: 24px;
            font-weight: bold;
            color: #1a1a1a;
            margin-bottom: 4px;
        `;

        const trendStyles = css`
            font-size: 12px;
            display: flex;
            align-items: center;
            gap: 4px;
        `;

        const getTrendIcon = (trend?: string) => {
            switch (trend) {
                case 'increasing': return '📈';
                case 'decreasing': return '📉';
                default: return '➡️';
            }
        };

        const getTrendColor = (trend?: string) => {
            switch (trend) {
                case 'increasing': return '#28a745';
                case 'decreasing': return '#dc3545';
                default: return '#6c757d';
            }
        };

        return (
            <div
                className={cardStyles}
                onClick={() => onMetricClick?.(metric)}
                data-testid={`metric-${metric.type}`}
            >
                <div className={iconStyles}>{metric.icon}</div>
                <div className={nameStyles}>{metric.name}</div>
                <div className={valueStyles}>
                    {typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
                    {metric.unit && <span style={{ fontSize: '14px', marginLeft: '4px' }}>{metric.unit}</span>}
                </div>
                
                {metric.trend && (
                    <div className={trendStyles} style={{ color: getTrendColor(metric.trend) }}>
                        <span>{getTrendIcon(metric.trend)}</span>
                        {metric.changePercentage && (
                            <span>{(metric.changePercentage * 100).toFixed(1)}%</span>
                        )}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Renders metrics grid
     * @returns {ReactNode} Metrics grid component
     */
    protected renderMetricsGrid = (): ReactNode => {
        const { metrics } = this.state;
        
        const gridStyles = css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 16px;
            margin-bottom: 24px;
        `;

        return (
            <div className={gridStyles}>
                {metrics.map(metric => (
                    <div key={metric.type}>
                        {this.renderMetricCard(metric)}
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Renders insights panel
     * @returns {ReactNode} Insights panel component
     */
    protected renderInsightsPanel = (): ReactNode => {
        const { insights, showInsights } = this.state;
        const { onInsightClick } = this.props;
        
        if (!showInsights || insights.length === 0) {
            return null;
        }

        const panelStyles = css`
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            padding: 20px;
        `;

        const titleStyles = css`
            font-size: 18px;
            font-weight: bold;
            color: #1a1a1a;
            margin-bottom: 16px;
        `;

        const insightStyles = css`
            padding: 16px;
            border-left: 4px solid #ffc107;
            background: #fff8e1;
            border-radius: 4px;
            margin-bottom: 12px;
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
                background: #fff3cd;
            }
            
            &:last-child {
                margin-bottom: 0;
            }
        `;

        const insightTitleStyles = css`
            font-size: 14px;
            font-weight: bold;
            color: #856404;
            margin-bottom: 8px;
        `;

        const insightDescriptionStyles = css`
            font-size: 12px;
            color: #856404;
            margin-bottom: 8px;
            line-height: 1.4;
        `;

        const insightImpactStyles = css`
            font-size: 11px;
            color: #856404;
            font-weight: 500;
            text-transform: uppercase;
        `;

        return (
            <div className={panelStyles}>
                <h3 className={titleStyles}>🔍 Insights</h3>
                {insights.map(insight => (
                    <div
                        key={insight.id}
                        className={insightStyles}
                        onClick={() => onInsightClick?.(insight)}
                        data-testid={`insight-${insight.id}`}
                    >
                        <div className={insightTitleStyles}>{insight.title}</div>
                        <div className={insightDescriptionStyles}>{insight.description}</div>
                        <div className={insightImpactStyles}>
                            Impact: {insight.impact} • {insight.timeframe}
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Renders loading state
     * @returns {ReactNode} Loading component
     */
    protected renderLoading = (): ReactNode => {
        const containerStyles = css`
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 400px;
            background: #f8f9fa;
            border-radius: 8px;
        `;

        return (
            <div className={containerStyles}>
                <div>Loading analytics data...</div>
            </div>
        );
    };

    /**
     * Renders error state
     * @param {string} error - Error message
     * @returns {ReactNode} Error component
     */
    protected renderError = (error: string): ReactNode => {
        const containerStyles = css`
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
            padding: 40px;
            background: #f8d7da;
            border-radius: 8px;
            color: #721c24;
        `;

        const retryButtonStyles = css`
            background: #dc3545;
            color: #ffffff;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #c82333;
            }
        `;

        return (
            <div className={containerStyles}>
                <div>❌ Error loading analytics data</div>
                <div>{error}</div>
                <button className={retryButtonStyles} onClick={this.loadDashboardData}>
                    Retry
                </button>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId } = this.props;
        const { metrics, insights, isLoading, error } = this.state;

        if (isLoading) {
            return this.renderLoading();
        }

        if (error) {
            return this.renderError(error);
        }

        const containerStyles = css`
            display: flex;
            flex-direction: column;
            gap: 24px;
            padding: 24px;
            background: #f8f9fa;
            border-radius: 8px;
            min-height: 400px;
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={containerStyles}>
                    {this.renderMetricsGrid()}
                    {this.renderInsightsPanel()}
                </div>
            </div>
        );
    }
}

export default BaseAnalyticsDashboard;

/**
 * Interactive AnalyticsDashboard Component
 * 
 * Extends base analytics dashboard with comprehensive interaction patterns
 * for maximum reusability across different analytics contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import BaseAnalyticsDashboard from './AnalyticsDashboard.base';
import type { 
    IInteractiveAnalyticsDashboardProps, 
    AnalyticsMetricType,
    AnalyticsTimeframe,
    IAnalyticsMetric,
    IAnalyticsInsight,
    IAnalyticsService
} from './interfaces/IAnalyticsDashboard.base';

/**
 * Interactive AnalyticsDashboard class component
 * Extends base dashboard with interaction handlers
 */
class InteractiveAnalyticsDashboard extends PureComponent<IInteractiveAnalyticsDashboardProps, {
    isRealTime: boolean;
    autoRefresh: boolean;
    selectedMetrics: AnalyticsMetricType[];
    expandedInsights: Set<string>;
    layout: 'grid' | 'list' | 'compact' | 'detailed';
    filters: Record<string, any>;
    refreshInterval: NodeJS.Timeout | null;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IInteractiveAnalyticsDashboardProps> = {
        isRealTime: false,
        autoRefresh: false,
        animatedCharts: true,
        interactiveMetrics: true,
        expandableInsights: true,
        showExportOptions: false,
        showFilters: false,
        showComparisonMode: false,
        layout: 'grid',
        chartTypes: ['line', 'bar'],
        refreshInterval: 30,
        showLoadingStates: true,
        showErrorBoundaries: true,
        className: '',
        testId: 'analytics-dashboard'
    };

    /**
     * Constructor with proper initialization
     * @param {IInteractiveAnalyticsDashboardProps} props - Component props
     */
    constructor(props: IInteractiveAnalyticsDashboardProps) {
        super(props);

        this.state = {
            isRealTime: props.isRealTime || false,
            autoRefresh: props.autoRefresh || false,
            selectedMetrics: props.selectedMetrics || [],
            expandedInsights: new Set(),
            layout: props.layout || 'grid',
            filters: {},
            refreshInterval: null
        };
    }

    /**
     * Component lifecycle - setup refresh interval
     */
    public override componentDidMount(): void {
        if (this.state.autoRefresh) {
            this.startAutoRefresh();
        }
    }

    /**
     * Component lifecycle - cleanup
     */
    public override componentWillUnmount(): void {
        this.stopAutoRefresh();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IInteractiveAnalyticsDashboardProps): void {
        if (prevProps.autoRefresh !== this.props.autoRefresh) {
            if (this.props.autoRefresh) {
                this.startAutoRefresh();
            } else {
                this.stopAutoRefresh();
            }
        }
        
        if (prevProps.refreshInterval !== this.props.refreshInterval) {
            if (this.state.autoRefresh) {
                this.stopAutoRefresh();
                this.startAutoRefresh();
            }
        }
    }

    /**
     * Starts auto-refresh timer
     */
    private startAutoRefresh = (): void => {
        this.stopAutoRefresh();
        
        const interval = setInterval(() => {
            this.handleRefresh();
        }, (this.props.refreshInterval || 30) * 1000);
        
        this.setState({ refreshInterval: interval });
    };

    /**
     * Stops auto-refresh timer
     */
    private stopAutoRefresh = (): void => {
        if (this.state.refreshInterval) {
            clearInterval(this.state.refreshInterval);
            this.setState({ refreshInterval: null });
        }
    };

    /**
     * Handles metric selection
     * @param {IAnalyticsMetric} metric - Selected metric
     */
    protected handleMetricSelect = (metric: IAnalyticsMetric): void => {
        const { onMetricSelect, interactiveMetrics } = this.props;
        
        if (!interactiveMetrics) {
            return;
        }
        
        this.setState(prevState => ({
            selectedMetrics: [...prevState.selectedMetrics, metric.type]
        }));
        
        if (onMetricSelect) {
            onMetricSelect(metric);
        }
    };

    /**
     * Handles metric deselection
     * @param {IAnalyticsMetric} metric - Deselected metric
     */
    protected handleMetricDeselect = (metric: IAnalyticsMetric): void => {
        const { onMetricDeselect, interactiveMetrics } = this.props;
        
        if (!interactiveMetrics) {
            return;
        }
        
        this.setState(prevState => ({
            selectedMetrics: prevState.selectedMetrics.filter(type => type !== metric.type)
        }));
        
        if (onMetricDeselect) {
            onMetricDeselect(metric);
        }
    };

    /**
     * Handles insight expansion
     * @param {IAnalyticsInsight} insight - Insight to expand
     */
    protected handleInsightExpand = (insight: IAnalyticsInsight): void => {
        const { onInsightExpand, expandableInsights } = this.props;
        
        if (!expandableInsights) {
            return;
        }
        
        this.setState(prevState => ({
            expandedInsights: new Set([...prevState.expandedInsights, insight.id])
        }));
        
        if (onInsightExpand) {
            onInsightExpand(insight);
        }
    };

    /**
     * Handles insight collapse
     * @param {IAnalyticsInsight} insight - Insight to collapse
     */
    protected handleInsightCollapse = (insight: IAnalyticsInsight): void => {
        const { onInsightCollapse, expandableInsights } = this.props;
        
        if (!expandableInsights) {
            return;
        }
        
        this.setState(prevState => {
            const newExpanded = new Set(prevState.expandedInsights);
            newExpanded.delete(insight.id);
            return { expandedInsights: newExpanded };
        });
        
        if (onInsightCollapse) {
            onInsightCollapse(insight);
        }
    };

    /**
     * Handles data export
     * @param {'csv' | 'json' | 'pdf'} format - Export format
     */
    protected handleExportData = (format: 'csv' | 'json' | 'pdf'): void => {
        const { onExportData, showExportOptions } = this.props;
        
        if (!showExportOptions) {
            return;
        }
        
        if (onExportData) {
            onExportData(format);
        } else {
            // Mock export functionality
            console.log(`Exporting data as ${format}`);
        }
    };

    /**
     * Handles filter changes
     * @param {Record<string, any>} filters - New filters
     */
    protected handleFilterChange = (filters: Record<string, any>): void => {
        const { onFilterChange, showFilters } = this.props;
        
        if (!showFilters) {
            return;
        }
        
        this.setState({ filters });
        
        if (onFilterChange) {
            onFilterChange(filters);
        }
    };

    /**
     * Handles layout change
     * @param {'grid' | 'list' | 'compact' | 'detailed'} layout - New layout
     */
    protected handleLayoutChange = (layout: 'grid' | 'list' | 'compact' | 'detailed'): void => {
        const { onLayoutChange } = this.props;
        
        this.setState({ layout });
        
        if (onLayoutChange) {
            onLayoutChange(layout);
        }
    };

    /**
     * Handles chart type change
     * @param {'line' | 'bar' | 'pie' | 'area'} chartType - New chart type
     */
    protected handleChartTypeChange = (chartType: 'line' | 'bar' | 'pie' | 'area'): void => {
        const { onChartTypeChange } = this.props;
        
        if (onChartTypeChange) {
            onChartTypeChange(chartType);
        }
    };

    /**
     * Handles comparison mode toggle
     * @param {boolean} enabled - Whether comparison mode is enabled
     */
    protected handleComparisonModeToggle = (enabled: boolean): void => {
        const { onComparisonModeToggle, showComparisonMode } = this.props;
        
        if (!showComparisonMode) {
            return;
        }
        
        if (onComparisonModeToggle) {
            onComparisonModeToggle(enabled);
        }
    };

    /**
     * Handles real-time mode toggle
     * @param {boolean} enabled - Whether real-time mode is enabled
     */
    protected handleRealTimeToggle = (enabled: boolean): void => {
        const { onRealTimeToggle } = this.props;
        
        this.setState({ isRealTime: enabled });
        
        if (enabled) {
            this.startAutoRefresh();
        } else {
            this.stopAutoRefresh();
        }
        
        if (onRealTimeToggle) {
            onRealTimeToggle(enabled);
        }
    };

    /**
     * Handles auto-refresh toggle
     * @param {boolean} enabled - Whether auto-refresh is enabled
     */
    protected handleAutoRefreshToggle = (enabled: boolean): void => {
        const { onAutoRefreshToggle } = this.props;
        
        this.setState({ autoRefresh: enabled });
        
        if (enabled) {
            this.startAutoRefresh();
        } else {
            this.stopAutoRefresh();
        }
        
        if (onAutoRefreshToggle) {
            onAutoRefreshToggle(enabled);
        }
    };

    /**
     * Handles data refresh
     */
    protected handleRefresh = async (): Promise<void> => {
        const { onRefresh, onDataUpdate } = this.props;
        
        try {
            if (onRefresh) {
                await onRefresh();
            }
            
            // Mock data update
            if (onDataUpdate) {
                const mockMetrics = [
                    {
                        type: 'total_events' as AnalyticsMetricType,
                        name: 'Total Events',
                        value: Math.floor(Math.random() * 1000) + 12000,
                        trend: 'increasing' as const,
                        changePercentage: Math.random() * 0.2,
                        unit: 'events',
                        icon: '📊',
                        color: '#007bff'
                    }
                ];
                onDataUpdate(mockMetrics);
            }
        } catch (error) {
            console.error('Failed to refresh data:', error);
        }
    };

    /**
     * Renders toolbar
     * @returns {ReactNode} Toolbar component
     */
    protected renderToolbar = (): ReactNode => {
        const { showExportOptions, showFilters, layout } = this.props;
        const { isRealTime, autoRefresh } = this.state;

        const toolbarStyles = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-bottom: 16px;
        `;

        const buttonStyles = `
            background: #007bff;
            color: #ffffff;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            font-size: 12px;
            cursor: pointer;
            margin-left: 8px;
            transition: all 0.2s ease;

            &:hover {
                background: #0056b3;
            }
        `;

        return (
            <div style={toolbarStyles}>
                <div>
                    <button
                        style={buttonStyles}
                        onClick={this.handleRefresh}
                        type="button"
                    >
                        🔄 Refresh
                    </button>
                    
                    <button
                        style={buttonStyles}
                        onClick={() => this.handleAutoRefreshToggle(!autoRefresh)}
                        type="button"
                    >
                        {autoRefresh ? '⏸️' : '▶️'} Auto Refresh
                    </button>
                    
                    <button
                        style={buttonStyles}
                        onClick={() => this.handleRealTimeToggle(!isRealTime)}
                        type="button"
                    >
                        {isRealTime ? '🔴' : '⚪'} Real-time
                    </button>
                </div>
                
                <div>
                    {showExportOptions && (
                        <button
                            style={buttonStyles}
                            onClick={() => this.handleExportData('csv')}
                            type="button"
                        >
                            📥 Export
                        </button>
                    )}
                    
                    <select
                        style={{
                            marginLeft: '8px',
                            padding: '8px',
                            borderRadius: '4px',
                            border: '1px solid #ddd'
                        }}
                        value={layout}
                        onChange={(e) => this.handleLayoutChange(e.target.value as any)}
                    >
                        <option value="grid">Grid</option>
                        <option value="list">List</option>
                        <option value="compact">Compact</option>
                        <option value="detailed">Detailed</option>
                    </select>
                </div>
            </div>
        );
    };

    /**
     * Renders enhanced metric card
     * @param {IAnalyticsMetric} metric - Metric data
     * @returns {ReactNode} Enhanced metric card component
     */
    protected renderEnhancedMetricCard = (metric: IAnalyticsMetric): ReactNode => {
        const { selectedMetrics, interactiveMetrics } = this.state;
        const { animatedCharts } = this.props;
        
        const isSelected = selectedMetrics.includes(metric.type);
        
        const cardStyles = `
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 16px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            border-left: 4px solid ${metric.color || '#007bff'};
            cursor: ${interactiveMetrics ? 'pointer' : 'default'};
            transition: all 0.2s ease;
            position: relative;
            ${isSelected ? 'border: 2px solid #007bff;' : ''}
            
            &:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
            }
        `;

        const selectionIndicator = isSelected ? (
            <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: '#007bff',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px'
            }}>
                ✓
            </div>
        ) : null;

        return (
            <div
                style={cardStyles}
                onClick={() => {
                    if (isSelected) {
                        this.handleMetricDeselect(metric);
                    } else {
                        this.handleMetricSelect(metric);
                    }
                }}
                data-testid={`metric-${metric.type}`}
            >
                {selectionIndicator}
                <div style={{ fontSize: '24px' }}>{metric.icon}</div>
                <div style={{ fontSize: '12px', color: '#6c757d', textTransform: 'uppercase' }}>
                    {metric.name}
                </div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a' }}>
                    {typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
                    {metric.unit && <span style={{ fontSize: '14px', marginLeft: '4px' }}>{metric.unit}</span>}
                </div>
                
                {metric.trend && (
                    <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>{metric.trend === 'increasing' ? '📈' : metric.trend === 'decreasing' ? '📉' : '➡️'}</span>
                        {metric.changePercentage && (
                            <span>{(metric.changePercentage * 100).toFixed(1)}%</span>
                        )}
                    </div>
                )}
            </div>
        );
    };

    /**
     * Renders enhanced insights panel
     * @returns {ReactNode} Enhanced insights panel component
     */
    protected renderEnhancedInsightsPanel = (): ReactNode => {
        const { insights } = this.state;
        const { expandableInsights } = this.props;
        
        if (insights.length === 0) {
            return null;
        }

        const panelStyles = `
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            padding: 20px;
        `;

        return (
            <div style={panelStyles}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px' }}>
                    🔍 Insights
                </h3>
                {insights.map(insight => (
                    <div
                        key={insight.id}
                        style={{
                            padding: '16px',
                            borderLeft: '4px solid #ffc107',
                            background: '#fff8e1',
                            borderRadius: '4px',
                            marginBottom: '12px',
                            cursor: expandableInsights ? 'pointer' : 'default',
                            transition: 'all 0.2s ease'
                        }}
                        onClick={() => {
                            if (this.state.expandedInsights.has(insight.id)) {
                                this.handleInsightCollapse(insight);
                            } else {
                                this.handleInsightExpand(insight);
                            }
                        }}
                        data-testid={`insight-${insight.id}`}
                    >
                        <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#856404', marginBottom: '8px' }}>
                            {insight.title}
                        </div>
                        <div style={{ fontSize: '12px', color: '#856404', marginBottom: '8px', lineHeight: '1.4' }}>
                            {insight.description}
                        </div>
                        <div style={{ fontSize: '11px', color: '#856404', fontWeight: '500', textTransform: 'uppercase' }}>
                            Impact: {insight.impact} • {insight.timeframe}
                        </div>
                        
                        {expandableInsights && this.state.expandedInsights.has(insight.id) && (
                            <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #ffc107' }}>
                                <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '8px' }}>
                                    Recommendations:
                                </div>
                                <ul style={{ margin: '0', paddingLeft: '16px' }}>
                                    {insight.recommendations.map((rec, index) => (
                                        <li key={index} style={{ fontSize: '12px', marginBottom: '4px' }}>
                                            {rec}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId, showExportOptions, showFilters } = this.props;
        const { metrics, layout } = this.state;

        const containerStyles = `
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #f8f9fa;
            border-radius: 8px;
            min-height: 400px;
        `;

        const getGridStyles = () => {
            switch (layout) {
                case 'list':
                    return 'display: flex; flex-direction: column; gap: 16px;';
                case 'compact':
                    return 'display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px;';
                case 'detailed':
                    return 'display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;';
                default:
                    return 'display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;';
            }
        };

        return (
            <div className={className} data-testid={testId}>
                <div style={containerStyles}>
                    {(showExportOptions || showFilters) && this.renderToolbar()}
                    
                    <div style={getGridStyles()}>
                        {metrics.map(metric => (
                            <div key={metric.type}>
                                {this.renderEnhancedMetricCard(metric)}
                            </div>
                        ))}
                    </div>
                    
                    {this.renderEnhancedInsightsPanel()}
                </div>
            </div>
        );
    }
}

export default InteractiveAnalyticsDashboard;

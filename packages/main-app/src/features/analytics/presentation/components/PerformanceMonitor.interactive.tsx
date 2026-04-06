/**
 * Interactive PerformanceMonitor Component
 * 
 * Extends base performance monitor with comprehensive interaction patterns
 * for maximum reusability across different performance monitoring contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import BasePerformanceMonitor from './PerformanceMonitor.base';
import type {
    IInteractivePerformanceMonitorProps
} from './interfaces/IPerformanceMonitor.interactive';
import type {
    PerformanceTimeframe,
    PerformanceAlertSeverity,
    IPerformanceMetric
} from './interfaces/IPerformanceMonitor.base';

/**
 * Interactive PerformanceMonitor class component
 * Extends base monitor with interaction handlers
 */
class InteractivePerformanceMonitor extends PureComponent<IInteractivePerformanceMonitorProps, {
    selectedMetrics: string[];
    selectedAlertSeverities: PerformanceAlertSeverity[];
    customThresholds: Record<string, number>;
    comparisonMetrics: IPerformanceMetric[];
    drillDownData: Record<string, any>;
    isLiveUpdatesEnabled: boolean;
    isComparisonModeEnabled: boolean;
    isPredictiveInsightsEnabled: boolean;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IInteractivePerformanceMonitorProps> = {
        interactiveMetrics: true,
        interactiveCharts: true,
        interactiveAlerts: true,
        showLiveUpdates: true,
        enableDrillDown: true,
        enableMetricFiltering: true,
        enableAlertFiltering: true,
        enableCustomThresholds: true,
        enableExport: true,
        enableComparisonMode: true,
        enablePredictiveInsights: true,
        className: '',
        testId: 'performance-monitor'
    };

    /**
     * Constructor with proper initialization
     * @param {IInteractivePerformanceMonitorProps} props - Component props
     */
    constructor(props: IInteractivePerformanceMonitorProps) {
        super(props);

        this.state = {
            selectedMetrics: props.selectedMetrics || [],
            selectedAlertSeverities: props.selectedAlertSeverities || [],
            customThresholds: props.customThresholds || {},
            comparisonMetrics: props.comparisonMetrics || [],
            drillDownData: props.drillDownData || {},
            isLiveUpdatesEnabled: props.showLiveUpdates || false,
            isComparisonModeEnabled: false,
            isPredictiveInsightsEnabled: false
        };
    }

    /**
     * Component lifecycle - setup real-time updates
     */
    public override componentDidMount(): void {
        if (this.props.showLiveUpdates) {
            this.startLiveUpdates();
        }
    }

    /**
     * Component lifecycle - cleanup
     */
    public override componentWillUnmount(): void {
        this.stopLiveUpdates();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IInteractivePerformanceMonitorProps): void {
        if (prevProps.showLiveUpdates !== this.props.showLiveUpdates) {
            if (this.props.showLiveUpdates) {
                this.startLiveUpdates();
            } else {
                this.stopLiveUpdates();
            }
        }
    }

    /**
     * Starts live updates
     */
    private startLiveUpdates = (): void => {
        const { performanceService } = this.props;

        if (performanceService) {
            performanceService.subscribeToUpdates((data) => {
                this.setState({ isLiveUpdatesEnabled: true });
                // Handle real-time data updates
            });
        }
    };

    /**
     * Stops live updates
     */
    private stopLiveUpdates = (): void => {
        this.setState({ isLiveUpdatesEnabled: false });
    };

    /**
     * Handles metric selection
     * @param {IPerformanceMetric} metric - Selected metric
     */
    protected handleMetricSelect = (metric: IPerformanceMetric): void => {
        const { onMetricSelect, interactiveMetrics } = this.props;

        if (!interactiveMetrics) {
            return;
        }

        this.setState(prevState => ({
            selectedMetrics: [...prevState.selectedMetrics, metric.id]
        }));

        if (onMetricSelect) {
            onMetricSelect(metric);
        }
    };

    /**
     * Handles metric deselection
     * @param {IPerformanceMetric} metric - Deselected metric
     */
    protected handleMetricDeselect = (metric: IPerformanceMetric): void => {
        const { onMetricDeselect, interactiveMetrics } = this.props;

        if (!interactiveMetrics) {
            return;
        }

        this.setState(prevState => ({
            selectedMetrics: prevState.selectedMetrics.filter(id => id !== metric.id)
        }));

        if (onMetricDeselect) {
            onMetricDeselect(metric);
        }
    };

    /**
     * Handles metric drill-down
     * @param {IPerformanceMetric} metric - Metric to drill down
     * @param {any} details - Drill-down details
     */
    protected handleMetricDrillDown = (metric: IPerformanceMetric, details: any): void => {
        const { onMetricDrillDown, enableDrillDown } = this.props;

        if (!enableDrillDown) {
            return;
        }

        this.setState(prevState => ({
            drillDownData: {
                ...prevState.drillDownData,
                [metric.id]: details
            }
        }));

        if (onMetricDrillDown) {
            onMetricDrillDown(metric, details);
        }
    };

    /**
     * Handles metric filtering
     * @param {string[]} metrics - Selected metrics
     */
    protected handleMetricFilter = (metrics: string[]): void => {
        const { onMetricFilter, enableMetricFiltering } = this.props;

        if (!enableMetricFiltering) {
            return;
        }

        this.setState({ selectedMetrics: metrics });

        if (onMetricFilter) {
            onMetricFilter(metrics);
        }
    };

    /**
     * Handles alert filtering
     * @param {PerformanceAlertSeverity[]} severities - Selected severities
     */
    protected handleAlertFilter = (severities: PerformanceAlertSeverity[]): void => {
        const { onAlertFilter, enableAlertFiltering } = this.props;

        if (!enableAlertFiltering) {
            return;
        }

        this.setState({ selectedAlertSeverities: severities });

        if (onAlertFilter) {
            onAlertFilter(severities);
        }
    };

    /**
     * Handles threshold change
     * @param {string} metricId - Metric ID
     * @param {number} threshold - New threshold
     */
    protected handleThresholdChange = (metricId: string, threshold: number): void => {
        const { onThresholdChange, enableCustomThresholds } = this.props;

        if (!enableCustomThresholds) {
            return;
        }

        this.setState(prevState => ({
            customThresholds: {
                ...prevState.customThresholds,
                [metricId]: threshold
            }
        }));

        if (onThresholdChange) {
            onThresholdChange(metricId, threshold);
        }
    };

    /**
     * Handles export
     * @param {'csv' | 'json' | 'pdf' | 'excel'} format - Export format
     */
    protected handleExport = (format: 'csv' | 'json' | 'pdf' | 'excel'): void => {
        const { onExport, enableExport } = this.props;

        if (!enableExport) {
            return;
        }

        if (onExport) {
            onExport(format);
        } else {
            // Mock export functionality
            console.log(`Exporting performance data as ${format}`);
        }
    };

    /**
     * Handles comparison mode toggle
     * @param {boolean} enabled - Whether comparison mode is enabled
     */
    protected handleComparisonToggle = (enabled: boolean): void => {
        const { onComparisonToggle, enableComparisonMode } = this.props;

        if (!enableComparisonMode) {
            return;
        }

        this.setState({ isComparisonModeEnabled: enabled });

        if (onComparisonToggle) {
            onComparisonToggle(enabled);
        }
    };

    /**
     * Handles predictive insights toggle
     * @param {boolean} enabled - Whether predictive insights are enabled
     */
    protected handlePredictiveInsightsToggle = (enabled: boolean): void => {
        const { onPredictiveInsightsToggle, enablePredictiveInsights } = this.props;

        if (!enablePredictiveInsights) {
            return;
        }

        this.setState({ isPredictiveInsightsEnabled: enabled });

        if (onPredictiveInsightsToggle) {
            onPredictiveInsightsToggle(enabled);
        }
    };

    /**
     * Handles live updates toggle
     * @param {boolean} enabled - Whether live updates are enabled
     */
    protected handleLiveUpdatesToggle = (enabled: boolean): void => {
        const { onLiveUpdatesToggle } = this.props;

        if (enabled) {
            this.startLiveUpdates();
        } else {
            this.stopLiveUpdates();
        }

        this.setState({ isLiveUpdatesEnabled: enabled });

        if (onLiveUpdatesToggle) {
            onLiveUpdatesToggle(enabled);
        }
    };

    /**
     * Handles chart zoom
     * @param {PerformanceTimeframe} timeframe - Zoom timeframe
     */
    protected handleChartZoom = (timeframe: PerformanceTimeframe): void => {
        const { onChartZoom, interactiveCharts } = this.props;

        if (!interactiveCharts) {
            return;
        }

        if (onChartZoom) {
            onChartZoom(timeframe);
        }
    };

    /**
     * Handles chart pan
     * @param {'left' | 'right'} direction - Pan direction
     */
    protected handleChartPan = (direction: 'left' | 'right'): void => {
        const { onChartPan, interactiveCharts } = this.props;

        if (!interactiveCharts) {
            return;
        }

        if (onChartPan) {
            onChartPan(direction);
        }
    };

    /**
     * Renders enhanced metric card
     * @param {IPerformanceMetric} metric - Metric data
     * @returns {ReactNode} Enhanced metric card component
     */
    protected renderEnhancedMetricCard = (metric: IPerformanceMetric): ReactNode => {
        const { selectedMetrics, customThresholds } = this.state;
        const { interactiveMetrics, enableCustomThresholds } = this.props;

        const isSelected = selectedMetrics.includes(metric.id);
        const customThreshold = customThresholds[metric.id];
        const effectiveThreshold = customThreshold || metric.threshold;

        const cardStyles = css`
            padding: 20px;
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
                className={cardStyles}
                onClick={() => {
                    if (isSelected) {
                        this.handleMetricDeselect(metric);
                    } else {
                        this.handleMetricSelect(metric);
                    }
                }}
                onDoubleClick={() => this.handleMetricDrillDown(metric, { detailed: true })}
                data-testid={`metric-${metric.id}`}
            >
                {selectionIndicator}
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
                <div style={{ fontSize: '12px', color: '#6c757d', marginBottom: '8px' }}>
                    Threshold: {effectiveThreshold}
                    {enableCustomThresholds && (
                        <button
                            style={{
                                marginLeft: '8px',
                                padding: '2px 6px',
                                border: '1px solid #007bff',
                                borderRadius: '2px',
                                background: '#ffffff',
                                color: '#007bff',
                                cursor: 'pointer',
                                fontSize: '10px'
                            }}
                            onClick={(e) => {
                                e.stopPropagation();
                                const newThreshold = prompt(`Enter new threshold for ${metric.name}:`, effectiveThreshold.toString());
                                if (newThreshold && !isNaN(Number(newThreshold))) {
                                    this.handleThresholdChange(metric.id, Number(newThreshold));
                                }
                            }}
                            type="button"
                        >
                            Edit
                        </button>
                    )}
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
        );
    };

    /**
     * Renders enhanced controls
     * @returns {ReactNode} Enhanced controls component
     */
    protected renderEnhancedControls = (): ReactNode => {
        const { isLiveUpdatesEnabled, isComparisonModeEnabled, isPredictiveInsightsEnabled } = this.state;
        const { enableComparisonMode, enablePredictiveInsights, enableExport } = this.props;

        const controlsStyles = css`
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-bottom: 16px;
            flex-wrap: wrap;
            gap: 12px;
        `;

        const buttonStyles = css`
            padding: 8px 16px;
            border: 1px solid #007bff;
            border-radius: 4px;
            background: #ffffff;
            color: #007bff;
            cursor: pointer;
            font-size: 12px;
            transition: all 0.2s ease;

            &:hover {
                background: #007bff;
                color: #ffffff;
            }
        `;

        const activeButtonStyles = css`
            background: #007bff;
            color: #ffffff;
        `;

        return (
            <div className={controlsStyles}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <button
                        className={`${buttonStyles} ${isLiveUpdatesEnabled ? activeButtonStyles : ''}`}
                        onClick={() => this.handleLiveUpdatesToggle(!isLiveUpdatesEnabled)}
                        type="button"
                    >
                        {isLiveUpdatesEnabled ? '🔴 Live' : '⚪ Live'}
                    </button>

                    {enableComparisonMode && (
                        <button
                            className={`${buttonStyles} ${isComparisonModeEnabled ? activeButtonStyles : ''}`}
                            onClick={() => this.handleComparisonToggle(!isComparisonModeEnabled)}
                            type="button"
                        >
                            📊 Comparison
                        </button>
                    )}

                    {enablePredictiveInsights && (
                        <button
                            className={`${buttonStyles} ${isPredictiveInsightsEnabled ? activeButtonStyles : ''}`}
                            onClick={() => this.handlePredictiveInsightsToggle(!isPredictiveInsightsEnabled)}
                            type="button"
                        >
                            🤖 Predictive
                        </button>
                    )}
                </div>

                {enableExport && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                            className={buttonStyles}
                            onClick={() => this.handleExport('csv')}
                            type="button"
                        >
                            📥 Export CSV
                        </button>
                        <button
                            className={buttonStyles}
                            onClick={() => this.handleExport('json')}
                            type="button"
                        >
                            📄 Export JSON
                        </button>
                    </div>
                )}
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId } = this.props;
        const { selectedMetrics } = this.state;

        return (
            <div className={className} data-testid={testId}>
                <BasePerformanceMonitor
                    {...this.props}
                    onMetricClick={(metric) => {
                        if (selectedMetrics.includes(metric.id)) {
                            this.handleMetricDeselect(metric);
                        } else {
                            this.handleMetricSelect(metric);
                        }
                    }}
                />

                {this.renderEnhancedControls()}
            </div>
        );
    }
}

export default InteractivePerformanceMonitor;

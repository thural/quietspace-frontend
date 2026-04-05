/**
 * Interactive AnalyticsDashboard Component Interface
 * 
 * Extends base analytics dashboard with comprehensive interaction patterns
 * for maximum reusability across different analytics contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseAnalyticsDashboardProps, AnalyticsMetricType, AnalyticsTimeframe, IAnalyticsMetric, IAnalyticsInsight } from './IAnalyticsDashboard.base';

/**
 * Interactive AnalyticsDashboard component interface
 * Extends base analytics dashboard with interaction patterns
 */
export interface IInteractiveAnalyticsDashboardProps extends
    IBaseAnalyticsDashboardProps {
    /** Whether dashboard is in real-time mode */
    isRealTime?: boolean;
    
    /** Whether auto-refresh is enabled */
    autoRefresh?: boolean;
    
    /** Whether charts are animated */
    animatedCharts?: boolean;
    
    /** Whether metrics are interactive */
    interactiveMetrics?: boolean;
    
    /** Whether insights are expandable */
    expandableInsights?: boolean;
    
    /** Whether to show export options */
    showExportOptions?: boolean;
    
    /** Whether to show filter options */
    showFilters?: boolean;
    
    /** Whether to show comparison mode */
    showComparisonMode?: boolean;
    
    /** Selected metrics for comparison */
    selectedMetrics?: AnalyticsMetricType[];
    
    /** Comparison timeframe */
    comparisonTimeframe?: AnalyticsTimeframe;
    
    /** Dashboard layout type */
    layout?: 'grid' | 'list' | 'compact' | 'detailed';
    
    /** Chart types to display */
    chartTypes?: ('line' | 'bar' | 'pie' | 'area')[];
    
    /** Data refresh interval in seconds */
    refreshInterval?: number;
    
    /** Whether to show loading states */
    showLoadingStates?: boolean;
    
    /** Whether to show error boundaries */
    showErrorBoundaries?: boolean;
    
    /** Metric selection handler */
    onMetricSelect?: (metric: IAnalyticsMetric) => void;
    
    /** Metric deselection handler */
    onMetricDeselect?: (metric: IAnalyticsMetric) => void;
    
    /** Insight expand handler */
    onInsightExpand?: (insight: IAnalyticsInsight) => void;
    
    /** Insight collapse handler */
    onInsightCollapse?: (insight: IAnalyticsInsight) => void;
    
    /** Export data handler */
    onExportData?: (format: 'csv' | 'json' | 'pdf') => void;
    
    /** Filter change handler */
    onFilterChange?: (filters: Record<string, any>) => void;
    
    /** Layout change handler */
    onLayoutChange?: (layout: 'grid' | 'list' | 'compact' | 'detailed') => void;
    
    /** Chart type change handler */
    onChartTypeChange?: (chartType: 'line' | 'bar' | 'pie' | 'area') => void;
    
    /** Comparison mode toggle handler */
    onComparisonModeToggle?: (enabled: boolean) => void;
    
    /** Real-time mode toggle handler */
    onRealTimeToggle?: (enabled: boolean) => void;
    
    /** Auto-refresh toggle handler */
    onAutoRefreshToggle?: (enabled: boolean) => void;
    
    /** Data update handler */
    onDataUpdate?: (metrics: IAnalyticsMetric[]) => void;
    
    /** Error handler */
    onError?: (error: Error) => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}

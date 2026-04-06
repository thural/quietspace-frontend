/**
 * Interactive PerformanceMonitor Component Interface
 * 
 * Extends base performance monitor with comprehensive interaction patterns
 * for maximum reusability across different performance monitoring contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { 
    IBasePerformanceMonitorProps, 
    PerformanceMetricStatus,
    PerformanceMetricTrend,
    PerformanceTimeframe,
    PerformanceAlertSeverity,
    IPerformanceMetric,
    IFeaturePerformance,
    IPerformanceAlert,
    IPerformanceMonitoringConfig
} from './IPerformanceMonitor.base';

/**
 * Interactive PerformanceMonitor component interface
 * Extends base performance monitor with interaction patterns
 */
export interface IInteractivePerformanceMonitorProps extends
    IBasePerformanceMonitorProps {
    /** Whether metrics are interactive */
    interactiveMetrics?: boolean;
    
    /** Whether charts are interactive */
    interactiveCharts?: boolean;
    
    /** Whether alerts are interactive */
    interactiveAlerts?: boolean;
    
    /** Whether to show live updates */
    showLiveUpdates?: boolean;
    
    /** Whether to enable drill-down functionality */
    enableDrillDown?: boolean;
    
    /** Whether to enable metric filtering */
    enableMetricFiltering?: boolean;
    
    /** Whether to enable alert filtering */
    enableAlertFiltering?: boolean;
    
    /** Whether to enable custom thresholds */
    enableCustomThresholds?: boolean;
    
    /** Whether to enable export functionality */
    enableExport?: boolean;
    
    /** Whether to enable comparison mode */
    enableComparisonMode?: boolean;
    
    /** Whether to enable predictive insights */
    enablePredictiveInsights?: boolean;
    
    /** Selected metrics for filtering */
    selectedMetrics?: string[];
    
    /** Selected alert severities for filtering */
    selectedAlertSeverities?: PerformanceAlertSeverity[];
    
    /** Custom threshold values */
    customThresholds?: Record<string, number>;
    
    /** Comparison metrics for comparison mode */
    comparisonMetrics?: IPerformanceMetric[];
    
    /** Predictive insights data */
    predictiveInsights?: Array<{
        metric: string;
        prediction: number;
        confidence: number;
        timeframe: string;
        recommendation: string;
    }>;
    
    /** Drill-down data */
    drillDownData?: Record<string, any>;
    
    /** Export formats available */
    exportFormats?: Array<'csv' | 'json' | 'pdf' | 'excel'>;
    
    /** On metric select callback */
    onMetricSelect?: (metric: IPerformanceMetric) => void;
    
    /** On metric deselect callback */
    onMetricDeselect?: (metric: IPerformanceMetric) => void;
    
    /** On metric drill-down callback */
    onMetricDrillDown?: (metric: IPerformanceMetric, details: any) => void;
    
    /** On alert filter callback */
    onAlertFilter?: (severities: PerformanceAlertSeverity[]) => void;
    
    /** On metric filter callback */
    onMetricFilter?: (metrics: string[]) => void;
    
    /** On threshold change callback */
    onThresholdChange?: (metricId: string, threshold: number) => void;
    
    /** On export callback */
    onExport?: (format: 'csv' | 'json' | 'pdf' | 'excel') => void;
    
    /** On comparison toggle callback */
    onComparisonToggle?: (enabled: boolean) => void;
    
    /** On predictive insights toggle callback */
    onPredictiveInsightsToggle?: (enabled: boolean) => void;
    
    /** On live updates toggle callback */
    onLiveUpdatesToggle?: (enabled: boolean) => void;
    
    /** On refresh callback */
    onRefresh?: () => void;
    
    /** On zoom callback for charts */
    onChartZoom?: (timeframe: PerformanceTimeframe) => void;
    
    /** On pan callback for charts */
    onChartPan?: (direction: 'left' | 'right') => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}

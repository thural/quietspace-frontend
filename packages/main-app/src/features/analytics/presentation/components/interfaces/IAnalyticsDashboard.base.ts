/**
 * Base AnalyticsDashboard Component Interface
 * 
 * Single responsibility interface for analytics dashboard display functionality.
 * Extends generalized patterns for maximum code reuse across analytics components.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Analytics metric types
 * Defines the different types of analytics metrics
 */
export type AnalyticsMetricType = 
    | 'total_events'
    | 'unique_users'
    | 'page_views'
    | 'user_engagement'
    | 'bounce_rate'
    | 'error_rate'
    | 'average_session_duration'
    | 'performance_score'
    | 'conversion_rate'
    | 'total_sessions';

/**
 * Analytics timeframe types
 * Defines the different timeframes for analytics data
 */
export type AnalyticsTimeframe = 
    | 'last_hour'
    | 'last_24_hours'
    | 'last_7_days'
    | 'last_30_days'
    | 'last_90_days'
    | 'custom';

/**
 * Analytics trend types
 * Defines the different trend directions
 */
export type AnalyticsTrend = 
    | 'increasing'
    | 'decreasing'
    | 'stable'
    | 'volatile';

/**
 * Analytics impact levels
 * Defines the impact levels for insights
 */
export type AnalyticsImpact = 
    | 'low'
    | 'medium'
    | 'high'
    | 'critical';

/**
 * Analytics metric data
 * Defines the structure for individual metrics
 */
export interface IAnalyticsMetric {
    /** Metric type identifier */
    type: AnalyticsMetricType;
    
    /** Metric display name */
    name: string;
    
    /** Metric value */
    value: number | string;
    
    /** Previous period value for comparison */
    previousValue?: number | string;
    
    /** Trend direction */
    trend?: AnalyticsTrend;
    
    /** Change percentage */
    changePercentage?: number;
    
    /** Metric unit */
    unit?: string;
    
    /** Metric description */
    description?: string;
    
    /** Whether metric is primary */
    isPrimary?: boolean;
    
    /** Metric icon */
    icon?: string;
    
    /** Metric color */
    color?: string;
}

/**
 * Analytics insight data
 * Defines the structure for analytics insights
 */
export interface IAnalyticsInsight {
    /** Insight unique identifier */
    id: string;
    
    /** Insight title */
    title: string;
    
    /** Insight description */
    description: string;
    
    /** Impact level */
    impact: AnalyticsImpact;
    
    /** Trend direction */
    trend: AnalyticsTrend;
    
    /** Change percentage */
    changePercentage?: number;
    
    /** Timeframe */
    timeframe: string;
    
    /** Recommendations */
    recommendations: string[];
    
    /** Related metrics */
    relatedMetrics?: AnalyticsMetricType[];
    
    /** Insight timestamp */
    timestamp: Date;
    
    /** Whether insight is actionable */
    isActionable?: boolean;
}

/**
 * Analytics dashboard configuration
 * Defines configuration for dashboard behavior
 */
export interface IAnalyticsDashboardConfig {
    /** Default timeframe */
    defaultTimeframe: AnalyticsTimeframe;
    
    /** Auto-refresh interval in seconds */
    autoRefreshInterval?: number;
    
    /** Whether to show insights */
    showInsights: boolean;
    
    /** Whether to show trends */
    showTrends: boolean;
    
    /** Whether to show comparisons */
    showComparisons: boolean;
    
    /** Maximum number of insights to display */
    maxInsights?: number;
    
    /** Chart animation duration in milliseconds */
    chartAnimationDuration?: number;
    
    /** Whether to enable real-time updates */
    enableRealTime?: boolean;
}

/**
 * Analytics service interface
 * Defines the contract for analytics services
 * following dependency inversion principle
 */
export interface IAnalyticsService {
    /**
     * Gets analytics metrics for specified timeframe
     * 
     * @param {AnalyticsTimeframe} timeframe - Timeframe for data
     * @param {AnalyticsMetricType[]} metrics - Metrics to retrieve
     * @returns {Promise<IAnalyticsMetric[]>} Analytics metrics
     */
    getMetrics(timeframe: AnalyticsTimeframe, metrics?: AnalyticsMetricType[]): Promise<IAnalyticsMetric[]>;

    /**
     * Gets analytics insights
     * 
     * @param {AnalyticsTimeframe} timeframe - Timeframe for insights
     * @param {number} limit - Maximum number of insights
     * @returns {Promise<IAnalyticsInsight[]>} Analytics insights
     */
    getInsights(timeframe: AnalyticsTimeframe, limit?: number): Promise<IAnalyticsInsight[]>;

    /**
     * Gets historical data for a metric
     * 
     * @param {AnalyticsMetricType} metric - Metric type
     * @param {AnalyticsTimeframe} timeframe - Timeframe for data
     * @returns {Promise<any[]>} Historical data points
     */
    getHistoricalData(metric: AnalyticsMetricType, timeframe: AnalyticsTimeframe): Promise<any[]>;

    /**
     * Subscribes to real-time updates
     * 
     * @param {(metrics: IAnalyticsMetric[]) => void} callback - Update callback
     * @returns {() => void} Unsubscribe function
     */
    subscribeToUpdates(callback: (metrics: IAnalyticsMetric[]) => void): () => void;
}

/**
 * Base AnalyticsDashboard component interface
 * Extends main-app base patterns with analytics-specific display properties
 */
export interface IBaseAnalyticsDashboardProps extends
    IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    
    /** Analytics service instance - optional for dependency injection */
    analyticsService?: IAnalyticsService;
    
    /** Dashboard configuration */
    config?: IAnalyticsDashboardConfig;
    
    /** Current timeframe */
    timeframe?: AnalyticsTimeframe;
    
    /** Metrics to display */
    metrics?: AnalyticsMetricType[];
    
    /** Available metrics data */
    availableMetrics?: IAnalyticsMetric[];
    
    /** Insights data */
    insights?: IAnalyticsInsight[];
    
    /** Whether dashboard is loading */
    isLoading?: boolean;
    
    /** Current error state */
    error?: string | null;
    
    /** On timeframe change callback */
    onTimeframeChange?: (timeframe: AnalyticsTimeframe) => void;
    
    /** On metric click callback */
    onMetricClick?: (metric: IAnalyticsMetric) => void;
    
    /** On insight click callback */
    onInsightClick?: (insight: IAnalyticsInsight) => void;
    
    /** On refresh callback */
    onRefresh?: () => Promise<void>;
    
    /** Children elements for additional content */
    children?: ReactNode;
}

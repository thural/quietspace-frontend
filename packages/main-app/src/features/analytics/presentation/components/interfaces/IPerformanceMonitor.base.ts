/**
 * Base PerformanceMonitor Component Interface
 * 
 * Single responsibility interface for performance monitoring display functionality.
 * Extends generalized patterns for maximum code reuse across performance monitoring components.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Performance metric status types
 * Defines the different status levels for performance metrics
 */
export type PerformanceMetricStatus = 
    | 'good'
    | 'warning'
    | 'critical';

/**
 * Performance metric trend types
 * Defines the different trend directions for performance metrics
 */
export type PerformanceMetricTrend = 
    | 'up'
    | 'down'
    | 'stable';

/**
 * Performance monitoring timeframe types
 * Defines the different timeframes for performance monitoring
 */
export type PerformanceTimeframe = 
    | '1h'
    | '6h'
    | '24h'
    | '7d'
    | '30d';

/**
 * Performance alert severity types
 * Defines the different severity levels for performance alerts
 */
export type PerformanceAlertSeverity = 
    | 'info'
    | 'warning'
    | 'error'
    | 'critical';

/**
 * Performance metric interface
 * Defines the structure for individual performance metrics
 */
export interface IPerformanceMetric {
    /** Metric unique identifier */
    id: string;
    
    /** Metric display name */
    name: string;
    
    /** Current metric value */
    value: number;
    
    /** Metric unit of measurement */
    unit: string;
    
    /** Performance threshold for alerts */
    threshold: number;
    
    /** Current metric status */
    status: PerformanceMetricStatus;
    
    /** Metric trend direction */
    trend: PerformanceMetricTrend;
    
    /** Historical data points */
    history: Array<{
        timestamp: Date;
        value: number;
    }>;
    
    /** Metric icon for visual representation */
    icon?: string;
    
    /** Metric color for visual representation */
    color?: string;
    
    /** Metric description */
    description?: string;
    
    /** Last updated timestamp */
    lastUpdated?: Date;
}

/**
 * Feature performance interface
 * Defines the structure for feature-specific performance data
 */
export interface IFeaturePerformance {
    /** Feature name or identifier */
    feature: string;
    
    /** Average response time in milliseconds */
    responseTime: number;
    
    /** Requests per second */
    throughput: number;
    
    /** Error rate percentage */
    errorRate: number;
    
    /** Availability percentage */
    availability: number;
    
    /** Cache hit rate percentage */
    cacheHitRate: number;
    
    /** Memory usage in MB */
    memoryUsage: number;
    
    /** CPU usage percentage */
    cpuUsage?: number;
    
    /** Number of active connections */
    activeConnections?: number;
    
    /** Last updated timestamp */
    lastUpdated?: Date;
}

/**
 * Performance alert interface
 * Defines the structure for performance alerts
 */
export interface IPerformanceAlert {
    /** Alert unique identifier */
    id: string;
    
    /** Alert title or summary */
    title: string;
    
    /** Alert description */
    description: string;
    
    /** Alert severity level */
    severity: PerformanceAlertSeverity;
    
    /** Alert creation timestamp */
    timestamp: Date;
    
    /** Metric or feature that triggered the alert */
    source: string;
    
    /** Current value that triggered the alert */
    currentValue: number;
    
    /** Threshold that was exceeded */
    threshold: number;
    
    /** Whether alert is acknowledged */
    isAcknowledged: boolean;
    
    /** Whether alert is resolved */
    isResolved: boolean;
    
    /** Alert resolution timestamp */
    resolvedAt?: Date;
    
    /** Alert metadata */
    metadata?: Record<string, any>;
}

/**
 * Performance monitoring configuration interface
 * Defines the configuration for performance monitoring
 */
export interface IPerformanceMonitoringConfig {
    /** Monitoring refresh interval in seconds */
    refreshInterval: number;
    
    /** Alert thresholds */
    thresholds: {
        responseTime: number;
        errorRate: number;
        availability: number;
        memoryUsage: number;
        cpuUsage: number;
    };
    
    /** Enabled metrics */
    enabledMetrics: string[];
    
    /** Enabled features */
    enabledFeatures: string[];
    
    /** Alert preferences */
    alertPreferences: {
        email: boolean;
        sms: boolean;
        webhook: boolean;
        inApp: boolean;
    };
    
    /** Data retention period in days */
    dataRetentionDays: number;
    
    /** Whether to enable real-time monitoring */
    enableRealTime: boolean;
    
    /** Whether to enable predictive analytics */
    enablePredictiveAnalytics: boolean;
}

/**
 * Performance service interface
 * Defines the contract for performance monitoring services
 * following dependency inversion principle
 */
export interface IPerformanceService {
    /**
     * Starts performance monitoring
     * 
     * @param {IPerformanceMonitoringConfig} config - Monitoring configuration
     * @returns {Promise<void>}
     */
    startMonitoring(config: IPerformanceMonitoringConfig): Promise<void>;

    /**
     * Stops performance monitoring
     * 
     * @returns {Promise<void>}
     */
    stopMonitoring(): Promise<void>;

    /**
     * Gets current performance metrics
     * 
     * @param {PerformanceTimeframe} timeframe - Timeframe for metrics
     * @returns {Promise<IPerformanceMetric[]>} Performance metrics
     */
    getCurrentMetrics(timeframe: PerformanceTimeframe): Promise<IPerformanceMetric[]>;

    /**
     * Gets feature performance data
     * 
     * @param {string[]} features - List of features to monitor
     * @returns {Promise<IFeaturePerformance[]>} Feature performance data
     */
    getFeaturePerformance(features: string[]): Promise<IFeaturePerformance[]>;

    /**
     * Gets performance alerts
     * 
     * @param {PerformanceAlertSeverity} severity - Alert severity filter
     * @returns {Promise<IPerformanceAlert[]>} Performance alerts
     */
    getAlerts(severity?: PerformanceAlertSeverity): Promise<IPerformanceAlert[]>;

    /**
     * Acknowledges an alert
     * 
     * @param {string} alertId - Alert identifier
     * @returns {Promise<void>}
     */
    acknowledgeAlert(alertId: string): Promise<void>;

    /**
     * Resolves an alert
     * 
     * @param {string} alertId - Alert identifier
     * @returns {Promise<void>}
     */
    resolveAlert(alertId: string): Promise<void>;

    /**
     * Gets performance history
     * 
     * @param {string} metricId - Metric identifier
     * @param {PerformanceTimeframe} timeframe - Timeframe for history
     * @returns {Promise<Array<{timestamp: Date, value: number}>>} Historical data
     */
    getPerformanceHistory(metricId: string, timeframe: PerformanceTimeframe): Promise<Array<{
        timestamp: Date;
        value: number;
    }>>;

    /**
     * Subscribes to real-time updates
     * 
     * @param {(data: any) => void} callback - Update callback
     * @returns {() => void} Unsubscribe function
     */
    subscribeToUpdates(callback: (data: any) => void): () => void;
}

/**
 * Base PerformanceMonitor component interface
 * Extends main-app base patterns with performance monitoring-specific display properties
 */
export interface IBasePerformanceMonitorProps extends
    IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    
    /** Performance service instance - optional for dependency injection */
    performanceService?: IPerformanceService;
    
    /** Current selected timeframe */
    timeframe?: PerformanceTimeframe;
    
    /** Whether monitoring is currently active */
    isMonitoring?: boolean;
    
    /** Current performance metrics */
    performanceMetrics?: IPerformanceMetric[];
    
    /** Current feature performance data */
    featurePerformance?: IFeaturePerformance[];
    
    /** Current performance alerts */
    alerts?: IPerformanceAlert[];
    
    /** Monitoring configuration */
    monitoringConfig?: IPerformanceMonitoringConfig;
    
    /** Whether to show real-time updates */
    showRealTimeUpdates?: boolean;
    
    /** Whether to show metrics grid */
    showMetricsGrid?: boolean;
    
    /** Whether to show feature performance */
    showFeaturePerformance?: boolean;
    
    /** Whether to show alerts panel */
    showAlertsPanel?: boolean;
    
    /** Whether to show historical charts */
    showHistoricalCharts?: boolean;
    
    /** Whether to show performance trends */
    showPerformanceTrends?: boolean;
    
    /** On metric click callback */
    onMetricClick?: (metric: IPerformanceMetric) => void;
    
    /** On alert acknowledge callback */
    onAlertAcknowledge?: (alert: IPerformanceAlert) => void;
    
    /** On alert resolve callback */
    onAlertResolve?: (alert: IPerformanceAlert) => void;
    
    /** On timeframe change callback */
    onTimeframeChange?: (timeframe: PerformanceTimeframe) => void;
    
    /** On monitoring toggle callback */
    onMonitoringToggle?: (isMonitoring: boolean) => void;
    
    /** On data update callback */
    onDataUpdate?: (metrics: IPerformanceMetric[]) => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}

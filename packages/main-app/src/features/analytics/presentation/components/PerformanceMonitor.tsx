/**
 * PerformanceMonitor Component - Revolutionary Atomic Architecture
 * 
 * Complete PerformanceMonitor component with atomic architecture patterns.
 * Provides backward compatibility while using new unified implementation.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Import unified component for complete functionality
import PerformanceMonitor from './PerformanceMonitor.unified';

// Import legacy types for backward compatibility
import type {
    IPerformanceMonitorProps as LegacyIPerformanceMonitorProps,
    PerformanceMetricStatus as LegacyPerformanceMetricStatus,
    PerformanceMetricTrend as LegacyPerformanceMetricTrend,
    PerformanceTimeframe as LegacyPerformanceTimeframe,
    PerformanceAlertSeverity as LegacyPerformanceAlertSeverity,
    IPerformanceMetric as LegacyIPerformanceMetric,
    IFeaturePerformance as LegacyIFeaturePerformance,
    IPerformanceAlert as LegacyIPerformanceAlert,
    IPerformanceMonitoringConfig as LegacyIPerformanceMonitoringConfig,
    IPerformanceService as LegacyIPerformanceService
} from './interfaces/IPerformanceMonitor';

// Re-export unified component as default
export default PerformanceMonitor;

// Re-export all types for backward compatibility
export type {
    LegacyIPerformanceMonitorProps as IPerformanceMonitorProps,
    LegacyPerformanceMetricStatus as PerformanceMetricStatus,
    LegacyPerformanceMetricTrend as PerformanceMetricTrend,
    LegacyPerformanceTimeframe as PerformanceTimeframe,
    LegacyPerformanceAlertSeverity as PerformanceAlertSeverity,
    LegacyIPerformanceMetric as IPerformanceMetric,
    LegacyIFeaturePerformance as IFeaturePerformance,
    LegacyIPerformanceAlert as IPerformanceAlert,
    LegacyIPerformanceMonitoringConfig as IPerformanceMonitoringConfig,
    LegacyIPerformanceService as IPerformanceService
};

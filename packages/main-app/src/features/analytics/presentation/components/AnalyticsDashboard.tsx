/**
 * AnalyticsDashboard Component - Revolutionary Atomic Architecture
 * 
 * Complete AnalyticsDashboard component with atomic architecture patterns.
 * Provides backward compatibility while using new unified implementation.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Import unified component for complete functionality
import AnalyticsDashboard from './AnalyticsDashboard.unified';

// Import legacy types for backward compatibility
import type {
    IAnalyticsDashboardProps as LegacyIAnalyticsDashboardProps,
    AnalyticsMetricType as LegacyAnalyticsMetricType,
    AnalyticsTimeframe as LegacyAnalyticsTimeframe,
    IAnalyticsMetric as LegacyIAnalyticsMetric,
    IAnalyticsInsight as LegacyIAnalyticsInsight,
    IAnalyticsService as LegacyIAnalyticsService
} from './interfaces/IAnalyticsDashboard';

// Re-export unified component as default
export default AnalyticsDashboard;

// Re-export all types for backward compatibility
export type {
    LegacyIAnalyticsDashboardProps as IAnalyticsDashboardProps,
    LegacyAnalyticsMetricType as AnalyticsMetricType,
    LegacyAnalyticsTimeframe as AnalyticsTimeframe,
    LegacyIAnalyticsMetric as IAnalyticsMetric,
    LegacyIAnalyticsInsight as IAnalyticsInsight,
    LegacyIAnalyticsService as IAnalyticsService
};

/**
 * Unified AnalyticsDashboard Component Interface
 * 
 * Complete AnalyticsDashboard interface combining base and interactive patterns
 * for full analytics functionality with maximum reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type {
    IBaseAnalyticsDashboardProps,
    AnalyticsMetricType,
    AnalyticsTimeframe,
    IAnalyticsMetric,
    IAnalyticsInsight,
    IAnalyticsService
} from './IAnalyticsDashboard.base';
import type {
    IInteractiveAnalyticsDashboardProps
} from './IAnalyticsDashboard.interactive';

/**
 * Unified AnalyticsDashboard component interface
 * Combines base and interactive interfaces for complete functionality
 */
export interface IAnalyticsDashboardProps extends
    IBaseAnalyticsDashboardProps,
    IInteractiveAnalyticsDashboardProps {
    /** Additional state overrides for external control */
    dashboardState?: 'loading' | 'error' | 'success' | 'empty';

    /** Custom dashboard title */
    title?: string;

    /** Custom dashboard subtitle */
    subtitle?: string;

    /** Whether to show header */
    showHeader?: boolean;

    /** Whether to show footer */
    showFooter?: boolean;

    /** Custom header content */
    headerContent?: ReactNode;

    /** Custom footer content */
    footerContent?: ReactNode;
}

// Re-export all types for convenience
export type {
    IBaseAnalyticsDashboardProps,
    IInteractiveAnalyticsDashboardProps,
    AnalyticsMetricType,
    AnalyticsTimeframe,
    IAnalyticsMetric,
    IAnalyticsInsight,
    IAnalyticsService
};

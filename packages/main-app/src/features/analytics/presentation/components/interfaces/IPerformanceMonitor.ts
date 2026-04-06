/**
 * Unified PerformanceMonitor Component Interface
 * 
 * Complete PerformanceMonitor interface combining base and interactive patterns
 * for full performance monitoring functionality with maximum reusability.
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
    IPerformanceMonitoringConfig,
    IPerformanceService
} from './IPerformanceMonitor.base';
import type {
    IInteractivePerformanceMonitorProps
} from './IPerformanceMonitor.interactive';

/**
 * Unified PerformanceMonitor component interface
 * Combines base and interactive interfaces for complete functionality
 */
export interface IPerformanceMonitorProps extends
    IBasePerformanceMonitorProps,
    IInteractivePerformanceMonitorProps {
    /** Additional state overrides for external control */
    monitorState?: 'idle' | 'monitoring' | 'paused' | 'error';

    /** Custom monitor title */
    title?: string;

    /** Custom monitor subtitle */
    subtitle?: string;

    /** Whether to show header */
    showHeader?: boolean;

    /** Whether to show footer */
    showFooter?: boolean;

    /** Whether to show sidebar */
    showSidebar?: boolean;

    /** Whether to show toolbar */
    showToolbar?: boolean;

    /** Custom header content */
    headerContent?: ReactNode;

    /** Custom footer content */
    footerContent?: ReactNode;

    /** Custom sidebar content */
    sidebarContent?: ReactNode;

    /** Custom toolbar content */
    toolbarContent?: ReactNode;
}

// Re-export all types for convenience
export type {
    IBasePerformanceMonitorProps,
    IInteractivePerformanceMonitorProps,
    PerformanceMetricStatus,
    PerformanceMetricTrend,
    PerformanceTimeframe,
    PerformanceAlertSeverity,
    IPerformanceMetric,
    IFeaturePerformance,
    IPerformanceAlert,
    IPerformanceMonitoringConfig,
    IPerformanceService
};

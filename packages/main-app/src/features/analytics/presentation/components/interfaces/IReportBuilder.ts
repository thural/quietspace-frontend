/**
 * Unified ReportBuilder Component Interface
 * 
 * Complete ReportBuilder interface combining base and interactive patterns
 * for full report building functionality with maximum reusability.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type {
    IBaseReportBuilderProps,
    ReportType,
    ReportFrequency,
    ReportSectionType,
    ReportTemplateType,
    IReportConfig,
    IReportData,
    IReportService
} from './IReportBuilder.base';
import type {
    IInteractiveReportBuilderProps
} from './IReportBuilder.interactive';

/**
 * Unified ReportBuilder component interface
 * Combines base and interactive interfaces for complete functionality
 */
export interface IReportBuilderProps extends
    IBaseReportBuilderProps,
    IInteractiveReportBuilderProps {
    /** Additional state overrides for external control */
    builderState?: 'idle' | 'configuring' | 'building' | 'preview' | 'error';

    /** Custom builder title */
    title?: string;

    /** Custom builder subtitle */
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
    IBaseReportBuilderProps,
    IInteractiveReportBuilderProps,
    ReportType,
    ReportFrequency,
    ReportSectionType,
    ReportTemplateType,
    IReportConfig,
    IReportData,
    IReportService
};

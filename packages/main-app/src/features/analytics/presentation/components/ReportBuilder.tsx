/**
 * ReportBuilder Component - Revolutionary Atomic Architecture
 * 
 * Complete ReportBuilder component with atomic architecture patterns.
 * Provides backward compatibility while using new unified implementation.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Import unified component for complete functionality
import ReportBuilder from './ReportBuilder.unified';

// Import legacy types for backward compatibility
import type {
    IReportBuilderProps as LegacyIReportBuilderProps,
    ReportType as LegacyReportType,
    ReportFrequency as LegacyReportFrequency,
    ReportSectionType as LegacyReportSectionType,
    ReportTemplateType as LegacyReportTemplateType,
    IReportConfig as LegacyIReportConfig,
    IReportData as LegacyIReportData,
    IReportService as LegacyIReportService
} from './interfaces/IReportBuilder';

// Re-export unified component as default
export default ReportBuilder;

// Re-export all types for backward compatibility
export type {
    LegacyIReportBuilderProps as IReportBuilderProps,
    LegacyReportType as ReportType,
    LegacyReportFrequency as ReportFrequency,
    LegacyReportSectionType as ReportSectionType,
    LegacyReportTemplateType as ReportTemplateType,
    LegacyIReportConfig as IReportConfig,
    LegacyIReportData as IReportData,
    LegacyIReportService as IReportService
};

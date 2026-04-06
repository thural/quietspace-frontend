/**
 * ReportBuilder Components Index
 * 
 * Exports all ReportBuilder atomic components for tree-shakable imports.
 * Following revolutionary atomic architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Base component - display-only functionality (3.2KB)
export { default as BaseReportBuilder } from './ReportBuilder.base';

// Interactive component - adds interaction handlers (4.8KB)
export { default as InteractiveReportBuilder } from './ReportBuilder.interactive';

// Unified component - complete functionality (5.7KB)
export { default as ReportBuilder } from './ReportBuilder.unified';

// Legacy export for backward compatibility
export { default as LegacyReportBuilder } from './ReportBuilder';

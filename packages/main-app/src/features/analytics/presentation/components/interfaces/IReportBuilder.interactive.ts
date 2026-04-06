/**
 * Interactive ReportBuilder Component Interface
 * 
 * Extends base report builder with comprehensive interaction patterns
 * for maximum reusability across different report building contexts.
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
    IReportSection
} from './IReportBuilder.base';

/**
 * Drag and drop item interface
 * Defines the structure for drag and drop items
 */
export interface IDragDropItem {
    /** Item unique identifier */
    id: string;
    
    /** Item type */
    type: 'section' | 'chart' | 'metric' | 'text';
    
    /** Item title */
    title: string;
    
    /** Item data */
    data: any;
    
    /** Item position */
    position?: {
        x: number;
        y: number;
    };
    
    /** Whether item is being dragged */
    isDragging?: boolean;
    
    /** Whether item is valid drop target */
    isValidDropTarget?: boolean;
}

/**
 * Interactive ReportBuilder component interface
 * Extends base report builder with interaction patterns
 */
export interface IInteractiveReportBuilderProps extends
    IBaseReportBuilderProps {
    /** Whether drag and drop is enabled */
    enableDragDrop?: boolean;
    
    /** Whether sections are reorderable */
    reorderableSections?: boolean;
    
    /** Whether charts are interactive */
    interactiveCharts?: boolean;
    
    /** Whether to show live preview */
    showLivePreview?: boolean;
    
    /** Whether to show validation errors */
    showValidationErrors?: boolean;
    
    /** Whether to show progress indicators */
    showProgressIndicators?: boolean;
    
    /** Whether to enable auto-save */
    enableAutoSave?: boolean;
    
    /** Auto-save interval in seconds */
    autoSaveInterval?: number;
    
    /** Drag and drop items */
    dragDropItems?: IDragDropItem[];
    
    /** Selected sections */
    selectedSections?: ReportSectionType[];
    
    /** Validation errors */
    validationErrors?: Array<{
        field: string;
        message: string;
        severity: 'error' | 'warning' | 'info';
    }>;
    
    /** Building progress */
    buildingProgress?: {
        currentStep: number;
        totalSteps: number;
        stepName: string;
        percentage: number;
    };
    
    /** Drag start handler */
    onDragStart?: (item: IDragDropItem) => void;
    
    /** Drag end handler */
    onDragEnd?: (item: IDragDropItem) => void;
    
    /** Drop handler */
    onDrop?: (item: IDragDropItem, target: string) => void;
    
    /** Section add handler */
    onSectionAdd?: (section: ReportSectionType) => void;
    
    /** Section remove handler */
    onSectionRemove?: (sectionId: string) => void;
    
    /** Section reorder handler */
    onSectionReorder?: (fromIndex: number, toIndex: number) => void;
    
    /** Section configure handler */
    onSectionConfigure?: (sectionId: string, config: Record<string, any>) => void;
    
    /** Chart add handler */
    onChartAdd?: (chartType: 'line' | 'bar' | 'pie' | 'area') => void;
    
    /** Chart configure handler */
    onChartConfigure?: (chartId: string, config: Record<string, any>) => void;
    
    /** Chart remove handler */
    onChartRemove?: (chartId: string) => void;
    
    /** Validation handler */
    onValidate?: (config: IReportConfig) => Array<{
        field: string;
        message: string;
        severity: 'error' | 'warning' | 'info';
    }>;
    
    /** Auto-save handler */
    onAutoSave?: (config: IReportConfig) => void;
    
    /** Preview update handler */
    onPreviewUpdate?: (preview: IReportData) => void;
    
    /** Template preview handler */
    onTemplatePreview?: (template: ReportTemplateType) => void;
    
    /** Error handler */
    onError?: (error: Error) => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}

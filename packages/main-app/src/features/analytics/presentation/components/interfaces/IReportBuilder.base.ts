/**
 * Base ReportBuilder Component Interface
 * 
 * Single responsibility interface for report builder display functionality.
 * Extends generalized patterns for maximum code reuse across report building components.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Report types
 * Defines the different types of reports that can be built
 */
export type ReportType = 
    | 'summary'
    | 'detailed'
    | 'trend'
    | 'custom';

/**
 * Report schedule frequency
 * Defines the different frequencies for scheduled reports
 */
export type ReportFrequency = 
    | 'daily'
    | 'weekly'
    | 'monthly'
    | 'on_demand';

/**
 * Report section types
 * Defines the different sections that can be included in a report
 */
export type ReportSectionType = 
    | 'overview'
    | 'metrics'
    | 'charts'
    | 'insights'
    | 'recommendations'
    | 'appendix';

/**
 * Report template types
 * Defines the different templates available for reports
 */
export type ReportTemplateType = 
    | 'executive'
    | 'technical'
    | 'marketing'
    | 'financial'
    | 'custom';

/**
 * Report data interface
 * Defines the structure for report data
 */
export interface IReportData {
    /** Report unique identifier */
    id: string;
    
    /** Report title */
    title: string;
    
    /** Report description */
    description: string;
    
    /** Report type */
    type: ReportType;
    
    /** Report template */
    template: ReportTemplateType;
    
    /** Report sections */
    sections: IReportSection[];
    
    /** Report metadata */
    metadata: {
        /** Generation timestamp */
        generatedAt: Date;
        
        /** Report period */
        period: {
            start: Date;
            end: Date;
        };
        
        /** Data sources */
        dataSources: string[];
        
        /** Report version */
        version: string;
        
        /** Author information */
        author: {
            name: string;
            email: string;
            department: string;
        };
    };
    
    /** Report content */
    content: {
        /** Summary section */
        summary?: string;
        
        /** Key metrics */
        keyMetrics?: Array<{
            name: string;
            value: number | string;
            trend: 'increasing' | 'decreasing' | 'stable';
            changePercentage?: number;
        }>;
        
        /** Charts data */
        charts?: Array<{
            id: string;
            type: 'line' | 'bar' | 'pie' | 'area';
            title: string;
            data: any[];
        }>;
        
        /** Insights */
        insights?: Array<{
            title: string;
            description: string;
            impact: 'low' | 'medium' | 'high' | 'critical';
            recommendations: string[];
        }>;
    };
}

/**
 * Report section interface
 * Defines the structure for individual report sections
 */
export interface IReportSection {
    /** Section unique identifier */
    id: string;
    
    /** Section type */
    type: ReportSectionType;
    
    /** Section title */
    title: string;
    
    /** Section content */
    content: ReactNode | string;
    
    /** Section order */
    order: number;
    
    /** Whether section is visible */
    isVisible: boolean;
    
    /** Section configuration */
    config?: Record<string, any>;
}

/**
 * Report configuration interface
 * Defines the structure for report configuration
 */
export interface IReportConfig {
    /** Report name */
    name: string;
    
    /** Report description */
    description: string;
    
    /** Report type */
    type: ReportType;
    
    /** Report template */
    template: ReportTemplateType;
    
    /** Report schedule */
    schedule?: {
        frequency: ReportFrequency;
        time: string;
        timezone: string;
        enabled: boolean;
    };
    
    /** Report recipients */
    recipients: Array<{
        email: string;
        name: string;
        role: 'viewer' | 'editor' | 'admin';
    }>;
    
    /** Report sections */
    sections: ReportSectionType[];
    
    /** Report filters */
    filters?: Record<string, any>;
    
    /** Report formatting options */
    formatting?: {
        includeCharts: boolean;
        includeInsights: boolean;
        includeRecommendations: boolean;
        dateFormat: string;
        numberFormat: string;
    };
}

/**
 * Report service interface
 * Defines the contract for report services
 * following dependency inversion principle
 */
export interface IReportService {
    /**
     * Generates a new report
     * 
     * @param {IReportConfig} config - Report configuration
     * @returns {Promise<IReportData>} Generated report data
     */
    generateReport(config: IReportConfig): Promise<IReportData>;

    /**
     * Gets reports by user
     * 
     * @param {string} userId - User identifier
     * @returns {Promise<IReportData[]>} User reports
     */
    getReportsByUser(userId: string): Promise<IReportData[]>;

    /**
     * Gets available templates
     * 
     * @returns {Promise<ReportTemplateType[]>} Available templates
     */
    getAvailableTemplates(): Promise<ReportTemplateType[]>;

    /**
     * Saves report configuration
     * 
     * @param {IReportConfig} config - Report configuration
     * @returns {Promise<string>} Saved configuration ID
     */
    saveReportConfig(config: IReportConfig): Promise<string>;

    /**
     * Loads report configuration
     * 
     * @param {string} configId - Configuration ID
     * @returns {Promise<IReportConfig>} Report configuration
     */
    loadReportConfig(configId: string): Promise<IReportConfig>;

    /**
     * Exports report in specified format
     * 
     * @param {string} reportId - Report ID
     * @param {'pdf' | 'excel' | 'csv' | 'json'} format - Export format
     * @returns {Promise<Blob>} Exported report
     */
    exportReport(reportId: string, format: 'pdf' | 'excel' | 'csv' | 'json'): Promise<Blob>;
}

/**
 * Base ReportBuilder component interface
 * Extends main-app base patterns with report builder-specific display properties
 */
export interface IBaseReportBuilderProps extends
    IBaseComponentProps {
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    
    /** Report service instance - optional for dependency injection */
    reportService?: IReportService;
    
    /** Current report configuration */
    reportConfig?: IReportConfig;
    
    /** Available templates */
    availableTemplates?: ReportTemplateType[];
    
    /** Whether builder is in building mode */
    isBuilding?: boolean;
    
    /** Current building step */
    currentStep?: number;
    
    /** Total number of steps */
    totalSteps?: number;
    
    /** Whether to show preview */
    showPreview?: boolean;
    
    /** Whether to show templates gallery */
    showTemplatesGallery?: boolean;
    
    /** Whether to show sections editor */
    showSectionsEditor?: boolean;
    
    /** Whether to show schedule editor */
    showScheduleEditor?: boolean;
    
    /** On report generated callback */
    onReportGenerated?: (report: IReportData) => void;
    
    /** On configuration change callback */
    onConfigChange?: (config: IReportConfig) => void;
    
    /** On template select callback */
    onTemplateSelect?: (template: ReportTemplateType) => void;
    
    /** On step change callback */
    onStepChange?: (step: number) => void;
    
    /** On export callback */
    onExport?: (format: 'pdf' | 'excel' | 'csv' | 'json') => void;
    
    /** On save callback */
    onSave?: (config: IReportConfig) => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}

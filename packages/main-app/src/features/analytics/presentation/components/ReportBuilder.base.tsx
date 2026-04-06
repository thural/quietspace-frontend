/**
 * Base ReportBuilder Component
 * 
 * Single responsibility report builder with display-only functionality.
 * Extends BaseClassComponent for enterprise patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import type { 
    IBaseReportBuilderProps, 
    ReportType, 
    ReportFrequency, 
    ReportSectionType, 
    ReportTemplateType,
    IReportConfig,
    IReportData,
    IReportService
} from './interfaces/IReportBuilder.base';

/**
 * Base ReportBuilder class component
 * Provides display-only report builder functionality
 */
class BaseReportBuilder extends PureComponent<IBaseReportBuilderProps, {
    reportConfig: IReportConfig;
    availableTemplates: ReportTemplateType[];
    isBuilding: boolean;
    currentStep: number;
    totalSteps: number;
    error: string | null;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IBaseReportBuilderProps> = {
        currentStep: 1,
        totalSteps: 4,
        showPreview: true,
        showTemplatesGallery: true,
        showSectionsEditor: true,
        showScheduleEditor: true,
        className: '',
        testId: 'report-builder'
    };

    /**
     * Constructor with proper initialization
     * @param {IBaseReportBuilderProps} props - Component props
     */
    constructor(props: IBaseReportBuilderProps) {
        super(props);

        this.state = {
            reportConfig: props.reportConfig || this.getDefaultConfig(),
            availableTemplates: props.availableTemplates || ['executive', 'technical', 'marketing', 'financial', 'custom'],
            isBuilding: props.isBuilding || false,
            currentStep: props.currentStep || 1,
            totalSteps: props.totalSteps || 4,
            error: props.error || null
        };
    }

    /**
     * Component lifecycle - load templates
     */
    public override componentDidMount(): void {
        this.loadAvailableTemplates();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IBaseReportBuilderProps): void {
        if (prevProps.reportConfig !== this.props.reportConfig) {
            this.setState({ reportConfig: this.props.reportConfig || this.getDefaultConfig() });
        }
        
        if (prevProps.isBuilding !== this.props.isBuilding) {
            this.setState({ isBuilding: this.props.isBuilding || false });
        }
        
        if (prevProps.currentStep !== this.props.currentStep) {
            this.setState({ currentStep: this.props.currentStep || 1 });
        }
        
        if (prevProps.totalSteps !== this.props.totalSteps) {
            this.setState({ totalSteps: this.props.totalSteps || 4 });
        }
    }

    /**
     * Gets default report configuration
     * @returns {IReportConfig} Default configuration
     */
    private getDefaultConfig = (): IReportConfig => ({
        name: '',
        description: '',
        type: 'summary',
        template: 'executive',
        recipients: [],
        sections: ['overview', 'metrics'],
        formatting: {
            includeCharts: true,
            includeInsights: true,
            includeRecommendations: true,
            dateFormat: 'MM/dd/yyyy',
            numberFormat: 'en-US'
        }
    });

    /**
     * Loads available templates
     */
    private loadAvailableTemplates = async (): Promise<void> => {
        const { reportService, onTemplateSelect } = this.props;
        
        try {
            if (reportService) {
                const templates = await reportService.getAvailableTemplates();
                this.setState({ availableTemplates: templates });
            }
        } catch (error) {
            console.error('Failed to load templates:', error);
        }
    };

    /**
     * Handles template selection
     * @param {ReportTemplateType} template - Selected template
     */
    protected handleTemplateSelect = (template: ReportTemplateType): void => {
        const { onTemplateSelect } = this.props;
        
        this.setState(prevState => ({
            reportConfig: {
                ...prevState.reportConfig,
                template
            }
        }));
        
        if (onTemplateSelect) {
            onTemplateSelect(template);
        }
    };

    /**
     * Handles configuration change
     * @param {Partial<IReportConfig>} config - New configuration
     */
    protected handleConfigChange = (config: Partial<IReportConfig>): void => {
        const { onConfigChange } = this.props;
        
        this.setState(prevState => ({
            reportConfig: {
                ...prevState.reportConfig,
                ...config
            }
        }));
        
        if (onConfigChange) {
            onConfigChange({ ...this.state.reportConfig, ...config });
        }
    };

    /**
     * Handles step change
     * @param {number} step - New step
     */
    protected handleStepChange = (step: number): void => {
        const { onStepChange } = this.props;
        
        this.setState({ currentStep: step });
        
        if (onStepChange) {
            onStepChange(step);
        }
    };

    /**
     * Handles report generation
     */
    protected handleGenerateReport = async (): Promise<void> => {
        const { reportService, onReportGenerated } = this.props;
        const { reportConfig } = this.state;
        
        try {
            this.setState({ isBuilding: true, error: null });
            
            if (reportService) {
                const report = await reportService.generateReport(reportConfig);
                
                this.setState({ isBuilding: false });
                
                if (onReportGenerated) {
                    onReportGenerated(report);
                }
            } else {
                // Mock report generation
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                const mockReport: IReportData = {
                    id: 'mock-report-' + Date.now(),
                    title: reportConfig.name || 'Untitled Report',
                    description: reportConfig.description || '',
                    type: reportConfig.type,
                    template: reportConfig.template,
                    sections: [],
                    metadata: {
                        generatedAt: new Date(),
                        period: {
                            start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
                            end: new Date()
                        },
                        dataSources: ['analytics', 'database'],
                        version: '1.0',
                        author: {
                            name: 'System',
                            email: 'system@example.com',
                            department: 'Analytics'
                        }
                    },
                    content: {
                        summary: 'This is a mock report generated for demonstration purposes.',
                        keyMetrics: [
                            {
                                name: 'Total Users',
                                value: 1234,
                                trend: 'increasing',
                                changePercentage: 0.15
                            }
                        ]
                    }
                };
                
                this.setState({ isBuilding: false });
                
                if (onReportGenerated) {
                    onReportGenerated(mockReport);
                }
            }
            
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to generate report';
            this.setState({
                isBuilding: false,
                error: errorMessage
            });
        }
    };

    /**
     * Renders template gallery
     * @returns {ReactNode} Template gallery component
     */
    protected renderTemplateGallery = (): ReactNode => {
        const { availableTemplates, reportConfig } = this.state;
        const { showTemplatesGallery } = this.props;
        
        if (!showTemplatesGallery) {
            return null;
        }

        const galleryStyles = css`
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
            margin-bottom: 24px;
        `;

        const templateCardStyles = (isSelected: boolean) => css`
            padding: 16px;
            border: 2px solid ${isSelected ? '#007bff' : '#e9ecef'};
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.2s ease;
            background: ${isSelected ? '#f8f9ff' : '#ffffff'};
            
            &:hover {
                border-color: #007bff;
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            }
        `;

        const templateIcons = {
            executive: '📊',
            technical: '🔧',
            marketing: '📈',
            financial: '💰',
            custom: '🎨'
        };

        return (
            <div>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                    Choose Template
                </h3>
                <div className={galleryStyles}>
                    {availableTemplates.map(template => (
                        <div
                            key={template}
                            className={templateCardStyles(reportConfig.template === template)}
                            onClick={() => this.handleTemplateSelect(template)}
                            data-testid={`template-${template}`}
                        >
                            <div style={{ fontSize: '32px', textAlign: 'center', marginBottom: '8px' }}>
                                {templateIcons[template]}
                            </div>
                            <div style={{ fontSize: '14px', fontWeight: 'bold', textAlign: 'center' }}>
                                {template.charAt(0).toUpperCase() + template.slice(1)} Template
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    /**
     * renders configuration form
     * @returns {ReactNode} Configuration form component
     */
    protected renderConfigurationForm = (): ReactNode => {
        const { reportConfig } = this.state;

        const formStyles = css`
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 20px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        `;

        const inputStyles = css`
            padding: 12px;
            border: 1px solid #e9ecef;
            border-radius: 4px;
            font-size: 14px;
            outline: none;
            
            &:focus {
                border-color: #007bff;
                box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
            }
        `;

        const labelStyles = css`
            font-size: 14px;
            font-weight: 500;
            color: #495057;
            margin-bottom: 4px;
        `;

        return (
            <div className={formStyles}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                    Report Configuration
                </h3>
                
                <div>
                    <div className={labelStyles}>Report Name</div>
                    <input
                        type="text"
                        className={inputStyles}
                        placeholder="Enter report name"
                        value={reportConfig.name}
                        onChange={(e) => this.handleConfigChange({ name: e.target.value })}
                    />
                </div>
                
                <div>
                    <div className={labelStyles}>Description</div>
                    <textarea
                        className={inputStyles}
                        placeholder="Enter report description"
                        value={reportConfig.description}
                        onChange={(e) => this.handleConfigChange({ description: e.target.value })}
                        rows={3}
                    />
                </div>
                
                <div>
                    <div className={labelStyles}>Report Type</div>
                    <select
                        className={inputStyles}
                        value={reportConfig.type}
                        onChange={(e) => this.handleConfigChange({ type: e.target.value as ReportType })}
                    >
                        <option value="summary">Summary</option>
                        <option value="detailed">Detailed</option>
                        <option value="trend">Trend</option>
                        <option value="custom">Custom</option>
                    </select>
                </div>
            </div>
        );
    };

    /**
     * Renders progress indicator
     * @returns {ReactNode} Progress indicator component
     */
    protected renderProgressIndicator = (): ReactNode => {
        const { currentStep, totalSteps } = this.state;

        const progressStyles = css`
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
            padding: 16px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        `;

        const stepStyles = (isActive: boolean, isCompleted: boolean) => css`
            display: flex;
            align-items: center;
            gap: 8px;
            color: ${isCompleted ? '#28a745' : isActive ? '#007bff' : '#6c757d'};
            font-weight: ${isActive ? 'bold' : 'normal'};
        `;

        const stepNumberStyles = (isActive: boolean, isCompleted: boolean) => css`
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            background: ${isCompleted ? '#28a745' : isActive ? '#007bff' : '#e9ecef'};
            color: ${isCompleted || isActive ? '#ffffff' : '#6c757d'};
        `;

        const steps = [
            { name: 'Template', step: 1 },
            { name: 'Configure', step: 2 },
            { name: 'Sections', step: 3 },
            { name: 'Generate', step: 4 }
        ];

        return (
            <div className={progressStyles}>
                {steps.map((step, index) => (
                    <div key={step.step} className={stepStyles(step.step === currentStep, step.step < currentStep)}>
                        <div className={stepNumberStyles(step.step === currentStep, step.step < currentStep)}>
                            {step.step < currentStep ? '✓' : step.step}
                        </div>
                        <span>{step.name}</span>
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId, showPreview } = this.props;
        const { currentStep, isBuilding, error } = this.state;

        if (isBuilding) {
            return (
                <div className={className} data-testid={testId}>
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '16px',
                        padding: '40px',
                        background: '#ffffff',
                        border: '1px solid #e9ecef',
                        borderRadius: '8px'
                    }}>
                        <div style={{ fontSize: '48px' }}>📊</div>
                        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>Building Report...</div>
                        <div style={{ color: '#6c757d' }}>Please wait while we generate your report.</div>
                    </div>
                </div>
            );
        }

        if (error) {
            return (
                <div className={className} data-testid={testId}>
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '16px',
                        padding: '40px',
                        background: '#f8d7da',
                        border: '1px solid #f5c6cb',
                        borderRadius: '8px',
                        color: '#721c24'
                    }}>
                        <div style={{ fontSize: '48px' }}>❌</div>
                        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>Error</div>
                        <div>{error}</div>
                    </div>
                </div>
            );
        }

        const containerStyles = css`
            display: flex;
            flex-direction: column;
            gap: 24px;
            padding: 24px;
            background: #f8f9fa;
            border-radius: 8px;
            min-height: 600px;
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={containerStyles}>
                    {this.renderProgressIndicator()}
                    
                    {currentStep === 1 && this.renderTemplateGallery()}
                    {currentStep === 2 && this.renderConfigurationForm()}
                    {currentStep === 3 && (
                        <div style={{ padding: '20px', background: '#ffffff', borderRadius: '8px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                                Report Sections
                            </h3>
                            <div style={{ color: '#6c757d' }}>
                                Section editor will be implemented in interactive component.
                            </div>
                        </div>
                    )}
                    {currentStep === 4 && (
                        <div style={{ padding: '20px', background: '#ffffff', borderRadius: '8px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                                Generate Report
                            </h3>
                            <button
                                style={{
                                    background: '#007bff',
                                    color: '#ffffff',
                                    border: 'none',
                                    padding: '12px 24px',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontSize: '16px'
                                }}
                                onClick={this.handleGenerateReport}
                                type="button"
                            >
                                Generate Report
                            </button>
                        </div>
                    )}
                    
                    {showPreview && currentStep < 4 && (
                        <div style={{ padding: '20px', background: '#ffffff', borderRadius: '8px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                                Preview
                            </h3>
                            <div style={{ color: '#6c757d' }}>
                                Live preview will be implemented in interactive component.
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }
}

export default BaseReportBuilder;

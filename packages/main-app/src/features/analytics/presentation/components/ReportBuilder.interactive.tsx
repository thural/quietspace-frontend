/**
 * Interactive ReportBuilder Component
 * 
 * Extends base report builder with comprehensive interaction patterns
 * for maximum reusability across different report building contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import BaseReportBuilder from './ReportBuilder.base';
import type {
    IInteractiveReportBuilderProps,
    IDragDropItem
} from './interfaces/IReportBuilder.interactive';
import type {
    ReportSectionType,
    ReportTemplateType,
    IReportConfig,
    IReportData
} from './interfaces/IReportBuilder.base';

/**
 * Interactive ReportBuilder class component
 * Extends base builder with interaction handlers
 */
class InteractiveReportBuilder extends PureComponent<IInteractiveReportBuilderProps, {
    selectedSections: ReportSectionType[];
    dragDropItems: IDragDropItem[];
    validationErrors: Array<{
        field: string;
        message: string;
        severity: 'error' | 'warning' | 'info';
    }>;
    buildingProgress: {
        currentStep: number;
        totalSteps: number;
        stepName: string;
        percentage: number;
    };
    autoSaveInterval: NodeJS.Timeout | null;
}> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IInteractiveReportBuilderProps> = {
        enableDragDrop: true,
        reorderableSections: true,
        interactiveCharts: true,
        showLivePreview: true,
        showValidationErrors: true,
        showProgressIndicators: true,
        enableAutoSave: false,
        autoSaveInterval: 30,
        className: '',
        testId: 'report-builder'
    };

    /**
     * Constructor with proper initialization
     * @param {IInteractiveReportBuilderProps} props - Component props
     */
    constructor(props: IInteractiveReportBuilderProps) {
        super(props);

        this.state = {
            selectedSections: props.selectedSections || ['overview', 'metrics'],
            dragDropItems: props.dragDropItems || [],
            validationErrors: props.validationErrors || [],
            buildingProgress: props.buildingProgress || {
                currentStep: 1,
                totalSteps: 4,
                stepName: 'Template Selection',
                percentage: 25
            },
            autoSaveInterval: null
        };
    }

    /**
     * Component lifecycle - setup auto-save
     */
    public override componentDidMount(): void {
        if (this.props.enableAutoSave) {
            this.startAutoSave();
        }
    }

    /**
     * Component lifecycle - cleanup
     */
    public override componentWillUnmount(): void {
        this.stopAutoSave();
    }

    /**
     * Component lifecycle - handle prop changes
     */
    public override componentDidUpdate(prevProps: IInteractiveReportBuilderProps): void {
        if (prevProps.enableAutoSave !== this.props.enableAutoSave) {
            if (this.props.enableAutoSave) {
                this.startAutoSave();
            } else {
                this.stopAutoSave();
            }
        }
    }

    /**
     * Starts auto-save timer
     */
    private startAutoSave = (): void => {
        this.stopAutoSave();

        const interval = setInterval(() => {
            this.handleAutoSave();
        }, (this.props.autoSaveInterval || 30) * 1000);

        this.setState({ autoSaveInterval: interval });
    };

    /**
     * Stops auto-save timer
     */
    private stopAutoSave = (): void => {
        if (this.state.autoSaveInterval) {
            clearInterval(this.state.autoSaveInterval);
            this.setState({ autoSaveInterval: null });
        }
    };

    /**
     * Handles drag start
     * @param {IDragDropItem} item - Dragged item
     */
    protected handleDragStart = (item: IDragDropItem): void => {
        const { onDragStart, enableDragDrop } = this.props;

        if (!enableDragDrop) {
            return;
        }

        this.setState(prevState => ({
            dragDropItems: prevState.dragDropItems.map(dragItem =>
                dragItem.id === item.id
                    ? { ...dragItem, isDragging: true }
                    : dragItem
            )
        }));

        if (onDragStart) {
            onDragStart(item);
        }
    };

    /**
     * Handles drag end
     * @param {IDragDropItem} item - Dragged item
     */
    protected handleDragEnd = (item: IDragDropItem): void => {
        const { onDragEnd, enableDragDrop } = this.props;

        if (!enableDragDrop) {
            return;
        }

        this.setState(prevState => ({
            dragDropItems: prevState.dragDropItems.map(dragItem =>
                dragItem.id === item.id
                    ? { ...dragItem, isDragging: false }
                    : dragItem
            )
        }));

        if (onDragEnd) {
            onDragEnd(item);
        }
    };

    /**
     * Handles drop
     * @param {IDragDropItem} item - Dropped item
     * @param {string} target - Drop target
     */
    protected handleDrop = (item: IDragDropItem, target: string): void => {
        const { onDrop, enableDragDrop } = this.props;

        if (!enableDragDrop) {
            return;
        }

        if (onDrop) {
            onDrop(item, target);
        }

        // Update drag drop items
        this.setState(prevState => ({
            dragDropItems: prevState.dragDropItems.map(dragItem =>
                dragItem.id === item.id
                    ? { ...dragItem, position: { x: 0, y: 0 } }
                    : dragItem
            )
        }));
    };

    /**
     * Handles section addition
     * @param {ReportSectionType} section - Section to add
     */
    protected handleSectionAdd = (section: ReportSectionType): void => {
        const { onSectionAdd } = this.props;

        this.setState(prevState => ({
            selectedSections: [...prevState.selectedSections, section]
        }));

        if (onSectionAdd) {
            onSectionAdd(section);
        }
    };

    /**
     * Handles section removal
     * @param {string} sectionId - Section ID to remove
     */
    protected handleSectionRemove = (sectionId: string): void => {
        const { onSectionRemove } = this.props;

        this.setState(prevState => ({
            selectedSections: prevState.selectedSections.filter(section => section !== sectionId)
        }));

        if (onSectionRemove) {
            onSectionRemove(sectionId);
        }
    };

    /**
     * Handles section reordering
     * @param {number} fromIndex - From index
     * @param {number} toIndex - To index
     */
    protected handleSectionReorder = (fromIndex: number, toIndex: number): void => {
        const { onSectionReorder, reorderableSections } = this.props;

        if (!reorderableSections) {
            return;
        }

        this.setState(prevState => {
            const newSections = [...prevState.selectedSections];
            const [movedSection] = newSections.splice(fromIndex, 1);
            if (movedSection) {
                newSections.splice(toIndex, 0, movedSection);
            }
            return { selectedSections: newSections };
        });

        if (onSectionReorder) {
            onSectionReorder(fromIndex, toIndex);
        }
    };

    /**
     * Handles section configuration
     * @param {string} sectionId - Section ID
     * @param {Record<string, any>} config - Section configuration
     */
    protected handleSectionConfigure = (sectionId: string, config: Record<string, any>): void => {
        const { onSectionConfigure } = this.props;

        if (onSectionConfigure) {
            onSectionConfigure(sectionId, config);
        }
    };

    /**
     * Handles chart addition
     * @param {'line' | 'bar' | 'pie' | 'area'} chartType - Chart type
     */
    protected handleChartAdd = (chartType: 'line' | 'bar' | 'pie' | 'area'): void => {
        const { onChartAdd, interactiveCharts } = this.props;

        if (!interactiveCharts) {
            return;
        }

        if (onChartAdd) {
            onChartAdd(chartType);
        }
    };

    /**
     * Handles chart configuration
     * @param {string} chartId - Chart ID
     * @param {Record<string, any>} config - Chart configuration
     */
    protected handleChartConfigure = (chartId: string, config: Record<string, any>): void => {
        const { onChartConfigure, interactiveCharts } = this.props;

        if (!interactiveCharts) {
            return;
        }

        if (onChartConfigure) {
            onChartConfigure(chartId, config);
        }
    };

    /**
     * Handles chart removal
     * @param {string} chartId - Chart ID
     */
    protected handleChartRemove = (chartId: string): void => {
        const { onChartRemove, interactiveCharts } = this.props;

        if (!interactiveCharts) {
            return;
        }

        if (onChartRemove) {
            onChartRemove(chartId);
        }
    };

    /**
     * Handles validation
     * @param {IReportConfig} config - Configuration to validate
     * @returns {Array<{field: string, message: string, severity: 'error' | 'warning' | 'info'}>} Validation errors
     */
    protected handleValidate = (config: IReportConfig): Array<{
        field: string;
        message: string;
        severity: 'error' | 'warning' | 'info';
    }> => {
        const { onValidate, showValidationErrors } = this.props;

        if (!showValidationErrors) {
            return [];
        }

        const errors: Array<{
            field: string;
            message: string;
            severity: 'error' | 'warning' | 'info';
        }> = [];

        // Validate required fields
        if (!config.name) {
            errors.push({
                field: 'name',
                message: 'Report name is required',
                severity: 'error'
            });
        }

        if (!config.description) {
            errors.push({
                field: 'description',
                message: 'Report description is required',
                severity: 'warning'
            });
        }

        if (config.sections.length === 0) {
            errors.push({
                field: 'sections',
                message: 'At least one section must be selected',
                severity: 'error'
            });
        }

        this.setState({ validationErrors: errors });

        if (onValidate) {
            return onValidate(config);
        }

        return errors;
    };

    /**
     * Handles auto-save
     */
    protected handleAutoSave = (): void => {
        const { onAutoSave, enableAutoSave } = this.props;

        if (!enableAutoSave) {
            return;
        }

        // Get current configuration from base component
        const mockConfig: IReportConfig = {
            name: 'Auto-saved Report',
            description: 'Auto-saved description',
            type: 'summary',
            template: 'executive',
            sections: this.state.selectedSections,
            recipients: []
        };

        if (onAutoSave) {
            onAutoSave(mockConfig);
        }
    };

    /**
     * Handles preview update
     * @param {IReportData} preview - Preview data
     */
    protected handlePreviewUpdate = (preview: IReportData): void => {
        const { onPreviewUpdate, showLivePreview } = this.props;

        if (!showLivePreview) {
            return;
        }

        if (onPreviewUpdate) {
            onPreviewUpdate(preview);
        }
    };

    /**
     * Handles template preview
     * @param {ReportTemplateType} template - Template to preview
     */
    protected handleTemplatePreview = (template: ReportTemplateType): void => {
        const { onTemplatePreview } = this.props;

        if (onTemplatePreview) {
            onTemplatePreview(template);
        }
    };

    /**
     * Renders enhanced sections editor
     * @returns {ReactNode} Enhanced sections editor component
     */
    protected renderEnhancedSectionsEditor = (): ReactNode => {
        const { selectedSections } = this.state;
        const { reorderableSections, showSectionsEditor } = this.props;

        if (!showSectionsEditor) {
            return null;
        }

        const editorStyles = `
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 20px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        `;

        const sectionStyles = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px;
            border: 1px solid #e9ecef;
            border-radius: 4px;
            background: #f8f9fa;
            cursor: ${reorderableSections ? 'move' : 'default'};
        `;

        const availableSections: ReportSectionType[] = [
            'overview', 'metrics', 'charts', 'insights', 'recommendations', 'appendix'
        ];

        return (
            <div style={editorStyles}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                    Report Sections
                </h3>

                <div>
                    <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                        Available Sections:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {availableSections.map(section => (
                            <button
                                key={section}
                                style={{
                                    padding: '8px 12px',
                                    border: '1px solid #007bff',
                                    borderRadius: '4px',
                                    background: selectedSections.includes(section) ? '#007bff' : '#ffffff',
                                    color: selectedSections.includes(section) ? '#ffffff' : '#007bff',
                                    cursor: 'pointer',
                                    fontSize: '12px'
                                }}
                                onClick={() => {
                                    if (selectedSections.includes(section)) {
                                        this.handleSectionRemove(section);
                                    } else {
                                        this.handleSectionAdd(section);
                                    }
                                }}
                                type="button"
                            >
                                {section.charAt(0).toUpperCase() + section.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                        Selected Sections:
                    </div>
                    {selectedSections.length === 0 ? (
                        <div style={{ color: '#6c757d', fontStyle: 'italic' }}>
                            No sections selected
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {selectedSections.map((section, index) => (
                                <div key={section} className={sectionStyles}>
                                    <span>{section.charAt(0).toUpperCase() + section.slice(1)}</span>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {reorderableSections && index > 0 && (
                                            <button
                                                style={{
                                                    padding: '4px 8px',
                                                    border: '1px solid #6c757d',
                                                    borderRadius: '4px',
                                                    background: '#ffffff',
                                                    color: '#6c757d',
                                                    cursor: 'pointer',
                                                    fontSize: '11px'
                                                }}
                                                onClick={() => this.handleSectionReorder(index, index - 1)}
                                                type="button"
                                            >
                                                ↑
                                            </button>
                                        )}
                                        {reorderableSections && index < selectedSections.length - 1 && (
                                            <button
                                                style={{
                                                    padding: '4px 8px',
                                                    border: '1px solid #6c757d',
                                                    borderRadius: '4px',
                                                    background: '#ffffff',
                                                    color: '#6c757d',
                                                    cursor: 'pointer',
                                                    fontSize: '11px'
                                                }}
                                                onClick={() => this.handleSectionReorder(index, index + 1)}
                                                type="button"
                                            >
                                                ↓
                                            </button>
                                        )}
                                        <button
                                            style={{
                                                padding: '4px 8px',
                                                border: '1px solid #dc3545',
                                                borderRadius: '4px',
                                                background: '#ffffff',
                                                color: '#dc3545',
                                                cursor: 'pointer',
                                                fontSize: '11px'
                                            }}
                                            onClick={() => this.handleSectionRemove(section)}
                                            type="button"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Renders validation errors
     * @returns {ReactNode} Validation errors component
     */
    protected renderValidationErrors = (): ReactNode => {
        const { validationErrors } = this.state;
        const { showValidationErrors } = this.props;

        if (!showValidationErrors || validationErrors.length === 0) {
            return null;
        }

        const errorsStyles = `
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 16px;
            background: #f8d7da;
            border: 1px solid #f5c6cb;
            border-radius: 4px;
            margin-bottom: 16px;
        `;

        const errorStyles = (severity: string) => `
            padding: 8px;
            border-radius: 4px;
            background: ${severity === 'error' ? '#dc3545' : severity === 'warning' ? '#ffc107' : '#17a2b8'};
            color: #ffffff;
            font-size: 12px;
        `;

        return (
            <div className={errorsStyles}>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#721c24', marginBottom: '8px' }}>
                    Please fix the following issues:
                </div>
                {validationErrors.map((error, index) => (
                    <div key={index} className={errorStyles(error.severity)}>
                        <strong>{error.field}:</strong> {error.message}
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Renders building progress
     * @returns {ReactNode} Building progress component
     */
    protected renderBuildingProgress = (): ReactNode => {
        const { buildingProgress } = this.state;
        const { showProgressIndicators } = this.props;

        if (!showProgressIndicators) {
            return null;
        }

        const progressStyles = `
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 16px;
            background: #e3f2fd;
            border: 1px solid #bbdefb;
            border-radius: 4px;
            margin-bottom: 16px;
        `;

        const progressBarStyles = `
            width: 100%;
            height: 8px;
            background: #e9ecef;
            border-radius: 4px;
            overflow: hidden;
        `;

        const progressFillStyles = `
            height: 100%;
            background: #2196f3;
            transition: width 0.3s ease;
        `;

        return (
            <div className={progressStyles}>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#1565c0' }}>
                    {buildingProgress.stepName}
                </div>
                <div className={progressBarStyles}>
                    <div
                        className={progressFillStyles}
                        style={{ width: `${buildingProgress.percentage}%` }}
                    />
                </div>
                <div style={{ fontSize: '12px', color: '#1565c0' }}>
                    Step {buildingProgress.currentStep} of {buildingProgress.totalSteps}
                </div>
            </div>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { className, testId, showSectionsEditor, showValidationErrors, showProgressIndicators } = this.props;

        return (
            <div className={className} data-testid={testId}>
                <BaseReportBuilder
                    {...this.props}
                    onConfigChange={(config) => this.handleValidate(config)}
                />

                {showValidationErrors && this.renderValidationErrors()}
                {showProgressIndicators && this.renderBuildingProgress()}
                {showSectionsEditor && this.renderEnhancedSectionsEditor()}
            </div>
        );
    }
}

export default InteractiveReportBuilder;

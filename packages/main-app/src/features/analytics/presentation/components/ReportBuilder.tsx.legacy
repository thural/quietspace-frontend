/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

interface IReportBuilderProps {
  userId: string;
  className?: string;
}

interface IReport {
  id: string;
  name: string;
  description: string;
  type: 'summary' | 'detailed' | 'trend' | 'custom';
  schedule?: {
    frequency: 'daily' | 'weekly' | 'monthly' | 'on_demand';
    time: string;
    timezone: string;
  };
  isActive: boolean;
  lastGenerated?: string;
}

interface IReportBuilderState {
  reports: IReport[];
  isBuilding: boolean;
  selectedTemplate: string;
  reportConfig: {
    name: string;
    description: string;
    type: 'summary' | 'detailed' | 'trend' | 'custom';
    schedule: {
      frequency: 'daily' | 'weekly' | 'monthly' | 'on_demand';
      time: string;
      timezone: string;
    };
    recipients: string[];
    sections: string[];
  };
}

// Mock analytics service
const MockAnalyticsService = {
  generateReportData: () => ({}),
  getReportsByUser: () => []
};

/**
 * Report Builder Component
 */
class ReportBuilder extends PureComponent<IReportBuilderProps, IReportBuilderState> {
  private analyticsService = MockAnalyticsService;

  constructor(props: IReportBuilderProps) {
    super(props);
    this.state = {
      reports: [
        {
          id: 'report-001',
          name: 'Weekly Performance Report',
          description: 'Comprehensive weekly performance metrics and insights',
          type: 'summary',
          schedule: {
            frequency: 'weekly',
            time: '09:00',
            timezone: 'UTC'
          },
          isActive: true,
          lastGenerated: '2024-01-15'
        },
        {
          id: 'report-002',
          name: 'Monthly User Analytics',
          description: 'Detailed user behavior and engagement analysis',
          type: 'detailed',
          schedule: {
            frequency: 'monthly',
            time: '10:00',
            timezone: 'UTC'
          },
          isActive: true,
          lastGenerated: '2024-01-01'
        },
        {
          id: 'report-003',
          name: 'Custom Conversion Funnel',
          description: 'Custom conversion tracking and funnel analysis',
          type: 'custom',
          isActive: false,
          lastGenerated: '2023-12-20'
        }
      ],
      isBuilding: false,
      selectedTemplate: 'summary',
      reportConfig: {
        name: '',
        description: '',
        type: 'summary',
        schedule: {
          frequency: 'weekly',
          time: '09:00',
          timezone: 'UTC'
        },
        recipients: [],
        sections: []
      }
    };
  }

  public override componentDidMount(): void {
    this.loadReports();
  }

  private loadReports = async (): Promise<void> => {
    try {
      const userReports = await this.analyticsService.getReportsByUser();
      this.setState({ reports: userReports });
    } catch (err) {
      console.error('Failed to load reports:', err);
    }
  };

  private handleTemplateChange = (templateId: string): void => {
    this.setState({ selectedTemplate: templateId });
  };

  private handleConfigChange = (field: string, value: any): void => {
    this.setState(prev => ({
      reportConfig: {
        ...prev.reportConfig,
        [field]: value
      }
    }));
  };

  private handleScheduleChange = (field: string, value: any): void => {
    this.setState(prev => ({
      reportConfig: {
        ...prev.reportConfig,
        schedule: {
          ...prev.reportConfig.schedule,
          [field]: value
        }
      }
    }));
  };

  private handleBuildReport = (): void => {
    this.setState({ isBuilding: true });
    // Simulate report building
    setTimeout(() => {
      this.setState({ isBuilding: false });
      console.log('Report built successfully');
    }, 2000);
  };

  public override render(): ReactNode {
    const { className } = this.props;
    const { reports, isBuilding, selectedTemplate, reportConfig } = this.state;

    const reportTemplates = [
      {
        id: 'summary',
        name: 'Executive Summary',
        description: 'High-level overview with key metrics and insights',
        icon: '📊',
        sections: ['Overview', 'Key Metrics', 'Trends', 'Recommendations']
      },
      {
        id: 'detailed',
        name: 'Detailed Analysis',
        description: 'Comprehensive analysis with deep insights and data',
        icon: '📈',
        sections: ['User Analytics', 'Performance Metrics', 'Error Analysis', 'Usage Patterns']
      },
      {
        id: 'trend',
        name: 'Trend Analysis',
        description: 'Historical trends and predictive analytics',
        icon: '📉',
        sections: ['Historical Data', 'Trend Analysis', 'Predictions', 'Comparisons']
      },
      {
        id: 'custom',
        name: 'Custom Report',
        description: 'Build your own custom report with selected metrics',
        icon: '🔧',
        sections: ['Custom Metrics', 'Custom Filters', 'Custom Visualizations']
      }
    ];

    const selectedTemplateData = reportTemplates.find(t => t.id === selectedTemplate);

    return (
      <div className={`report-builder ${className}`}>
        {/* Header */}
        <div className={css`
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e5e7eb;
        `}>
          <div>
            <h2 className={css`
              font-size: 24px;
              font-weight: bold;
              color: #1f2937;
              margin: 0;
            `}>Report Builder</h2>
            <span className={css`
              color: #6b7280;
              font-size: 14px;
            `}>
              Create and schedule custom analytics reports
            </span>
          </div>
        </div>

        {/* Report Configuration */}
        <div className={css`
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 32px;
        `}>
          {/* Template Selection */}
          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 24px;
          `}>
            <h3 className={css`
              font-size: 18px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Report Template</h3>
            <div className={css`
              display: grid;
              gap: 12px;
            `}>
              {reportTemplates.map(template => (
                <div
                  key={template.id}
                  className={css`
                    padding: 16px;
                    border: 2px solid ${selectedTemplate === template.id ? '#3b82f6' : '#e5e7eb'};
                    border-radius: 6px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    
                    &:hover {
                      border-color: #3b82f6;
                      background: #f8fafc;
                    }
                  `}
                  onClick={() => this.handleTemplateChange(template.id)}
                >
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 8px;
                  `}>
                    <span className={css`
                      font-size: 20px;
                    `}>{template.icon}</span>
                    <div className={css`
                      font-weight: 600;
                      color: #1f2937;
                    `}>{template.name}</div>
                  </div>
                  <div className={css`
                    font-size: 14px;
                    color: #6b7280;
                    line-height: 1.4;
                  `}>{template.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Configuration */}
          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 24px;
          `}>
            <h3 className={css`
              font-size: 18px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Configuration</h3>
            
            <div className={css`
              display: grid;
              gap: 16px;
            `}>
              <div>
                <label className={css`
                  display: block;
                  font-size: 14px;
                  font-weight: 500;
                  color: #374151;
                  margin-bottom: 6px;
                `}>Report Name</label>
                <input
                  type="text"
                  value={reportConfig.name}
                  onChange={(e) => this.handleConfigChange('name', e.target.value)}
                  className={css`
                    width: 100%;
                    padding: 8px 12px;
                    border: 1px solid #d1d5db;
                    border-radius: 4px;
                    font-size: 14px;
                    
                    &:focus {
                      outline: none;
                      border-color: #3b82f6;
                      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                    }
                  `}
                  placeholder="Enter report name"
                />
              </div>

              <div>
                <label className={css`
                  display: block;
                  font-size: 14px;
                  font-weight: 500;
                  color: #374151;
                  margin-bottom: 6px;
                `}>Description</label>
                <textarea
                  value={reportConfig.description}
                  onChange={(e) => this.handleConfigChange('description', e.target.value)}
                  className={css`
                    width: 100%;
                    padding: 8px 12px;
                    border: 1px solid #d1d5db;
                    border-radius: 4px;
                    font-size: 14px;
                    resize: vertical;
                    min-height: 80px;
                    
                    &:focus {
                      outline: none;
                      border-color: #3b82f6;
                      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                    }
                  `}
                  placeholder="Enter report description"
                />
              </div>

              <div className={css`
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 12px;
              `}>
                <div>
                  <label className={css`
                    display: block;
                    font-size: 14px;
                    font-weight: 500;
                    color: #374151;
                    margin-bottom: 6px;
                  `}>Frequency</label>
                  <select
                    value={reportConfig.schedule.frequency}
                    onChange={(e) => this.handleScheduleChange('frequency', e.target.value)}
                    className={css`
                      width: 100%;
                      padding: 8px 12px;
                      border: 1px solid #d1d5db;
                      border-radius: 4px;
                      font-size: 14px;
                      
                      &:focus {
                        outline: none;
                        border-color: #3b82f6;
                        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                      }
                    `}
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="on_demand">On Demand</option>
                  </select>
                </div>

                <div>
                  <label className={css`
                    display: block;
                    font-size: 14px;
                    font-weight: 500;
                    color: #374151;
                    margin-bottom: 6px;
                  `}>Time</label>
                  <input
                    type="time"
                    value={reportConfig.schedule.time}
                    onChange={(e) => this.handleScheduleChange('time', e.target.value)}
                    className={css`
                      width: 100%;
                      padding: 8px 12px;
                      border: 1px solid #d1d5db;
                      border-radius: 4px;
                      font-size: 14px;
                      
                      &:focus {
                        outline: none;
                        border-color: #3b82f6;
                        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                      }
                    `}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Template Sections */}
        {selectedTemplateData && (
          <div className={css`
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 24px;
            margin-bottom: 24px;
          `}>
            <h3 className={css`
              font-size: 18px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Report Sections</h3>
            <div className={css`
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 12px;
            `}>
              {selectedTemplateData.sections.map((section, index) => (
                <div
                  key={index}
                  className={css`
                    padding: 12px;
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 4px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}
                >
                  <input
                    type="checkbox"
                    className={css`
                      width: 16px;
                      height: 16px;
                    `}
                  />
                  <span className={css`
                    font-size: 14px;
                    color: #374151;
                  `}>{section}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className={css`
          display: flex;
          gap: 12px;
          margin-bottom: 32px;
        `}>
          <button
            onClick={this.handleBuildReport}
            disabled={isBuilding}
            className={css`
              padding: 10px 20px;
              background: ${isBuilding ? '#9ca3af' : '#3b82f6'};
              color: white;
              border: none;
              border-radius: 6px;
              font-size: 14px;
              font-weight: 500;
              cursor: ${isBuilding ? 'not-allowed' : 'pointer'};
              transition: background-color 0.2s ease;
              
              &:hover:not(:disabled) {
                background: #2563eb;
              }
            `}
          >
            {isBuilding ? '⏳ Building...' : '🏗️ Build Report'}
          </button>
          
          <button
            className={css`
              padding: 10px 20px;
              background: white;
              color: #374151;
              border: 1px solid #d1d5db;
              border-radius: 6px;
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: #f9fafb;
                border-color: #9ca3af;
              }
            `}
          >
            ⏰ Schedule Report
          </button>
          
          <button
            className={css`
              padding: 10px 20px;
              background: white;
              color: #374151;
              border: 1px solid #d1d5db;
              border-radius: 6px;
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: #f9fafb;
                border-color: #9ca3af;
              }
            `}
          >
            👁️ Preview Report
          </button>
          
          <button
            className={css`
              padding: 10px 20px;
              background: white;
              color: #374151;
              border: 1px solid #d1d5db;
              border-radius: 6px;
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              transition: all 0.2s ease;
              
              &:hover {
                background: #f9fafb;
                border-color: #9ca3af;
              }
            `}
          >
            📥 Export Template
          </button>
        </div>

        {/* Existing Reports */}
        {reports.length > 0 && (
          <div>
            <h3 className={css`
              font-size: 20px;
              font-weight: 600;
              color: #1f2937;
              margin: 0 0 16px 0;
            `}>Existing Reports</h3>
            <div className={css`
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
              gap: 16px;
            `}>
              {reports.map(report => (
                <div key={report.id} className={css`
                  background: white;
                  border: 1px solid #e5e7eb;
                  border-radius: 8px;
                  padding: 16px;
                `}>
                  <div className={css`
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 12px;
                  `}>
                    <div className={css`
                      font-weight: 600;
                      color: #1f2937;
                    `}>{report.name}</div>
                    <div className={css`
                      padding: 4px 8px;
                      border-radius: 12px;
                      font-size: 12px;
                      font-weight: 500;
                      background: ${report.isActive ? '#10b981' : '#6b7280'};
                      color: white;
                    `}>
                      {report.isActive ? '🟢 Active' : '⏸️ Inactive'}
                    </div>
                  </div>
                  <div className={css`
                    font-size: 14px;
                    color: #6b7280;
                    margin-bottom: 12px;
                    line-height: 1.4;
                  `}>{report.description}</div>
                  <div className={css`
                    display: flex;
                    gap: 16px;
                    font-size: 12px;
                    color: #6b7280;
                  `}>
                    <span>Type: {report.type}</span>
                    <span>Schedule: {report.schedule?.frequency || 'Manual'}</span>
                    <span>Last run: {report.lastGenerated || 'Never'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default ReportBuilder;

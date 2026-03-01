/** @jsx jsx */
/** @jsxFrag */
import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock components for now - in real implementation these would be actual components
const MockContainer = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={`${css`
    // Container styles
  `} ${className || ''}`}>
    {children}
  </div>
);

const MockTypography = ({ children, type, className }: { 
  children: ReactNode; 
  type?: string; 
  className?: string;
}) => (
  <div className={`${css`
    font-size: ${type === 'h4' || type === 'h5' ? '24px' : type === 'h3' ? '18px' : '14px'};
    font-weight: ${type === 'h4' || type === 'h5' || type === 'h3' ? '600' : '400'};
    color: ${type === 'h4' || type === 'h5' || type === 'h3' ? '#111827' : '#4b5563'};
    margin-bottom: ${type === 'h4' || type === 'h5' || type === 'h3' ? '10px' : '5px'};
  `} ${className || ''}`}>
    {children}
  </div>
);

// Mock chart components
const MockLineChart = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={`${css`
    // Line chart styles
  `} ${className || ''}`}>
    {children}
  </div>
);

const MockResponsiveContainer = ({ children, width, height }: { 
  children: ReactNode; 
  width?: string; 
  height?: number;
}) => (
  <div className={`${css`
    width: ${width || '100%'};
    height: ${height ? `${height}px` : 'auto'};
  `}`}>
    {children}
  </div>
);

// Mock icons
const MockActivityIcon = () => (
  <div className={css`
    font-size: 24px;
    color: #3b82f6;
  `}>📊</div>
);

const MockClockIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #6b7280;
  `}>⏰</div>
);

const MockAlertCircleIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #ef4444;
  `}>⚠️</div>
);

const MockCpuIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #f59e0b;
  `}>💻</div>
);

const MockHardDriveIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #8b5cf6;
  `}>💾</div>
);

const MockWifiIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #06b6d4;
  `}>📶</div>
);

const MockZapIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #ec4899;
  `}>⚡</div>
);

const MockTrendingUpIcon = () => (
  <div className={css`
    font-size: 16px;
    color: #10b981;
  `}>📈</div>
);

// Mock hooks
const mockUseAnalytics = () => ({
  state: { metrics: {} },
  getMetrics: () => ({})
});

interface IPerformanceTrendsProps {
  className?: string;
  timeRange?: '1h' | '24h' | '7d' | '30d';
  showDetails?: boolean;
  refreshInterval?: number;
}

interface IPerformanceData {
  timestamp: string;
  responseTime: number;
  errorRate: number;
  throughput: number;
  cpuUsage: number;
  memoryUsage: number;
  networkLatency: number;
  cacheHitRate: number;
  performanceScore: number;
}

interface IPerformanceAlert {
  type: 'warning' | 'error' | 'info';
  message: string;
  timestamp: string;
  value: number;
  threshold: number;
}

interface IPerformanceTrendsState {
  selectedMetric: string;
  performanceData: IPerformanceData[];
  performanceAlerts: IPerformanceAlert[];
}

/**
 * Performance Trends Class Component
 * 
 * This component displays performance metrics and trends over time,
 * including system health, response times, error rates, and performance scores.
 */
export class PerformanceTrends extends PureComponent<IPerformanceTrendsProps, IPerformanceTrendsState> {
  constructor(props: IPerformanceTrendsProps) {
    super(props);
    
    this.state = {
      selectedMetric: 'responseTime',
      performanceData: [],
      performanceAlerts: []
    };
  }

  public override componentDidMount(): void {
    this.generatePerformanceData();
  }

  public override componentDidUpdate(prevProps: IPerformanceTrendsProps): void {
    if (prevProps.timeRange !== this.props.timeRange) {
      this.generatePerformanceData();
    }
  }

  private setSelectedMetric = (selectedMetric: string): void => {
    this.setState({ selectedMetric });
  };

  private setPerformanceData = (performanceData: IPerformanceData[]): void => {
    this.setState({ performanceData });
  };

  private setPerformanceAlerts = (performanceAlerts: IPerformanceAlert[]): void => {
    this.setState({ performanceAlerts });
  };

  private generatePerformanceData = (): void => {
    const { timeRange = '24h' } = this.props;
    const now = new Date();
    const dataPoints = timeRange === '1h' ? 60 : timeRange === '24h' ? 24 : timeRange === '7d' ? 7 : 30;

    const data = Array.from({ length: dataPoints }, (_, i) => {
      const timestamp = new Date(now.getTime() - (dataPoints - i) * (timeRange === '1h' ? 60000 : timeRange === '24h' ? 3600000 : 86400000));

      return {
        timestamp: timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        responseTime: Math.floor(Math.random() * 500) + 300 + (i % 3 === 0 ? Math.random() * 200 : 0),
        errorRate: Math.random() * 3 + (i % 10 === 0 ? Math.random() * 5 : 0),
        throughput: Math.floor(Math.random() * 100) + 50,
        cpuUsage: Math.random() * 40 + 30,
        memoryUsage: Math.random() * 30 + 60,
        networkLatency: Math.floor(Math.random() * 100) + 20,
        cacheHitRate: Math.random() * 20 + 75,
        performanceScore: Math.floor(Math.random() * 20) + 75
      };
    });

    this.setPerformanceData(data);
    this.generatePerformanceAlerts(data);
  };

  private generatePerformanceAlerts = (performanceData: IPerformanceData[]): void => {
    const alerts: IPerformanceAlert[] = [];
    const latestData = performanceData[performanceData.length - 1];

    if (!latestData) return;

    if (latestData.responseTime > 800) {
      alerts.push({
        type: 'warning',
        message: 'High response time detected',
        timestamp: latestData.timestamp,
        value: latestData.responseTime,
        threshold: 800
      });
    }

    if (latestData.errorRate > 5) {
      alerts.push({
        type: 'error',
        message: 'Error rate above threshold',
        timestamp: latestData.timestamp,
        value: latestData.errorRate,
        threshold: 5
      });
    }

    if (latestData.cacheHitRate < 70) {
      alerts.push({
        type: 'warning',
        message: 'Low cache hit rate',
        timestamp: latestData.timestamp,
        value: latestData.cacheHitRate,
        threshold: 70
      });
    }

    if (latestData.cpuUsage > 80) {
      alerts.push({
        type: 'error',
        message: 'High CPU usage',
        timestamp: latestData.timestamp,
        value: latestData.cpuUsage,
        threshold: 80
      });
    }

    this.setPerformanceAlerts(alerts);
  };

  private getMetricConfigs = () => {
    return {
      responseTime: {
        label: 'Response Time',
        unit: 'ms',
        color: '#3b82f6',
        icon: <MockClockIcon />,
        threshold: 800,
        good: '< 500ms',
        warning: '500-800ms',
        critical: '> 800ms'
      },
      errorRate: {
        label: 'Error Rate',
        unit: '%',
        color: '#ef4444',
        icon: <MockAlertCircleIcon />,
        threshold: 5,
        good: '< 2%',
        warning: '2-5%',
        critical: '> 5%'
      },
      throughput: {
        label: 'Throughput',
        unit: 'req/s',
        color: '#10b981',
        icon: <MockActivityIcon />,
        threshold: 100,
        good: '> 100 req/s',
        warning: '50-100 req/s',
        critical: '< 50 req/s'
      },
      cpuUsage: {
        label: 'CPU Usage',
        unit: '%',
        color: '#f59e0b',
        icon: <MockCpuIcon />,
        threshold: 80,
        good: '< 60%',
        warning: '60-80%',
        critical: '> 80%'
      },
      memoryUsage: {
        label: 'Memory Usage',
        unit: '%',
        color: '#8b5cf6',
        icon: <MockHardDriveIcon />,
        threshold: 85,
        good: '< 70%',
        warning: '70-85%',
        critical: '> 85%'
      },
      networkLatency: {
        label: 'Network Latency',
        unit: 'ms',
        color: '#06b6d4',
        icon: <MockWifiIcon />,
        threshold: 150,
        good: '< 50ms',
        warning: '50-150ms',
        critical: '> 150ms'
      },
      cacheHitRate: {
        label: 'Cache Hit Rate',
        unit: '%',
        color: '#ec4899',
        icon: <MockZapIcon />,
        threshold: 70,
        good: '> 90%',
        warning: '70-90%',
        critical: '< 70%'
      },
      performanceScore: {
        label: 'Performance Score',
        unit: '%',
        color: '#22c55e',
        icon: <MockTrendingUpIcon />,
        threshold: 70,
        good: '> 90%',
        warning: '70-90%',
        critical: '< 70%'
      }
    };
  };

  public override render(): ReactNode {
    const { className = '', timeRange = '24h', showDetails = true } = this.props;
    const { selectedMetric, performanceData, performanceAlerts } = this.state;

    const metricConfigs = this.getMetricConfigs();
    const currentMetric = metricConfigs[selectedMetric as keyof typeof metricConfigs];
    const latestValue = performanceData[performanceData.length - 1]?.[selectedMetric as keyof IPerformanceData] || 0;

    return (
      <MockContainer className={`p-6 bg-white rounded-lg shadow-lg ${className}`}>
        {/* Header */}
        <div className={css`
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            gap: 12px;
          `}>
            <MockActivityIcon />
            <div>
              <MockTypography type="h4">Performance Trends</MockTypography>
              <MockTypography className={css`
                font-size: 14px;
                color: #6b7280;
              `}>
                System performance metrics and health monitoring
              </MockTypography>
            </div>
          </div>

          <div className={css`
            display: flex;
            align-items: center;
            gap: 16px;
          `}>
            {/* Metric Selector */}
            <select
              value={selectedMetric}
              onChange={(e) => this.setSelectedMetric(e.target.value)}
              className={css`
                padding: 8px 12px;
                border: 1px solid #d1d5db;
                border-radius: 8px;
                font-size: 14px;
                outline: none;
                
                &:focus {
                  border-color: #3b82f6;
                  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
                }
              `}
            >
              {Object.entries(metricConfigs).map(([key, config]) => (
                <option key={key} value={key}>{config.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Performance Alerts */}
        {performanceAlerts.length > 0 && (
          <div className={css`
            margin-bottom: 24px;
            space-y: 8px;
          `}>
            {performanceAlerts.map((alert, index) => (
              <div
                key={index}
                className={css`
                  padding: 12px;
                  border-radius: 8px;
                  border: 1px solid;
                  ${alert.type === 'error' ? 'background: #fef2f2; border-color: #fecaca; color: #991b1b;' :
                    alert.type === 'warning' ? 'background: #fffbeb; border-color: #fde68a; color: #92400e;' :
                    'background: #eff6ff; border-color: #bfdbfe; color: #1e40af;'
                  }
                `}
              >
                <div className={css`
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                `}>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}>
                    {alert.type === 'error' ? <MockAlertCircleIcon /> : <MockActivityIcon />}
                    <MockTypography className={css`
                      font-weight: 500;
                    `}>{alert.message}</MockTypography>
                  </div>
                  <div className={css`
                    font-size: 14px;
                  `}>
                    <span className={css`
                      font-weight: 500;
                    `}>{alert.value}</span> / {alert.threshold}
                  </div>
                </div>
                <MockTypography className={css`
                  font-size: 12px;
                  margin-top: 4px;
                `}>{alert.timestamp}</MockTypography>
              </div>
            ))}
          </div>
        )}

        {/* Current Metric Overview */}
        <div className={css`
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 16px;
          margin-bottom: 24px;
        `}>
          {Object.entries(metricConfigs).slice(0, 4).map(([key, config]) => {
            const value = performanceData[performanceData.length - 1]?.[key as keyof IPerformanceData] || 0;
            const isGood = config.good.includes('<') ?
              value < parseInt(config.good.match(/\d+/)![0]) :
              value > parseInt(config.good.match(/\d+/)![0]);

            return (
              <div
                key={key}
                className={css`
                  padding: 16px;
                  border-radius: 8px;
                  border: 1px solid;
                  cursor: pointer;
                  transition: all 0.2s ease;
                  
                  &:hover {
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                  }
                  
                  ${selectedMetric === key ? 'border-color: #3b82f6; background: #eff6ff;' : 'border-color: #e5e7eb;'}
                `}
                onClick={() => this.setSelectedMetric(key)}
              >
                <div className={css`
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  margin-bottom: 8px;
                `}>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: #6b7280;
                  `}>
                    {config.icon}
                    <MockTypography className={css`
                      font-size: 14px;
                    `}>{config.label}</MockTypography>
                  </div>
                  <div className={css`
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    ${isGood ? 'background: #10b981;' : 'background: #f59e0b;'}
                  `} />
                </div>
                <div className={css`
                  display: flex;
                  align-items: baseline;
                  gap: 4px;
                `}>
                  <MockTypography className={css`
                    font-size: 20px;
                    font-weight: bold;
                  `}>{value}</MockTypography>
                  <MockTypography className={css`
                    font-size: 14px;
                    color: #6b7280;
                  `}>{config.unit}</MockTypography>
                </div>
                <MockTypography className={css`
                  font-size: 12px;
                  color: #6b7280;
                  margin-top: 4px;
                `}>{config.good}</MockTypography>
              </div>
            );
          })}
        </div>

        {/* Main Performance Chart */}
        <div className={css`
          background: #f9fafb;
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 24px;
        `}>
          <div className={css`
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 16px;
          `}>
            <MockTypography type="h5" className={css`
              display: flex;
              align-items: center;
              gap: 8px;
            `}>
              {currentMetric.icon}
              <span>{currentMetric.label} Trend</span>
            </MockTypography>
            <div className={css`
              display: flex;
              align-items: center;
              gap: 16px;
              font-size: 14px;
              color: #6b7280;
            `}>
              <span>Current: {latestValue} {currentMetric.unit}</span>
              <span>Threshold: {currentMetric.threshold}{currentMetric.unit}</span>
            </div>
          </div>

          <MockResponsiveContainer width="100%" height={300}>
            <MockLineChart>
              <div className={css`
                // Chart visualization
                height: 100%;
                background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
                border-radius: 4px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #6b7280;
                font-size: 12px;
              `}>
                📈 Performance Chart Data
                {/* Threshold line indicator */}
                <div className={css`
                  position: absolute;
                  top: 20%;
                  width: 100%;
                  height: 1px;
                  background: #ef4444;
                  border-style: dashed;
                `}>
                  Threshold: {currentMetric.threshold}
                </div>
              </div>
            </MockLineChart>
          </MockResponsiveContainer>
        </div>

        {/* System Resources */}
        {showDetails && (
          <div className={css`
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
          `}>
            {/* Resource Usage */}
            <div className={css`
              background: #f9fafb;
              padding: 16px;
              border-radius: 8px;
            `}>
              <MockTypography type="h5" className={css`
                margin-bottom: 16px;
              `}>System Resources</MockTypography>

              <div className={css`
                space-y: 12px;
              `}>
                <div>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 4px;
                  `}>
                    <div className={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                    `}>
                      <MockCpuIcon />
                      <MockTypography className={css`
                        font-size: 14px;
                      `}>CPU Usage</MockTypography>
                    </div>
                    <MockTypography className={css`
                      font-size: 14px;
                      font-weight: 500;
                    `}>
                      {performanceData[performanceData.length - 1]?.cpuUsage || 0}%
                    </MockTypography>
                  </div>
                  <div className={css`
                    width: 100%;
                    background: #e5e7eb;
                    border-radius: 4px;
                    height: 8px;
                  `}>
                    <div
                      className={css`
                        background: #f59e0b;
                        height: 8px;
                        border-radius: 4px;
                      `}
                      style={{ width: `${(performanceData[performanceData.length - 1]?.cpuUsage || 0)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 4px;
                  `}>
                    <div className={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                    `}>
                      <MockHardDriveIcon />
                      <MockTypography className={css`
                        font-size: 14px;
                      `}>Memory Usage</MockTypography>
                    </div>
                    <MockTypography className={css`
                      font-size: 14px;
                      font-weight: 500;
                    `}>
                      {performanceData[performanceData.length - 1]?.memoryUsage || 0}%
                    </MockTypography>
                  </div>
                  <div className={css`
                    width: 100%;
                    background: #e5e7eb;
                    border-radius: 4px;
                    height: 8px;
                  `}>
                    <div
                      className={css`
                        background: #8b5cf6;
                        height: 8px;
                        border-radius: 4px;
                      `}
                      style={{ width: `${(performanceData[performanceData.length - 1]?.memoryUsage || 0)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 4px;
                  `}>
                    <div className={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                    `}>
                      <MockWifiIcon />
                      <MockTypography className={css`
                        font-size: 14px;
                      `}>Network Latency</MockTypography>
                    </div>
                    <MockTypography className={css`
                      font-size: 14px;
                      font-weight: 500;
                    `}>
                      {performanceData[performanceData.length - 1]?.networkLatency || 0} ms
                    </MockTypography>
                  </div>
                  <div className={css`
                    width: 100%;
                    background: #e5e7eb;
                    border-radius: 4px;
                    height: 8px;
                  `}>
                    <div
                      className={css`
                        background: #06b6d4;
                        height: 8px;
                        border-radius: 4px;
                      `}
                      style={{ width: `${Math.min(((performanceData[performanceData.length - 1]?.networkLatency || 0) / 200) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Summary */}
            <div className={css`
              background: #f9fafb;
              padding: 16px;
              border-radius: 8px;
            `}>
              <MockTypography type="h5" className={css`
                margin-bottom: 16px;
              `}>Performance Summary</MockTypography>

              <div className={css`
                space-y: 12px;
              `}>
                <div className={css`
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  padding: 12px;
                  background: white;
                  border-radius: 8px;
                `}>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}>
                    <MockZapIcon />
                    <MockTypography className={css`
                      font-size: 14px;
                    `}>Cache Hit Rate</MockTypography>
                  </div>
                  <MockTypography className={css`
                    font-size: 14px;
                    font-weight: 500;
                  `}>
                    {performanceData[performanceData.length - 1]?.cacheHitRate || 0}%
                  </MockTypography>
                </div>

                <div className={css`
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  padding: 12px;
                  background: white;
                  border-radius: 8px;
                `}>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}>
                    <MockActivityIcon />
                    <MockTypography className={css`
                      font-size: 14px;
                    `}>Throughput</MockTypography>
                  </div>
                  <MockTypography className={css`
                    font-size: 14px;
                    font-weight: 500;
                  `}>
                    {performanceData[performanceData.length - 1]?.throughput || 0} req/s
                  </MockTypography>
                </div>

                <div className={css`
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  padding: 12px;
                  background: white;
                  border-radius: 8px;
                `}>
                  <div className={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}>
                    <MockTrendingUpIcon />
                    <MockTypography className={css`
                      font-size: 14px;
                    `}>Performance Score</MockTypography>
                  </div>
                  <MockTypography className={css`
                    font-size: 14px;
                    font-weight: 500;
                  `}>
                    {performanceData[performanceData.length - 1]?.performanceScore || 0}%
                  </MockTypography>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Performance Recommendations */}
        <div className={css`
          margin-top: 24px;
          padding: 16px;
          background: #eff6ff;
          border-radius: 8px;
        `}>
          <MockTypography type="h5" className={css`
            margin-bottom: 12px;
          `}>Performance Recommendations</MockTypography>
          
          <div className={css`
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            font-size: 14px;
          `}>
            <div className={css`
              display: flex;
              align-items: flex-start;
              gap: 8px;
            `}>
              <MockZapIcon className={css`
                margin-top: 4px;
              `} />
              <div>
                <MockTypography className={css`
                  font-weight: 500;
                `}>Optimize Cache</MockTypography>
                <MockTypography className={css`
                  color: #6b7280;
                `}>Consider increasing cache TTL for frequently accessed data</MockTypography>
              </div>
            </div>

            <div className={css`
              display: flex;
              align-items: flex-start;
              gap: 8px;
            `}>
              <MockCpuIcon className={css`
                margin-top: 4px;
              `} />
              <div>
                <MockTypography className={css`
                  font-weight: 500;
                `}>Monitor CPU Usage</MockTypography>
                <MockTypography className={css`
                  color: #6b7280;
                `}>CPU usage is approaching threshold levels</MockTypography>
              </div>
            </div>

            <div className={css`
              display: flex;
              align-items: flex-start;
              gap: 8px;
            `}>
              <MockClockIcon className={css`
                margin-top: 4px;
              `} />
              <div>
                <MockTypography className={css`
                  font-weight: 500;
                `}>Response Time</MockTypography>
                <MockTypography className={css`
                  color: #6b7280;
                `}>Some requests are taking longer than expected</MockTypography>
              </div>
            </div>

            <div className={css`
              display: flex;
              align-items: flex-start;
              gap: 8px;
            `}>
              <MockActivityIcon className={css`
                margin-top: 4px;
              `} />
              <div>
                <MockTypography className={css`
                  font-weight: 500;
                `}>Scale Resources</MockTypography>
                <MockTypography className={css`
                  color: #6b7280;
                `}>Consider scaling up during peak hours</MockTypography>
              </div>
            </div>
          </div>
        </div>
      </MockContainer>
    );
  }
}

export default PerformanceTrends;

import React, { Component } from 'react';
import { Chart } from './Chart';
import {
  IChartProps,
  IChartDataPoint,
  IChartSeries,
  IChartAxis,
  IChartLegend
} from './interfaces';

/**
 * Chart Container Component
 * 
 * Manages business logic for Chart component including:
 * - Data processing and transformation
 * - Chart rendering and animation
 * - Interactive features (tooltips, legends, selection)
 * - Responsive design and theme integration
 * - Multiple chart type support
 */
export interface IChartContainerProps<T = any> {
  /** Data source */
  data: T[];
  /** Chart type */
  type?: 'line' | 'bar' | 'area' | 'scatter' | 'pie' | 'doughnut';
  /** Chart dimensions */
  width?: number;
  height?: number;
  /** Theme object for token access */
  theme?: any;
  /** Test ID for testing */
  testId?: string;
  /** Chart title */
  title?: string;
  /** Show legend */
  showLegend?: boolean;
  /** Legend position */
  legendPosition?: 'top' | 'bottom' | 'left' | 'right';
  /** Show tooltip */
  showTooltip?: boolean;
  /** Tooltip formatter */
  tooltipFormatter?: (point: IChartDataPoint) => string;
  /** Animation duration */
  animationDuration?: number;
  /** Interactive features */
  interactive?: boolean;
  /** Selection change handler */
  onSelectionChange?: (selectedPoints: IChartDataPoint[]) => void;
  /** Point click handler */
  onPointClick?: (point: IChartDataPoint) => void;
}

export interface IChartContainerState {
  /** Current chart type */
  chartType?: 'line' | 'bar' | 'area' | 'scatter' | 'pie' | 'doughnut';
  /** Selected data points */
  selectedPoints: IChartDataPoint[];
  /** Hovered data point */
  hoveredPoint?: IChartDataPoint;
  /** Loading state */
  loading: boolean;
  /** Error state */
  error?: Error;
}

export class ChartContainer<T = any> extends Component<IChartContainerProps<T>, IChartContainerState> {
  private animationFrame?: number;

  constructor(props: IChartContainerProps<T>) {
    super(props);
    this.state = {
      loading: false,
      selectedPoints: [],
      error: undefined
    };
  }

  componentDidMount(): void {
    this.initializeChart();
  }

  componentDidUpdate(prevProps: IChartContainerProps<T>): void {
    if (prevProps.data !== this.props.data) {
      this.setState({ loading: false, error: undefined });
      this.initializeChart();
    }
  }

  /**
   * Initialize chart
   */
  private initializeChart = (): void => {
    this.setState({ loading: true });

    // Simulate async data loading
    setTimeout(() => {
      this.setState({ loading: false });
    }, 500);
  };

  /**
   * Process data for different chart types
   */
  private processData = (): {
    series: IChartSeries[];
    xAxis?: IChartAxis;
    yAxis?: IChartAxis;
    legend?: IChartLegend;
  } => {
    const { data, type } = this.props;

    switch (type) {
      case 'line':
        return this.processLineData(data);
      case 'bar':
        return this.processBarData(data);
      case 'area':
        return this.processAreaData(data);
      case 'scatter':
        return this.processScatterData(data);
      case 'pie':
        return this.processPieData(data);
      case 'doughnut':
        return this.processDoughnutData(data);
      default:
        return this.processLineData(data);
    }
  };

  /**
   * Process line chart data
   */
  private processLineData = (data: T[]): { series: IChartSeries[]; xAxis?: IChartAxis; yAxis?: IChartAxis; legend?: IChartLegend } => {
    if (data.length === 0) return { series: [], xAxis: undefined, yAxis: undefined, legend: undefined };

    // Group data by x-axis values
    const groupedData: Record<string, T[]> = {};
    const xValues: Set<string | number> = new Set();

    data.forEach(item => {
      const xValue = (item as any).x;
      if (!groupedData[xValue]) {
        groupedData[xValue] = [];
      }
      groupedData[xValue].push(item);
      xValues.add(xValue);
    });

    // Create series
    const series: IChartSeries[] = Object.keys(groupedData).map((xValue, index) => ({
      name: `Series ${index + 1}`,
      data: groupedData[xValue].map(item => ({
        x: (item as any).x || xValue,
        y: (item as any).y,
        label: (item as any).label || `Point ${xValue}`,
        color: (item as any).color,
        ...item
      })),
      color: this.getSeriesColor(index),
      type: 'line'
    }));

    return {
      series,
      xAxis: {
        type: 'category',
        data: Object.keys(groupedData).map(key => key as string)
      },
      yAxis: {
        type: 'value',
        min: Math.min(...data.map(item => (item as any).y)),
        max: Math.max(...data.map(item => (item as any).y))
      },
      legend: {
        position: 'bottom',
        items: series.map(s => ({
          label: s.name,
          color: s.color || '#000000'
        }))
      }
    };
  };

  /**
   * Process bar chart data
   */
  private processBarData = (data: T[]): { series: IChartSeries[]; xAxis?: IChartAxis; yAxis?: IChartAxis; legend?: IChartLegend } => {
    if (data.length === 0) return { series: [], xAxis: undefined, yAxis: undefined, legend: undefined };

    // Group data by category
    const groupedData: Record<string, T[]> = {};
    data.forEach(item => {
      const category = (item as any).category;
      if (!groupedData[category]) {
        groupedData[category] = [];
      }
      groupedData[category].push(item);
    });

    // Create series
    const series: IChartSeries[] = Object.keys(groupedData).map((category, index) => ({
      name: category,
      data: groupedData[category].map(item => ({
        x: (item as any).category || category,
        y: (item as any).value,
        label: (item as any).label || `Item ${category}`,
        color: (item as any).color,
        ...item
      })),
      color: this.getSeriesColor(index),
      type: 'bar'
    }));

    return {
      series,
      xAxis: {
        type: 'category',
        data: Object.keys(groupedData).map(key => key as string)
      },
      yAxis: {
        type: 'value',
        min: Math.min(...data.map(item => (item as any).value)),
        max: Math.max(...data.map(item => (item as any).value))
      },
      legend: {
        position: 'bottom',
        items: series.map(s => ({
          label: s.name,
          color: s.color || '#000000'
        }))
      }
    };
  };

  /**
   * Process area chart data
   */
  private processAreaData = (data: T[]): { series: IChartSeries[]; xAxis?: IChartAxis; yAxis?: IChartAxis; legend?: IChartLegend } => {
    if (data.length === 0) return { series: [], xAxis: undefined, yAxis: undefined, legend: undefined };

    // Similar to line chart but with area fill
    const lineData = this.processLineData(data);
    return {
      ...lineData,
      series: lineData.series.map(s => ({ ...s, type: 'area' }))
    };
  };

  /**
   * Process scatter chart data
   */
  private processScatterData = (data: T[]): { series: IChartSeries[]; xAxis?: IChartAxis; yAxis?: IChartAxis; legend?: IChartLegend } => {
    if (data.length === 0) return { series: [], xAxis: undefined, yAxis: undefined, legend: undefined };

    const series: IChartSeries[] = [{
      name: 'Data Points',
      data: data.map(item => ({
        x: (item as any).x,
        y: (item as any).y,
        label: (item as any).label
      })),
      color: this.getSeriesColor(0),
      type: 'scatter'
    }];

    return {
      series,
      xAxis: {
        type: 'value',
        min: Math.min(...data.map(item => (item as any).x)),
        max: Math.max(...data.map(item => (item as any).x))
      },
      yAxis: {
        type: 'value',
        min: Math.min(...data.map(item => (item as any).y)),
        max: Math.max(...data.map(item => (item as any).y))
      }
    };
  };

  /**
   * Process pie chart data
   */
  private processPieData = (data: T[]): { series: IChartSeries[]; xAxis?: IChartAxis; yAxis?: IChartAxis; legend?: IChartLegend } => {
    if (data.length === 0) return { series: [], xAxis: undefined, yAxis: undefined, legend: undefined };

    // Group data by category
    const groupedData: Record<string, number> = {};
    data.forEach(item => {
      const category = (item as any).category;
      if (!groupedData[category]) {
        groupedData[category] = 0;
      }
      groupedData[category] += (item as any).value;
    });

    const total = Object.values(groupedData).reduce((sum, val) => sum + val, 0);

    // Create series
    const series: IChartSeries[] = Object.keys(groupedData).map((category, index) => {
      const value = groupedData[category];
      const percentage = (value / total) * 100;

      return {
        name: category,
        data: [{ x: category, y: value }],
        color: this.getSeriesColor(index),
        type: 'pie'
      };
    });

    return {
      series,
      legend: {
        position: 'right',
        items: series.map(s => {
          const value = groupedData[s.name];
          const percentage = (value / total) * 100;
          return {
            label: `${s.name} (${percentage.toFixed(1)}%)`,
            color: s.color || '#000000'
          };
        })
      }
    };
  };

  /**
   * Process doughnut chart data
   */
  private processDoughnutData = (data: T[]): { series: IChartSeries[]; xAxis?: IChartAxis; yAxis?: IChartAxis; legend?: IChartLegend } => {
    if (data.length === 0) return { series: [], xAxis: undefined, yAxis: undefined, legend: undefined };

    // Similar to pie chart but with hollow center
    const pieData = this.processPieData(data);
    return {
      ...pieData,
      series: pieData.series.map(s => ({ ...s, type: 'doughnut' }))
    };
  };

  /**
   * Get series color
   */
  private getSeriesColor = (index: number): string => {
    const colors = ['#3B82F4', '#10B981', '#F7464A', '#FF6B6B', '#4CAF50', '#FF9800', '#E91E63', '#9C27B0'];
    return colors[index % colors.length];
  };

  /**
   * Handle point selection
   */
  private handlePointSelection = (selectedPoints: IChartDataPoint[]): void => {
    const { interactive, onSelectionChange } = this.props;

    if (!interactive) return;

    // Update selected points in state
    this.setState({ selectedPoints });

    // Call the external handler if provided
    if (onSelectionChange) {
      onSelectionChange(selectedPoints);
    }
  };

  /**
   * Handle point click
   */
  private handlePointClick = (point: IChartDataPoint): void => {
    const { onPointClick } = this.props;
    onPointClick?.(point);
  };

  /**
   * Handle mouse move for tooltips
   */
  private handleMouseMove = (event: React.MouseEvent<HTMLDivElement>): void => {
    const { showTooltip, tooltipFormatter } = this.props;

    if (!showTooltip) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Find data point at mouse position
    const dataPoint = this.findDataPoint(x, y);

    if (dataPoint && tooltipFormatter) {
      // Show tooltip
      this.setState({ hoveredPoint: dataPoint });
    }
  };

  /**
   * Find data point at position
   */
  private findDataPoint = (x: number, y: number): IChartDataPoint | null => {
    const { data, width, height } = this.props;

    // Simple proximity search (can be enhanced with proper spatial indexing)
    const threshold = 20; // pixels

    for (const item of data) {
      const itemX = (item as any).x;
      const itemY = (item as any).y;
      const distance = Math.sqrt(Math.pow(x - itemX, 2) + Math.pow(y - itemY, 2));

      if (distance < threshold) {
        return {
          x: itemX,
          y: itemY,
          label: (item as any).label,
          color: (item as any).color,
          ...item
        };
      }
    }

    return null;
  };

  /**
   * Render loading state
   */
  private renderLoading = (): React.ReactNode => {
    const { width, height } = this.props;

    return (
      <div style={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: '16px', color: '#666' }}>Loading Chart...</div>
      </div>
    );
  };

  /**
   * Render error state
   */
  private renderError = (): React.ReactNode => {
    const { width, height } = this.props;

    return (
      <div style={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: '16px', color: '#D32F2F' }}>Error loading chart</div>
        <button
          onClick={() => this.setState({ error: undefined })}
          style={{ marginTop: '10px', padding: '8px 16px', fontSize: '14px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Retry
        </button>
      </div>
    );
  };

  render(): React.ReactNode {
    const {
      data,
      type = 'line',
      width = 800,
      height = 400,
      title,
      showLegend = true,
      legendPosition = 'bottom',
      showTooltip = true,
      tooltipFormatter,
      interactive = false,
      theme,
      testId
    } = this.props;

    const { loading, error, selectedPoints, hoveredPoint } = this.state;

    if (loading) {
      return this.renderLoading();
    }

    if (error) {
      return this.renderError();
    }

    const processedData = this.processData();
    const { series, xAxis, yAxis, legend } = processedData;

    return (
      <div data-testid={testId} style={{ width, height }}>
        <Chart
          data={data}
          type={type}
          width={width}
          height={height}
          series={series}
          xAxis={xAxis}
          yAxis={yAxis}
          legend={legend}
          showTooltip={showTooltip}
          tooltipFormatter={tooltipFormatter}
          interactive={interactive}
          onPointClick={this.handlePointClick}
          onSelectionChange={this.handlePointSelection}
          theme={theme}
        />
        {hoveredPoint && showTooltip && tooltipFormatter && (
          <div
            style={{
              position: 'fixed',
              left: typeof hoveredPoint.x === 'number' ? hoveredPoint.x :
                typeof hoveredPoint.x === 'string' ? parseFloat(hoveredPoint.x) :
                  hoveredPoint.x.getTime(),
              top: hoveredPoint.y - 40,
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              color: 'white',
              padding: '8px 12px',
              borderRadius: '4px',
              fontSize: '12px',
              pointerEvents: 'none',
              zIndex: 1000
            }}
          >
            {tooltipFormatter(hoveredPoint)}
          </div>
        )}
      </div>
    );
  }
}

export default ChartContainer;

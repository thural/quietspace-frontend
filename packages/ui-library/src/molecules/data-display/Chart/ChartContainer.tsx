/**
 * Chart Container Component
 * 
 * Enterprise container component that manages chart state and business logic.
 * Handles chart rendering, animations, interactions, and data processing while
 * keeping the Chart component pure and focused on rendering.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Chart, { IChartProps, IChartDataPoint, IChartSeries } from './Chart';

/**
 * Chart Container Props Interface
 */
export interface IChartContainerProps extends Omit<IChartProps, 'mounted' | 'dimensions' | 'selectedPoints' | 'loading' | 'error' | 'onCanvasRef' | 'onContainerRef'> {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
}

/**
 * Chart Container State Interface
 */
export interface IChartContainerState {
  mounted: boolean;
  dimensions: { width: number; height: number };
  selectedPoints: IChartDataPoint[];
  loading: boolean;
  error: Error | null;
}

/**
 * Chart Container Component
 * 
 * Enterprise container component that manages all chart business logic
 * including rendering, animations, interactions, and data processing.
 */
export class ChartContainer extends PureComponent<IChartContainerProps, IChartContainerState> {

  private canvasRef: RefObject<HTMLCanvasElement | null>;
  private containerRef: RefObject<HTMLDivElement | null>;
  private animationFrame: number | null = null;

  static defaultProps: Partial<IChartContainerProps> = {
    type: 'line',
    width: 800,
    height: 400,
    showLegend: true,
    legendPosition: 'bottom',
    showTooltip: true,
    interactive: false,
    className: '',
    testId: 'chart',
  };

  constructor(props: IChartContainerProps) {
    super(props);

    this.canvasRef = createRef<HTMLCanvasElement>();
    this.containerRef = createRef<HTMLDivElement>();

    this.state = {
      mounted: false,
      dimensions: {
        width: props.width || 800,
        height: props.height || 400
      },
      selectedPoints: [],
      loading: false,
      error: null
    };
  }

  /**
   * Component did mount lifecycle
   */
  override componentDidMount(): void {
    this.setState({ mounted: true });
    this.setupChart();
    this.startAnimation();
  }

  /**
   * Component did update lifecycle
   * @param {IChartContainerProps} prevProps - Previous props
   */
  override componentDidUpdate(prevProps: IChartContainerProps): void {
    const { width, height, series } = this.props;
    const { width: prevWidth, height: prevHeight, series: prevSeries } = prevProps;

    if (width !== prevWidth || height !== prevHeight) {
      this.updateDimensions();
    }

    if (series !== prevSeries) {
      this.redrawChart();
    }
  }

  /**
   * Component will unmount lifecycle
   */
  override componentWillUnmount(): void {
    this.cleanup();
  }

  /**
   * Setup chart
   */
  private setupChart = (): void => {
    if (!this.containerRef.current) return;

    // Observe container for resize
    if (window.ResizeObserver) {
      const resizeObserver = new ResizeObserver(this.handleResize);
      resizeObserver.observe(this.containerRef.current);
    }
  };

  /**
   * Handle container resize
   */
  private handleResize = (): void => {
    this.updateDimensions();
  };

  /**
   * Update chart dimensions
   */
  private updateDimensions = (): void => {
    if (!this.containerRef.current) return;

    const { width: propWidth, height: propHeight } = this.props;
    const container = this.containerRef.current;

    const width = propWidth || container.clientWidth || 800;
    const height = propHeight || container.clientHeight || 400;

    this.setState({ dimensions: { width, height } });
  };

  /**
   * Start animation loop
   */
  private startAnimation = (): void => {
    const animate = (): void => {
      this.drawChart();
      this.animationFrame = requestAnimationFrame(animate);
    };
    animate();
  };

  /**
   * Cleanup resources
   */
  private cleanup = (): void => {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
  };

  /**
   * Redraw chart
   */
  private redrawChart = (): void => {
    this.drawChart();
  };

  /**
   * Draw chart based on type and data
   */
  private drawChart = (): void => {
    const canvas = this.canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { series = [], type = 'line' } = this.props;
    const { dimensions } = this.state;

    // Clear canvas
    ctx.clearRect(0, 0, dimensions.width, dimensions.height);

    // Draw based on chart type
    switch (type) {
      case 'line':
        this.drawLineChart(ctx, series);
        break;
      case 'bar':
        this.drawBarChart(ctx, series);
        break;
      case 'area':
        this.drawAreaChart(ctx, series);
        break;
      case 'scatter':
        this.drawScatterChart(ctx, series);
        break;
      case 'pie':
        this.drawPieChart(ctx, series);
        break;
      case 'doughnut':
        this.drawDonutChart(ctx, series);
        break;
      default:
        this.drawLineChart(ctx, series);
    }
  };

  /**
   * Draw line chart
   */
  private drawLineChart = (ctx: CanvasRenderingContext2D, data: IChartSeries[]): void => {
    const { dimensions } = this.state;
    const chartPadding = 40;
    const chartWidth = dimensions.width - chartPadding * 2;
    const chartHeight = dimensions.height - chartPadding * 2;

    data.forEach((series) => {
      if (series.data.length === 0) return;

      ctx.strokeStyle = series.color || '#3b82f6';
      ctx.lineWidth = series.style?.strokeWidth || 2;
      ctx.globalAlpha = series.style?.strokeOpacity || 1;

      ctx.beginPath();
      series.data.forEach((point: IChartDataPoint, index: number) => {
        const x = chartPadding + (index / (series.data.length - 1)) * chartWidth;
        const y = chartPadding + chartHeight - (point.y / 100) * chartHeight; // Normalize to 0-100

        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();

      // Draw data points
      ctx.fillStyle = series.color || '#3b82f6';
      series.data.forEach((point: IChartDataPoint, index: number) => {
        const x = chartPadding + (index / (series.data.length - 1)) * chartWidth;
        const y = chartPadding + chartHeight - (point.y / 100) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
      });
    });

    ctx.globalAlpha = 1;
  };

  /**
   * Draw bar chart
   */
  private drawBarChart = (ctx: CanvasRenderingContext2D, data: IChartSeries[]): void => {
    const { dimensions } = this.state;
    const chartPadding = 40;
    const chartWidth = dimensions.width - chartPadding * 2;
    const chartHeight = dimensions.height - chartPadding * 2;

    const barWidth = chartWidth / (data.length * 2); // Spacing between bars
    const barSpacing = barWidth / 2;

    data.forEach((series: IChartSeries, seriesIndex: number) => {
      if (series.data.length === 0) return;

      ctx.fillStyle = series.color || '#3b82f6';
      ctx.globalAlpha = series.style?.fillOpacity || 1;

      series.data.forEach((point: IChartDataPoint, index: number) => {
        const barHeight = (point.y / 100) * chartHeight;
        const x = chartPadding + (index * (barWidth + barSpacing)) + (seriesIndex * barWidth);
        const y = chartPadding + chartHeight - barHeight;

        ctx.fillRect(x, y, barWidth, barHeight);
      });
    });

    ctx.globalAlpha = 1;
  };

  /**
   * Draw area chart
   */
  private drawAreaChart = (ctx: CanvasRenderingContext2D, data: IChartSeries[]): void => {
    const { dimensions } = this.state;
    const chartPadding = 40;
    const chartWidth = dimensions.width - chartPadding * 2;
    const chartHeight = dimensions.height - chartPadding * 2;

    data.forEach((series) => {
      if (series.data.length === 0) return;

      ctx.fillStyle = series.color || '#3b82f6';
      ctx.globalAlpha = series.style?.fillOpacity || 0.3;

      ctx.beginPath();
      ctx.moveTo(chartPadding, chartPadding + chartHeight);

      series.data.forEach((point: IChartDataPoint, index: number) => {
        const x = chartPadding + (index / (series.data.length - 1)) * chartWidth;
        const y = chartPadding + chartHeight - (point.y / 100) * chartHeight;
        ctx.lineTo(x, y);
      });

      ctx.lineTo(chartPadding + chartWidth, chartPadding + chartHeight);
      ctx.closePath();
      ctx.fill();

      // Draw line on top
      ctx.strokeStyle = series.color || '#3b82f6';
      ctx.lineWidth = series.style?.strokeWidth || 2;
      ctx.globalAlpha = series.style?.strokeOpacity || 1;

      ctx.beginPath();
      series.data.forEach((point: IChartDataPoint, index: number) => {
        const x = chartPadding + (index / (series.data.length - 1)) * chartWidth;
        const y = chartPadding + chartHeight - (point.y / 100) * chartHeight;

        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();
    });

    ctx.globalAlpha = 1;
  };

  /**
   * Draw scatter chart
   */
  private drawScatterChart = (ctx: CanvasRenderingContext2D, data: IChartSeries[]): void => {
    const { dimensions } = this.state;
    const chartPadding = 40;
    const chartWidth = dimensions.width - chartPadding * 2;
    const chartHeight = dimensions.height - chartPadding * 2;

    data.forEach((series) => {
      if (series.data.length === 0) return;

      ctx.fillStyle = series.color || '#3b82f6';
      ctx.globalAlpha = series.style?.fillOpacity || 1;

      series.data.forEach((point: IChartDataPoint) => {
        const x = chartPadding + (point.x / 100) * chartWidth;
        const y = chartPadding + chartHeight - (point.y / 100) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 6, 0, 2 * Math.PI);
        ctx.fill();
      });
    });

    ctx.globalAlpha = 1;
  };

  /**
   * Draw pie chart
   */
  private drawPieChart = (ctx: CanvasRenderingContext2D, data: IChartSeries[]): void => {
    const { dimensions } = this.state;
    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;
    const radius = Math.min(dimensions.width, dimensions.height) / 2 - 40;

    if (data.length === 0 || data[0].data.length === 0) return;

    const series = data[0];
    const total = series.data.reduce((sum: number, point: IChartDataPoint) => sum + point.y, 0);
    let currentAngle = -Math.PI / 2;

    series.data.forEach((point: IChartDataPoint, index: number) => {
      const sliceAngle = (point.y / total) * 2 * Math.PI;

      ctx.fillStyle = point.color || series.color || `hsl(${index * 360 / series.data.length}, 70%, 50%)`;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.closePath();
      ctx.fill();

      currentAngle += sliceAngle;
    });
  };

  /**
   * Draw donut chart
   */
  private drawDonutChart = (ctx: CanvasRenderingContext2D, data: IChartSeries[]): void => {
    const { dimensions } = this.state;
    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;
    const outerRadius = Math.min(dimensions.width, dimensions.height) / 2 - 40;
    const innerRadius = outerRadius * 0.6;

    if (data.length === 0 || data[0].data.length === 0) return;

    const series = data[0];
    const total = series.data.reduce((sum: number, point: IChartDataPoint) => sum + point.y, 0);
    let currentAngle = -Math.PI / 2;

    series.data.forEach((point: IChartDataPoint, index: number) => {
      const sliceAngle = (point.y / total) * 2 * Math.PI;

      ctx.fillStyle = point.color || series.color || `hsl(${index * 360 / series.data.length}, 70%, 50%)`;
      ctx.beginPath();
      ctx.arc(centerX, centerY, outerRadius, currentAngle, currentAngle + sliceAngle);
      ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
      ctx.closePath();
      ctx.fill();

      currentAngle += sliceAngle;
    });
  };

  /**
   * Render Chart container
   */
  override render(): ReactNode {
    const { theme, testId, width, height, ...chartProps } = this.props;
    const { mounted, dimensions, selectedPoints, loading, error } = this.state;

    if (!theme) {
      throw new Error('ChartContainer component requires a theme prop');
    }

    return (
      <Chart
        {...chartProps}
        theme={theme}
        testId={testId}
        mounted={mounted}
        dimensions={dimensions}
        selectedPoints={selectedPoints}
        loading={loading}
        error={error}
        onCanvasRef={(ref: HTMLCanvasElement | null) => { this.canvasRef.current = ref; }}
        onContainerRef={(ref: HTMLDivElement | null) => { this.containerRef.current = ref; }}
      />
    );
  }
}

export default ChartContainer;

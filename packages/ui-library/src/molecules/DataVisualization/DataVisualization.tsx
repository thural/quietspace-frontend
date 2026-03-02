import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type {
  IDataVisualizationProps,
  IDataVisualizationState,
  DataVisualizationSeries,
  DataVisualizationDataPoint,
  DataVisualizationChartType,
  IDataVisualizationChartProps,
  IDataVisualizationLegendProps,
  IDataVisualizationTooltipProps
} from './interfaces/IDataVisualization';
import {
  createDataVisualizationStyles,
  createResponsiveStyles,
  createDataVisualizationAnimations
} from './styles/DataVisualization.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * DataVisualization Component
 * 
 * Enterprise-grade data visualization component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class DataVisualization extends React.PureComponent<IDataVisualizationProps, IDataVisualizationState> {
  static defaultProps: Partial<IDataVisualizationProps> = {
    variant: 'default',
    size: 'md',
    type: 'line',
    animation: 'ease',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading data visualization...',
    width: '100%',
    height: 400,
    aspectRatio: 16 / 9,
    margins: {
      top: 20,
      right: 20,
      bottom: 40,
      left: 60
    },
    legend: {
      visible: true,
      position: 'bottom',
      orientation: 'horizontal'
    },
    tooltip: {
      visible: true,
      position: 'follow'
    },
    grid: {
      horizontal: true,
      vertical: true
    },
    ariaLive: 'polite'
  };

  private chartRef = React.createRef<HTMLDivElement>();
  private tooltipRef = React.createRef<HTMLDivElement>();

  constructor(props: IDataVisualizationProps) {
    super(props);

    this.state = {
      isMounted: false,
      data: props.data || props.defaultValue || [],
      loading: false,
      hoveredDataPoint: undefined,
      hoveredSeries: undefined,
      selectedSeries: []
    };
  }

  /**
   * Component did mount - set up data visualization
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('mousemove', this.handleDocumentMouseMove);
    document.addEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IDataVisualizationProps): void {
    const { data } = this.props;
    const { data: stateData } = this.state;

    if (prevProps.data !== data) {
      this.setState({ data: data || [] });
    }
  }

  /**
   * Component will unmount - clean up data visualization
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('mousemove', this.handleDocumentMouseMove);
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  /**
   * Handle document mouse move
   */
  private handleDocumentMouseMove = (e: MouseEvent): void => {
    // Handle tooltip positioning if needed
    if (this.state.hoveredDataPoint && this.props.tooltip?.position === 'follow') {
      this.updateTooltipPosition(e.clientX, e.clientY);
    }
  };

  /**
   * Handle document keydown
   */
  private handleDocumentKeydown = (e: KeyboardEvent): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    // Escape key clears selection
    if (e.key === 'Escape') {
      this.clearSelection();
    }
  };

  /**
   * Update tooltip position
   */
  private updateTooltipPosition = (x: number, y: number): void => {
    if (this.tooltipRef.current) {
      const tooltip = this.tooltipRef.current;
      const rect = tooltip.getBoundingClientRect();

      tooltip.style.left = `${x - rect.width / 2}px`;
      tooltip.style.top = `${y - rect.height - 10}px`;
    }
  };

  /**
   * Handle data point click
   */
  private handleDataPointClick = (dataPoint: DataVisualizationDataPoint, series?: DataVisualizationSeries): void => {
    const { disabled, readonly, onDataPointClick } = this.props;

    if (disabled || readonly) return;

    onDataPointClick?.(dataPoint, series);
  };

  /**
   * Handle series click
   */
  private handleSeriesClick = (series: DataVisualizationSeries): void => {
    const { disabled, readonly, onSeriesClick } = this.props;

    if (disabled || readonly) return;

    onSeriesClick?.(series);
  };

  /**
   * Handle legend click
   */
  private handleLegendClick = (series: DataVisualizationSeries): void => {
    const { disabled, readonly, onLegendClick } = this.props;

    if (disabled || readonly) return;

    onLegendClick?.(series);
  };

  /**
   * Handle data point hover
   */
  private handleDataPointHover = (dataPoint: DataVisualizationDataPoint, series?: DataVisualizationSeries): void => {
    this.setState({
      hoveredDataPoint: dataPoint,
      hoveredSeries: series
    });
  };

  /**
   * Handle data point leave
   */
  private handleDataPointLeave = (): void => {
    this.setState({
      hoveredDataPoint: undefined,
      hoveredSeries: undefined
    });
  };

  /**
   * Clear selection
   */
  private clearSelection = (): void => {
    this.setState({ selectedSeries: [] });
  };

  /**
   * Get chart dimensions
   */
  private getChartDimensions = (): { width: number; height: number; innerWidth: number; innerHeight: number } => {
    const { width, height, margins, aspectRatio } = this.props;

    const chartWidth = typeof width === 'string' ? 400 : width;
    const chartHeight = typeof height === 'string' ? 400 : height;

    const innerWidth = chartWidth - (margins?.left || 60) - (margins?.right || 20);
    const innerHeight = chartHeight - (margins?.top || 20) - (margins?.bottom || 40);

    return {
      width: chartWidth,
      height: chartHeight,
      innerWidth,
      innerHeight
    };
  };

  /**
   * Render line chart
   */
  private renderLineChart = (chartProps: IDataVisualizationChartProps): ReactNode => {
    const { series, innerWidth, innerHeight } = chartProps;
    const { hoveredDataPoint } = this.state;

    return (
      <svg width={innerWidth} height={innerHeight} className="chart-svg">
        {series.map((s, seriesIndex) => (
          <g key={s.id} className="chart-series">
            {/* Grid lines */}
            {this.props.grid?.horizontal && (
              <g className="chart-grid-lines">
                {[0, 1, 2, 3, 4].map(i => (
                  <line
                    key={i}
                    x1={0}
                    y1={(innerHeight / 4) * i}
                    x2={innerWidth}
                    y2={(innerHeight / 4) * i}
                    className="chart-grid-line"
                  />
                ))}
              </g>
            )}

            {/* Line path */}
            <path
              d={this.generateLinePath(s.data, innerWidth, innerHeight)}
              className="chart-line"
              stroke={s.color || this.props.theme.colors.brand[500]}
              fill="none"
            />

            {/* Data points */}
            {s.data.map((point, pointIndex) => (
              <circle
                key={pointIndex}
                cx={this.getXPosition(point.x, s.data, innerWidth)}
                cy={this.getYPosition(point.y, s.data, innerHeight)}
                r={hoveredDataPoint?.x === point.x && hoveredDataPoint?.y === point.y ? 6 : 4}
                className="chart-point"
                onClick={() => this.handleDataPointClick(point, s)}
                onMouseEnter={() => this.handleDataPointHover(point, s)}
                onMouseLeave={this.handleDataPointLeave}
              />
            ))}
          </g>
        ))}
      </svg>
    );
  };

  /**
   * Render bar chart
   */
  private renderBarChart = (chartProps: IDataVisualizationChartProps): ReactNode => {
    const { series, innerWidth, innerHeight } = chartProps;
    const { hoveredDataPoint } = this.state;

    return (
      <svg width={innerWidth} height={innerHeight} className="chart-svg">
        {series.map((s, seriesIndex) => (
          <g key={s.id} className="chart-series">
            {s.data.map((point, pointIndex) => {
              const barWidth = innerWidth / s.data.length * 0.8;
              const barHeight = (point.y / 100) * innerHeight;
              const x = pointIndex * (innerWidth / s.data.length) + (innerWidth / s.data.length) * 0.1;
              const y = innerHeight - barHeight;

              return (
                <rect
                  key={pointIndex}
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  className="chart-bar"
                  fill={s.color || this.props.theme.colors.brand[500]}
                  onClick={() => this.handleDataPointClick(point, s)}
                  onMouseEnter={() => this.handleDataPointHover(point, s)}
                  onMouseLeave={this.handleDataPointLeave}
                />
              );
            })}
          </g>
        ))}
      </svg>
    );
  };

  /**
   * Render pie chart
   */
  private renderPieChart = (chartProps: IDataVisualizationChartProps): ReactNode => {
    const { series, innerWidth, innerHeight } = chartProps;
    const centerX = innerWidth / 2;
    const centerY = innerHeight / 2;
    const radius = Math.min(innerWidth, innerHeight) / 2 - 20;

    return (
      <svg width={innerWidth} height={innerHeight} className="chart-svg">
        {series.map((s, seriesIndex) => {
          const total = s.data.reduce((sum, point) => sum + (point.y as number), 0);
          let currentAngle = -90;

          return s.data.map((point, pointIndex) => {
            const percentage = (point.y as number) / total;
            const angle = currentAngle + (percentage * 360);
            const endAngle = currentAngle + (percentage * 360);
            const x = centerX + Math.cos((angle * Math.PI) / 180) * radius;
            const y = centerY + Math.sin((angle * Math.PI) / 180) * radius;

            currentAngle = endAngle;

            return (
              <path
                key={`${s.id}-${pointIndex}`}
                d={`M ${centerX} ${centerY} L ${x} ${y} A ${radius} ${radius} 0 ${angle} ${endAngle} Z`}
                className="chart-pie"
                fill={s.color || this.props.theme.colors.brand[500]}
                onClick={() => this.handleDataPointClick(point, s)}
                onMouseEnter={() => this.handleDataPointHover(point, s)}
                onMouseLeave={this.handleDataPointLeave}
              />
            );
          });
        })}
      </svg>
    );
  };

  /**
   * Generate line path
   */
  private generateLinePath = (data: DataVisualizationDataPoint[], width: number, height: number): string => {
    if (data.length === 0) return '';

    const xValues = data.map(d => d.x);
    const xMin = Math.min(...xValues);
    const xMax = Math.max(...xValues);
    const yValues = data.map(d => d.y);
    const yMin = Math.min(...yValues);
    const yMax = Math.max(...yValues);

    return data.map((point, index) => {
      const x = ((point.x - xMin) / (xMax - xMin)) * width;
      const y = height - ((point.y - yMin) / (yMax - yMin)) * height;

      return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    }).join(' ');
  };

  /**
   * Get X position
   */
  private getXPosition = (value: any, data: DataVisualizationDataPoint[], width: number): number => {
    const xValues = data.map(d => d.x);
    const xMin = Math.min(...xValues);
    const xMax = Math.max(...xValues);

    return ((value - xMin) / (xMax - xMin)) * width;
  };

  /**
   * Get Y position
   */
  private getYPosition = (value: number, data: DataVisualizationDataPoint[], height: number): number => {
    const yValues = data.map(d => d.y);
    const yMin = Math.min(...yValues);
    const yMax = Math.max(...yValues);

    return height - ((value - yMin) / (yMax - yMin)) * height;
  };

  /**
   * Render chart
   */
  private renderChart = (chartProps: IDataVisualizationChartProps): ReactNode => {
    const { chartRender } = this.props;

    if (chartRender) {
      return chartRender(chartProps);
    }

    switch (chartProps.type) {
      case 'line':
        return this.renderLineChart(chartProps);
      case 'bar':
        return this.renderBarChart(chartProps);
      case 'pie':
        return this.renderPieChart(chartProps);
      default:
        return <div>Chart type {chartProps.type} not implemented</div>;
    }
  };

  /**
   * Render legend
   */
  private renderLegend = (): ReactNode => {
    const { legend, legendRender } = this.props;
    const { data } = this.state;

    if (!legend?.visible || data.length === 0) return null;

    const legendProps: IDataVisualizationLegendProps = {
      series: data,
      config: legend,
      onSeriesClick: this.handleLegendClick
    };

    if (legendRender) {
      return legendRender(legendProps);
    }

    return (
      <div className="data-viz-legend">
        <div className="legend-title">Legend</div>
        <div className="legend-items">
          {data.map(series => (
            <div
              key={series.id}
              className={`legend-item ${series.visible === false ? 'disabled' : ''}`}
              onClick={() => this.handleLegendClick(series)}
            >
              <div
                className="legend-color"
                style={{ backgroundColor: series.color || this.props.theme.colors.brand[500] }}
              />
              <span className="legend-label">{series.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  /**
   * Render tooltip
   */
  private renderTooltip = (): ReactNode => {
    const { tooltip, tooltipRender } = this.props;
    const { hoveredDataPoint, hoveredSeries } = this.state;

    if (!tooltip?.visible || !hoveredDataPoint) return null;

    const tooltipProps: IDataVisualizationTooltipProps = {
      dataPoint: hoveredDataPoint,
      series: hoveredSeries,
      config: tooltip,
      position: { x: 0, y: 0 }
    };

    if (tooltipRender) {
      return tooltipRender(tooltipProps);
    }

    return (
      <div ref={this.tooltipRef} className="data-viz-tooltip">
        {tooltip.format ? (
          tooltip.format(hoveredDataPoint, hoveredSeries)
        ) : (
          <>
            {hoveredSeries && (
              <div className="tooltip-title">{hoveredSeries.name}</div>
            )}
            <div className="tooltip-content">
              X: {hoveredDataPoint.x}, Y: {hoveredDataPoint.y}
            </div>
          </>
        )}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="data-viz-loading">
        <Container variant="default" className="data-viz-spinner">
          <Text variant="body1">⏳</Text>
        </Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h3" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 DataVisualization Error
        </Text>

        <Text variant="body1" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
          className={css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover {
              background: ${theme.colors.brand[600]};
            }
          `}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      type = 'line',
      animation = 'ease',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      width,
      height,
      aspectRatio,
      margins,
      legend,
      tooltip,
      grid,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, data } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const chartDimensions = this.getChartDimensions();
    const chartProps: IDataVisualizationChartProps = {
      type,
      series: data,
      width: chartDimensions.width,
      height: chartDimensions.height,
      margins,
      grid,
      animation
    };

    const dataVisualizationStyles = createDataVisualizationStyles(theme, {
      variant,
      size,
      type,
      animation,
      bordered,
      disabled,
      loading,
      hasData: data.length > 0,
      hasLegend: legend?.visible,
      hasTooltip: tooltip?.visible
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createDataVisualizationAnimations();

    return (
      <div
        className={css`${dataVisualizationStyles} ${responsiveStyles} ${animations}`}
        role="img"
        aria-label={ariaLabel || 'Data Visualization'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <Container variant="default" className="data-viz-header">
          <Container variant="default" className="data-viz-title">
            <Text variant="h3">{type.charAt(0).toUpperCase() + type.slice(1)} Chart</Text>
          </Container>

          <Container variant="default" className="data-viz-actions">
            <Button
              variant="ghost"
              size="sm"
              theme={theme}
              disabled={disabled || readonly}
              onClick={this.clearSelection}
            >
              <Text variant="body2">Clear Selection</Text>
            </Button>
          </Container>
        </Container>

        <Container variant="default" className="data-viz-content" ref={this.chartRef}>
          {data.length > 0 ? (
            this.renderChart(chartProps)
          ) : (
            <Container variant="default" className="data-viz-empty">
              <Container variant="default" className="data-viz-empty-icon">
                <Text variant="body1">📊</Text>
              </Container>
              <Container variant="default" className="data-viz-empty-text">
                <Text variant="body2">No data available</Text>
              </Container>
            </Container>
          )}

          {this.renderLegend()}
          {this.renderTooltip()}
        </Container>

        <Container variant="default" className="data-viz-footer">
          <Container variant="default" className="data-viz-info">
            <Text variant="caption">{data.length} series, {data.reduce((sum, s) => sum + s.data.length, 0)} data points</Text>
          </Container>

          <Container variant="default" className="data-viz-actions">
            {/* Additional actions can be added here */}
          </Container>
        </Container>
      </div>
    );
  }
}

export default DataVisualization;

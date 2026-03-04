/**
 * Chart Component - Pure UI Component
 * 
 * A pure chart component that renders data visualization without
 * internal state management. All business logic is handled by ChartContainer.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Pure Component Pattern
 */

import React, { PureComponent, ReactNode, createRef, RefObject } from 'react';
import { cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import {
  IChartDataPoint,
  IChartSeries,
  IChartAxis,
  IChartLegend
} from './interfaces';
import {
  createChartContainerStyles,
  createChartCanvasStyles,
  createLoadingOverlayStyles,
  createChartErrorStyles,
  createLegendStyles
} from './styles';

/**
 * Chart component props interface
 */
export interface IChartProps {
  /** Chart data series */
  series?: IChartSeries[];
  /** Chart type */
  type?: 'line' | 'bar' | 'area' | 'scatter' | 'pie' | 'doughnut';
  /** Chart width */
  width?: number;
  /** Chart height */
  height?: number;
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
  /** Interactive mode */
  interactive?: boolean;
  /** Theme tokens object - required for enterprise consistency */
  theme?: ThemeTokens;
  /** Test ID for testing */
  testId?: string;
  /** X axis configuration */
  xAxis?: IChartAxis;
  /** Y axis configuration */
  yAxis?: IChartAxis;
  /** Legend configuration */
  legend?: IChartLegend;
  /** Point click handler */
  onPointClick?: (point: IChartDataPoint) => void;
  /** Selection change handler */
  onSelectionChange?: (points: IChartDataPoint[]) => void;
  /** Hover change handler */
  onHoverChange?: (point: IChartDataPoint | null) => void;
  
  // Container-managed props
  /** Mounted state from container */
  mounted?: boolean;
  /** Chart dimensions from container */
  dimensions?: { width: number; height: number };
  /** Selected points from container */
  selectedPoints?: IChartDataPoint[];
  /** Loading state from container */
  loading?: boolean;
  /** Error state from container */
  error?: Error | null;
  /** Canvas ref handler */
  onCanvasRef?: (ref: HTMLCanvasElement | null) => void;
  /** Container ref handler */
  onContainerRef?: (ref: HTMLDivElement | null) => void;
}

/**
 * Pure Chart Component
 * 
 * Renders chart visualization without internal state management.
 * All business logic is handled by ChartContainer.
 */
class Chart extends PureComponent<IChartProps> {

  static defaultProps: Partial<IChartProps> = {
    type: 'line',
    width: 800,
    height: 400,
    showLegend: true,
    legendPosition: 'bottom',
    showTooltip: true,
    interactive: false,
    mounted: false,
    dimensions: { width: 800, height: 400 },
    selectedPoints: [],
    loading: false,
    error: null,
    testId: 'chart',
  };

  /**
   * Render component
   */
  override render(): ReactNode {
    const {
      series = [],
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
      testId,
      xAxis,
      yAxis,
      legend,
      onPointClick,
      onSelectionChange,
      onHoverChange,
      mounted = false,
      dimensions = { width: 800, height: 400 },
      selectedPoints = [],
      loading = false,
      error = null,
      onCanvasRef,
      onContainerRef,
    } = this.props;

    if (error) {
      return (
        <div className={createChartErrorStyles()} data-testid={testId}>
          <div className="error-message">
            Error rendering chart: {error.message}
          </div>
        </div>
      );
    }

    return (
      <div 
        className={createChartContainerStyles(dimensions.width, dimensions.height)} 
        data-testid={testId}
        ref={onContainerRef}
      >
        <canvas
          className={createChartCanvasStyles()}
          ref={onCanvasRef}
          width={dimensions.width}
          height={dimensions.height}
        />

        {loading && (
          <div className={createLoadingOverlayStyles()}>
            <div className="loading-spinner">Loading...</div>
          </div>
        )}

        {title && (
          <div className="chart-title">{title}</div>
        )}

        {showLegend && legend && (
          <div className={createLegendStyles(legend.position)}>
            {legend.items?.map((item, index) => (
              <div key={index} className="legend-item">
                <div
                  className="legend-color"
                  style={{ backgroundColor: item.color }}
                />
                <span className="legend-label">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {showTooltip && tooltipFormatter && (
          <div className="chart-tooltip">
            {/* Tooltip content will be rendered by container */}
          </div>
        )}
      </div>
    );
  }
}

export default Chart;

/**
 * DataVisualization Component Interface
 * 
 * Enterprise-grade interface for data visualization component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * DataVisualization chart types
 */
export type DataVisualizationChartType = 'line' | 'bar' | 'area' | 'pie' | 'donut' | 'scatter' | 'bubble' | 'radar' | 'polar' | 'gauge';

/**
 * DataVisualization animation types
 */
export type DataVisualizationAnimation = 'none' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear' | 'bounce' | 'elastic';

/**
 * DataVisualization data point interface
 */
export interface DataVisualizationDataPoint {
  /** X-axis value */
  x: number | string | Date;
  /** Y-axis value */
  y: number;
  /** Additional data values */
  [key: string]: any;
}

/**
 * DataVisualization series interface
 */
export interface DataVisualizationSeries {
  /** Series ID */
  id: string;
  /** Series name */
  name: string;
  /** Series data points */
  data: DataVisualizationDataPoint[];
  /** Series color */
  color?: string;
  /** Series type */
  type?: DataVisualizationChartType;
  /** Series is visible */
  visible?: boolean;
  /** Series metadata */
  metadata?: Record<string, any>;
}

/**
 * DataVisualization axis interface
 */
export interface DataVisualizationAxis {
  /** Axis ID */
  id: string;
  /** Axis label */
  label?: string;
  /** Axis type */
  type?: 'category' | 'value' | 'time';
  /** Axis position */
  position?: 'left' | 'right' | 'top' | 'bottom';
  /** Axis is visible */
  visible?: boolean;
  /** Axis min value */
  min?: number;
  /** Axis max value */
  max?: number;
  /** Axis tick count */
  tickCount?: number;
  /** Axis format function */
  format?: (value: any) => string;
}

/**
 * DataVisualization legend interface
 */
export interface DataVisualizationLegend {
  /** Legend is visible */
  visible?: boolean;
  /** Legend position */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** Legend orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Legend format function */
  format?: (series: DataVisualizationSeries) => ReactNode;
}

/**
 * DataVisualization tooltip interface
 */
export interface DataVisualizationTooltip {
  /** Tooltip is visible */
  visible?: boolean;
  /** Tooltip format function */
  format?: (dataPoint: DataVisualizationDataPoint, series?: DataVisualizationSeries) => ReactNode;
  /** Tooltip position */
  position?: 'follow' | 'fixed';
}

/**
 * DataVisualization component props interface
 */
export interface IDataVisualizationProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** DataVisualization variant for visual styling */
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';
  /** DataVisualization size for responsive design */
  size?: ComponentSize;
  /** DataVisualization chart type */
  type?: DataVisualizationChartType;
  /** DataVisualization animation type */
  animation?: DataVisualizationAnimation;
  /** DataVisualization is bordered */
  bordered?: boolean;
  /** DataVisualization is disabled */
  disabled?: boolean;
  /** DataVisualization is readonly */
  readonly?: boolean;
  /** DataVisualization is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Chart data series */
  data?: DataVisualizationSeries[];
  /** Default data series */
  defaultValue?: DataVisualizationSeries[];
  /** Chart width */
  width?: number | string;
  /** Chart height */
  height?: number | string;
  /** Chart aspect ratio */
  aspectRatio?: number;
  /** Chart margins */
  margins?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  /** X-axis configuration */
  xAxis?: DataVisualizationAxis;
  /** Y-axis configuration */
  yAxis?: DataVisualizationAxis;
  /** Legend configuration */
  legend?: DataVisualizationLegend;
  /** Tooltip configuration */
  tooltip?: DataVisualizationTooltip;
  /** Grid lines */
  grid?: {
    horizontal?: boolean;
    vertical?: boolean;
    color?: string;
    strokeDash?: string;
  };
  /** DataVisualization onDataPointClick handler */
  onDataPointClick?: (dataPoint: DataVisualizationDataPoint, series?: DataVisualizationSeries) => void;
  /** DataVisualization onSeriesClick handler */
  onSeriesClick?: (series: DataVisualizationSeries) => void;
  /** DataVisualization onLegendClick handler */
  onLegendClick?: (series: DataVisualizationSeries) => void;
  /** DataVisualization onClick handler */
  onClick?: () => void;
  /** Chart render */
  chartRender?: (props: IDataVisualizationChartProps) => ReactNode;
  /** Legend render */
  legendRender?: (props: IDataVisualizationLegendProps) => ReactNode;
  /** Tooltip render */
  tooltipRender?: (props: IDataVisualizationTooltipProps) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom data visualization ID */
  id?: string;
  /** DataVisualization aria label for accessibility */
  ariaLabel?: string;
  /** DataVisualization aria described by */
  ariaDescribedBy?: string;
  /** DataVisualization aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * DataVisualization chart props interface
 */
export interface IDataVisualizationChartProps {
  /** Chart type */
  type: DataVisualizationChartType;
  /** Chart data series */
  series: DataVisualizationSeries[];
  /** Chart dimensions */
  width: number;
  height: number;
  /** Chart margins */
  margins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  /** X-axis configuration */
  xAxis?: DataVisualizationAxis;
  /** Y-axis configuration */
  yAxis?: DataVisualizationAxis;
  /** Grid configuration */
  grid?: {
    horizontal?: boolean;
    vertical?: boolean;
    color?: string;
    strokeDash?: string;
  };
  /** Animation configuration */
  animation?: DataVisualizationAnimation;
}

/**
 * DataVisualization legend props interface
 */
export interface IDataVisualizationLegendProps {
  /** Legend series */
  series: DataVisualizationSeries[];
  /** Legend configuration */
  config?: DataVisualizationLegend;
  /** Legend on series click handler */
  onSeriesClick?: (series: DataVisualizationSeries) => void;
  /** Legend className */
  className?: string;
}

/**
 * DataVisualization tooltip props interface
 */
export interface IDataVisualizationTooltipProps {
  /** Tooltip data point */
  dataPoint: DataVisualizationDataPoint;
  /** Tooltip series */
  series?: DataVisualizationSeries;
  /** Tooltip configuration */
  config?: DataVisualizationTooltip;
  /** Tooltip position */
  position?: { x: number; y: number };
  /** Tooltip className */
  className?: string;
}

/**
 * DataVisualization style configuration interface
 */
export interface IDataVisualizationStyleConfig {
  /** DataVisualization variant */
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';
  /** DataVisualization size */
  size?: ComponentSize;
  /** DataVisualization chart type */
  type?: DataVisualizationChartType;
  /** DataVisualization animation type */
  animation?: DataVisualizationAnimation;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has data modifier */
  hasData?: boolean;
  /** Has legend modifier */
  hasLegend?: boolean;
  /** Has tooltip modifier */
  hasTooltip?: boolean;
}

/**
 * DataVisualization component state interface
 */
export interface IDataVisualizationState {
  /** Whether data visualization is mounted */
  isMounted: boolean;
  /** Current data series */
  data: DataVisualizationSeries[];
  /** Is loading */
  loading: boolean;
  /** Hovered data point */
  hoveredDataPoint?: DataVisualizationDataPoint;
  /** Hovered series */
  hoveredSeries?: DataVisualizationSeries;
  /** Selected series */
  selectedSeries?: DataVisualizationSeries[];
}

export default IDataVisualizationProps;

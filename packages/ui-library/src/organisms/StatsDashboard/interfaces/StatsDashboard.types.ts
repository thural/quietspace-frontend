/**
 * Stats & Dashboard Components Interfaces
 * 
 * TypeScript interfaces for stats and dashboard components
 * with KPI visualization and responsive layouts.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Stat card types
 */
export type StatCardType = 'default' | 'compact' | 'detailed' | 'minimal';

/**
 * Stat card variants
 */
export type StatCardVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

/**
 * Chart types
 */
export type ChartType = 'line' | 'bar' | 'pie' | 'doughnut' | 'area' | 'scatter' | 'radar';

/**
 * Dashboard layout types
 */
export type DashboardLayout = 'grid' | 'flex' | 'masonry' | 'custom';

/**
 * KPI value interface
 */
export interface KPIValue {
  /** Current value */
  current: number;
  /** Previous value */
  previous?: number;
  /** Change percentage */
  change?: number;
  /** Change direction */
  trend?: 'up' | 'down' | 'neutral';
  /** Formatted value */
  formatted?: string;
  /** Unit label */
  unit?: string;
  /** Target value */
  target?: number;
  /** Target achievement percentage */
  targetAchievement?: number;
}

/**
 * Stat card configuration
 */
export interface StatCardConfig {
  /** Show trend indicator */
  showTrend?: boolean;
  /** Show change percentage */
  showChange?: boolean;
  /** Show sparkline */
  showSparkline?: boolean;
  /** Show icon */
  showIcon?: boolean;
  /** Clickable card */
  clickable?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Error state */
  error?: boolean;
}

/**
 * Chart data point
 */
export interface ChartDataPoint {
  /** X-axis value */
  x: number | string;
  /** Y-axis value */
  y: number;
  /** Label */
  label?: string;
  /** Additional data */
  data?: Record<string, any>;
}

/**
 * Chart configuration
 */
export interface ChartConfig {
  /** Chart type */
  type: ChartType;
  /** Chart height */
  height?: number;
  /** Chart width */
  width?: number;
  /** Show legend */
  showLegend?: boolean;
  /** Show tooltip */
  showTooltip?: boolean;
  /** Show grid */
  showGrid?: boolean;
  /** Animation duration */
  animationDuration?: number;
  /** Responsive breakpoints */
  responsive?: boolean;
  /** Custom colors */
  colors?: string[];
  /** Custom options */
  options?: Record<string, any>;
}

/**
 * Dashboard widget configuration
 */
export interface DashboardWidgetConfig {
  /** Widget ID */
  id: string;
  /** Widget title */
  title?: string;
  /** Widget type */
  type: 'stat' | 'chart' | 'table' | 'list' | 'custom';
  /** Widget size */
  size: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Widget position */
  position?: { row: number; col: number };
  /** Collapsible */
  collapsible?: boolean;
  /** Draggable */
  draggable?: boolean;
  /** Resizable */
  resizable?: boolean;
  /** Minimized state */
  minimized?: boolean;
  /** Custom content */
  content?: ReactNode;
  /** Configuration */
  config?: StatCardConfig | ChartConfig;
}

/**
 * Stat card props
 */
export interface IStatCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Card title */
  title?: string;
  
  /** Card subtitle */
  subtitle?: string;
  
  /** KPI value */
  value: KPIValue;
  
  /** Card variant */
  variant?: StatCardVariant;
  
  /** Card type */
  type?: StatCardType;
  
  /** Card configuration */
  config?: StatCardConfig;
  
  /** Custom icon */
  icon?: ReactNode;
  
  /** Custom trend icon */
  trendIcon?: ReactNode;
  
  /** Custom sparkline data */
  sparklineData?: number[];
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Click handler */
  onClick?: () => void;
}

/**
 * Stat card state
 */
export interface IStatCardState {
  /** Is hovered */
  isHovered: boolean;
  /** Is focused */
  isFocused: boolean;
  /** Is loading */
  isLoading: boolean;
  /** Has error */
  hasError: boolean;
}

/**
 * Chart component props
 */
export interface IChartProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Chart data */
  data: ChartDataPoint[];
  
  /** Chart configuration */
  config: ChartConfig;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Data point click handler */
  onDataPointClick?: (point: ChartDataPoint) => void;
  
  /** Legend click handler */
  onLegendClick?: (item: any) => void;
}

/**
 * Dashboard grid props
 */
export interface IDashboardGridProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Dashboard widgets */
  widgets: DashboardWidgetConfig[];
  
  /** Grid configuration */
  layout?: DashboardLayout;
  
  /** Grid columns */
  columns?: number;
  
  /** Grid gap */
  gap?: 'sm' | 'md' | 'lg';
  
  /** Responsive breakpoints */
  responsive?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Widget reorder handler */
  onWidgetReorder?: (fromIndex: number, toIndex: number) => void;
  
  /** Widget resize handler */
  onWidgetResize?: (widgetId: string, size: { width: number; height: number }) => void;
  
  /** Widget minimize handler */
  onWidgetMinimize?: (widgetId: string, minimized: boolean) => void;
  
  /** Widget remove handler */
  onWidgetRemove?: (widgetId: string) => void;
}

/**
 * Dashboard grid state
 */
export interface IDashboardGridState {
  /** Widget positions */
  widgetPositions: Record<string, { row: number; col: number }>;
  /** Widget sizes */
  widgetSizes: Record<string, { width: number; height: number }>;
  /** Widget states */
  widgetStates: Record<string, { minimized: boolean; loading: boolean }>;
  /** Is dragging */
  isDragging: boolean;
  /** Dragged widget */
  draggedWidget: string | null;
}

/**
 * KPI grid props
 */
export interface IKPIGridProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** KPI items */
  items: Array<{
    id: string;
    title: string;
    value: KPIValue;
    variant?: StatCardVariant;
    icon?: ReactNode;
    config?: StatCardConfig;
  }>;
  
  /** Grid columns */
  columns?: number;
  
  /** Grid gap */
  gap?: 'sm' | 'md' | 'lg';
  
  /** Responsive breakpoints */
  responsive?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item click handler */
  onItemClick?: (item: any) => void;
}

/**
 * Metric display props
 */
export interface IMetricDisplayProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Metric label */
  label: string;
  
  /** Metric value */
  value: KPIValue;
  
  /** Display size */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Display variant */
  variant?: StatCardVariant;
  
  /** Show trend */
  showTrend?: boolean;
  
  /** Show change */
  showChange?: boolean;
  
  /** Show target */
  showTarget?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Click handler */
  onClick?: () => void;
}

/**
 * Stats & Dashboard Components - Organism Components
 * 
 * Enterprise-grade stats and dashboard components with KPI visualization,
 * responsive layouts, and comprehensive widget management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main components
export { default as StatCard } from './StatCard';
export { default as DashboardGrid } from './DashboardGrid';
export { default as KPIGrid } from './KPIGrid';

// Type exports
export type {
  IStatCardProps,
  IStatCardState,
  StatCardType,
  StatCardVariant,
  StatCardConfig,
  KPIValue,
  IKPIGridProps,
  IDashboardGridProps,
  IDashboardGridState,
  DashboardWidgetConfig,
  DashboardLayout,
  ChartType,
  ChartDataPoint,
  ChartConfig,
  IMetricDisplayProps,
  IChartProps
} from './interfaces/StatsDashboard.types';

// Style exports
export {
  createStatCardStyles,
  createKPIValueStyles,
  createChartStyles,
  createDashboardGridStyles,
  createMetricDisplayStyles
} from './styles/StatsDashboard.styles';

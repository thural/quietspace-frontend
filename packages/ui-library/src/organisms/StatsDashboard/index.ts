/**
 * Stats & Dashboard Components - Organism Components
 * 
 * Enterprise-grade stats and dashboard components with KPI visualization,
 * responsive layouts, and comprehensive widget management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Main components - StatCard temporarily disabled due to syntax errors
// export { default as StatCard } from './StatCard';
// export { default as DashboardGrid } from './DashboardGrid'; // Temporarily disabled due to syntax errors
export { default as KPIGrid } from './KPIGrid';

// Extended Stats Components
export { default as ProgressStatCard } from './ProgressStatCard';
export { default as GaugeStatCard } from './GaugeStatCard';
export { default as ComparisonStatCard } from './ComparisonStatCard';
export { default as CircularStatCard } from './CircularStatCard';
export { default as TrendStatCard } from './TrendStatCard';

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

// Extended Type exports
export type {
  IExtendedStatCardProps,
  IProgressStatCardProps,
  IGaugeStatCardProps,
  IComparisonStatCardProps,
  ITrendStatCardProps,
  ICircularStatCardProps,
  IExtendedStatsGridProps,
  ExtendedStatCardType,
  ExtendedStatCardVariant,
  ExtendedStatCardSize,
  ExtendedKPIValue,
  ExtendedStatCardConfig
} from './interfaces/ExtendedStats.types';

// Style exports
export {
  createStatCardStyles,
  createKPIValueStyles,
  createChartStyles,
  createDashboardGridStyles,
  createMetricDisplayStyles
} from './styles/StatsDashboard.styles';

// Extended Style exports
export {
  createExtendedStatCardStyles,
  createProgressStatCardStyles,
  createGaugeStatCardStyles,
  createComparisonStatCardStyles,
  createTrendStatCardStyles,
  createCircularStatCardStyles
} from './styles/ExtendedStats.styles';

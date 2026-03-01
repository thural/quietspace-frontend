/**
 * DataVisualization Component Export - Enterprise Architecture
 * 
 * Clean barrel export for DataVisualization component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './DataVisualization';

// Interface exports
export type {
  IDataVisualizationProps,
  IDataVisualizationStyleConfig,
  IDataVisualizationState,
  DataVisualizationSeries,
  DataVisualizationDataPoint,
  DataVisualizationChartType,
  DataVisualizationAnimation,
  DataVisualizationAxis,
  DataVisualizationLegend,
  DataVisualizationTooltip,
  IDataVisualizationChartProps,
  IDataVisualizationLegendProps,
  IDataVisualizationTooltipProps
} from './interfaces';

// Style exports
export {
  createDataVisualizationStyles,
  createResponsiveStyles,
  createDataVisualizationAnimations
} from './styles';

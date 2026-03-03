/** @jsxImportSource @emotion/css */
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  StatCardType, 
  StatCardVariant,
  ChartType,
  DashboardLayout 
} from '../interfaces/StatsDashboard.types';

/**
 * Creates stat card styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Stat card configuration options
 * @returns {string} CSS class name
 */
export const createStatCardStyles = (
  theme: ThemeTokens,
  options: {
    variant?: StatCardVariant;
    type?: StatCardType;
    size?: 'sm' | 'md' | 'lg';
    clickable?: boolean;
    loading?: boolean;
    error?: boolean;
    hovered?: boolean;
    focused?: boolean;
  } = {}
): string => css`
  /* Stat card container */
  position: relative;
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.lg};
  padding: ${getStatCardPadding(options.type || 'default')};
  transition: all 0.2s ease;
  cursor: ${options.clickable ? 'pointer' : 'default'};
  overflow: hidden;
  
  /* Size variations */
  ${options.size === 'sm' && css`
    padding: ${theme.spacing.md};
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.xl};
  `}
  
  /* Type variations */
  ${options.type === 'compact' && css`
    padding: ${theme.spacing.sm};
    text-align: center;
  `}
  
  ${options.type === 'minimal' && css`
    padding: ${theme.spacing.md};
    border: none;
    background: transparent;
  `}
  
  ${options.type === 'detailed' && css`
    padding: ${theme.spacing.lg};
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  `}
  
  /* Variant styles */
  ${options.variant === 'primary' && css`
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    background: linear-gradient(135deg, ${theme.colors.brand?.['50'] || '#dbeafe'}, ${theme.colors.brand?.['500'] || '#3b82f6'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'secondary' && css`
    background: ${theme.colors.background.secondary};
    border-color: ${theme.colors.border.secondary};
  `}
  
  ${options.variant === 'success' && css`
    border-color: ${theme.colors.semantic?.success || '#10b981'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.success || '#10b981'}20, ${theme.colors.semantic?.success || '#10b981'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'warning' && css`
    border-color: ${theme.colors.semantic?.warning || '#f59e0b'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.warning || '#fef3c7'}, ${theme.colors.semantic?.warning || '#f59e0b'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'danger' && css`
    border-color: ${theme.colors.semantic?.error || '#ef4444'};
    background: linear-gradient(135deg, ${theme.colors.semantic?.error || '#fef2f2'}, ${theme.colors.semantic?.error || '#ef4444'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  ${options.variant === 'info' && css`
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    background: linear-gradient(135deg, ${theme.colors.brand?.['100'] || '#dbeafe'}, ${theme.colors.brand?.['500'] || '#3b82f6'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  /* State styles */
  ${options.loading && css`
    opacity: 0.7;
    pointer-events: none;
  `}
  
  ${options.error && css`
    border-color: ${theme.colors.semantic?.error || '#ef4444'};
    background: ${theme.colors.semantic?.error || '#ef4444'}10;
  `}
  
  ${options.hovered && options.clickable && css`
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  `}
  
  ${options.focused && options.clickable && css`
    outline: 2px solid ${theme.colors.brand?.['500'] || '#3b82f6'};
    outline-offset: 2px;
  `}
`;

/**
 * Creates KPI value styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - KPI value configuration options
 * @returns {string} CSS class name
 */
export const createKPIValueStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    variant?: StatCardVariant;
    showTrend?: boolean;
    showChange?: boolean;
    showTarget?: boolean;
  } = {}
): string => css`
  /* KPI value container */
  display: flex;
  align-items: baseline;
  gap: ${theme.spacing.sm};
  
  /* Value display */
  .kpi-value {
    font-size: ${getKPIValueSize(options.size || 'md')};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${getKPIValueColor(theme, options.variant || 'default')};
    line-height: 1;
  }
  
  /* Trend indicator */
  ${options.showTrend && css`
    .kpi-trend {
      display: flex;
      align-items: center;
      font-size: ${theme.typography.fontSize.sm};
      font-weight: ${theme.typography.fontWeight.medium};
      margin-left: ${theme.spacing.sm};
      
      &.up {
        color: ${theme.colors.semantic?.success || '#10b981'};
      }
      
      &.down {
        color: ${theme.colors.semantic?.error || '#ef4444'};
      }
      
      &.neutral {
        color: ${theme.colors.text.secondary};
      }
    }
  `}
  
  /* Change percentage */
  ${options.showChange && css`
    .kpi-change {
      font-size: ${theme.typography.fontSize.xs};
      font-weight: ${theme.typography.fontWeight.medium};
      margin-left: ${theme.spacing.xs};
      
      &.positive {
        color: ${theme.colors.semantic?.success || '#10b981'};
      }
      
      &.negative {
        color: ${theme.colors.semantic?.error || '#ef4444'};
      }
    }
  `}
  
  /* Target indicator */
  ${options.showTarget && css`
    .kpi-target {
      display: flex;
      align-items: center;
      font-size: ${theme.typography.fontSize.xs};
      color: ${theme.colors.text.secondary};
      margin-left: ${theme.spacing.sm};
    }
  `}
`;

/**
 * Creates chart styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Chart configuration options
 * @returns {string} CSS class name
 */
export const createChartStyles = (
  theme: ThemeTokens,
  options: {
    type?: ChartType;
    height?: number;
    width?: number;
    showGrid?: boolean;
    showLegend?: boolean;
    responsive?: boolean;
  } = {}
): string => css`
  /* Chart container */
  position: relative;
  width: ${options.width || '100%'};
  height: ${options.height || 300}px};
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.md};
  overflow: hidden;
  
  /* Chart canvas */
  .chart-canvas {
    width: 100%;
    height: 100%;
  }
  
  /* Grid styles */
  ${options.showGrid && css`
    .chart-grid {
      stroke: ${theme.colors.border.primary};
      stroke-width: 1;
      stroke-dasharray: 2, 2;
      opacity: 0.3;
    }
  `}
  
  /* Legend styles */
  ${options.showLegend && css`
    .chart-legend {
      display: flex;
      justify-content: center;
      gap: ${theme.spacing.md};
      padding: ${theme.spacing.sm};
      background: ${theme.colors.background.secondary};
      border-top: 1px solid ${theme.colors.border.primary};
      
      .legend-item {
        display: flex;
        align-items: center;
        gap: ${theme.spacing.xs};
        font-size: ${theme.typography.fontSize.sm};
        color: ${theme.colors.text.primary};
        cursor: pointer;
        
        &:hover {
          color: ${theme.colors.brand?.['500'] || '#3b82f6'};
        }
      }
      
      .legend-color {
        width: 12px;
        height: 12px;
        border-radius: 50%;
      }
    }
  `}
`;

/**
 * Creates dashboard grid styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Dashboard grid configuration options
 * @returns {string} CSS class name
 */
export const createDashboardGridStyles = (
  theme: ThemeTokens,
  options: {
    layout?: DashboardLayout;
    columns?: number;
    gap?: 'sm' | 'md' | 'lg';
    responsive?: boolean;
  } = {}
): string => css`
  /* Dashboard grid container */
  display: grid;
  gap: ${getDashboardGridGap(theme, options.gap || 'md')};
  
  /* Layout styles */
  ${options.layout === 'grid' && css`
    grid-template-columns: repeat(${options.columns || 12}, 1fr);
  `}
  
  ${options.layout === 'flex' && css`
    display: flex;
    flex-wrap: wrap;
    gap: ${getDashboardGridGap(theme, options.gap || 'md')};
    
    .dashboard-widget {
      flex: 1 1 calc(${100 / (options.columns || 12)}% - ${getDashboardGridGap(theme, options.gap || 'md')});
      min-width: 0;
    }
  `}
  
  ${options.layout === 'masonry' && css`
    columns: ${options.columns || 4};
    column-gap: ${getDashboardGridGap(theme, options.gap || 'md')};
    
    .dashboard-widget {
      break-inside: avoid;
      margin-bottom: ${getDashboardGridGap(theme, options.gap || 'md')};
    }
  `}
  
  /* Widget styles */
  .dashboard-widget {
    background: ${theme.colors.background.primary};
    border: 1px solid ${theme.colors.border.primary};
    border-radius: ${theme.radius.lg};
    padding: ${theme.spacing.md};
    transition: all 0.3s ease;
    position: relative;
    
    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    &.dragging {
      opacity: 0.5;
      transform: rotate(5deg);
      z-index: 1000;
    }
    
    &.minimized {
      height: 60px;
      overflow: hidden;
    }
    
    .widget-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: ${theme.spacing.sm};
      padding-bottom: ${theme.spacing.sm};
      border-bottom: 1px solid ${theme.colors.border.primary};
      
      .widget-title {
        font-size: ${theme.typography.fontSize.md};
        font-weight: ${theme.typography.fontWeight.semibold};
        color: ${theme.colors.text.primary};
      }
      
      .widget-controls {
        display: flex;
        gap: ${theme.spacing.xs};
        
        .control-button {
          background: none;
          border: none;
          color: ${theme.colors.text.secondary};
          cursor: pointer;
          padding: ${theme.spacing.xs};
          border-radius: ${theme.radius.sm};
          
          &:hover {
            background: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
          }
        }
      }
    }
    
    .widget-content {
      min-height: 200px;
    }
  }
  
  /* Responsive styles */
  ${options.responsive && css`
    @media (max-width: ${theme.breakpoints.sm}) {
      grid-template-columns: 1fr;
      gap: ${theme.spacing.sm};
      
      .dashboard-widget {
        flex: 1 1 100%;
      }
    }
    
    @media (max-width: ${theme.breakpoints.md}) {
      grid-template-columns: repeat(2, 1fr);
      gap: ${theme.spacing.md};
    }
    
    @media (max-width: ${theme.breakpoints.lg}) {
      grid-template-columns: repeat(3, 1fr);
      gap: ${theme.spacing.lg};
    }
  `}
`;

/**
 * Creates metric display styles
 * 
 * @param {ThemeTokens} theme - Theme tokens for styling
 * @param {Object} options - Metric display configuration options
 * @returns {string} CSS class name
 */
export const createMetricDisplayStyles = (
  theme: ThemeTokens,
  options: {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    variant?: StatCardVariant;
    showTrend?: boolean;
    showChange?: boolean;
    showTarget?: boolean;
  } = {}
): string => css`
  /* Metric display container */
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${theme.spacing.sm};
  padding: ${getMetricDisplayPadding(options.size || 'md')};
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.radius.md};
  transition: all 0.2s ease;
  
  /* Size variations */
  ${options.size === 'sm' && css`
    padding: ${theme.spacing.sm};
  `}
  
  ${options.size === 'lg' && css`
    padding: ${theme.spacing.lg};
  `}
  
  ${options.size === 'xl' && css`
    padding: ${theme.spacing.xl};
  `}
  
  /* Variant styles */
  ${options.variant === 'primary' && css`
    border-color: ${theme.colors.brand?.['500'] || '#3b82f6'};
    background: linear-gradient(135deg, ${theme.colors.brand?.['50'] || '#dbeafe'}, ${theme.colors.brand?.['500'] || '#3b82f6'});
    color: ${theme.colors.text.inverse || '#ffffff'};
  `}
  
  /* Hover styles */
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

/* Utility functions */
const getStatCardPadding = (type: StatCardType): string => {
  const paddingMap: Record<StatCardType, string> = {
    default: '1.5rem',
    compact: '1rem',
    minimal: '1rem',
    detailed: '2rem'
  };
  return paddingMap[type] || paddingMap.default;
};

const getKPIValueSize = (size: string): string => {
  const sizeMap: Record<string, string> = {
    sm: '1.5rem',
    md: '2rem',
    lg: '2.5rem',
    xl: '3rem'
  };
  return sizeMap[size] || sizeMap.md;
};

const getKPIValueColor = (theme: ThemeTokens, variant: StatCardVariant): string => {
  const colorMap: Record<StatCardVariant, string> = {
    primary: theme.colors.text.inverse || '#ffffff',
    secondary: theme.colors.text.primary,
    success: theme.colors.text.inverse || '#ffffff',
    warning: theme.colors.text.inverse || '#ffffff',
    danger: theme.colors.text.inverse || '#ffffff',
    info: theme.colors.text.inverse || '#ffffff',
    default: theme.colors.text.primary
  };
  return colorMap[variant] || colorMap.default;
};

const getDashboardGridGap = (theme: ThemeTokens, gap: string): string => {
  const gapMap: Record<string, string> = {
    sm: theme.spacing.sm || '8px',
    md: theme.spacing.md || '16px',
    lg: theme.spacing.lg || '24px'
  };
  return gapMap[gap] || gapMap.md;
};

const getMetricDisplayPadding = (size: string): string => {
  const paddingMap: Record<string, string> = {
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '2.5rem'
  };
  return paddingMap[size] || paddingMap.md;
};

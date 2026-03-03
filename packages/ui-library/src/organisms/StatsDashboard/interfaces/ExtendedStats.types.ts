/**
 * Extended Stats Components Interfaces
 * 
 * TypeScript interfaces for additional stats components to achieve
 * full Mantine UI parity with comprehensive KPI visualization.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Stat card types
 */
export type ExtendedStatCardType = 'default' | 'compact' | 'detailed' | 'minimal' | 'circular' | 'progress' | 'gauge' | 'trend' | 'comparison';

/**
 * Stat card variants
 */
export type ExtendedStatCardVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'gradient';

/**
 * Stat card sizes
 */
export type ExtendedStatCardSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Extended KPI value interface
 */
export interface ExtendedKPIValue {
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
  /** Progress percentage */
  progress?: number;
  /** Gauge value (0-100) */
  gauge?: number;
  /** Comparison values */
  comparison?: {
    value: number;
    label: string;
    color?: string;
  }[];
}

/**
 * Extended stat card configuration
 */
export interface ExtendedStatCardConfig {
  /** Show trend indicator */
  showTrend?: boolean;
  /** Show change percentage */
  showChange?: boolean;
  /** Show sparkline */
  showSparkline?: boolean;
  /** Show icon */
  showIcon?: boolean;
  /** Show progress */
  showProgress?: boolean;
  /** Show gauge */
  showGauge?: boolean;
  /** Show comparison */
  showComparison?: boolean;
  /** Clickable card */
  clickable?: boolean;
  /** Hover effects */
  hoverEffects?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Error state */
  error?: boolean;
  /** Animation */
  animated?: boolean;
}

/**
 * Extended stat card props
 */
export interface IExtendedStatCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Card title */
  title: string;
  
  /** Card subtitle */
  subtitle?: string;
  
  /** KPI value */
  value: ExtendedKPIValue;
  
  /** Card type */
  type?: ExtendedStatCardType;
  
  /** Card variant */
  variant?: ExtendedStatCardVariant;
  
  /** Card size */
  size?: ExtendedStatCardSize;
  
  /** Card configuration */
  config?: ExtendedStatCardConfig;
  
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
 * Progress stat card props
 */
export interface IProgressStatCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Card title */
  title: string;
  
  /** Progress value */
  value: number;
  
  /** Progress maximum */
  max?: number;
  
  /** Progress label */
  label?: string;
  
  /** Progress color */
  color?: string;
  
  /** Show percentage */
  showPercentage?: boolean;
  
  /** Card size */
  size?: ExtendedStatCardSize;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Gauge stat card props
 */
export interface IGaugeStatCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Card title */
  title: string;
  
  /** Gauge value (0-100) */
  value: number;
  
  /** Gauge maximum */
  max?: number;
  
  /** Gauge label */
  label?: string;
  
  /** Gauge color */
  color?: string;
  
  /** Show percentage */
  showPercentage?: boolean;
  
  /** Gauge size */
  size?: ExtendedStatCardSize;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Comparison stat card props
 */
export interface IComparisonStatCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Card title */
  title: string;
  
  /** Comparison items */
  items: Array<{
    label: string;
    value: number;
    color?: string;
    icon?: ReactNode;
  }>;
  
  /** Card size */
  size?: ExtendedStatCardSize;
  
  /** Show icons */
  showIcons?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Trend stat card props
 */
export interface ITrendStatCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Card title */
  title: string;
  
  /** Trend data */
  data: Array<{
    label: string;
    value: number;
    timestamp?: string | Date;
  }>;
  
  /** Trend period */
  period?: string;
  
  /** Card size */
  size?: ExtendedStatCardSize;
  
  /** Show chart */
  showChart?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Circular stat card props
 */
export interface ICircularStatCardProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Card title */
  title: string;
  
  /** Circular value */
  value: number;
  
  /** Circular maximum */
  max?: number;
  
  /** Circular label */
  label?: string;
  
  /** Circular color */
  color?: string;
  
  /** Show percentage */
  showPercentage?: boolean;
  
  /** Card size */
  size?: ExtendedStatCardSize;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
}

/**
 * Stats grid props
 */
export interface IExtendedStatsGridProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Stats items */
  items: Array<{
    id: string;
    title: string;
    value: ExtendedKPIValue;
    type?: ExtendedStatCardType;
    variant?: ExtendedStatCardVariant;
    icon?: ReactNode;
    config?: ExtendedStatCardConfig;
  }>;
  
  /** Grid columns */
  columns?: number;
  
  /** Grid gap */
  gap?: 'xs' | 'sm' | 'md' | 'lg';
  
  /** Responsive breakpoints */
  responsive?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  
  /** Default card type */
  cardType?: ExtendedStatCardType;
  
  /** Default card variant */
  cardVariant?: ExtendedStatCardVariant;
  
  /** Default card size */
  cardSize?: ExtendedStatCardSize;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Item click handler */
  onItemClick?: (item: any) => void;
}

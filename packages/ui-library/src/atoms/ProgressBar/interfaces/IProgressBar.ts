import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Progress Variant
 */
export type ProgressVariant = 'default' | 'success' | 'warning' | 'error';

/**
 * Progress Size
 */
export type ProgressSize = 'sm' | 'md' | 'lg';

/**
 * Progress Shape
 */
export type ProgressShape = 'line' | 'circle' | 'dashboard';

/**
 * ProgressBar Props Interface
 */
export interface IProgressBarProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Progress value (0-100) */
  value?: number;
  
  /** Default value */
  defaultValue?: number;
  
  /** Progress variant */
  variant?: ProgressVariant;
  
  /** Progress size */
  size?: ProgressSize;
  
  /** Progress shape */
  shape?: ProgressShape;
  
  /** Show progress text */
  showText?: boolean;
  
  /** Custom text format */
  format?: (value: number) => string;
  
  /** Progress stroke width */
  strokeWidth?: number;
  
  /** Progress trail color */
  trailColor?: string;
  
  /** Progress stroke color */
  strokeColor?: string | string[];
  
  /** Is animated */
  animated?: boolean;
  
  /** Is striped */
  striped?: boolean;
  
  /** Progress direction (for line shape) */
  direction?: 'ltr' | 'rtl';
  
  /** Circle/dash gap (for circle shape) */
  gapDegree?: number;
  
  /** Circle/dash gap position (for circle shape) */
  gapPosition?: 'top' | 'bottom' | 'left' | 'right';
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** On change handler */
  onChange?: (value: number) => void;
}

/**
 * ProgressBar State Interface
 */
export interface IProgressBarState {
  /** Current loading state */
  isLoading: boolean;
  /** Component mounted state */
  mounted: boolean;
  /** Error state */
  error?: Error | null;
  /** Error info */
  errorInfo?: any;
}

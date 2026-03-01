/**
 * Progress Component Interface
 * 
 * Enterprise-grade interface for progress indicator component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Progress variant types
 */
export type ProgressVariant = 'default' | 'success' | 'error' | 'warning' | 'info';

/**
 * Progress shape types
 */
export type ProgressShape = 'line' | 'circle' | 'semicircle';

/**
 * Progress component props interface
 */
export interface IProgressProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Progress value (0-100) */
  value?: number;
  /** Progress variant for visual styling */
  variant?: ProgressVariant;
  /** Progress size for responsive design */
  size?: ComponentSize;
  /** Progress shape for visual representation */
  shape?: ProgressShape;
  /** Show percentage text */
  showPercentage?: boolean;
  /** Show progress text */
  showText?: boolean;
  /** Custom progress text */
  text?: string;
  /** Progress stroke width */
  strokeWidth?: number;
  /** Progress trail color */
  trailColor?: string;
  /** Progress stroke color */
  strokeColor?: string;
  /** Progress fill color */
  fillColor?: string;
  /** Animated progress */
  animated?: boolean;
  /** Animation duration in milliseconds */
  animationDuration?: number;
  /** Progress is indeterminate */
  indeterminate?: boolean;
  /** Progress is striped */
  striped?: boolean;
  /** Progress is reversed (right-to-left) */
  reversed?: boolean;
  /** Progress is vertical */
  vertical?: boolean;
  /** Progress height */
  height?: string | number;
  /** Progress width */
  width?: string | number;
  /** Progress border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Progress gaps between segments */
  gap?: number;
  /** Progress segments for segmented display */
  segments?: number;
  /** Show progress cap at ends */
  showCap?: boolean;
  /** Progress cap shape */
  capShape?: 'round' | 'square' | 'butt';
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom progress ID */
  id?: string;
  /** Progress aria label for accessibility */
  ariaLabel?: string;
  /** Progress aria described by */
  ariaDescribedBy?: string;
  /** Progress aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
  /** Progress aria valuenow */
  ariaValueNow?: number;
  /** Progress aria valuemax */
  ariaValueMax?: number;
  /** Progress aria valuetext */
  ariaValueText?: string;
}

/**
 * Progress style configuration interface
 */
export interface IProgressStyleConfig {
  /** Progress variant */
  variant?: ProgressVariant;
  /** Progress size */
  size?: ComponentSize;
  /** Progress shape */
  shape?: ProgressShape;
  /** Show percentage modifier */
  showPercentage?: boolean;
  /** Show text modifier */
  showText?: boolean;
  /** Animated modifier */
  animated?: boolean;
  /** Indeterminate modifier */
  indeterminate?: boolean;
  /** Striped modifier */
  striped?: boolean;
  /** Reversed modifier */
  reversed?: boolean;
  /** Vertical modifier */
  vertical?: boolean;
  /** Segments modifier */
  segments?: number;
  /** Show cap modifier */
  showCap?: boolean;
  /** Progress radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Progress gap between segments */
  gap?: number;
}

/**
 * Progress component state interface
 */
export interface IProgressState {
  /** Whether progress is mounted */
  isMounted: boolean;
  /** Whether progress is animating */
  isAnimating: boolean;
  /** Current progress value */
  currentValue: number;
  /** Previous progress value */
  previousValue: number;
  /** Animation frame ID */
  animationFrame: number | null;
}

export default IProgressProps;

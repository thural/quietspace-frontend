/**
 * Grid Component Interfaces
 * 
 * TypeScript interfaces for the Grid system components
 * following enterprise patterns with comprehensive type safety.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Grid column span types (1-12 columns)
 */
export type GridColumnSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * Grid responsive breakpoint types
 */
export type GridBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

/**
 * Grid gap sizes
 */
export type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

/**
 * Grid alignment types
 */
export type GridAlignment = 'start' | 'center' | 'end' | 'stretch';

/**
 * Grid justification types
 */
export type GridJustification = 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';

/**
 * Grid direction types
 */
export type GridDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';

/**
 * Grid wrap types
 */
export type GridWrap = 'nowrap' | 'wrap' | 'wrap-reverse';

/**
 * Responsive column configuration
 */
export interface GridResponsiveColumns {
  xs?: GridColumnSpan;
  sm?: GridColumnSpan;
  md?: GridColumnSpan;
  lg?: GridColumnSpan;
  xl?: GridColumnSpan;
  xxl?: GridColumnSpan;
}

/**
 * Base Grid component props
 */
export interface IGridProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Number of columns (1-12) */
  columns?: GridColumnSpan;
  
  /** Responsive column configuration */
  responsive?: GridResponsiveColumns;
  
  /** Gap between grid items */
  gap?: GridGap;
  
  /** Horizontal alignment */
  align?: GridAlignment;
  
  /** Vertical alignment */
  justify?: GridJustification;
  
  /** Grid direction */
  direction?: GridDirection;
  
  /** Grid wrapping behavior */
  wrap?: GridWrap;
  
  /** Minimum height of grid items */
  minItemHeight?: string;
  
  /** Maximum width of the grid container */
  maxWidth?: string;
  
  /** Whether to use full width */
  fullWidth?: boolean;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Grid items */
  children?: ReactNode;
}

/**
 * Grid Column component props
 */
export interface IGridColumnProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Column span (1-12) */
  span?: GridColumnSpan;
  
  /** Responsive column configuration */
  responsive?: GridResponsiveColumns;
  
  /** Column offset */
  offset?: GridColumnSpan;
  
  /** Column order */
  order?: number;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Column content */
  children?: ReactNode;
}

/**
 * Grid Container component props
 */
export interface IGridContainerProps {
  /** Theme tokens - required for enterprise consistency */
  theme: ThemeTokens;
  
  /** Maximum width of container */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full' | string;
  
  /** Whether container is centered */
  centered?: boolean;
  
  /** Padding around container */
  padding?: GridGap;
  
  /** Custom CSS class name */
  className?: string;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Container content */
  children?: ReactNode;
}

/**
 * Grid System component state
 */
export interface IGridState {
  /** Current breakpoint for responsive behavior */
  currentBreakpoint: GridBreakpoint;
  
  /** Whether grid is in responsive mode */
  isResponsive: boolean;
  
  /** Grid width for calculations */
  gridWidth: number;
}

/**
 * Grid Column component state
 */
export interface IGridColumnState {
  /** Calculated column span based on responsive props */
  calculatedSpan: GridColumnSpan;
  
  /** Calculated offset based on responsive props */
  calculatedOffset: GridColumnSpan;
  
  /** Current breakpoint */
  currentBreakpoint: GridBreakpoint;
}

/**
 * Grid Container component state
 */
export interface IGridContainerState {
  /** Container width */
  containerWidth: number;
  
  /** Whether container is fluid */
  isFluid: boolean;
}

/**
 * Grid system configuration options
 */
export interface IGridSystemConfig {
  /** Default breakpoints */
  breakpoints: Record<GridBreakpoint, number>;
  
  /** Default gap sizes */
  gaps: Record<GridGap, string>;
  
  /** Default container max widths */
  containerMaxWidths: Record<string, string>;
  
  /** Grid system CSS custom properties */
  cssVars: Record<string, string>;
}

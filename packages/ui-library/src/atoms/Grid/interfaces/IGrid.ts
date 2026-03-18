/**
 * Unified Grid Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseGridProps } from './IGrid.base';
import type { IInteractiveGridProps } from './IGrid.interactive';

/**
 * Grid responsive breakpoint types
 */
export type GridBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

/**
 * Unified Grid Component Props - Complete Functionality
 * Combines all atomic interfaces with conflict resolution
 * 
 * PERFECT: Extends all atomic interfaces with conflict resolution
 * - IBaseGridProps: All display functionality
 * - IInteractiveGridProps: All interaction functionality
 * - Conflict resolution: Proper type merging
 */
export interface IGridProps extends
  IBaseGridProps,
  Omit<IInteractiveGridProps, keyof IBaseGridProps> {
  // Inherits ALL display functionality from IBaseGridProps
  // Inherits ALL interaction functionality from IInteractiveGridProps
  // Conflicts resolved with Omit
}

/**
 * Legacy Grid Props Interface - Backward Compatibility
 * Maintains the old interface for existing code
 */
export interface ILegacyGridProps {
  /** Theme tokens - required for enterprise consistency */
  theme: any;

  /** Number of columns (1-12) */
  columns?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

  /** Responsive column configuration */
  responsive?: {
    xs?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    sm?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    md?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    lg?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    xl?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    xxl?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  };

  /** Gap between grid items */
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

  /** Horizontal alignment */
  align?: 'start' | 'center' | 'end' | 'stretch';

  /** Vertical alignment */
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';

  /** Grid direction */
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';

  /** Grid wrapping behavior */
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';

  /** Minimum height of grid items */
  minItemHeight?: string;

  /** Maximum width of grid container */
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
 * Grid State Interface
 */
export interface IGridState {
  /** Current breakpoint for responsive behavior */
  currentBreakpoint: GridBreakpoint;

  /** Whether grid is in responsive mode */
  isResponsive: boolean;

  /** Grid width for calculations */
  gridWidth: number;
}

// Legacy exports for backward compatibility
export type GridProps = ILegacyGridProps;

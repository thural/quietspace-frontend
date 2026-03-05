/**
 * Responsive Pattern Interfaces
 * 
 * Reusable interfaces for common responsive patterns
 * that can be applied across any similar components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { Breakpoint, ComponentSize, ComponentSpacing } from './utility-types';

/**
 * Breakpoint configuration
 */
export interface IBreakpointConfig {
  /** Minimum viewport width */
  min?: number;
  
  /** Maximum viewport width */
  max?: number;
  
  /** Component configuration for this breakpoint */
  config?: any;
}

/**
 * Responsive configuration for any component
 */
export interface IResponsiveConfig {
  /** Configuration for each breakpoint */
  xs?: IBreakpointConfig;
  sm?: IBreakpointConfig;
  md?: IBreakpointConfig;
  lg?: IBreakpointConfig;
  xl?: IBreakpointConfig;
  '2xl'?: IBreakpointConfig;
}

/**
 * Responsive size configuration
 */
export interface IResponsiveSizeConfig {
  /** Size for each breakpoint */
  xs?: ComponentSize;
  sm?: ComponentSize;
  md?: ComponentSize;
  lg?: ComponentSize;
  xl?: ComponentSize;
  '2xl'?: ComponentSize;
}

/**
 * Responsive spacing configuration
 */
export interface IResponsiveSpacingConfig {
  /** Spacing for each breakpoint */
  xs?: ComponentSpacing;
  sm?: ComponentSpacing;
  md?: ComponentSpacing;
  lg?: ComponentSpacing;
  xl?: ComponentSpacing;
  '2xl'?: ComponentSpacing;
}

/**
 * Responsive visibility configuration
 */
export interface IResponsiveVisibilityConfig {
  /** Whether component is visible at each breakpoint */
  xs?: boolean;
  sm?: boolean;
  md?: boolean;
  lg?: boolean;
  xl?: boolean;
  '2xl'?: boolean;
}

/**
 * Responsive layout configuration
 */
export interface IResponsiveLayoutConfig {
  /** Layout type for each breakpoint */
  xs?: 'horizontal' | 'vertical' | 'grid' | 'flex';
  sm?: 'horizontal' | 'vertical' | 'grid' | 'flex';
  md?: 'horizontal' | 'vertical' | 'grid' | 'flex';
  lg?: 'horizontal' | 'vertical' | 'grid' | 'flex';
  xl?: 'horizontal' | 'vertical' | 'grid' | 'flex';
  '2xl'?: 'horizontal' | 'vertical' | 'grid' | 'flex';
}

/**
 * Responsive grid configuration
 */
export interface IResponsiveGridConfig {
  /** Columns for each breakpoint */
  xs?: number | string;
  sm?: number | string;
  md?: number | string;
  lg?: number | string;
  xl?: number | string;
  '2xl'?: number | string;
  
  /** Gap for each breakpoint */
  gap?: IResponsiveSpacingConfig;
  
  /** Auto-fit behavior for each breakpoint */
  autoFit?: {
    xs?: boolean;
    sm?: boolean;
    md?: boolean;
    lg?: boolean;
    xl?: boolean;
    '2xl'?: boolean;
  };
}

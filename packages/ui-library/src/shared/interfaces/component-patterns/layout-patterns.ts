/**
 * Layout Pattern Interfaces
 * 
 * Reusable interfaces for common layout patterns
 * that can be applied across any similar components.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

/**
 * Common layout types used across components
 */
export type LayoutType = 'horizontal' | 'vertical' | 'grid' | 'flex' | 'stack';

/**
 * Common spacing values
 */
export type ComponentSpacing = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Common component sizes
 */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Base layout configuration
 */
export interface ILayoutConfig {
  /** Layout direction/type */
  layout?: LayoutType;
  
  /** Spacing between items */
  spacing?: ComponentSpacing;
  
  /** Alignment of items */
  align?: 'start' | 'center' | 'end' | 'stretch';
  
  /** Justification of items */
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  
  /** Whether to wrap items */
  wrap?: boolean;
}

/**
 * Grid configuration for any component that needs grid layout
 */
export interface IGridConfig extends ILayoutConfig {
  /** Number of columns in the grid */
  columns?: number | string;
  
  /** Minimum column width for responsive grid */
  minColumnWidth?: number;
  
  /** Maximum number of columns */
  maxColumns?: number;
  
  /** Gap between grid items */
  gap?: ComponentSpacing;
  
  /** Grid auto-fit behavior */
  autoFit?: boolean;
  
  /** Grid template areas for complex layouts */
  templateAreas?: string[];
  
  /** Responsive breakpoints */
  responsive?: {
    sm?: Partial<IGridConfig>;
    md?: Partial<IGridConfig>;
    lg?: Partial<IGridConfig>;
    xl?: Partial<IGridConfig>;
  };
}

/**
 * Flex configuration for any component that needs flex layout
 */
export interface IFlexConfig extends ILayoutConfig {
  /** Flex direction */
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  
  /** Flex wrap behavior */
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  
  /** Flex grow factor */
  grow?: number;
  
  /** Flex shrink factor */
  shrink?: number;
  
  /** Flex basis */
  basis?: string | number;
}

/**
 * Container configuration for any component that needs container properties
 */
export interface IContainerConfig {
  /** Maximum width of container */
  maxWidth?: string | number;
  
  /** Padding of container */
  padding?: ComponentSpacing;
  
  /** Whether container is fluid */
  fluid?: boolean;
  
  /** Whether to center container */
  center?: boolean;
}

/**
 * CardGrid Molecule Interface
 * 
 * Defines the contract for the CardGrid molecule with enterprise-grade
 * grid layout functionality including responsive design and atomic composition.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Responsive columns configuration
 */
export interface IResponsiveColumns {
  /** Extra small screens (≤576px) */
  xs?: 1 | 2 | 3 | 4 | 6 | 12;

  /** Small screens (576px - 768px) */
  sm?: 1 | 2 | 3 | 4 | 6 | 12;

  /** Medium screens (768px - 992px) */
  md?: 1 | 2 | 3 | 4 | 6 | 12;

  /** Large screens (992px - 1200px) */
  lg?: 1 | 2 | 3 | 4 | 6 | 12;

  /** Extra large screens (≥1200px) */
  xl?: 1 | 2 | 3 | 4 | 6 | 12;
}

/**
 * Grid alignment options
 */
export type GridAlignment = 'start' | 'center' | 'end' | 'stretch';

/**
 * Grid justification options
 */
export type GridJustification = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

/**
 * Grid gap options
 */
export type GridGap = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;

/**
 * CardGrid molecule props interface
 */
export interface ICardGridProps extends BaseComponentProps {
  /** Cards to display in grid */
  children: React.ReactNode;

  /** Number of columns in grid */
  columns?: 1 | 2 | 3 | 4 | 6 | 12;

  /** Responsive columns configuration */
  responsiveColumns?: IResponsiveColumns;

  /** Gap between cards */
  gap?: GridGap;

  /** Grid alignment */
  align?: GridAlignment;

  /** Grid justification */
  justify?: GridJustification;

  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * CardGrid state interface
 */
export interface ICardGridState {
  /** Component loading state */
  isLoading?: boolean;

  /** Component error state */
  hasError?: boolean;

  /** Error information */
  error?: Error | null;
}

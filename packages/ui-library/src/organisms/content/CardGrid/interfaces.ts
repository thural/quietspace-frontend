/**
 * CardGrid Organism Interface
 * 
 * Defines the contract for the CardGrid organism with enterprise-grade
 * card grid functionality including molecular composition and interaction patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Card grid item interface
 */
export interface ICardGridItem {
  /** Item unique identifier */
  id: string;
  
  /** Card title */
  title: string;
  
  /** Card subtitle */
  subtitle?: string;
  
  /** Card description */
  description?: string;
  
  /** Card image */
  image?: string;
  
  /** Card footer content */
  footer?: React.ReactNode;
  
  /** Card click handler */
  onClick?: () => void;
  
  /** Whether card is featured */
  featured?: boolean;
  
  /** Card badge */
  badge?: string | number;
  
  /** Card variant */
  variant?: 'default' | 'featured' | 'compact';
}

/**
 * Card grid filter configuration
 */
export interface ICardGridFilter {
  /** Filter unique identifier */
  id: string;
  
  /** Filter label */
  label: string;
  
  /** Filter options */
  options: { label: string; value: string }[];
  
  /** Current filter value */
  value: string;
  
  /** Filter change handler */
  onChange?: (value: string) => void;
}

/**
 * Responsive columns configuration
 */
export interface IResponsiveColumns {
  /** Extra small screens */
  xs?: number;
  
  /** Small screens */
  sm?: number;
  
  /** Medium screens */
  md?: number;
  
  /** Large screens */
  lg?: number;
  
  /** Extra large screens */
  xl?: number;
}

/**
 * CardGrid organism props interface
 */
export interface ICardGridProps extends BaseComponentProps {
  /** Grid items */
  items: ICardGridItem[];
  
  /** Available filters */
  filters?: ICardGridFilter[];
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Grid columns */
  columns?: number;
  
  /** Responsive columns */
  responsiveColumns?: IResponsiveColumns;
  
  /** Grid gap */
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Show item badges */
  showBadges?: boolean;
  
  /** Loading state */
  loading?: boolean;
  
  /** Empty state message */
  emptyMessage?: string;
  
  /** Load more handler */
  onLoadMore?: () => void;
  
  /** Has more items */
  hasMore?: boolean;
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
  
  /** Active filters */
  activeFilters: Record<string, string>;
}

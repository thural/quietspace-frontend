/**
 * FeedSection Organism Interface
 * 
 * Defines the contract for the FeedSection organism with enterprise-grade
 * feed display functionality including molecular composition and interaction patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Feed item interface
 */
export interface IFeedItem {
  /** Item unique identifier */
  id: string;
  
  /** Item title */
  title: string;
  
  /** Item description */
  description?: string;
  
  /** Item image */
  image?: string;
  
  /** Item author */
  author?: string;
  
  /** Item date */
  date?: string;
  
  /** Item category */
  category?: string;
  
  /** Item tags */
  tags?: string[];
  
  /** Item engagement metrics */
  metrics?: {
    likes?: number;
    comments?: number;
    shares?: number;
    views?: number;
  };
  
  /** Item featured status */
  featured?: boolean;
  
  /** Item click handler */
  onClick?: () => void;
}

/**
 * Feed filter configuration
 */
export interface IFeedFilter {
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
 * FeedSection organism props interface
 */
export interface IFeedSectionProps extends BaseComponentProps {
  /** Feed items */
  items: IFeedItem[];
  
  /** Available filters */
  filters?: IFeedFilter[];
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Grid columns */
  columns?: number;
  
  /** Responsive columns */
  responsiveColumns?: IResponsiveColumns;
  
  /** Show item metrics */
  showMetrics?: boolean;
  
  /** Show item author */
  showAuthor?: boolean;
  
  /** Show item date */
  showDate?: boolean;
  
  /** Show item category */
  showCategory?: boolean;
  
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
 * FeedSection state interface
 */
export interface IFeedSectionState {
  /** Component loading state */
  isLoading?: boolean;
  
  /** Component error state */
  hasError?: boolean;
  
  /** Error information */
  error?: Error | null;
  
  /** Active filters */
  activeFilters: Record<string, string>;
}

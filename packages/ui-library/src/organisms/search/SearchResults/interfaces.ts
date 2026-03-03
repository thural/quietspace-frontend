/**
 * SearchResults Organism Interface
 * 
 * Defines the contract for the SearchResults organism with enterprise-grade
 * search display functionality including molecular composition and interaction patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { BaseComponentProps } from '../../../utils/types';

/**
 * Search result item interface
 */
export interface ISearchResultItem {
  /** Item unique identifier */
  id: string;
  
  /** Item title */
  title: string;
  
  /** Item description */
  description?: string;
  
  /** Item category */
  category?: string;
  
  /** Item relevance score */
  relevance?: number;
  
  /** Item date */
  date?: string;
  
  /** Item author */
  author?: string;
  
  /** Item status */
  status?: 'active' | 'inactive' | 'pending';
  
  /** Item click handler */
  onClick?: () => void;
}

/**
 * Search filter configuration
 */
export interface ISearchFilter {
  /** Filter unique identifier */
  id: string;
  
  /** Filter label */
  label: string;
  
  /** Filter value */
  value: string;
  
  /** Filter options */
  options?: { label: string; value: string }[];
  
  /** Filter change handler */
  onChange?: (value: string) => void;
}

/**
 * Sort direction type
 */
export type SortDirection = 'asc' | 'desc';

/**
 * Item status type
 */
export type ItemStatus = 'active' | 'inactive' | 'pending';

/**
 * SearchResults organism props interface
 */
export interface ISearchResultsProps extends BaseComponentProps {
  /** Search results items */
  results: ISearchResultItem[];
  
  /** Search query */
  query?: string;
  
  /** Total results count */
  totalCount?: number;
  
  /** Current page */
  currentPage?: number;
  
  /** Results per page */
  pageSize?: number;
  
  /** Loading state */
  loading?: boolean;
  
  /** Available filters */
  filters?: ISearchFilter[];
  
  /** Sortable columns */
  sortable?: boolean;
  
  /** Component size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Empty state message */
  emptyMessage?: string;
  
  /** Result click handler */
  onResultClick?: (item: ISearchResultItem) => void;
  
  /** Page change handler */
  onPageChange?: (page: number) => void;
  
  /** Sort change handler */
  onSort?: (column: string, direction: SortDirection) => void;
}

/**
 * SearchResults state interface
 */
export interface ISearchResultsState {
  /** Component loading state */
  isLoading?: boolean;
  
  /** Component error state */
  hasError?: boolean;
  
  /** Error information */
  error?: Error | null;
  
  /** Current sort column */
  currentSortColumn?: string;
  
  /** Current sort direction */
  currentSortDirection?: SortDirection;
  
  /** Active filters */
  activeFilters: Record<string, string>;
  
  /** Selected result */
  selectedResult?: ISearchResultItem;
}

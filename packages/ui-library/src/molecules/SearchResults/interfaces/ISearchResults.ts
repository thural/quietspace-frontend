/**
 * SearchResults Component Interface
 * 
 * Enterprise-grade interface for search results component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * SearchResults result type
 */
export interface SearchResultsResult {
  /** Result ID */
  id: string;
  /** Result title */
  title: string;
  /** Result description */
  description?: string;
  /** Result URL */
  url?: string;
  /** Result image URL */
  imageUrl?: string;
  /** Result category */
  category?: string;
  /** Result type */
  type?: 'user' | 'post' | 'page' | 'file' | 'document' | 'product' | 'article' | 'video' | 'audio';
  /** Result score */
  score?: number;
  /** Result timestamp */
  timestamp?: Date;
  /** Result metadata */
  metadata?: Record<string, any>;
  /** Result is highlighted */
  highlighted?: boolean;
  /** Result is selected */
  selected?: boolean;
  /** Result is loading */
  loading?: boolean;
  /** Result has error */
  error?: string;
}

/**
 * SearchResults variant types
 */
export type SearchResultsVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * SearchResults layout types
 */
export type SearchResultsLayout = 'list' | 'grid' | 'masonry' | 'carousel';

/**
 * SearchResults sort options
 */
export interface SearchResultsSortOption {
  /** Sort ID */
  id: string;
  /** Sort label */
  label: string;
  /** Sort field */
  field: string;
  /** Sort direction */
  direction: 'asc' | 'desc';
  /** Sort is active */
  active?: boolean;
}

/**
 * SearchResults filter options
 */
export interface SearchResultsFilterOption {
  /** Filter ID */
  id: string;
  /** Filter label */
  label: string;
  /** Filter field */
  field: string;
  /** Filter value */
  value: any;
  /** Filter options */
  options?: Array<{ label: string; value: any }>;
  /** Filter is active */
  active?: boolean;
  /** Filter type */
  type?: 'select' | 'multiselect' | 'range' | 'date' | 'text';
}

/**
 * SearchResults pagination info
 */
export interface SearchResultsPagination {
  /** Current page */
  currentPage: number;
  /** Total pages */
  totalPages: number;
  /** Total items */
  totalItems: number;
  /** Items per page */
  itemsPerPage: number;
  /** Has next page */
  hasNextPage: boolean;
  /** Has previous page */
  hasPreviousPage: boolean;
  /** Next page URL */
  nextPageUrl?: string;
  /** Previous page URL */
  previousPageUrl?: string;
}

/**
 * SearchResults component props interface
 */
export interface ISearchResultsProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** SearchResults variant for visual styling */
  variant?: SearchResultsVariant;
  /** SearchResults size for responsive design */
  size?: ComponentSize;
  /** SearchResults layout type */
  layout?: SearchResultsLayout;
  /** SearchResults is bordered */
  bordered?: boolean;
  /** SearchResults is disabled */
  disabled?: boolean;
  /** SearchResults is readonly */
  readonly?: boolean;
  /** SearchResults is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show search info */
  showSearchInfo?: boolean;
  /** Show sort options */
  showSortOptions?: boolean;
  /** Show filter options */
  showFilterOptions?: boolean;
  /** Show pagination */
  showPagination?: boolean;
  /** Show load more */
  showLoadMore?: boolean;
  /** Search results */
  results?: SearchResultsResult[];
  /** Default results */
  defaultValue?: SearchResultsResult[];
  /** Sort options */
  sortOptions?: SearchResultsSortOption[];
  /** Filter options */
  filterOptions?: SearchResultsFilterOption[];
  /** Pagination info */
  pagination?: SearchResultsPagination;
  /** Search query */
  searchQuery?: string;
  /** Search time */
  searchTime?: number;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Max results to show */
  maxResults?: number;
  /** Results per page */
  resultsPerPage?: number;
  /** SearchResults onResultClick handler */
  onResultClick?: (result: SearchResultsResult) => void;
  /** SearchResults onResultHover handler */
  onResultHover?: (result: SearchResultsResult) => void;
  /** SearchResults onSortChange handler */
  onSortChange?: (sortOption: SearchResultsSortOption) => void;
  /** SearchResults onFilterChange handler */
  onFilterChange?: (filterOption: SearchResultsFilterOption[]) => void;
  /** SearchResults onPageChange handler */
  onPageChange?: (page: number) => void;
  /** SearchResults onLoadMore handler */
  onLoadMore?: () => void;
  /** SearchResults onClick handler */
  onClick?: () => void;
  /** Result render */
  resultRender?: (result: SearchResultsResult, index: number) => ReactNode;
  /** Empty state render */
  emptyRender?: () => ReactNode;
  /** Loading state render */
  loadingRender?: () => ReactNode;
  /** Error state render */
  errorRender?: (error: Error) => ReactNode;
  /** Pagination render */
  paginationRender?: (pagination: SearchResultsPagination) => ReactNode;
  /** Sort options render */
  sortOptionsRender?: (options: SearchResultsSortOption[]) => ReactNode;
  /** Filter options render */
  filterOptionsRender?: (options: SearchResultsFilterOption[]) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom search results ID */
  id?: string;
  /** SearchResults aria label for accessibility */
  ariaLabel?: string;
  /** SearchResults aria described by */
  ariaDescribedBy?: string;
  /** SearchResults aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * SearchResults style configuration interface
 */
export interface ISearchResultsStyleConfig {
  /** SearchResults variant */
  variant?: SearchResultsVariant;
  /** SearchResults size */
  size?: ComponentSize;
  /** SearchResults layout type */
  layout?: SearchResultsLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has results modifier */
  hasResults?: boolean;
  /** Has sort options modifier */
  hasSortOptions?: boolean;
  /** Has filter options modifier */
  hasFilterOptions?: boolean;
  /** Has pagination modifier */
  hasPagination?: boolean;
}

/**
 * SearchResults component state interface
 */
export interface ISearchResultsState {
  /** Whether search results is mounted */
  isMounted: boolean;
  /** Current results */
  results: SearchResultsResult[];
  /** Is loading */
  loading: boolean;
  /** Current sort option */
  currentSort?: SearchResultsSortOption;
  /** Current filter options */
  currentFilters: SearchResultsFilterOption[];
  /** Current page */
  currentPage: number;
  /** Hovered result */
  hoveredResult?: SearchResultsResult;
  /** Selected results */
  selectedResults: SearchResultsResult[];
  /** Error state */
  error?: Error;
}

export default ISearchResultsProps;

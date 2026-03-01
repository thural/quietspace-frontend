/**
 * ContentSection Component Interface
 * 
 * Enterprise-grade interface for content section component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Content section item interface
 */
export interface ContentSectionItem {
  /** Item ID */
  id: string;
  /** Item title */
  title: string;
  /** Item description */
  description?: string;
  /** Item content */
  content?: ReactNode;
  /** Item image */
  image?: string;
  /** Item icon */
  icon?: ReactNode;
  /** Item badge */
  badge?: ReactNode;
  /** Item is featured */
  featured?: boolean;
  /** Item is disabled */
  disabled?: boolean;
  /** Item URL */
  url?: string;
  /** Item onClick handler */
  onClick?: () => void;
  /** Item metadata */
  metadata?: Record<string, any>;
}

/**
 * Content section category interface
 */
export interface ContentSectionCategory {
  /** Category ID */
  id: string;
  /** Category name */
  name: string;
  /** Category description */
  description?: string;
  /** Category icon */
  icon?: ReactNode;
  /** Category color */
  color?: string;
  /** Category items */
  items?: ContentSectionItem[];
  /** Category is active */
  active?: boolean;
  /** Category is disabled */
  disabled?: boolean;
  /** Category onClick handler */
  onClick?: () => void;
  /** Category metadata */
  metadata?: Record<string, any>;
}

/**
 * Content section filter interface
 */
export interface ContentSectionFilter {
  /** Filter ID */
  id: string;
  /** Filter label */
  label: string;
  /** Filter type */
  type?: 'text' | 'select' | 'multiselect' | 'date' | 'range';
  /** Filter options */
  options?: Array<{ label: string; value: any }>;
  /** Filter value */
  value?: any;
  /** Filter placeholder */
  placeholder?: string;
  /** Filter is disabled */
  disabled?: boolean;
  /** Filter onChange handler */
  onChange?: (value: any) => void;
  /** Filter metadata */
  metadata?: Record<string, any>;
}

/**
 * Content section sort option interface
 */
export interface ContentSectionSortOption {
  /** Sort ID */
  id: string;
  /** Sort label */
  label: string;
  /** Sort field */
  field: string;
  /** Sort direction */
  direction?: 'asc' | 'desc';
  /** Sort is active */
  active?: boolean;
  /** Sort onClick handler */
  onClick?: () => void;
  /** Sort metadata */
  metadata?: Record<string, any>;
}

/**
 * Content section pagination interface
 */
export interface ContentSectionPagination {
  /** Current page */
  currentPage: number;
  /** Total pages */
  totalPages: number;
  /** Items per page */
  itemsPerPage: number;
  /** Total items */
  totalItems: number;
  /** Has next page */
  hasNext: boolean;
  /** Has previous page */
  hasPrevious: boolean;
  /** On page change handler */
  onPageChange?: (page: number) => void;
  /** On items per page change handler */
  onItemsPerPageChange?: (itemsPerPage: number) => void;
}

/**
 * Content section action interface
 */
export interface ContentSectionAction {
  /** Action ID */
  id: string;
  /** Action label */
  label: string;
  /** Action icon */
  icon?: ReactNode;
  /** Action type */
  type?: 'button' | 'link' | 'menu';
  /** Action variant */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  /** Action is disabled */
  disabled?: boolean;
  /** Action is loading */
  loading?: boolean;
  /** Action onClick handler */
  onClick?: () => void;
  /** Action URL */
  url?: string;
  /** Action badge */
  badge?: ReactNode;
  /** Action metadata */
  metadata?: Record<string, any>;
}

/**
 * Content section variant types
 */
export type ContentSectionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * Content section layout types
 */
export type ContentSectionLayout = 'default' | 'grid' | 'list' | 'masonry' | 'carousel';

/**
 * Content section component props interface
 */
export interface IContentSectionProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** Content section variant for visual styling */
  variant?: ContentSectionVariant;
  /** Content section size for responsive design */
  size?: ComponentSize;
  /** Content section layout type */
  layout?: ContentSectionLayout;
  /** Content section is bordered */
  bordered?: boolean;
  /** Content section is disabled */
  disabled?: boolean;
  /** Content section is readonly */
  readonly?: boolean;
  /** Content section is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show header */
  showHeader?: boolean;
  /** Show filters */
  showFilters?: boolean;
  /** Show sort */
  showSort?: boolean;
  /** Show pagination */
  showPagination?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Content section title */
  title?: string;
  /** Content section subtitle */
  subtitle?: string;
  /** Content section items */
  items?: ContentSectionItem[];
  /** Content section categories */
  categories?: ContentSectionCategory[];
  /** Content section filters */
  filters?: ContentSectionFilter[];
  /** Content section sort options */
  sortOptions?: ContentSectionSortOption[];
  /** Content section pagination */
  pagination?: ContentSectionPagination;
  /** Content section actions */
  actions?: ContentSectionAction[];
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** Content section onItemClick handler */
  onItemClick?: (item: ContentSectionItem) => void;
  /** Content section onCategoryClick handler */
  onCategoryClick?: (category: ContentSectionCategory) => void;
  /** Content section onFilterChange handler */
  onFilterChange?: (filters: ContentSectionFilter[]) => void;
  /** Content section onSortChange handler */
  onSortChange?: (sort: ContentSectionSortOption) => void;
  /** Content section onClick handler */
  onClick?: () => void;
  /** Item render */
  itemRender?: (item: ContentSectionItem, index: number) => ReactNode;
  /** Category render */
  categoryRender?: (category: ContentSectionCategory, index: number) => ReactNode;
  /** Filter render */
  filterRender?: (filters: ContentSectionFilter[]) => ReactNode;
  /** Sort render */
  sortRender?: (sortOptions: ContentSectionSortOption[]) => ReactNode;
  /** Pagination render */
  paginationRender?: (pagination: ContentSectionPagination) => ReactNode;
  /** Actions render */
  actionsRender?: (actions: ContentSectionAction[]) => ReactNode;
  /** Empty state render */
  emptyRender?: () => ReactNode;
  /** Loading state render */
  loadingRender?: () => ReactNode;
  /** Error state render */
  errorRender?: (error: Error) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom content section ID */
  id?: string;
  /** Content section aria label for accessibility */
  ariaLabel?: string;
  /** Content section aria described by */
  ariaDescribedBy?: string;
  /** Content section aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * Content section style configuration interface
 */
export interface IContentSectionStyleConfig {
  /** Content section variant */
  variant?: ContentSectionVariant;
  /** Content section size */
  size?: ComponentSize;
  /** Content section layout type */
  layout?: ContentSectionLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has header modifier */
  hasHeader?: boolean;
  /** Has filters modifier */
  hasFilters?: boolean;
  /** Has sort modifier */
  hasSort?: boolean;
  /** Has pagination modifier */
  hasPagination?: boolean;
  /** Has actions modifier */
  hasActions?: boolean;
}

/**
 * Content section component state interface
 */
export interface IContentSectionState {
  /** Whether content section is mounted */
  isMounted: boolean;
  /** Is loading */
  loading: boolean;
  /** Active category */
  activeCategory?: ContentSectionCategory;
  /** Active sort option */
  activeSortOption?: ContentSectionSortOption;
  /** Current filters */
  currentFilters: ContentSectionFilter[];
  /** Current page */
  currentPage: number;
  /** Error state */
  error?: Error;
}

export default IContentSectionProps;

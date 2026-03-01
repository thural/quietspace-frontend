import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Search result item interface
 */
export interface ISearchResultItem {
  /** Result ID */
  id: string;
  
  /** Result title */
  title: string;
  
  /** Result description */
  description?: string;
  
  /** Result image URL */
  image?: string;
  
  /** Result URL */
  url?: string;
  
  /** Result category */
  category?: string;
  
  /** Result author */
  author?: string;
  
  /** Result date */
  date?: string;
  
  /** Result metadata */
  metadata?: Record<string, any>;
  
  /** Result score/rating */
  score?: number;
  
  /** Result type */
  type?: 'article' | 'video' | 'image' | 'product' | 'user' | 'file';
}

/**
 * Search filter interface
 */
export interface ISearchFilter {
  /** Filter ID */
  id: string;
  
  /** Filter label */
  label: string;
  
  /** Filter value */
  value: string;
  
  /** Filter count */
  count?: number;
  
  /** Filter icon */
  icon?: ReactNode;
}

/**
 * Search sort option interface
 */
export interface ISearchSortOption {
  /** Sort ID */
  id: string;
  
  /** Sort label */
  label: string;
  
  /** Sort value */
  value: string;
  
  /** Sort icon */
  icon?: ReactNode;
}

/**
 * Search pagination interface
 */
export interface ISearchPagination {
  /** Current page */
  currentPage: number;
  
  /** Total pages */
  totalPages: number;
  
  /** Total results */
  totalResults: number;
  
  /** Results per page */
  resultsPerPage: number;
}

/**
 * Search results component props interface
 */
export interface ISearchResultsProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  
  /** Search results variant */
  variant?: ComponentVariant | 'default';
  
  /** Search results size */
  size?: ComponentSize;
  
  /** Search query */
  query?: string;
  
  /** Search results array */
  results?: ISearchResultItem[];
  
  /** Available filters */
  filters?: ISearchFilter[];
  
  /** Available sort options */
  sortOptions?: ISearchSortOption[];
  
  /** Default sort option */
  defaultSort?: string;
  
  /** Show images */
  showImages?: boolean;
  
  /** Show descriptions */
  showDescriptions?: boolean;
  
  /** Show metadata */
  showMetadata?: boolean;
  
  /** Show filters */
  showFilters?: boolean;
  
  /** Show sort options */
  showSort?: boolean;
  
  /** Show pagination */
  showPagination?: boolean;
  
  /** Loading state */
  isLoading?: boolean;
  
  /** Total results count */
  totalResults?: number;
  
  /** Pagination info */
  pagination?: ISearchPagination;
  
  /** Empty state message */
  emptyMessage?: string;
  
  /** Empty state icon */
  emptyIcon?: ReactNode;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Custom inline styles */
  style?: React.CSSProperties;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Filter change handler */
  onFilterChange?: (filters: string[]) => void;
  
  /** Sort change handler */
  onSortChange?: (sortBy: string) => void;
  
  /** Page change handler */
  onPageChange?: (page: number) => void;
  
  /** Result click handler */
  onResultClick?: (result: ISearchResultItem) => void;
}

/**
 * Search results component state interface
 */
export interface ISearchResultsState {
  /** Loading state */
  isLoading: boolean;
  
  /** Current page */
  currentPage: number;
  
  /** Selected filters */
  selectedFilters: Set<string>;
  
  /** Current sort option */
  sortBy: string;
}

/**
 * Search results layout interface
 */
export interface ISearchResultsLayout {
  /** Results layout */
  resultLayout?: 'grid' | 'list' | 'masonry';
  
  /** Grid columns */
  gridColumns?: number;
  
  /** Grid gap */
  gridGap?: string;
  
  /** Header layout */
  headerLayout?: 'center' | 'left' | 'right';
}

/**
 * Search results theme tokens interface
 */
export interface ISearchResultsThemeTokens {
  /** Background color */
  backgroundColor: string;
  
  /** Text color */
  textColor: string;
  
  /** Border color */
  borderColor: string;
  
  /** Accent color */
  accentColor: string;
  
  /** Hover background */
  hoverBackgroundColor: string;
  
  /** Active background */
  activeBackgroundColor: string;
}

/**
 * Search results responsive configuration
 */
export interface ISearchResultsResponsive {
  /** Mobile breakpoint */
  mobileBreakpoint: string;
  
  /** Tablet breakpoint */
  tabletBreakpoint: string;
  
  /** Desktop breakpoint */
  desktopBreakpoint: string;
  
  /** Mobile layout behavior */
  mobileLayout?: 'stacked' | 'single' | 'minimal';
}

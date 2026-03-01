/**
 * FeedSection Component Interface
 * 
 * Enterprise-grade interface for feed section component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * FeedSection post interface
 */
export interface FeedSectionPost {
  /** Post ID */
  id: string;
  /** Post author */
  author: {
    id: string;
    name: string;
    username?: string;
    avatar?: string;
    isVerified?: boolean;
  };
  /** Post content */
  content: {
    text?: string;
    images?: string[];
    videos?: string[];
    links?: Array<{
      url: string;
      title?: string;
      description?: string;
      thumbnail?: string;
    }>;
  };
  /** Post timestamp */
  timestamp: Date;
  /** Post likes count */
  likes?: number;
  /** Post comments count */
  comments?: number;
  /** Post shares count */
  shares?: number;
  /** Post views count */
  views?: number;
  /** Post is liked by current user */
  isLiked?: boolean;
  /** Post is bookmarked by current user */
  isBookmarked?: boolean;
  /** Post is pinned */
  isPinned?: boolean;
  /** Post is edited */
  isEdited?: boolean;
  /** Post is deleted */
  isDeleted?: boolean;
  /** Post category */
  category?: string;
  /** Post tags */
  tags?: string[];
  /** Post privacy */
  privacy?: 'public' | 'friends' | 'private';
  /** Post metadata */
  metadata?: Record<string, any>;
}

/**
 * FeedSection variant types
 */
export type FeedSectionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * FeedSection layout types
 */
export type FeedSectionLayout = 'grid' | 'list' | 'masonry' | 'carousel' | 'timeline';

/**
 * FeedSection sort options
 */
export interface FeedSectionSortOption {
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
 * FeedSection filter options
 */
export interface FeedSectionFilterOption {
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
 * FeedSection pagination info
 */
export interface FeedSectionPagination {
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
 * FeedSection action types
 */
export interface FeedSectionAction {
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
  /** Action handler */
  onClick?: () => void;
  /** Action URL */
  url?: string;
}

/**
 * FeedSection component props interface
 */
export interface IFeedSectionProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** FeedSection variant for visual styling */
  variant?: FeedSectionVariant;
  /** FeedSection size for responsive design */
  size?: ComponentSize;
  /** FeedSection layout type */
  layout?: FeedSectionLayout;
  /** FeedSection is bordered */
  bordered?: boolean;
  /** FeedSection is disabled */
  disabled?: boolean;
  /** FeedSection is readonly */
  readonly?: boolean;
  /** FeedSection is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show sort options */
  showSortOptions?: boolean;
  /** Show filter options */
  showFilterOptions?: boolean;
  /** Show pagination */
  showPagination?: boolean;
  /** Show load more */
  showLoadMore?: boolean;
  /** Show actions */
  showActions?: boolean;
  /** Show timestamps */
  showTimestamps?: boolean;
  /** Show avatars */
  showAvatars?: boolean;
  /** Show verification badges */
  showVerificationBadges?: boolean;
  /** Show like counts */
  showLikeCounts?: boolean;
  /** Show comment counts */
  showCommentCounts?: boolean;
  /** Show share counts */
  showShareCounts?: boolean;
  /** Show view counts */
  showViewCounts?: boolean;
  /** Show categories */
  showCategories?: boolean;
  /** Show tags */
  showTags?: boolean;
  /** Posts data */
  posts?: FeedSectionPost[];
  /** Default posts */
  defaultValue?: FeedSectionPost[];
  /** Sort options */
  sortOptions?: FeedSectionSortOption[];
  /** Filter options */
  filterOptions?: FeedSectionFilterOption[];
  /** Pagination info */
  pagination?: FeedSectionPagination;
  /** Max posts to show */
  maxPosts?: number;
  /** Posts per page */
  postsPerPage?: number;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** FeedSection onPostClick handler */
  onPostClick?: (post: FeedSectionPost) => void;
  /** FeedSection onPostLike handler */
  onPostLike?: (post: FeedSectionPost) => void;
  /** FeedSection onPostComment handler */
  onPostComment?: (post: FeedSectionPost) => void;
  /** FeedSection onPostShare handler */
  onPostShare?: (post: FeedSectionPost) => void;
  /** FeedSection onPostBookmark handler */
  onPostBookmark?: (post: FeedSectionPost) => void;
  /** FeedSection onSortChange handler */
  onSortChange?: (sortOption: FeedSectionSortOption) => void;
  /** FeedSection onFilterChange handler */
  onFilterChange?: (filterOptions: FeedSectionFilterOption[]) => void;
  /** FeedSection onPageChange handler */
  onPageChange?: (page: number) => void;
  /** FeedSection onLoadMore handler */
  onLoadMore?: () => void;
  /** FeedSection onClick handler */
  onClick?: () => void;
  /** Post render */
  postRender?: (post: FeedSectionPost, index: number) => ReactNode;
  /** Author render */
  authorRender?: (author: FeedSectionPost['author']) => ReactNode;
  /** Content render */
  contentRender?: (post: FeedSectionPost) => ReactNode;
  /** Actions render */
  actionsRender?: (post: FeedSectionPost) => ReactNode;
  /** Empty state render */
  emptyRender?: () => ReactNode;
  /** Loading state render */
  loadingRender?: () => ReactNode;
  /** Error state render */
  errorRender?: (error: Error) => ReactNode;
  /** Pagination render */
  paginationRender?: (pagination: FeedSectionPagination) => ReactNode;
  /** Sort options render */
  sortOptionsRender?: (options: FeedSectionSortOption[]) => ReactNode;
  /** Filter options render */
  filterOptionsRender?: (options: FeedSectionFilterOption[]) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom feed section ID */
  id?: string;
  /** FeedSection aria label for accessibility */
  ariaLabel?: string;
  /** FeedSection aria described by */
  ariaDescribedBy?: string;
  /** FeedSection aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * FeedSection style configuration interface
 */
export interface IFeedSectionStyleConfig {
  /** FeedSection variant */
  variant?: FeedSectionVariant;
  /** FeedSection size */
  size?: ComponentSize;
  /** FeedSection layout type */
  layout?: FeedSectionLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has posts modifier */
  hasPosts?: boolean;
  /** Has sort options modifier */
  hasSortOptions?: boolean;
  /** Has filter options modifier */
  hasFilterOptions?: boolean;
  /** Has pagination modifier */
  hasPagination?: boolean;
}

/**
 * FeedSection component state interface
 */
export interface IFeedSectionState {
  /** Whether feed section is mounted */
  isMounted: boolean;
  /** Current posts */
  posts: FeedSectionPost[];
  /** Is loading */
  loading: boolean;
  /** Current sort option */
  currentSort?: FeedSectionSortOption;
  /** Current filter options */
  currentFilters: FeedSectionFilterOption[];
  /** Current page */
  currentPage: number;
  /** Error state */
  error?: Error;
}

export default IFeedSectionProps;

/**
 * CommentSection Component Interface
 * 
 * Enterprise-grade interface for comment section component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * CommentSection comment interface
 */
export interface CommentSectionComment {
  /** Comment ID */
  id: string;
  /** Comment author */
  author: {
    id: string;
    name: string;
    username?: string;
    avatar?: string;
    isVerified?: boolean;
  };
  /** Comment content */
  content: string;
  /** Comment timestamp */
  timestamp: Date;
  /** Comment likes count */
  likes?: number;
  /** Comment replies count */
  replies?: number;
  /** Comment is liked by current user */
  isLiked?: boolean;
  /** Comment is edited */
  isEdited?: boolean;
  /** Comment is deleted */
  isDeleted?: boolean;
  /** Comment is pinned */
  isPinned?: boolean;
  /** Comment parent ID */
  parentId?: string;
  /** Comment level (for threading) */
  level?: number;
  /** Comment metadata */
  metadata?: Record<string, any>;
}

/**
 * CommentSection variant types
 */
export type CommentSectionVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * CommentSection layout types
 */
export type CommentSectionLayout = 'threaded' | 'flat' | 'compact' | 'detailed';

/**
 * CommentSection sort options
 */
export interface CommentSectionSortOption {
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
 * CommentSection action types
 */
export interface CommentSectionAction {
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
 * CommentSection pagination info
 */
export interface CommentSectionPagination {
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
 * CommentSection component props interface
 */
export interface ICommentSectionProps {
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  /** CommentSection variant for visual styling */
  variant?: CommentSectionVariant;
  /** CommentSection size for responsive design */
  size?: ComponentSize;
  /** CommentSection layout type */
  layout?: CommentSectionLayout;
  /** CommentSection is bordered */
  bordered?: boolean;
  /** CommentSection is disabled */
  disabled?: boolean;
  /** CommentSection is readonly */
  readonly?: boolean;
  /** CommentSection is loading */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: ReactNode;
  /** Show sort options */
  showSortOptions?: boolean;
  /** Show pagination */
  showPagination?: boolean;
  /** Show load more */
  showLoadMore?: boolean;
  /** Show reply form */
  showReplyForm?: boolean;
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
  /** Show reply counts */
  showReplyCounts?: boolean;
  /** Comments data */
  comments?: CommentSectionComment[];
  /** Default comments */
  defaultValue?: CommentSectionComment[];
  /** Sort options */
  sortOptions?: CommentSectionSortOption[];
  /** Pagination info */
  pagination?: CommentSectionPagination;
  /** Max comments to show */
  maxComments?: number;
  /** Comments per page */
  commentsPerPage?: number;
  /** Empty state message */
  emptyMessage?: ReactNode;
  /** Error state message */
  errorMessage?: ReactNode;
  /** CommentSection onCommentClick handler */
  onCommentClick?: (comment: CommentSectionComment) => void;
  /** CommentSection onCommentLike handler */
  onCommentLike?: (comment: CommentSectionComment) => void;
  /** CommentSection onCommentReply handler */
  onCommentReply?: (comment: CommentSectionComment) => void;
  /** CommentSection onCommentEdit handler */
  onCommentEdit?: (comment: CommentSectionComment) => void;
  /** CommentSection onCommentDelete handler */
  onCommentDelete?: (comment: CommentSectionComment) => void;
  /** CommentSection onSortChange handler */
  onSortChange?: (sortOption: CommentSectionSortOption) => void;
  /** CommentSection onPageChange handler */
  onPageChange?: (page: number) => void;
  /** CommentSection onLoadMore handler */
  onLoadMore?: () => void;
  /** CommentSection onClick handler */
  onClick?: () => void;
  /** Comment render */
  commentRender?: (comment: CommentSectionComment, index: number) => ReactNode;
  /** Author render */
  authorRender?: (author: CommentSectionComment['author']) => ReactNode;
  /** Content render */
  contentRender?: (comment: CommentSectionComment) => ReactNode;
  /** Actions render */
  actionsRender?: (comment: CommentSectionComment) => ReactNode;
  /** Reply form render */
  replyFormRender?: (parentComment?: CommentSectionComment) => ReactNode;
  /** Empty state render */
  emptyRender?: () => ReactNode;
  /** Loading state render */
  loadingRender?: () => ReactNode;
  /** Error state render */
  errorRender?: (error: Error) => ReactNode;
  /** Pagination render */
  paginationRender?: (pagination: CommentSectionPagination) => ReactNode;
  /** Sort options render */
  sortOptionsRender?: (options: CommentSectionSortOption[]) => ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing purposes */
  testId?: string;
  /** Custom comment section ID */
  id?: string;
  /** CommentSection aria label for accessibility */
  ariaLabel?: string;
  /** CommentSection aria described by */
  ariaDescribedBy?: string;
  /** CommentSection aria live region */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

/**
 * CommentSection style configuration interface
 */
export interface ICommentSectionStyleConfig {
  /** CommentSection variant */
  variant?: CommentSectionVariant;
  /** CommentSection size */
  size?: ComponentSize;
  /** CommentSection layout type */
  layout?: CommentSectionLayout;
  /** Bordered modifier */
  bordered?: boolean;
  /** Disabled modifier */
  disabled?: boolean;
  /** Loading modifier */
  loading?: boolean;
  /** Has comments modifier */
  hasComments?: boolean;
  /** Has sort options modifier */
  hasSortOptions?: boolean;
  /** Has pagination modifier */
  hasPagination?: boolean;
  /** Has reply form modifier */
  hasReplyForm?: boolean;
}

/**
 * CommentSection component state interface
 */
export interface ICommentSectionState {
  /** Whether comment section is mounted */
  isMounted: boolean;
  /** Current comments */
  comments: CommentSectionComment[];
  /** Is loading */
  loading: boolean;
  /** Current sort option */
  currentSort?: CommentSectionSortOption;
  /** Current page */
  currentPage: number;
  /** Replying to comment */
  replyingTo?: CommentSectionComment;
  /** Editing comment */
  editingComment?: CommentSectionComment;
  /** Error state */
  error?: Error;
}

export default ICommentSectionProps;

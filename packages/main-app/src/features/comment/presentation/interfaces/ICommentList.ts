/**
 * Interface for CommentList component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for comment list props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - Business logic integration patterns
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { IBaseComponentProps } from '@/shared/components/base/BaseClassComponent';

/**
 * Comment data interface
 * 
 * Defines the structure of comment data
 * with explicit typing for enterprise validation.
 */
export interface ICommentData {
  /** Comment unique identifier */
  id: string;

  /** Comment content */
  content: string;

  /** Post ID the comment belongs to */
  postId: string;

  /** Parent comment ID for replies */
  parentId?: string;

  /** Comment author information */
  author?: {
    id: string;
    name: string;
    avatar: string;
  };

  /** Comment creation timestamp */
  createdAt?: string;

  /** Comment update timestamp */
  updatedAt?: string;

  /** Like count */
  likeCount?: number;

  /** Reply count */
  replyCount?: number;

  /** Whether the current user liked the comment */
  isLiked?: boolean;

  /** Optional comment metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for CommentList component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for comment lists.
 */
export interface ICommentListProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Post ID for the comments */
  postId: string;

  /** Comment service instance - optional for dependency injection */
  commentService?: ICommentService;

  /** Sort by option */
  sortBy?: 'newest' | 'oldest' | 'popular' | 'replies';

  /** Show header section */
  showHeader?: boolean;

  /** Show sort options */
  showSortOptions?: boolean;

  /** Show pagination */
  showPagination?: boolean;

  /** Page size for pagination */
  pageSize?: number;

  /** List layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Container title */
  title?: string;

  /** Sort change handler */
  onSortChange?: (sortBy: string) => void;

  /** Page change handler */
  onPageChange?: (page: number) => void;

  /** Comment click handler */
  onCommentClick?: (commentId: string) => void;

  /** Refresh handler */
  onRefresh?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * Comment service interface
 * 
 * Defines the contract for comment services
 * following dependency inversion principle.
 */
export interface ICommentService {
  /**
   * Gets comments for a post
   * 
   * @param {string} postId - Post ID
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} Promise that resolves with comments data
   * @throws {Error} When comment retrieval fails
   */
  getPostComments(postId: string, params: {
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<{
    comments: ICommentData[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
  }>;

  /**
   * Creates a new comment
   * 
   * @param {ICommentData} commentData - Comment data to create
   * @returns {Promise<ICommentData>} Promise that resolves with created comment
   * @throws {Error} When comment creation fails
   */
  createComment(commentData: ICommentData): Promise<ICommentData>;

  /**
   * Updates an existing comment
   * 
   * @param {string} commentId - Comment ID to update
   * @param {Partial<ICommentData>} commentData - Comment data to update
   * @returns {Promise<ICommentData>} Promise that resolves with updated comment
   * @throws {Error} When comment update fails
   */
  updateComment(commentId: string, commentData: Partial<ICommentData>): Promise<ICommentData>;

  /**
   * Deletes a comment
   * 
   * @param {string} commentId - Comment ID to delete
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When comment deletion fails
   */
  deleteComment(commentId: string): Promise<void>;

  /**
   * Gets comment data
   * 
   * @param {string} commentId - Comment ID
   * @returns {Promise<ICommentData>} Promise that resolves with comment data
   * @throws {Error} When comment retrieval fails
   */
  getComment(commentId: string): Promise<ICommentData>;

  /**
   * Likes a comment
   * 
   * @param {string} commentId - Comment ID to like
   * @returns {Promise<void>} Promise that resolves on successful like
   * @throws {Error} When like fails
   */
  likeComment(commentId: string): Promise<void>;

  /**
   * Unlikes a comment
   * 
   * @param {string} commentId - Comment ID to unlike
   * @returns {Promise<void>} Promise that resolves on successful unlike
   * @throws {Error} When unlike fails
   */
  unlikeComment(commentId: string): Promise<void>;

  /**
   * Reports a comment
   * 
   * @param {string} commentId - Comment ID to report
   * @param {string} reason - Report reason
   * @returns {Promise<void>} Promise that resolves on successful report
   * @throws {Error} When report fails
   */
  reportComment(commentId: string, reason: string): Promise<void>;
}

/**
 * State interface for CommentList component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for comment list flow.
 */
export interface ICommentListState {
  /** Comments array */
  comments: ICommentData[];

  /** Form loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Current page number */
  currentPage: number;

  /** Total number of pages */
  totalPages: number;

  /** Total number of comments */
  totalCount: number;

  /** Sort by option */
  sortBy: string;

  /** Sort order */
  sortOrder: 'asc' | 'desc';

  /** Filtered comments array */
  filteredComments: ICommentData[];
}

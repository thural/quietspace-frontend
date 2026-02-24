/**
 * Interface for CreateCommentForm component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for create comment form props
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
  id?: string;

  /** Comment content */
  content: string;

  /** Post ID the comment belongs to */
  postId: string;

  /** Parent comment ID for replies */
  parentId?: string;

  /** Whether this is a reply */
  isReply?: boolean;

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
 * Props interface for CreateCommentForm component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for comment creation.
 */
export interface ICreateCommentFormProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Post or comment item to comment on */
  postItem: {
    id: string;
    [key: string]: any;
  };

  /** Comment service instance - optional for dependency injection */
  commentService?: ICommentService;

  /** Whether this is a reply mode */
  isReplyMode?: boolean;

  /** Show header section */
  showHeader?: boolean;

  /** Show character count */
  showCharacterCount?: boolean;

  /** Show preview mode */
  showPreview?: boolean;

  /** Form layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Container title */
  title?: string;

  /** Comment creation success callback */
  onCommentCreated?: (commentData: ICommentData) => void;

  /** Form close handler */
  handleClose?: () => void;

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
   * Gets comments for a post
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<ICommentData[]>} Promise that resolves with comments
   * @throws {Error} When comment retrieval fails
   */
  getPostComments(postId: string): Promise<ICommentData[]>;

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
 * State interface for CreateCommentForm component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for comment creation flow.
 */
export interface ICreateCommentFormState {
  /** Comment content */
  content: string;

  /** Form loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Whether preview mode is active */
  isPreviewMode: boolean;

  /** Character count */
  characterCount: number;

  /** Word count */
  wordCount: number;

  /** Whether this is a reply */
  isReply: boolean;

  /** Parent comment ID for replies */
  parentCommentId: string | null;
}

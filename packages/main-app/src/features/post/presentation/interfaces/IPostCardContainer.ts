/**
 * Interface for PostCardContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for post card container props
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
 * Post data interface
 * 
 * Defines the structure of post data
 * with explicit typing for enterprise validation.
 */
export interface IPostData {
  /** Post unique identifier */
  id: string;

  /** Post title */
  title: string;

  /** Post content */
  content: string;

  /** Post author information */
  author: {
    id: string;
    name: string;
    avatar: string;
  };

  /** Post creation timestamp */
  createdAt: string;

  /** Post update timestamp */
  updatedAt: string;

  /** Like count */
  likeCount: number;

  /** Comment count */
  commentCount: number;

  /** Share count */
  shareCount: number;

  /** Whether the current user liked the post */
  isLiked: boolean;

  /** Post tags */
  tags?: string[];

  /** Post images */
  images?: string[];

  /** Post videos */
  videos?: string[];

  /** Post attachments */
  attachments?: any[];

  /** Optional post metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for PostCardContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for post cards.
 */
export interface IPostCardContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Post ID to display */
  postId: string;

  /** Post service instance - optional for dependency injection */
  postService?: IPostService;

  /** Show header section */
  showHeader?: boolean;

  /** Show action buttons */
  showActions?: boolean;

  /** Show comments section */
  showComments?: boolean;

  /** Show share functionality */
  showShare?: boolean;

  /** Post card layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Container title */
  title?: string;

  /** Like action handler */
  onLike?: (postId: string) => void;

  /** Unlike action handler */
  onUnlike?: (postId: string) => void;

  /** Comment action handler */
  onComment?: (postId: string) => void;

  /** Share action handler */
  onShare?: (postId: string) => void;

  /** Edit action handler */
  onEdit?: (postId: string) => void;

  /** Delete action handler */
  onDelete?: (postId: string) => void;

  /** Post load handler */
  onPostLoad?: (postData: IPostData) => void;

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
 * Post service interface
 * 
 * Defines the contract for post services
 * following dependency inversion principle.
 */
export interface IPostService {
  /**
   * Gets post data
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<IPostData>} Promise that resolves with post data
   * @throws {Error} When post retrieval fails
   */
  getPost(postId: string): Promise<IPostData>;

  /**
   * Likes a post
   * 
   * @param {string} postId - Post ID to like
   * @returns {Promise<void>} Promise that resolves on successful like
   * @throws {Error} When like fails
   */
  likePost(postId: string): Promise<void>;

  /**
   * Unlikes a post
   * 
   * @param {string} postId - Post ID to unlike
   * @returns {Promise<void>} Promise that resolves on successful unlike
   * @throws {Error} When unlike fails
   */
  unlikePost(postId: string): Promise<void>;

  /**
   * Shares a post
   * 
   * @param {string} postId - Post ID to share
   * @returns {Promise<void>} Promise that resolves on successful share
   * @throws {Error} When share fails
   */
  sharePost(postId: string): Promise<void>;

  /**
   * Updates a post
   * 
   * @param {string} postId - Post ID to update
   * @param {Partial<IPostData>} postData - Post data to update
   * @returns {Promise<IPostData>} Promise that resolves with updated post
   * @throws {Error} When update fails
   */
  updatePost(postId: string, postData: Partial<IPostData>): Promise<IPostData>;

  /**
   * Deletes a post
   * 
   * @param {string} postId - Post ID to delete
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When deletion fails
   */
  deletePost(postId: string): Promise<void>;

  /**
   * Gets post comments
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<any[]>} Promise that resolves with comments
   * @throws {Error} When comment retrieval fails
   */
  getPostComments(postId: string): Promise<any[]>;

  /**
   * Adds a comment to a post
   * 
   * @param {string} postId - Post ID
   * @param {Object} commentData - Comment data
   * @returns {Promise<any>} Promise that resolves with created comment
   * @throws {Error} When comment creation fails
   */
  addComment(postId: string, commentData: any): Promise<any>;
}

/**
 * State interface for PostCardContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for post card flow.
 */
export interface IPostCardContainerState {
  /** Current post data */
  postData: IPostData | null;

  /** Post loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Edit state flag */
  isEditing: boolean;

  /** Delete state flag */
  isDeleting: boolean;

  /** Like action state */
  isLiking: boolean;

  /** Share action state */
  isSharing: boolean;

  /** Current like count */
  likeCount: number;

  /** Current comment count */
  commentCount: number;

  /** Current share count */
  shareCount: number;

  /** Whether the post is liked */
  isLiked: boolean;
}

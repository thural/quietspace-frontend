/**
 * Interface for PostContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for post container props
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

  /** Post content/body */
  content: string;

  /** Author name */
  authorName: string;

  /** Creation timestamp */
  createdAt: string;

  /** Optional post tags */
  tags?: string[];

  /** Optional post metadata */
  metadata?: Record<string, any>;
}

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

  /** Author name */
  authorName: string;

  /** Creation timestamp */
  createdAt: string;

  /** Optional parent comment ID for replies */
  parentId?: string;

  /** Optional comment metadata */
  metadata?: Record<string, any>;
}

/**
 * Post service interface
 * 
 * Defines the contract for post services
 * following dependency inversion principle.
 */
export interface IPostService {
  /**
   * Gets a post by ID
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<IPostData>} Promise that resolves with post data
   * @throws {Error} When post retrieval fails
   */
  getPost(postId: string): Promise<IPostData>;

  /**
   * Gets comments for a post
   * 
   * @param {string} postId - Post ID
   * @param {Object} options - Query options
   * @param {number} options.offset - Comment offset for pagination
   * @param {number} options.limit - Comment limit for pagination
   * @returns {Promise<ICommentData[]>} Promise that resolves with comments
   * @throws {Error} When comment retrieval fails
   */
  getComments(postId: string, options?: { offset?: number; limit?: number }): Promise<ICommentData[]>;

  /**
   * Creates a new post
   * 
   * @param {IPostData} postData - Post data
   * @returns {Promise<IPostData>} Promise that resolves with created post
   * @throws {Error} When post creation fails
   */
  createPost(postData: IPostData): Promise<IPostData>;

  /**
   * Updates an existing post
   * 
   * @param {string} postId - Post ID
   * @param {IPostData} postData - Updated post data
   * @returns {Promise<IPostData>} Promise that resolves with updated post
   * @throws {Error} When post update fails
   */
  updatePost(postId: string, postData: IPostData): Promise<IPostData>;

  /**
   * Deletes a post
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When post deletion fails
   */
  deletePost(postId: string): Promise<void>;
}

/**
 * Props interface for PostContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for posts.
 */
export interface IPostContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Post ID to load */
  postId?: string;

  /** Post service instance - optional for dependency injection */
  postService?: IPostService;

  /** Show comments section */
  showComments?: boolean;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** On post load callback */
  onPostLoad?: (post: IPostData) => void;

  /** On comments load callback */
  onCommentsLoad?: (comments: ICommentData[]) => void;

  /** On comment selection callback */
  onCommentSelect?: (commentId: string) => void;

  /** On load more comments callback */
  onLoadMoreComments?: (comments: ICommentData[]) => void;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PostContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for post flow.
 */
export interface IPostContainerState {
  /** Current post data */
  post: IPostData | null;

  /** Current comments data */
  comments: ICommentData[];

  /** Post loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Has more comments indicator */
  hasMoreComments: boolean;

  /** Currently selected comment ID */
  activeCommentId: string | null;
}

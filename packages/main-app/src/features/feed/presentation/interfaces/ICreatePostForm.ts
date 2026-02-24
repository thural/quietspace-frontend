/**
 * Interface for CreatePostForm component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for create post form props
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
  id?: string;

  /** Post title */
  title: string;

  /** Post content */
  content: string;

  /** Post author information */
  author?: {
    id: string;
    name: string;
    avatar: string;
  };

  /** Post creation timestamp */
  createdAt?: string;

  /** Post update timestamp */
  updatedAt?: string;

  /** Like count */
  likeCount?: number;

  /** Comment count */
  commentCount?: number;

  /** Share count */
  shareCount?: number;

  /** Whether the current user liked the post */
  isLiked?: boolean;

  /** Post images */
  images?: string[];

  /** Post videos */
  videos?: string[];

  /** Post tags */
  tags?: string[];

  /** Post poll data */
  poll?: {
    question: string;
    options: string[];
  };

  /** Optional post metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for CreatePostForm component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for post creation.
 */
export interface ICreatePostFormProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Post service instance - optional for dependency injection */
  postService?: IPostService;

  /** Show header section */
  showHeader?: boolean;

  /** Show media upload functionality */
  showMedia?: boolean;

  /** Show poll functionality */
  showPoll?: boolean;

  /** Show preview mode */
  showPreview?: boolean;

  /** Form layout variant */
  layout?: 'default' | 'compact' | 'detailed';

  /** Container title */
  title?: string;

  /** Post creation success callback */
  onPostCreated?: (postData: IPostData) => void;

  /** Form toggle callback */
  toggleForm?: () => void;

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
   * Creates a new post
   * 
   * @param {IPostData} postData - Post data to create
   * @returns {Promise<IPostData>} Promise that resolves with created post
   * @throws {Error} When post creation fails
   */
  createPost(postData: IPostData): Promise<IPostData>;

  /**
   * Updates an existing post
   * 
   * @param {string} postId - Post ID to update
   * @param {Partial<IPostData>} postData - Post data to update
   * @returns {Promise<IPostData>} Promise that resolves with updated post
   * @throws {Error} When post update fails
   */
  updatePost(postId: string, postData: Partial<IPostData>): Promise<IPostData>;

  /**
   * Deletes a post
   * 
   * @param {string} postId - Post ID to delete
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When post deletion fails
   */
  deletePost(postId: string): Promise<void>;

  /**
   * Gets post data
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<IPostData>} Promise that resolves with post data
   * @throws {Error} When post retrieval fails
   */
  getPost(postId: string): Promise<IPostData>;

  /**
   * Gets post comments
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<any[]>} Promise that resolves with comments
   * @throws {Error} When comment retrieval fails
   */
  getPostComments(postId: string): Promise<any[]>;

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
}

/**
 * State interface for CreatePostForm component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for post creation flow.
 */
export interface ICreatePostFormState {
  /** Post title */
  title: string;

  /** Post content */
  content: string;

  /** Uploaded images */
  images: any[];

  /** Uploaded videos */
  videos: any[];

  /** Post tags */
  tags: string[];

  /** Whether poll is enabled */
  isPollEnabled: boolean;

  /** Poll options */
  pollOptions: string[];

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
}

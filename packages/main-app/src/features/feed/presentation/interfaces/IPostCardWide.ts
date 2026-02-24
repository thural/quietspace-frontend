/**
 * Interface for PostCardWide component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for post card wide props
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
  author?: {
    id: string;
    name: string;
    avatar: string;
  };

  /** Post creation timestamp */
  createdAt?: string;

  /** Post update timestamp */
  updatedAt?: string;

  /** Post tags */
  tags?: string[];

  /** Like count */
  likeCount?: number;

  /** Share count */
  shareCount?: number;

  /** Comment count */
  commentCount?: number;

  /** Whether the current user liked the post */
  isLiked?: boolean;

  /** Whether the current user bookmarked the post */
  isBookmarked?: boolean;

  /** Post media attachments */
  media?: Array<{
    id: string;
    type: 'image' | 'video' | 'document';
    url: string;
    thumbnail?: string;
  }>;

  /** Optional post metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for PostCardWide component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for wide post cards.
 */
export interface IPostCardWideProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Post data to display */
  post: IPostData;

  /** Post service instance - optional for dependency injection */
  postService?: IPostService;

  /** Show header section */
  showHeader?: boolean;

  /** Show action buttons */
  showActions?: boolean;

  /** Show media section */
  showMedia?: boolean;

  /** Card variant */
  variant?: 'full' | 'compact' | 'detailed';

  /** Card click handler */
  onClick?: (postId: string) => void;

  /** Like handler */
  onLike?: (postId: string, isLiked: boolean) => void;

  /** Bookmark handler */
  onBookmark?: (postId: string, isBookmarked: boolean) => void;

  /** Share handler */
  onShare?: (postId: string) => void;

  /** Comment handler */
  onComment?: (postId: string) => void;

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
   * Bookmarks a post
   * 
   * @param {string} postId - Post ID to bookmark
   * @returns {Promise<void>} Promise that resolves on successful bookmark
   * @throws {Error} When bookmark fails
   */
  bookmarkPost(postId: string): Promise<void>;

  /**
   * Unbookmarks a post
   * 
   * @param {string} postId - Post ID to unbookmark
   * @returns {Promise<void>} Promise that resolves on successful unbookmark
   * @throws {Error} When unbookmark fails
   */
  unbookmarkPost(postId: string): Promise<void>;

  /**
   * Shares a post
   * 
   * @param {string} postId - Post ID to share
   * @param {Object} shareData - Share data
   * @returns {Promise<Object>} Promise that resolves with share result
   * @throws {Error} When share fails
   */
  sharePost(postId: string, shareData: {
    platform: string;
    message?: string;
  }): Promise<{
    id: string;
    platform: string;
    url: string;
    timestamp: string;
  }>;

  /**
   * Gets post comments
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
    comments: any[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
  }>;

  /**
   * Creates a comment on a post
   * 
   * @param {string} postId - Post ID
   * @param {Object} commentData - Comment data to create
   * @returns {Promise<Object>} Promise that resolves with created comment
   * @throws {Error} When comment creation fails
   */
  createComment(postId: string, commentData: {
    content: string;
    parentId?: string;
  }): Promise<any>;

  /**
   * Deletes a post
   * 
   * @param {string} postId - Post ID to delete
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When deletion fails
   */
  deletePost(postId: string): Promise<void>;

  /**
   * Updates a post
   * 
   * @param {string} postId - Post ID to update
   * @param {Object} postData - Post data to update
   * @returns {Promise<IPostData>} Promise that resolves with updated post
   * @throws {Error} When update fails
   */
  updatePost(postId: string, postData: {
    title?: string;
    content?: string;
    tags?: string[];
  }): Promise<IPostData>;
}

/**
 * State interface for PostCardWide component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for wide post card flow.
 */
export interface IPostCardWideState {
  /** Post data */
  post: IPostData | null;

  /** Form loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Whether post is liked */
  isLiked: boolean;

  /** Like count */
  likeCount: number;

  /** Whether post is bookmarked */
  isBookmarked: boolean;

  /** Share count */
  shareCount: number;

  /** Comment count */
  commentCount: number;

  /** Whether media is loaded */
  mediaLoaded: boolean;
}

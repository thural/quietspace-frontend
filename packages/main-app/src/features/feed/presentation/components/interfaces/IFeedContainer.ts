/**
 * Interface for FeedContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for feed container props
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
 * Feed item interface
 * 
 * Defines the structure of feed data
 * with explicit typing for enterprise validation.
 */
export interface IFeedItem {
  /** Post unique identifier */
  id: string;

  /** Post title */
  title?: string;

  /** Post content/text */
  content?: string;

  /** Author name */
  authorName?: string;

  /** Post timestamp */
  timestamp?: string;

  /** Post metadata */
  metadata?: Record<string, any>;
}

/**
 * Layout variant types
 * 
 * Defines the possible layout options for the feed container.
 */
export type FeedLayout = 'default' | 'grid' | 'list' | 'masonry';

/**
 * Feed service interface
 * 
 * Defines the contract for feed services
 * following dependency inversion principle.
 */
export interface IFeedService {
  /**
   * Gets the user's feed
   * 
   * @param {string} userId - User ID (optional)
   * @returns {Promise<IFeedItem[]>} Promise that resolves with feed data
   * @throws {Error} When feed retrieval fails
   */
  getFeed(userId?: string): Promise<IFeedItem[]>;

  /**
   * Creates a new post
   * 
   * @param {IFeedItem} postData - Post data
   * @returns {Promise<IFeedItem>} Promise that resolves with created post
   * @throws {Error} When post creation fails
   */
  createPost(postData: IFeedItem): Promise<IFeedItem>;

  /**
   * Updates an existing post
   * 
   * @param {string} postId - Post ID
   * @param {IFeedItem} postData - Updated post data
   * @returns {Promise<IFeedItem>} Promise that resolves with updated post
   * @throws {Error} When post update fails
   */
  updatePost(postId: string, postData: IFeedItem): Promise<IFeedItem>;

  /**
   * Deletes a post
   * 
   * @param {string} postId - Post ID
   * @returns {Promise<void>} Promise that resolves on successful deletion
   * @throws {Error} When post deletion fails
   */
  deletePost(postId: string): Promise<void>;

  /**
   * Refreshes the feed
   * 
   * @param {string} userId - User ID (optional)
   * @returns {Promise<IFeedItem[]>} Promise that resolves with refreshed feed
   * @throws {Error} When feed refresh fails
   */
  refreshFeed(userId?: string): Promise<IFeedItem[]>;
}

/**
 * Props interface for FeedContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains ALL business logic for feeds.
 */
export interface IFeedContainerProps extends IBaseComponentProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Feed service instance - optional for dependency injection */
  feedService?: IFeedService;

  /** Show header section */
  showHeader?: boolean;

  /** Show create post button */
  showCreateButton?: boolean;

  /** Show refresh button */
  showRefreshButton?: boolean;

  /** Feed layout variant */
  layout?: FeedLayout;

  /** Feed title */
  title?: string;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** On feed load callback */
  onFeedLoad?: (posts: IFeedItem[]) => void;

  /** On post selection callback */
  onPostSelect?: (postId: string) => void;

  /** On create post callback */
  onCreatePost?: () => void;

  /** On refresh callback */
  onRefresh?: () => void;

  /** On close create form callback */
  onCloseCreateForm?: () => void;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for FeedContainer component
 * 
 * Enterprise-grade state interface with comprehensive
 * state management for feed flow.
 */
export interface IFeedContainerState {
  /** Current feed posts */
  posts: IFeedItem[];

  /** Feed loading state */
  isLoading: boolean;

  /** Error state flag */
  isError: boolean;

  /** Error message for display */
  error: string | null;

  /** Show create form overlay */
  showCreateForm: boolean;
}

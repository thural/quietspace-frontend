/**
 * Interface for PureFeedContainer component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure feed container props
 * - Interface segregation with focused interfaces
 * - Dependency inversion with theme tokens requirement
 * - No business logic dependencies
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';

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
 * Props interface for PureFeedContainer component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureFeedContainerProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** List of feed items to display */
  posts?: IFeedItem[];

  /** Show header section */
  showHeader?: boolean;

  /** Show create post button */
  showCreateButton?: boolean;

  /** Show refresh button */
  showRefreshButton?: boolean;

  /** Show create form overlay */
  showCreateForm?: boolean;

  /** Feed layout variant */
  layout?: FeedLayout;

  /** Feed title */
  title?: string;

  /** Post count to display */
  postCount?: number;

  /** Empty state message */
  emptyMessage?: string;

  /** Loading state from parent */
  isLoading?: boolean;

  /** Post selection handler */
  onPostSelect?: (postId: string) => void;

  /** Create post handler */
  onCreatePost?: () => void;

  /** Refresh feed handler */
  onRefresh?: () => void;

  /** Close create form handler */
  onCloseCreateForm?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PureFeedContainer component
 * 
 * Pure UI component state - only manages UI-specific state
 * like active post selection.
 */
export interface IPureFeedContainerState {
  /** Currently selected post ID */
  activePostId: string | null;
}

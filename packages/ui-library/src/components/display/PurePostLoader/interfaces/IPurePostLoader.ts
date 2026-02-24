/**
 * Interface for PurePostLoader component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure post loader props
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
 * Props interface for PurePostLoader component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPurePostLoaderProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** Post data to display */
  post?: IPostData | null;

  /** Comments data to display */
  comments?: ICommentData[];

  /** Loading state from parent */
  isLoading?: boolean;

  /** Error state from parent */
  isError?: boolean;

  /** Error message from parent */
  error?: string | null;

  /** Show comments section */
  showComments?: boolean;

  /** Has more comments indicator */
  hasMoreComments?: boolean;

  /** Comment selection handler */
  onCommentSelect?: (commentId: string) => void;

  /** Load more comments handler */
  onLoadMore?: () => void;

  /** Retry handler for errors */
  onRetry?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PurePostLoader component
 * 
 * Pure UI component state - only manages UI-specific state
 * like active comment selection.
 */
export interface IPurePostLoaderState {
  /** Currently selected comment ID */
  activeCommentId: string | null;
}

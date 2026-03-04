/**
 * Interface for PureCommentPanel component
 * 
 * Enterprise-grade interface following SOLID principles with:
 * - Single responsibility for pure comment panel props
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
 * Comment item interface
 * 
 * Defines the structure of comment data
 * with explicit typing for enterprise validation.
 */
export interface ICommentItem {
  /** Comment unique identifier */
  id: string;

  /** Comment content/text */
  content: string;

  /** Author name */
  authorName: string;

  /** Avatar image URL */
  avatar?: string;

  /** Comment timestamp */
  timestamp?: string;

  /** Optional comment metadata */
  metadata?: Record<string, any>;
}

/**
 * Props interface for PureCommentPanel component
 * 
 * Enterprise-grade props interface with comprehensive documentation
 * and required theme tokens for consistency.
 * 
 * This component contains NO business logic - all behavior
 * is injected via props from parent containers.
 */
export interface IPureCommentPanelProps {
  /** Theme tokens for styling - REQUIRED for enterprise consistency */
  theme: ThemeTokens;

  /** List of comments to display */
  comments?: ICommentItem[];

  /** Show header section */
  showHeader?: boolean;

  /** Show avatars for comments */
  showAvatars?: boolean;

  /** Show timestamps for comments */
  showTimestamps?: boolean;

  /** Panel title */
  title?: string;

  /** Comment count to display */
  commentCount?: number;

  /** Empty state message */
  emptyMessage?: string;

  /** Has more comments indicator */
  hasMoreComments?: boolean;

  /** Loading state from parent */
  isLoading?: boolean;

  /** Comment selection handler */
  onCommentSelect?: (commentId: string) => void;

  /** Load more comments handler */
  onLoadMore?: () => void;

  /** Additional CSS classes for custom styling */
  className?: string;

  /** Test ID for testing infrastructure */
  testId?: string;

  /** Children elements for additional content */
  children?: ReactNode;
}

/**
 * State interface for PureCommentPanel component
 * 
 * Pure UI component state - only manages UI-specific state
 * like active comment selection.
 */
export interface IPureCommentPanelState {
  /** Currently selected comment ID */
  activeCommentId: string | null;
}

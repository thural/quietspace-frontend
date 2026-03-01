/**
 * Comment Card Component Interface
 * 
 * Enterprise-grade interface for comment display component
 * with author information, content, and interaction controls.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Comment data interface
 */
export interface CommentData {
  /** Unique comment identifier */
  id: string;

  /** Comment content text */
  content: string;

  /** Author information */
  author: {
    id: string;
    name: string;
    avatar?: string;
  };

  /** Creation timestamp */
  createdAt: string;

  /** Updated timestamp (optional) */
  updatedAt?: string | undefined;

  /** Whether current user is the comment author */
  isOwner?: boolean;

  /** Like count */
  likeCount?: number;

  /** Whether current user liked this comment */
  isLiked?: boolean;

  /** Reply count */
  replyCount?: number;

  /** Post ID (for compatibility with CommentResponse) */
  postId?: string;

  /** Author ID (for compatibility with CommentResponse) */
  authorId?: string;

  /** Author name (for compatibility with CommentResponse) */
  authorName?: string;
}

/**
 * Comment Card component props interface
 */
export interface ICommentCardProps {
  /** Comment data to display */
  comment: CommentData;

  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;

  /** Component size for responsive design */
  size?: ComponentSize;

  /** Show author avatar */
  showAvatar?: boolean;

  /** Show timestamp */
  showTimestamp?: boolean;

  /** Show like button */
  showLikeButton?: boolean;

  /** Show reply button */
  showReplyButton?: boolean;

  /** Show edit/delete buttons (for owners) */
  showEditControls?: boolean;

  /** Compact display mode */
  compact?: boolean;

  /** Additional CSS class name */
  className?: string;

  /** Test ID for testing purposes */
  testId?: string;

  /** Like button click handler */
  onLike?: (commentId: string) => void;

  /** Reply button click handler */
  onReply?: (commentId: string) => void;

  /** Edit button click handler */
  onEdit?: (commentId: string) => void;

  /** Delete button click handler */
  onDelete?: (commentId: string) => void;

  /** Author click handler */
  onAuthorClick?: (authorId: string) => void;

  /** Comment click handler */
  onClick?: (comment: CommentData) => void;
}

/**
 * Comment Card style configuration interface
 */
export interface ICommentCardStyleConfig {
  /** Component size */
  size?: ComponentSize;

  /** Compact display mode */
  compact?: boolean;

  /** Show avatar modifier */
  showAvatar?: boolean;

  /** Show timestamp modifier */
  showTimestamp?: boolean;

  /** Show interaction buttons modifier */
  showInteractions?: boolean;

  /** Hover state modifier */
  isHovered?: boolean;

  /** Focus state modifier */
  hasFocus?: boolean;
}

/**
 * Comment Card component state interface
 */
export interface ICommentCardState {
  /** Error state for error handling */
  error?: Error | null;
}

export default ICommentCardProps;

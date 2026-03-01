/**
 * Post Card Component Interface
 * 
 * Enterprise-grade interface for post card display component
 * with theme integration and responsive design.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../../utils/types';

/**
 * Post data interface
 */
export interface PostData {
  /** Post ID */
  id: string;
  
  /** Post title */
  title: string;
  
  /** Post content */
  content: string;
  
  /** Author name */
  authorName: string;
  
  /** Author avatar URL */
  authorAvatar?: string;
  
  /** Timestamp */
  timestamp: string;
  
  /** Post category */
  category?: string;
  
  /** Tags */
  tags?: string[];
  
  /** Like count */
  likeCount?: number;
  
  /** Comment count */
  commentCount?: number;
  
  /** Is liked by current user */
  isLiked?: boolean;
  
  /** Is bookmarked */
  isBookmarked?: boolean;
  
  /** Post image URL */
  imageUrl?: string;
  
  /** Post metadata */
  metadata?: Record<string, any>;
}

/**
 * Post Card component props interface
 */
export interface IPostCardProps {
  /** Post data to display */
  post: PostData;
  
  /** Theme object for token access (required for enterprise consistency) */
  theme: ThemeTokens;
  
  /** Component size for responsive design */
  size?: ComponentSize;
  
  /** Card variant for visual styling */
  variant?: 'default' | 'compact' | 'detailed';
  
  /** Show author information */
  showAuthor?: boolean;
  
  /** Show timestamp */
  showTimestamp?: boolean;
  
  /** Show like button */
  showLikeButton?: boolean;
  
  /** Show comment button */
  showCommentButton?: boolean;
  
  /** Show bookmark button */
  showBookmarkButton?: boolean;
  
  /** Show category badge */
  showCategory?: boolean;
  
  /** Show tags */
  showTags?: boolean;
  
  /** Show image */
  showImage?: boolean;
  
  /** Maximum content length */
  maxContentLength?: number;
  
  /** Truncate content */
  truncateContent?: boolean;
  
  /** Click handler */
  onClick?: (post: PostData) => void;
  
  /** Like handler */
  onLike?: (postId: string) => void;
  
  /** Comment handler */
  onComment?: (postId: string) => void;
  
  /** Bookmark handler */
  onBookmark?: (postId: string) => void;
  
  /** Share handler */
  onShare?: (post: PostData) => void;
  
  /** Additional CSS class name */
  className?: string;
  
  /** Test ID for testing purposes */
  testId?: string;
}

/**
 * Post Card style configuration interface
 */
export interface IPostCardStyleConfig {
  /** Component size */
  size?: ComponentSize;
  
  /** Card variant */
  variant?: 'default' | 'compact' | 'detailed';
  
  /** Show author modifier */
  showAuthor?: boolean;
  
  /** Show timestamp modifier */
  showTimestamp?: boolean;
  
  /** Show like button modifier */
  showLikeButton?: boolean;
  
  /** Show comment button modifier */
  showCommentButton?: boolean;
  
  /** Show bookmark button modifier */
  showBookmarkButton?: boolean;
  
  /** Show category modifier */
  showCategory?: boolean;
  
  /** Show tags modifier */
  showTags?: boolean;
  
  /** Show image modifier */
  showImage?: boolean;
  
  /** Hover state modifier */
  isHovered?: boolean;
  
  /** Clicked state modifier */
  isClicked?: boolean;
}

/**
 * Post Card component state interface
 */
export interface IPostCardState {
  /** Error state for error handling */
  error?: Error | null;
}

export default IPostCardProps;

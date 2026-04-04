/**
 * Base PostCard Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ComponentSize } from '../../../utils/types';
import type {
    IPureComponentProps
} from '../../../shared/base/BaseClassComponent.types';
import type {
    IDisplayConfig,
    IStateConfig,
    ILoadingConfig,
    IAccessibilityConfig,
    IIconConfig,
    IClickInteractionConfig,
    IEventHandlers
} from '../../../shared/interfaces/component-patterns';

/**
 * Post card variant options for different visual styles
 */
export type PostCardVariant = 'default' | 'compact' | 'detailed' | 'minimal';

/**
 * Post card size options
 */
export type PostCardSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Post card layout options
 */
export type PostCardLayout = 'default' | 'stacked' | 'side-by-side' | 'masonry';

/**
 * Author information for post
 */
export interface IPostAuthor {
  id: string;
  name: string;
  avatar?: string;
  avatarFallback?: string;
  isVerified?: boolean;
  isFollowing?: boolean;
}

/**
 * Post media content
 */
export interface IPostMedia {
  type: 'image' | 'video' | 'attachment';
  url: string;
  thumbnail?: string;
  alt?: string;
  metadata?: Record<string, any>;
}

/**
 * Post action button configuration
 */
export interface IPostAction {
  id: string;
  icon?: string;
  label?: string;
  count?: number;
  active?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  onClick?: () => void;
}

/**
 * Post data structure
 */
export interface IPostData {
  id: string;
  title: string;
  content: string;
  author: IPostAuthor;
  createdAt: string;
  updatedAt?: string;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  isLiked: boolean;
  isBookmarked?: boolean;
  tags?: string[];
  media?: IPostMedia[];
  attachments?: any[];
  metadata?: Record<string, any>;
}

/**
 * Base PostCard component interface
 * Extends IPureComponentProps with post-specific functionality
 */
export interface IBasePostCardProps extends 
    IPureComponentProps,
    IDisplayConfig,
    IIconConfig {
    /** Post data */
    post: IPostData;
    /** Post card variant */
    variant?: PostCardVariant;
    /** Post card size */
    size?: PostCardSize;
    /** Post card layout */
    layout?: PostCardLayout;
    /** Whether to show header */
    showHeader?: boolean;
    /** Whether to show author */
    showAuthor?: boolean;
    /** Whether to show timestamp */
    showTimestamp?: boolean;
    /** Whether to show actions */
    showActions?: boolean;
    /** Whether to show media */
    showMedia?: boolean;
    /** Whether to show tags */
    showTags?: boolean;
    /** Whether to show content */
    showContent?: boolean;
    /** Maximum content lines */
    maxContentLines?: number;
    /** Whether to show error state */
    hasError?: boolean;
    /** Error message */
    errorMessage?: string;
    /** Loading state */
    isLoading?: boolean;
}

/**
 * Interactive PostCard component interface
 * Extends base post card with interaction patterns
 */
export interface IInteractivePostCardProps extends 
    IBasePostCardProps,
    IClickInteractionConfig,
    IEventHandlers {
    /** Like action handler */
    onLike?: (postId: string) => void;
    /** Unlike action handler */
    onUnlike?: (postId: string) => void;
    /** Comment action handler */
    onComment?: (postId: string) => void;
    /** Share action handler */
    onShare?: (postId: string) => void;
    /** Bookmark action handler */
    onBookmark?: (postId: string) => void;
    /** Edit action handler */
    onEdit?: (postId: string) => void;
    /** Delete action handler */
    onDelete?: (postId: string) => void;
    /** Author click handler */
    onAuthorClick?: (authorId: string) => void;
    /** Media click handler */
    onMediaClick?: (media: IPostMedia) => void;
    /** Tag click handler */
    onTagClick?: (tag: string) => void;
    /** Keyboard navigation support */
    keyboardNavigation?: boolean;
    /** Focus management */
    focusManagement?: boolean;
}

/**
 * Complete PostCard component interface
 * Combines all post card capabilities
 */
export interface IPostCardProps extends 
    IBasePostCardProps,
    IInteractivePostCardProps {
    // Complete post card with all capabilities
}

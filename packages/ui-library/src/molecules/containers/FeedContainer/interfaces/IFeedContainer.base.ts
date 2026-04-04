/**
 * Base FeedContainer Component Interface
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
 * FeedContainer layout options
 */
export type FeedContainerLayout = 'default' | 'mobile' | 'wide' | 'compact' | 'detailed';

/**
 * FeedContainer size options
 */
export type FeedContainerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Feed item structure
 */
export interface IFeedItem {
  id: string;
  title?: string;
  content?: string;
  text?: string;
  image?: string;
  author?: {
    name?: string;
    avatar?: string;
    id?: string;
  };
  createdAt?: string;
  timestamp?: string;
  likes?: number;
  comments?: number;
  shares?: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  tags?: string[];
  priority?: 'low' | 'medium' | 'high';
  status?: 'published' | 'draft' | 'archived';
}

/**
 * Feed data structure
 */
export interface IFeedData {
  posts: IFeedItem[];
  hasMore?: boolean;
  totalCount?: number;
  currentPage?: number;
  pageSize?: number;
}

/**
 * Base FeedContainer component interface
 * Extends IPureComponentProps with feed-specific functionality
 */
export interface IBaseFeedContainerProps extends 
    IPureComponentProps,
    IDisplayConfig,
    IStateConfig,
    ILoadingConfig,
    IAccessibilityConfig {
    /** Feed data to display */
    feedData?: IFeedData;
    /** Feed layout variant */
    layout?: FeedContainerLayout;
    /** Feed size variant */
    size?: FeedContainerSize;
    /** Whether to show header */
    showHeader?: boolean;
    /** Feed title */
    title?: string;
    /** Whether to show create button */
    showCreateButton?: boolean;
    /** Whether to show refresh button */
    showRefreshButton?: boolean;
    /** Whether to enable infinite scroll */
    enableInfiniteScroll?: boolean;
    /** Maximum number of posts to display */
    maxPosts?: number;
    /** Whether to show post actions */
    showPostActions?: boolean;
    /** Whether to show post timestamps */
    showTimestamps?: boolean;
    /** Whether to show author avatars */
    showAuthorAvatars?: boolean;
    /** Whether to show post images */
    showPostImages?: boolean;
    /** Whether to show empty state */
    showEmptyState?: boolean;
    /** Empty state message */
    emptyStateMessage?: string;
    /** Whether to show loading state */
    showLoadingState?: boolean;
    /** Loading message */
    loadingMessage?: string;
    /** Whether to show error state */
    showErrorState?: boolean;
    /** Error message */
    errorMessage?: string;
}

/**
 * Interactive FeedContainer component interface
 * Extends base feed container with interaction patterns
 */
export interface IInteractiveFeedContainerProps extends 
    IBaseFeedContainerProps,
    IClickInteractionConfig,
    IEventHandlers {
    /** Create post handler */
    onCreatePost?: () => void;
    /** Refresh feed handler */
    onRefresh?: () => void;
    /** Load more handler */
    onLoadMore?: () => void;
    /** Post select handler */
    onPostSelect?: (postId: string) => void;
    /** Post like handler */
    onPostLike?: (postId: string, isLiked: boolean) => void;
    /** Post comment handler */
    onPostComment?: (postId: string) => void;
    /** Post share handler */
    onPostShare?: (postId: string) => void;
    /** Post bookmark handler */
    onPostBookmark?: (postId: string, isBookmarked: boolean) => void;
    /** Feed scroll handler */
    onScroll?: (event: React.UIEvent<HTMLDivElement>) => void;
    /** Keyboard navigation support */
    keyboardNavigation?: boolean;
    /** Focus management */
    focusManagement?: boolean;
}

/**
 * Complete FeedContainer component interface
 * Combines all feed container capabilities
 */
export interface IFeedContainerProps extends 
    IBaseFeedContainerProps,
    IInteractiveFeedContainerProps {
    // Complete feed container with all capabilities
}

/**
 * Interactive FeedContainer Component Interface
 * 
 * Extends base feed container with comprehensive interaction patterns
 * for maximum reusability across different contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseFeedContainerProps, IFeedItem } from './IFeedContainer.base';

/**
 * Interactive FeedContainer component interface
 * Extends base feed container with interaction patterns
 */
export interface IInteractiveFeedContainerProps extends 
    IBaseFeedContainerProps,
    IClickInteractionConfig {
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

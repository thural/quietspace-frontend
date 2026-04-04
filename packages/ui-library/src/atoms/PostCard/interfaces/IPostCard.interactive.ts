/**
 * Interactive PostCard Component Interface
 * 
 * Extends base post card with comprehensive interaction patterns
 * for maximum reusability across different contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type {
    IClickInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBasePostCardProps, IPostData, IPostMedia } from './IPostCard.base';

/**
 * Interactive PostCard component interface
 * Extends base post card with interaction patterns
 */
export interface IInteractivePostCardProps extends 
    IBasePostCardProps,
    IClickInteractionConfig {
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

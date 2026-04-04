/**
 * Base CommentWrapper Component Interface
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
 * Comment variant options for different visual styles
 */
export type CommentVariant = 'default' | 'compact' | 'detailed';

/**
 * Comment size options
 */
export type CommentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Author information for comment
 */
export interface IAuthorInfo {
    id: string;
    name: string;
    avatar?: string;
    avatarFallback?: string;
    isOwner?: boolean;
}

/**
 * Comment data structure
 */
export interface ICommentData {
    id: string;
    content: string;
    author: IAuthorInfo;
    createdAt: string;
    updatedAt?: string;
    likeCount?: number;
    isLiked?: boolean;
    replyCount?: number;
    postId?: string;
}

/**
 * Action button configuration for comment
 */
export interface ICommentAction {
    id: string;
    icon?: string;
    label?: string;
    count?: number;
    active?: boolean;
    disabled?: boolean;
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
}

/**
 * Base CommentWrapper component interface
 * Extends IPureComponentProps with comment-specific functionality
 */
export interface IBaseCommentWrapperProps extends
    IPureComponentProps,
    IIconConfig {
    /** Comment data */
    comment: ICommentData;
    /** Comment variant */
    variant?: CommentVariant;
    /** Comment size */
    size?: CommentSize;
    /** Whether to show avatar */
    showAvatar?: boolean;
    /** Whether to show timestamp */
    showTimestamp?: boolean;
    /** Whether to show like button */
    showLikeButton?: boolean;
    /** Whether to show reply button */
    showReplyButton?: boolean;
    /** Whether to show edit controls */
    showEditControls?: boolean;
    /** Whether to show error state */
    hasError?: boolean;
    /** Error message */
    errorMessage?: string;
}

/**
 * Interactive CommentWrapper component interface
 * Extends base comment with interaction patterns
 */
export interface IInteractiveCommentWrapperProps extends
    IBaseCommentWrapperProps,
    IClickInteractionConfig,
    IEventHandlers {
    /** Like action handler */
    onLike?: (commentId: string) => void;
    /** Reply action handler */
    onReply?: (commentId: string) => void;
    /** Edit action handler */
    onEdit?: (commentId: string) => void;
    /** Delete action handler */
    onDelete?: (commentId: string) => void;
    /** Author click handler */
    onAuthorClick?: (authorId: string) => void;
    /** Comment click handler */
    onCommentClick?: (comment: ICommentData) => void;
}

/**
 * Complete CommentWrapper component interface
 * Combines all comment capabilities
 */
export interface ICommentWrapperProps extends
    IBaseCommentWrapperProps,
    IInteractiveCommentWrapperProps {
    // Complete comment wrapper with all capabilities
}
